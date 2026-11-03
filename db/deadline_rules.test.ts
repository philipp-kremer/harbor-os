// Fristen-Regeln aus 0004 (#19): Insert geht, workspace_id bleibt fest.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const migrations = ["0001_init.sql", "0002_workspace_guard.sql", "0003_action_log.sql", "0004_deadline_rules.sql", "0005_encrypted_rules.sql"];
let db: PGlite;
let job: string, privat: string, rule: string;

before(async () => {
  db = new PGlite();
  for (const f of migrations) {
    await db.exec(readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
  }
  const ws = async (kind: string) => (await db.query<{ id: string }>(
    "INSERT INTO workspace (kind, name) VALUES ($1, $2) RETURNING id", [kind, kind])).rows[0].id;
  job = await ws("job");
  privat = await ws("privat");
});

after(async () => {
  await db.close();
});

test("Insert geht, Defaults greifen", async () => {
  const r = await db.query<{ id: string; erinnerung: boolean; sensibel: boolean; vorlauf_tage: number }>(
    `INSERT INTO deadline_rule (workspace_id, name, intervall_tage) VALUES ($1, 'Kontrolltermin', 180)
     RETURNING id, erinnerung, sensibel, vorlauf_tage`, [privat]);
  rule = r.rows[0].id;
  assert.equal(r.rows[0].erinnerung, true);
  assert.equal(r.rows[0].sensibel, false);
  assert.equal(r.rows[0].vorlauf_tage, 0);
});

test("Workspace-Wechsel wird abgelehnt", async () => {
  await assert.rejects(db.query("UPDATE deadline_rule SET workspace_id = $1 WHERE id = $2", [job, rule]), /unveränderlich/);
});

test("Andere Spalten bleiben änderbar", async () => {
  await db.query("UPDATE deadline_rule SET vorlauf_tage = 14, sensibel = true, name = '[verschlüsselt]', name_verschluesselt = '\\x00' WHERE id = $1", [rule]);
});

test("Intervall muss positiv sein", async () => {
  await assert.rejects(db.query(
    "INSERT INTO deadline_rule (workspace_id, name, intervall_tage) VALUES ($1, 'x', 0)", [job]));
});
