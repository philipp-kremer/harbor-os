import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { recordAction } from "../src/db/action-log.ts";
import { ereignisseFuer, freigabenFuer, schrittenFuer } from "../src/db/listen.ts";

async function setup() {
  const db = new PGlite();
  await migrate(db);
  const ids: Record<string, string> = {};
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) {
    ids[kind] = (await db.query<{ id: string }>("INSERT INTO workspace (kind, name) VALUES ($1, $2) RETURNING id", [kind, name])).rows[0].id;
  }
  return { db, ids };
}
const eintrag = (workspace_id: string, task_type: string, action_kind: "lesen" | "schreiben" | "senden" | "loeschen") =>
  ({ workspace_id, agent: "Blue", model: "sonnet", task_type, action_kind, outcome: "ausgefuehrt" as const });

test("leere Listen", async () => {
  const { db } = await setup();
  assert.deepEqual(await ereignisseFuer(db, "job"), []);
  assert.deepEqual(await freigabenFuer(db, "job"), []);
  assert.deepEqual(await schrittenFuer(db, "job"), []);
  await db.close();
});

test("Ereignisse: nur eigener Workspace", async () => {
  const { db, ids } = await setup();
  await recordAction(db, eintrag(ids.job, "code", "lesen"));
  await recordAction(db, eintrag(ids.privat, "code", "lesen"));
  assert.deepEqual((await ereignisseFuer(db, "job")).map((r) => r.workspace), ["job"]);
  await db.close();
});

test("Freigaben: nur gesperrte Aktionen, nur eigener Workspace", async () => {
  const { db, ids } = await setup();
  await recordAction(db, eintrag(ids.job, "mail", "senden"));
  await recordAction(db, eintrag(ids.job, "code", "schreiben"));
  await recordAction(db, eintrag(ids.job, "code", "lesen"));
  await recordAction(db, eintrag(ids.privat, "mail", "loeschen"));
  const f = await freigabenFuer(db, "job");
  assert.equal(f.length, 1);
  assert.equal(f[0].actionKind, "senden");
  assert.equal(f[0].workspace, "job");
  assert.equal((await freigabenFuer(db, "privat"))[0].actionKind, "loeschen");
  await db.close();
});

test("Schritte: nur die fünf Schritte, nur eigener Workspace, nur lesen", async () => {
  const { db, ids } = await setup();
  await recordAction(db, eintrag(ids.job, "commit", "schreiben"));
  await recordAction(db, eintrag(ids.job, "planen", "lesen"));
  await recordAction(db, eintrag(ids.privat, "push", "schreiben"));
  assert.deepEqual((await schrittenFuer(db, "job")).map((r) => r.task_type), ["commit"]);
  assert.deepEqual((await schrittenFuer(db, "privat")).map((r) => r.workspace), ["privat"]);
  assert.equal((await db.query("SELECT 1 FROM action_log")).rows.length, 3);
  await db.close();
});
