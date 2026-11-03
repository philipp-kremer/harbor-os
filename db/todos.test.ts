import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { abhaken, anlegen, listeFuer, streichen } from "../src/db/todos.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) await db.query("INSERT INTO workspace (kind, name) VALUES ($1, $2)", [kind, name]);
  return db;
}

test("leere Liste", async () => {
  const db = await setup();
  assert.deepEqual(await listeFuer(db, "job"), []);
  await db.close();
});

test("anlegen, abhaken, streichen", async () => {
  const db = await setup();
  const t = await anlegen(db, "job", "  Rechnung prüfen ");
  assert.ok(t);
  assert.equal(t.text, "Rechnung prüfen");
  assert.equal(t.erledigt, false);
  assert.equal(await anlegen(db, "job", "   "), null);
  assert.equal(await abhaken(db, "job", t.id), true);
  assert.equal((await listeFuer(db, "job"))[0].erledigt, true);
  assert.equal(await streichen(db, "job", t.id), true);
  assert.deepEqual(await listeFuer(db, "job"), []);
  await db.close();
});

test("fremder Workspace bleibt draußen", async () => {
  const db = await setup();
  const t = await anlegen(db, "job", "Nur Job");
  await anlegen(db, "privat", "Nur privat");
  assert.deepEqual((await listeFuer(db, "privat")).map((x) => x.text), ["Nur privat"]);
  assert.equal(await abhaken(db, "privat", t!.id), false);
  assert.equal(await streichen(db, "privat", t!.id), false);
  assert.equal((await listeFuer(db, "job"))[0].erledigt, false);
  await assert.rejects(db.query("UPDATE todo SET workspace_id = (SELECT id FROM workspace WHERE kind = 'privat') WHERE id = $1", [t!.id]), /unveränderlich/);
  await db.close();
});
