// Aktionslog aus 0003 (#3): Einträge gehen rein, aber nie geändert oder gelöscht (append-only).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const migrations = ["0001_init.sql", "0002_workspace_guard.sql", "0003_action_log.sql"];
let db: PGlite;
let job: string, entry: string;

before(async () => {
  db = new PGlite();
  for (const f of migrations) {
    await db.exec(readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
  }
  job = (await db.query<{ id: string }>(
    "INSERT INTO workspace (kind, name) VALUES ('job', 'Job') RETURNING id")).rows[0].id;
});

after(async () => {
  await db.close();
});

test("Insert geht", async () => {
  const r = await db.query<{ id: string }>(
    `INSERT INTO action_log (workspace_id, agent, model, task_type, action_kind, level, outcome, cost_units)
     VALUES ($1, 'Blue', 'sonnet', 'code', 'schreiben', 'bestaetigen', 'ausgefuehrt', 12) RETURNING id`, [job]);
  entry = r.rows[0].id;
  assert.ok(entry);
});

test("Eintrag ohne bekannten Workspace scheitert", async () => {
  await assert.rejects(db.query(
    `INSERT INTO action_log (workspace_id, agent, model, task_type, action_kind, level, outcome)
     VALUES (gen_random_uuid(), 'Blue', 'sonnet', 'code', 'lesen', 'frei', 'ausgefuehrt')`));
});

test("UPDATE scheitert", async () => {
  await assert.rejects(db.query("UPDATE action_log SET cost_units = 0 WHERE id = $1", [entry]), /append-only/);
});

test("DELETE scheitert", async () => {
  await assert.rejects(db.query("DELETE FROM action_log WHERE id = $1", [entry]), /append-only/);
});

test("TRUNCATE scheitert", async () => {
  await assert.rejects(db.query("TRUNCATE action_log"), /append-only/);
});
