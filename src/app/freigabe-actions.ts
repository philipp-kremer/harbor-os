"use server";
// Server Actions der Freigabe-Karten (#33). Sie setzen nur den Zustand, ausgeführt wird nichts.
// Ohne DATABASE_URL antworten sie mit `speicher`, dann gibt es auch keine Karten aus der Datenbank.
import { createPool } from "../db/client.ts";
import { freigabeBestaetigen, freigabeVerwerfen, type Ergebnis } from "../db/freigabe-aktionen.ts";
import type { Readable } from "../db/ereignisse.ts";

export type Antwort = Ergebnis | { ok: "speicher" };

async function mitDb(fn: (db: Readable) => Promise<Ergebnis>): Promise<Antwort> {
  if (!process.env.DATABASE_URL) return { ok: "speicher" };
  const pool = createPool();
  try {
    return await fn(pool);
  } catch {
    return { ok: false, fehler: "Datenbank nicht erreichbar." };
  } finally {
    await pool.end();
  }
}

export async function freigeben(workspace: string, id: string): Promise<Antwort> {
  return mitDb((db) => freigabeBestaetigen(db, workspace, id));
}
export async function ablehnen(workspace: string, id: string): Promise<Antwort> {
  return mitDb((db) => freigabeVerwerfen(db, workspace, id));
}
