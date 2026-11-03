// Workspace-Sperren aus 0002 (#2): Einträge wechseln nicht den Workspace,
// und ein GitHub-Repo gehört höchstens einem Raum über alle Workspaces hinweg.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const migrations = ["0001_init.sql", "0002_workspace_guard.sql"];
let db: PGlite;
let job: string, privat: string, jobRoom: string, jobConn: string;

before(async () => {
  db = new PGlite();
  for (const f of migrations) {
    await db.exec(readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
  }
  const ws = await db.query<{ id: string; kind: string }>(
    "INSERT INTO workspace (kind, name) VALUES ('job', 'Job'), ('privat', 'Privat') RETURNING id, kind",
  );
  job = ws.rows.find((r) => r.kind === "job")!.id;
  privat = ws.rows.find((r) => r.kind === "privat")!.id;
  jobConn = (await db.query<{ id: string }>(
    "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'arbeitgeber', 'firma', 'token', 'ref-job') RETURNING id",
    [job])).rows[0].id;
  jobRoom = (await db.query<{ id: string }>(
    "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Projekt Job', 'job-projekt') RETURNING id", [job])).rows[0].id;
});

after(async () => {
  await db.close();
});

test("Verbindung wechselt nicht den Workspace", async () => {
  await assert.rejects(
    db.query("UPDATE github_connection SET workspace_id = $1 WHERE id = $2", [privat, jobConn]),
    /unveränderlich/,
  );
});

test("Raum wechselt nicht den Workspace", async () => {
  await assert.rejects(
    db.query("UPDATE room SET workspace_id = $1 WHERE id = $2", [privat, jobRoom]),
    /unveränderlich/,
  );
});

test("Gleiches Repo darf nicht in zwei Workspaces hängen", async () => {
  await db.query(
    "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo, repo_id) VALUES ($1, $2, $3, 'firma', 'api', 4242)",
    [job, jobRoom, jobConn],
  );
  const privRoom = (await db.query<{ id: string }>(
    "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Privat', 'privat') RETURNING id", [privat])).rows[0].id;
  const privConn = (await db.query<{ id: string }>(
    "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'privat', 'privat', 'token', 'ref-privat') RETURNING id",
    [privat])).rows[0].id;
  await assert.rejects(
    db.query(
      "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo, repo_id) VALUES ($1, $2, $3, 'privat', 'api-kopie', 4242)",
      [privat, privRoom, privConn],
    ),
    /unique/i,
  );
});

test("Ohne repo_id bleibt eine Quelle erlaubt (ganze Organisation)", async () => {
  await db.query(
    "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo) VALUES ($1, $2, $3, 'firma', NULL)",
    [job, jobRoom, jobConn],
  );
});
