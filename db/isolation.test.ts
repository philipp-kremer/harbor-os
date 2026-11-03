// Isolation im Schema (#2): ein Raum und seine Quellen dürfen nur auf Verbindungen
// desselben Workspaces zeigen. Geprüft gegen echtes Postgres-SQL (PGlite, ohne Server).
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

let db: PGlite;
let job: string, privat: string;
let jobRoom: string, privRoom: string;
let jobConn: string, privConn: string;

before(async () => {
  db = new PGlite();
  await db.exec(readFileSync(new URL("./migrations/0001_init.sql", import.meta.url), "utf8"));
  const ws = await db.query<{ id: string; kind: string }>(
    "INSERT INTO workspace (kind, name) VALUES ('job', 'Job'), ('privat', 'Privat') RETURNING id, kind",
  );
  job = ws.rows.find((r) => r.kind === "job")!.id;
  privat = ws.rows.find((r) => r.kind === "privat")!.id;
  jobConn = (await db.query<{ id: string }>(
    "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'arbeitgeber', 'firma', 'token', 'ref-job') RETURNING id",
    [job])).rows[0].id;
  privConn = (await db.query<{ id: string }>(
    "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'privat', 'privat', 'token', 'ref-privat') RETURNING id",
    [privat])).rows[0].id;
  jobRoom = (await db.query<{ id: string }>(
    "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Projekt Job', 'job-projekt') RETURNING id", [job])).rows[0].id;
  privRoom = (await db.query<{ id: string }>(
    "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Privat', 'privat') RETURNING id", [privat])).rows[0].id;
});

after(async () => {
  await db.close();
});

test("Quelle darf nur eine Verbindung des eigenen Workspaces nutzen", async () => {
  await db.query(
    "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo) VALUES ($1, $2, $3, 'firma', 'api')",
    [job, jobRoom, jobConn],
  );
  await assert.rejects(
    db.query(
      "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo) VALUES ($1, $2, $3, 'privat', 'notiz')",
      [job, jobRoom, privConn],
    ),
    /foreign key/i,
  );
});

test("Ein Raum darf nicht an den Raum eines anderen Workspaces zeigen", async () => {
  await assert.rejects(
    db.query(
      "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo) VALUES ($1, $2, $3, 'privat', 'x')",
      [privat, jobRoom, privConn],
    ),
    /foreign key/i,
  );
});

test("Ein Repo gehört je Workspace höchstens einem Raum", async () => {
  await assert.rejects(
    db.query(
      "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo) VALUES ($1, $2, $3, 'firma', 'api')",
      [job, jobRoom, jobConn],
    ),
    /unique/i,
  );
});

test("Ein Submodul-Eltern muss im selben Workspace liegen", async () => {
  const parent = (await db.query<{ id: string }>(
    "SELECT id FROM room_source WHERE workspace_id = $1 LIMIT 1", [job])).rows[0].id;
  await assert.rejects(
    db.query(
      "INSERT INTO room_source (workspace_id, room_id, connection_id, owner, repo, parent_source_id) VALUES ($1, $2, $3, 'privat', 'sub', $4)",
      [privat, privRoom, privConn, parent],
    ),
    /foreign key/i,
  );
});

test("Der Workspace-Typ ist auf drei Werte begrenzt", async () => {
  await assert.rejects(
    db.query("INSERT INTO workspace (kind, name) VALUES ('fremd', 'x')"),
    /invalid input value|enum/i,
  );
});
