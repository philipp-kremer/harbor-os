import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { recordAction } from "../src/db/action-log.ts";
import { letzteEreignisse } from "../src/db/ereignisse.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  const ids: Record<string, string> = {};
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) {
    ids[kind] = (await db.query<{ id: string }>("INSERT INTO workspace (kind, name) VALUES ($1, $2) RETURNING id", [kind, name])).rows[0].id;
  }
  const entry = (workspace_id: string, agent: string, cost_units: number) =>
    recordAction(db, { workspace_id, agent, model: "sonnet", task_type: "code", action_kind: "lesen", outcome: "ausgefuehrt", cost_units });
  return { db, ids, entry };
}

test("liefert nur den eigenen Workspace, neueste zuerst, mit Limit", async () => {
  const { db, ids, entry } = await setup();
  await entry(ids.job, "Blue", 1);
  await entry(ids.privat, "Violet", 9);
  await entry(ids.job, "Gold", 2);
  const rows = await letzteEreignisse(db, "job", 10);
  assert.equal(rows.length, 2);
  assert.ok(rows.every((r) => r.workspace === "job"));
  assert.ok(!rows.some((r) => r.agent === "Violet"));
  assert.ok(rows[0].occurred_at >= rows[1].occurred_at);
  assert.equal((await letzteEreignisse(db, "job", 1)).length, 1);
  assert.deepEqual((await letzteEreignisse(db, "privat", 10)).map((r) => r.cost_units), [9]);
  await db.close();
});

test("liest nur: Zeilenzahl bleibt gleich", async () => {
  const { db, ids, entry } = await setup();
  await entry(ids.job, "Blue", 1);
  await letzteEreignisse(db, "job", 50);
  assert.equal((await db.query("SELECT 1 FROM action_log")).rows.length, 1);
  await db.close();
});

test("Workspace ohne Einträge ergibt eine leere Liste", async () => {
  const { db } = await setup();
  assert.deepEqual(await letzteEreignisse(db, "job", 50), []);
  await db.close();
});
