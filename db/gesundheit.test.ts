import { test } from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { migrate } from "../src/db/migrate.ts";
import { speichereMessungen } from "../src/db/gesundheit.ts";

const PASS = "test-passphrase-123";
const messung = { typ: "puls", start: new Date("2026-11-03T08:00:00Z"), wert: 4242, einheit: "bpm" } as const;

async function setup() {
  const db = new PGlite();
  await migrate(db);
  for (const [kind, name] of [["job", "Job"], ["privat", "Privat"]]) await db.query("INSERT INTO workspace (kind, name) VALUES ($1, $2)", [kind, name]);
  return db;
}

test("Wert steht nur verschlüsselt in der Zeile, im Workspace privat", async () => {
  const db = await setup();
  assert.equal(await speichereMessungen(db, [messung, { ...messung, typ: "schritte" }], PASS), 2);
  const rows = (await db.query<{ typ: string; kind: string; wert_verschluesselt: Uint8Array }>("SELECT g.typ, w.kind, g.wert_verschluesselt FROM gesundheit_messung g JOIN workspace w ON w.id = g.workspace_id ORDER BY typ")).rows;
  assert.deepEqual(rows.map((r) => [r.typ, r.kind]), [["puls", "privat"], ["schritte", "privat"]]);
  assert.ok(!Buffer.from(rows[0]!.wert_verschluesselt).includes(Buffer.from("4242")));
  await db.close();
});

test("ohne Passphrase nichts gespeichert, unbekannter Typ und Job-Workspace abgelehnt", async () => {
  const db = await setup();
  await assert.rejects(speichereMessungen(db, [messung]), /Passphrase fehlt/);
  await assert.rejects(speichereMessungen(db, [{ ...messung, typ: "gewicht" as never }], PASS));
  await assert.rejects(db.query("INSERT INTO gesundheit_messung (workspace_id, kind, typ, zeit, wert_verschluesselt) SELECT id, kind, 'puls', now(), '\\x00' FROM workspace WHERE kind = 'job'"), /gesundheit_nur_privat/);
  assert.equal((await db.query("SELECT 1 FROM gesundheit_messung")).rows.length, 0);
  await db.close();
});
