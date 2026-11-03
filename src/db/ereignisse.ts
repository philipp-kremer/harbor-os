// Ereignisstrom lesen (#31). Nur SELECT, nie schreiben. Nur Metadaten-Spalten, keine Inhalte.
import { EREIGNIS_LIMIT, type EreignisZeile } from "../domain/ereignisse.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";

// Wie Queryable in action-log.ts, aber mit Zeilen im Ergebnis. PGlite und pg.Pool passen beide.
export type Readable = { query(sql: string, params: unknown[]): Promise<{ rows: unknown[] }> };

export async function letzteEreignisse(db: Readable, workspace: WorkspaceKind, limit = EREIGNIS_LIMIT): Promise<EreignisZeile[]> {
  const { rows } = await db.query(
    `SELECT a.id, a.occurred_at, w.kind AS workspace, a.agent, a.task_type, a.model, a.cost_units, a.outcome
       FROM action_log a JOIN workspace w ON w.id = a.workspace_id
      WHERE w.kind = $1
      ORDER BY a.occurred_at DESC, a.id
      LIMIT $2`,
    [workspace, limit],
  );
  return rows as EreignisZeile[];
}
