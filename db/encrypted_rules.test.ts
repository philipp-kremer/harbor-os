// Verschlüsselte Regeln aus 0005 (#60): Klartext steht nicht in der Zeile, Round-Trip klappt.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { PLATZHALTER, readRules, saveRule } from "../src/db/deadline-crypto.ts";

let db: PGlite;
let ws: string;

before(async () => {
  db = new PGlite();
  for (const f of readdirSync(new URL("./migrations/", import.meta.url)).sort()) {
    await db.exec(readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
  }
  ws = (await db.query<{ id: string }>("INSERT INTO workspace (kind, name) VALUES ('privat', 'Privat') RETURNING id")).rows[0].id;
});

after(async () => {
  await db.close();
});

test("Klartext steht nicht in der Zeile, Round-Trip klappt", async () => {
  await saveRule(db, { workspace_id: ws, name: "Krebsvorsorge Dr. Meier", intervall_tage: 365, sensibel: true }, "test-passphrase-1");
  await saveRule(db, { workspace_id: ws, name: "Müll rausbringen", intervall_tage: 7 });
  const raw = JSON.stringify((await db.query("SELECT * FROM deadline_rule WHERE sensibel")).rows[0]);
  assert.ok(!raw.includes("Krebsvorsorge"));
  assert.equal((await db.query<{ name: string }>("SELECT name FROM deadline_rule WHERE sensibel")).rows[0].name, PLATZHALTER);
  const names = (await readRules(db, ws, "test-passphrase-1")).map((r) => r.name);
  assert.deepEqual(names, ["Krebsvorsorge Dr. Meier", "Müll rausbringen"]);
});

test("ohne Passphrase keine sensiblen Regeln, falsche scheitert", async () => {
  assert.deepEqual((await readRules(db, ws)).map((r) => r.name), ["Müll rausbringen"]);
  await assert.rejects(readRules(db, ws, "falsche-passphrase"), /Entschlüsselung fehlgeschlagen/);
});

test("Speichern sensibler Regel braucht Passphrase", async () => {
  await assert.rejects(saveRule(db, { workspace_id: ws, name: "x", intervall_tage: 1, sensibel: true }), /Passphrase fehlt/);
});

test("CHECK: sensibel mit echtem Namen wird abgelehnt", async () => {
  await assert.rejects(db.query(
    "INSERT INTO deadline_rule (workspace_id, name, intervall_tage, sensibel) VALUES ($1, 'Klartext', 1, true)", [ws]));
});
