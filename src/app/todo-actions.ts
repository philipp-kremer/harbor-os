"use server";
// Server Actions der Aufgabenliste (#63). Ohne DATABASE_URL antworten sie mit `speicher`, dann arbeitet die Seite im Speicher.
import { createPool } from "../db/client.ts";
import { todoAbhaken, todoHinzufuegen, todoStreichen, type Ergebnis } from "../db/todo-aktionen.ts";
import type { Todo } from "../domain/todo.ts";
import type { Readable } from "../db/ereignisse.ts";

export type Antwort<T> = Ergebnis<T> | { ok: "speicher" };

async function mitDb<T>(fn: (db: Readable) => Promise<Ergebnis<T>>): Promise<Antwort<T>> {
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

export async function hinzufuegen(workspace: string, text: string): Promise<Antwort<Todo>> {
  return mitDb((db) => todoHinzufuegen(db, workspace, text));
}
export async function abhaken(workspace: string, id: string): Promise<Antwort<true>> {
  return mitDb((db) => todoAbhaken(db, workspace, id));
}
export async function streichen(workspace: string, id: string): Promise<Antwort<true>> {
  return mitDb((db) => todoStreichen(db, workspace, id));
}
