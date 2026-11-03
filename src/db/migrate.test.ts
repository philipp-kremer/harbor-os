import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "./migrate.ts";

test("Migration läuft zweimal, zweiter Lauf ändert nichts", async () => {
  const db = new PGlite();
  assert.deepEqual(await migrate(db), ["0001_init.sql", "0002_workspace_guard.sql", "0003_action_log.sql", "0004_deadline_rules.sql", "0005_encrypted_rules.sql", "0006_todos.sql", "0007_wartende_freigaben.sql", "0008_journal.sql", "0009_gesundheitsdaten.sql"]);
  assert.deepEqual(await migrate(db), []);
  const rows = (await db.query("SELECT name FROM schema_migrations")).rows;
  assert.equal(rows.length, 9);
  await db.query("INSERT INTO workspace (kind, name) VALUES ('job', 'Job')");
  await db.close();
});
