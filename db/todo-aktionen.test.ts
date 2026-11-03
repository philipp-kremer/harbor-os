import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { listeFuer } from "../src/db/todos.ts";
import { todoAbhaken, todoHinzufuegen, todoStreichen } from "../src/db/todo-aktionen.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) await db.query("INSERT INTO workspace (kind, name) VALUES ($1, $2)", [kind, name]);
  return db;
}

test("hinzufügen, abhaken, streichen über die Aktionen", async () => {
  const db = await setup();
  const r = await todoHinzufuegen(db, "job", "  Rechnung prüfen ");
  assert.ok(r.ok);
  assert.deepEqual({ ...r.wert, id: "x" }, { id: "x", workspace: "job", text: "Rechnung prüfen", done: false });
  assert.match(r.wert.id, /^[0-9a-f-]{36}$/);
  assert.deepEqual(await todoAbhaken(db, "job", r.wert.id), { ok: true, wert: true });
  assert.equal((await listeFuer(db, "job"))[0].erledigt, true);
  assert.deepEqual(await todoStreichen(db, "job", r.wert.id), { ok: true, wert: true });
  assert.deepEqual(await listeFuer(db, "job"), []);
  await db.close();
});

test("Eingabe wird geprüft: leer, zu lang, kein Text, falscher Workspace, keine uuid", async () => {
  const db = await setup();
  for (const text of ["", "   ", "x".repeat(201), 5, null, undefined]) assert.equal((await todoHinzufuegen(db, "job", text)).ok, false);
  assert.equal((await todoHinzufuegen(db, "job", "x".repeat(200))).ok, true);
  assert.equal((await todoHinzufuegen(db, "geheim", "a")).ok, false);
  assert.equal((await todoHinzufuegen(db, undefined, "a")).ok, false);
  assert.equal((await todoAbhaken(db, "job", "1 OR 1=1")).ok, false);
  assert.equal((await todoStreichen(db, "job", 7)).ok, false);
  assert.equal((await todoStreichen(db, "nirgends", "00000000-0000-0000-0000-000000000000")).ok, false);
  assert.equal((await listeFuer(db, "job")).length, 1);
  await db.close();
});

test("fremder Workspace: Abhaken und Streichen treffen nichts", async () => {
  const db = await setup();
  const r = await todoHinzufuegen(db, "job", "Nur Job");
  assert.ok(r.ok);
  assert.equal((await todoAbhaken(db, "privat", r.wert.id)).ok, false);
  assert.equal((await todoStreichen(db, "privat", r.wert.id)).ok, false);
  const [t] = await listeFuer(db, "job");
  assert.equal(t.erledigt, false);
  assert.deepEqual(await listeFuer(db, "privat"), []);
  await db.close();
});
