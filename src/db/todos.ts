// To-dos je Workspace (#63). Jede Abfrage ist parametrisiert und filtert hart auf workspace_id.
import type { WorkspaceKind } from "../domain/workspace.ts";
import type { Readable } from "./ereignisse.ts";

export type TodoZeile = { readonly id: string; readonly text: string; readonly erledigt: boolean; readonly angelegt_am: Date };

const WS = "(SELECT id FROM workspace WHERE kind = $1)";

export async function listeFuer(db: Readable, workspace: WorkspaceKind): Promise<TodoZeile[]> {
  const { rows } = await db.query(
    `SELECT id, text, erledigt, angelegt_am FROM todo WHERE workspace_id = ${WS} ORDER BY angelegt_am, id`,
    [workspace],
  );
  return rows as TodoZeile[];
}

// Leerer Text legt nichts an, null.
export async function anlegen(db: Readable, workspace: WorkspaceKind, text: string): Promise<TodoZeile | null> {
  const clean = text.trim();
  if (!clean) return null;
  const { rows } = await db.query(
    `INSERT INTO todo (workspace_id, text) SELECT id, $2 FROM workspace WHERE kind = $1 RETURNING id, text, erledigt, angelegt_am`,
    [workspace, clean],
  );
  return (rows[0] as TodoZeile | undefined) ?? null;
}

// true, wenn die Aufgabe im Workspace existierte. Eine fremde id ändert nichts.
export async function abhaken(db: Readable, workspace: WorkspaceKind, id: string): Promise<boolean> {
  const { rows } = await db.query(`UPDATE todo SET erledigt = NOT erledigt WHERE id = $2 AND workspace_id = ${WS} RETURNING id`, [workspace, id]);
  return rows.length > 0;
}

export async function streichen(db: Readable, workspace: WorkspaceKind, id: string): Promise<boolean> {
  const { rows } = await db.query(`DELETE FROM todo WHERE id = $2 AND workspace_id = ${WS} RETURNING id`, [workspace, id]);
  return rows.length > 0;
}
