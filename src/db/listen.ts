// Listen der Startseite (#63): nur lesen, aus action_log. Keine neuen Schreibwege.
import { SCHRITTE } from "../domain/schritte.ts";
import type { Handzeichen } from "../domain/freigabe-karte.ts";
import type { EreignisZeile } from "../domain/ereignisse.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";
import { letzteEreignisse, type Readable } from "./ereignisse.ts";

export const ereignisseFuer = letzteEreignisse;

// Gesperrte Schreib-, Sende- und Löschaktionen. Es gibt noch keinen Zustand "wartet" in action_log, darum nur diese.
export async function freigabenFuer(db: Readable, workspace: WorkspaceKind, limit = 50): Promise<Handzeichen[]> {
  const { rows } = await db.query(
    `SELECT a.id, w.kind AS workspace, a.agent, a.action_kind AS "actionKind", a.task_type AS beschreibung
       FROM action_log a JOIN workspace w ON w.id = a.workspace_id
      WHERE w.kind = $1 AND a.action_kind <> 'lesen' AND a.outcome = 'gesperrt'
      ORDER BY a.occurred_at DESC, a.id
      LIMIT $2`,
    [workspace, limit],
  );
  return rows as Handzeichen[];
}

// Ereignisse der fünf Schritte, Eingabe für schrittLinie.
export async function schrittenFuer(db: Readable, workspace: WorkspaceKind, limit = 500): Promise<EreignisZeile[]> {
  const { rows } = await db.query(
    `SELECT a.id, a.occurred_at, w.kind AS workspace, a.agent, a.task_type, a.model, a.cost_units, a.outcome
       FROM action_log a JOIN workspace w ON w.id = a.workspace_id
      WHERE w.kind = $1 AND a.task_type = ANY($2)
      ORDER BY a.occurred_at DESC, a.id
      LIMIT $3`,
    [workspace, [...SCHRITTE], limit],
  );
  return rows as EreignisZeile[];
}
