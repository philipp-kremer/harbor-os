import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { anlegen, lesen, loeschen } from "../src/db/journal.ts";

const PASS = "test-passphrase-123";
const TEXT = "Heute war ein ruhiger Tag, geheimer Satz";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  for (const [kind, name] of [["job", "Job"], ["selbststaendig", "Selbst"], ["privat", "Privat"]]) await db.query("INSERT INTO workspace (kind, name) VALUES ($1, $2)", [kind, name]);
  return db;
}

test("Klartext steht nicht in der Zeile, Round-Trip liefert ihn zurück", async () => {
  const db = await setup();
  await anlegen(db, "privat", { text: TEXT, stimmung: 4, tags: ["ruhe", " "] }, PASS);
  const roh = (await db.query<{ text_verschluesselt: Uint8Array; tags: string[] }>("SELECT text_verschluesselt, tags FROM journal_eintrag")).rows[0];
  assert.ok(!Buffer.from(roh.text_verschluesselt).includes(Buffer.from("geheimer Satz")));
  assert.deepEqual(roh.tags, ["ruhe"]);
  const [eintrag] = await lesen(db, "privat", PASS);
  assert.equal(eintrag.text, TEXT);
  assert.equal(eintrag.stimmung, 4);
  await db.close();
});

test("neueste zuerst", async () => {
  const db = await setup();
  await anlegen(db, "privat", { text: "alt" }, PASS);
  await db.query("UPDATE journal_eintrag SET angelegt_am = now() - interval '1 day'");
  await anlegen(db, "privat", { text: "neu" }, PASS);
  assert.deepEqual((await lesen(db, "privat", PASS)).map((e) => e.text), ["neu", "alt"]);
  await db.close();
});

test("falsche Passphrase scheitert, ohne Passphrase auch, nichts wird gespeichert", async () => {
  const db = await setup();
  await anlegen(db, "privat", { text: TEXT }, PASS);
  await assert.rejects(lesen(db, "privat", "andere-passphrase-9"), /Entschlüsselung fehlgeschlagen/);
  await assert.rejects(lesen(db, "privat"), /Passphrase fehlt/);
  await assert.rejects(anlegen(db, "privat", { text: "x" }), /Passphrase fehlt/);
  await assert.rejects(anlegen(db, "privat", { text: "x" }, ""), /Passphrase fehlt/);
  assert.equal((await db.query("SELECT 1 FROM journal_eintrag")).rows.length, 1);
  await db.close();
});

test("Journal in Job oder Selbstständigkeit scheitert, Lesen dort ist leer", async () => {
  const db = await setup();
  await assert.rejects(anlegen(db, "job", { text: "x" }, PASS), /journal_nur_privat/);
  await assert.rejects(anlegen(db, "selbststaendig", { text: "x" }, PASS), /journal_nur_privat/);
  await anlegen(db, "privat", { text: TEXT }, PASS);
  assert.deepEqual(await lesen(db, "job", PASS), []);
  assert.equal((await lesen(db, "privat", PASS)).length, 1);
  await db.close();
});

test("Stimmung 1 bis 5, workspace_id unveränderlich", async () => {
  const db = await setup();
  await assert.rejects(anlegen(db, "privat", { text: "x", stimmung: 6 }, PASS), /Stimmung/);
  await anlegen(db, "privat", { text: "x" }, PASS);
  await assert.rejects(db.query("UPDATE journal_eintrag SET stimmung = 9"), /stimmung/);
  await assert.rejects(db.query("UPDATE journal_eintrag SET workspace_id = (SELECT id FROM workspace WHERE kind = 'job')"), /unveränderlich/);
  await db.close();
});

test("Löschen nur im eigenen Workspace", async () => {
  const db = await setup();
  const id = await anlegen(db, "privat", { text: TEXT }, PASS);
  assert.equal(await loeschen(db, "job", id), false);
  assert.equal(await loeschen(db, "privat", id), true);
  assert.deepEqual(await lesen(db, "privat", PASS), []);
  await db.close();
});
