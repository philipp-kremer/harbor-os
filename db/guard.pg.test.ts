// Dieselben Sperren wie guard.test.ts, aber gegen einen echten Postgres (#1).
// Läuft nur mit TEST_DATABASE_URL, sonst übersprungen. Alles im eigenen Schema test_<zufall>.
import { describe, test, before, after } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import pg from "pg";

const url = process.env.TEST_DATABASE_URL;
const migrations = ["0001_init.sql", "0002_workspace_guard.sql"];
const schema = `test_${randomBytes(6).toString("hex")}`;

describe("Workspace-Sperren gegen echten Postgres", { skip: !url && "TEST_DATABASE_URL nicht gesetzt" }, () => {
  let db: pg.Client;
  let job: string, privat: string, jobRoom: string, jobConn: string;
  const id = async (sql: string, params: unknown[] = []) => (await db.query(sql, params)).rows[0].id as string;

  before(async () => {
    db = new pg.Client({ connectionString: url });
    await db.connect();
    await db.query(`CREATE SCHEMA ${schema}`);
    await db.query(`SET search_path TO ${schema}`);
    for (const f of migrations) {
      await db.query(readFileSync(new URL(`./migrations/${f}`, import.meta.url), "utf8"));
    }
    job = await id("INSERT INTO workspace (kind, name) VALUES ('job', 'Job') RETURNING id");
    privat = await id("INSERT INTO workspace (kind, name) VALUES ('privat', 'Privat') RETURNING id");
    jobConn = await id(
      "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'arbeitgeber', 'firma', 'token', 'ref-job') RETURNING id",
      [job]);
    jobRoom = await id(
      "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Projekt Job', 'job-projekt') RETURNING id", [job]);
  });

  after(async () => {
    if (!db) return;
    await db.query(`DROP SCHEMA IF EXISTS ${schema} CASCADE`);
    await db.end();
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
    const privRoom = await id(
      "INSERT INTO room (workspace_id, name, slug) VALUES ($1, 'Privat', 'privat') RETURNING id", [privat]);
    const privConn = await id(
      "INSERT INTO github_connection (workspace_id, login, owner, kind, token_ref) VALUES ($1, 'privat', 'privat', 'token', 'ref-privat') RETURNING id",
      [privat]);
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
});
