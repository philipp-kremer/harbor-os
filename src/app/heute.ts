import type { WorkspaceKind } from "../domain/workspace.ts";

export const WORKSPACE_LABELS: Record<WorkspaceKind, string> = {
  job: "Job",
  selbststaendig: "Selbstständigkeit",
  privat: "Privat",
};

export type Todo = { readonly id: number; readonly workspace: WorkspaceKind; readonly text: string; readonly done: boolean };

export function greeting(hour: number): string {
  if (hour < 11) return "Guten Morgen.";
  if (hour < 18) return "Guten Tag.";
  return "Guten Abend.";
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
}

// Leere Eingaben ändern nichts. Die Liste wird nie verändert, sondern neu zurückgegeben.
export function addTodo(list: readonly Todo[], workspace: WorkspaceKind, text: string, id: number): Todo[] {
  const clean = text.trim();
  return clean ? [...list, { id, workspace, text: clean, done: false }] : [...list];
}

export function toggleTodo(list: readonly Todo[], id: number): Todo[] {
  return list.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(list: readonly Todo[], id: number): Todo[] {
  return list.filter((t) => t.id !== id);
}

// Aufgaben bleiben im eigenen Workspace (Isolationsregel, #2).
export function todosFor(list: readonly Todo[], workspace: WorkspaceKind): Todo[] {
  return list.filter((t) => t.workspace === workspace);
}

export function openCount(list: readonly Todo[]): number {
  return list.filter((t) => !t.done).length;
}
