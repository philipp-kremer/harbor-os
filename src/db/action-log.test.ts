import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "./migrate.ts";
import { recordAction, type ActionEntry } from "./action-log.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  const ws = (await db.query<{ id: string }>("INSERT INTO workspace (kind, name) VALUES ('job', 'Job') RETURNING id")).rows[0].id;
  const entry: ActionEntry = { workspace_id: ws, agent: "Blue", model: "sonnet", task_type: "code", action_kind: "schreiben", outcome: "ausgefuehrt", cost_units: 2 };
  return { db, entry };
}

test("Insert schreibt einen Eintrag", async () => {
  const { db, entry } = await setup();
  assert.deepEqual(await recordAction(db, entry), { level: "bestaetigen", outcome: "ausgefuehrt" });
  const rows = (await db.query("SELECT agent, level, outcome, cost_units FROM action_log")).rows;
  assert.deepEqual(rows, [{ agent: "Blue", level: "bestaetigen", outcome: "ausgefuehrt", cost_units: 2 }]);
  await db.close();
});

test("gesperrte Aktion wird als gesperrt protokolliert", async () => {
  const { db, entry } = await setup();
  assert.deepEqual(await recordAction(db, { ...entry, action_kind: "senden" }), { level: "gesperrt", outcome: "gesperrt" });
  const rows = (await db.query("SELECT level, outcome FROM action_log")).rows;
  assert.deepEqual(rows, [{ level: "gesperrt", outcome: "gesperrt" }]);
  await db.close();
});

test("fehlende workspace_id wird abgelehnt", async () => {
  const { db, entry } = await setup();
  await assert.rejects(recordAction(db, { ...entry, workspace_id: "" }), /workspace_id/);
  assert.equal((await db.query("SELECT 1 FROM action_log")).rows.length, 0);
  await db.close();
});
