// Postgres-Verbindung (#1). Zugangsdaten nur aus DATABASE_URL, nie fest eingetragen.
import pg from "pg";

export function createPool(): pg.Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL fehlt. Setze die Umgebungsvariable, z. B. postgres://user:pass@host:5432/dbname.");
  }
  return new pg.Pool({ connectionString });
}
