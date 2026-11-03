// Migrationsrunner (#1): führt db/migrations/NNNN_*.sql der Reihe nach aus, jede einmal.
// Angewendete Dateien stehen in schema_migrations. Aufruf: npm run db:migrate
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Passt zu PGlite und (über kleinen Adapter) zu pg.
export interface Db {
  exec(sql: string): Promise<unknown>;
  query(sql: string): Promise<{ rows: { name: string }[] }>;
}

const DIR = fileURLToPath(new URL("../../db/migrations/", import.meta.url));

export async function migrate(db: Db, dir = DIR): Promise<string[]> {
  await db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
  const done = new Set((await db.query("SELECT name FROM schema_migrations")).rows.map((r) => r.name));
  const files = readdirSync(dir).filter((f) => /^\d+.*\.sql$/.test(f)).sort();
  const applied: string[] = [];
  for (const name of files) {
    if (done.has(name)) continue;
    const sql = readFileSync(dir + name, "utf8");
    const mark = `INSERT INTO schema_migrations (name) VALUES ('${name.replaceAll("'", "''")}');`;
    try {
      await db.exec(`BEGIN;\n${sql}\n${mark}\nCOMMIT;`);
    } catch (err) {
      await db.exec("ROLLBACK").catch(() => {});
      throw new Error(`Migration ${name} fehlgeschlagen: ${(err as Error).message}`);
    }
    applied.push(name);
  }
  return applied;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { createPool } = await import("./client.ts");
  const pool = createPool();
  try {
    const applied = await migrate({
      exec: (sql) => pool.query(sql),
      query: (sql) => pool.query(sql),
    });
    console.log(applied.length ? `Angewendet: ${applied.join(", ")}` : "Nichts zu tun.");
  } finally {
    await pool.end();
  }
}
