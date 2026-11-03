// Eingabeprüfung und Schreibwege der To-do-Knöpfe (#63). Die Server Actions in src/app/todo-actions.ts rufen nur diese Funktionen.
// Der Workspace kommt von der Seite, wird aber nie ungeprüft übernommen: nur bekannte Werte, nur eigene Zeilen.
import { WORKSPACE_KINDS, type WorkspaceKind } from "../domain/workspace.ts";
import type { Todo } from "../domain/todo.ts";
import type { Readable } from "./ereignisse.ts";
import { abhaken, anlegen, streichen } from "./todos.ts";

export const TEXT_MAX = 200; // wie CHECK in Migration 0006
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type Ergebnis<T> = { ok: true; wert: T } | { ok: false; fehler: string };

const workspaceOk = (w: unknown): w is WorkspaceKind => typeof w === "string" && (WORKSPACE_KINDS as readonly string[]).includes(w);

export async function todoHinzufuegen(db: Readable, workspace: unknown, text: unknown): Promise<Ergebnis<Todo>> {
  if (!workspaceOk(workspace)) return { ok: false, fehler: "Unbekannter Workspace." };
  const clean = typeof text === "string" ? text.trim() : "";
  if (!clean) return { ok: false, fehler: "Die Aufgabe ist leer." };
  if (clean.length > TEXT_MAX) return { ok: false, fehler: `Die Aufgabe ist zu lang (höchstens ${TEXT_MAX} Zeichen).` };
  const z = await anlegen(db, workspace, clean);
  return z ? { ok: true, wert: { id: z.id, workspace, text: z.text, done: z.erledigt } } : { ok: false, fehler: "Nicht gespeichert." };
}

async function aendern(db: Readable, workspace: unknown, id: unknown, fn: typeof abhaken): Promise<Ergebnis<true>> {
  if (!workspaceOk(workspace)) return { ok: false, fehler: "Unbekannter Workspace." };
  if (typeof id !== "string" || !UUID.test(id)) return { ok: false, fehler: "Ungültige Aufgabe." };
  return (await fn(db, workspace, id)) ? { ok: true, wert: true } : { ok: false, fehler: "Aufgabe nicht gefunden." };
}

export const todoAbhaken = (db: Readable, workspace: unknown, id: unknown) => aendern(db, workspace, id, abhaken);
export const todoStreichen = (db: Readable, workspace: unknown, id: unknown) => aendern(db, workspace, id, streichen);
