import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { anlegen, bestaetigen, verwerfen, wartendeFuer } from "../src/db/freigaben.ts";
import { freigabeBestaetigen, freigabeVerwerfen } from "../src/db/freigabe-aktionen.ts";
import { freigabeKarten } from "../src/domain/freigabe-karte.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) await db.query("INSERT INTO workspace (kind, name) VALUES ($1, $2)", [kind, name]);
  return db;
}
const zustand = async (db: PGlite, id: string) => (await db.query<{ zustand: string }>("SELECT zustand FROM freigabe WHERE id = $1", [id])).rows[0].zustand;

test("anlegen: Stufe nur über decide, Lesen legt nichts an", async () => {
  const db = await setup();
  assert.equal(await anlegen(db, "job", "Blue", "lesen", "Kalender"), null);
  assert.ok(await anlegen(db, "job", "Blue", "schreiben", "Issue #33 ändern"));
  assert.ok(await anlegen(db, "job", "Blue", "senden", "Mail an Kunde"));
  const rows = (await db.query("SELECT aktion, stufe, zustand FROM freigabe ORDER BY aktion")).rows;
  assert.deepEqual(rows, [{ aktion: "schreiben", stufe: "bestaetigen", zustand: "wartet" }, { aktion: "senden", stufe: "gesperrt", zustand: "wartet" }]);
  assert.deepEqual((await wartendeFuer(db, "job")).map((h) => [h.agent, h.actionKind, h.beschreibung, h.workspace]), [["Blue", "schreiben", "Issue #33 ändern", "job"], ["Blue", "senden", "Mail an Kunde", "job"]]);
  await db.close();
});

test("bestätigen und verwerfen nehmen die Freigabe aus der Warteliste", async () => {
  const db = await setup();
  const a = (await anlegen(db, "job", "Blue", "schreiben", "A"))!;
  const b = (await anlegen(db, "job", "Blue", "schreiben", "B"))!;
  assert.equal(await bestaetigen(db, "job", a, "oberflaeche"), true);
  assert.equal(await verwerfen(db, "job", b), true);
  assert.equal(await zustand(db, a), "bestaetigt");
  assert.equal(await zustand(db, b), "verworfen");
  assert.deepEqual(await wartendeFuer(db, "job"), []);
  // Zweite Entscheidung ändert nichts mehr.
  assert.equal(await verwerfen(db, "job", a), false);
  assert.equal(await bestaetigen(db, "job", b, "oberflaeche"), false);
  assert.equal(await zustand(db, a), "bestaetigt");
  await db.close();
});

test("Bestätigung nur von der Oberfläche, die Datenbank hält das auch gegen direkte Updates", async () => {
  const db = await setup();
  const id = (await anlegen(db, "job", "Blue", "schreiben", "A"))!;
  await assert.rejects(db.query("UPDATE freigabe SET zustand = 'bestaetigt' WHERE id = $1", [id]));
  await assert.rejects(db.query("UPDATE freigabe SET zustand = 'bestaetigt', bestaetigt_durch = 'Blue' WHERE id = $1", [id]));
  assert.equal(await zustand(db, id), "wartet");
  await db.close();
});

test("gesperrte Aktion: kein Knopf, nie bestätigt, nie verworfen", async () => {
  const db = await setup();
  const senden = (await anlegen(db, "job", "Blue", "senden", "Mail"))!;
  const loeschen = (await anlegen(db, "job", "Blue", "loeschen", "Ordner"))!;
  const karten = freigabeKarten(await wartendeFuer(db, "job"), "job");
  assert.deepEqual(karten.map((k) => [k.zustand, k.knoepfe.length]), [["gesperrt", 0], ["gesperrt", 0]]);
  for (const id of [senden, loeschen]) {
    assert.equal((await freigabeBestaetigen(db, "job", id)).ok, false);
    assert.equal((await freigabeVerwerfen(db, "job", id)).ok, false);
    await assert.rejects(db.query("UPDATE freigabe SET zustand = 'bestaetigt', bestaetigt_durch = 'oberflaeche' WHERE id = $1", [id]));
    assert.equal(await zustand(db, id), "wartet");
  }
  await db.close();
});

test("fremder Workspace bleibt draußen", async () => {
  const db = await setup();
  const id = (await anlegen(db, "job", "Blue", "schreiben", "Nur Job"))!;
  assert.deepEqual(await wartendeFuer(db, "privat"), []);
  assert.equal(await bestaetigen(db, "privat", id, "oberflaeche"), false);
  assert.equal(await verwerfen(db, "privat", id), false);
  assert.equal((await freigabeBestaetigen(db, "privat", id)).ok, false);
  assert.equal(await zustand(db, id), "wartet");
  await assert.rejects(db.query("UPDATE freigabe SET workspace_id = (SELECT id FROM workspace WHERE kind = 'privat') WHERE id = $1", [id]));
  await db.close();
});

test("Eingabe der Aktionen wird geprüft", async () => {
  const db = await setup();
  const id = (await anlegen(db, "job", "Blue", "schreiben", "A"))!;
  for (const w of ["geheim", undefined, 3]) assert.equal((await freigabeBestaetigen(db, w, id)).ok, false);
  for (const i of ["1 OR 1=1", 7, null]) assert.equal((await freigabeVerwerfen(db, "job", i)).ok, false);
  assert.deepEqual(await freigabeBestaetigen(db, "job", id), { ok: true });
  assert.equal(await zustand(db, id), "bestaetigt");
  await db.close();
});
