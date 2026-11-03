import type { WorkspaceKind } from "./workspace.ts";

// Reine Funktionen auf einer Liste im Speicher, id ist die uuid aus der Datenbank (#63). Die Speicherung steht in src/db/todos.ts.
// Jede Funktion arbeitet nur im übergebenen Workspace (Isolationsregel, #2).
export type Todo = { readonly id: string; readonly workspace: WorkspaceKind; readonly text: string; readonly done: boolean };

export const PLAN_LIMIT = 5;

// Leere Eingaben ändern nichts. Die Liste wird nie verändert, sondern neu zurückgegeben.
export function addTodo(list: readonly Todo[], workspace: WorkspaceKind, text: string, id: string): Todo[] {
  const clean = text.trim();
  return clean ? [...list, { id, workspace, text: clean, done: false }] : [...list];
}

export function toggleTodo(list: readonly Todo[], workspace: WorkspaceKind, id: string): Todo[] {
  return list.map((t) => (t.workspace === workspace && t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTodo(list: readonly Todo[], workspace: WorkspaceKind, id: string): Todo[] {
  return list.filter((t) => !(t.workspace === workspace && t.id === id));
}

export function todosFor(list: readonly Todo[], workspace: WorkspaceKind): Todo[] {
  return list.filter((t) => t.workspace === workspace);
}

// Die ersten `limit` offenen Aufgaben sind der Plan, der Rest wartet. Nichts wird erledigt oder gelöscht.
export function planToday(list: readonly Todo[], workspace: WorkspaceKind, limit = PLAN_LIMIT) {
  const open = todosFor(list, workspace).filter((t) => !t.done);
  return { plan: open.slice(0, limit), rest: open.slice(limit) };
}
