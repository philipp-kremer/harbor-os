// Aktionslog schreiben (#3). Nur Metadaten, nie Texte oder Journal-Inhalte.
import { decide, type ActionKind, type Stufe } from "../domain/freigabe.ts";

export type Outcome = "ausgefuehrt" | "abgelehnt" | "gesperrt" | "fehlgeschlagen";

export type ActionEntry = {
  readonly workspace_id: string;
  readonly agent: string;
  readonly model: string;
  readonly task_type: string;
  readonly action_kind: ActionKind;
  readonly outcome: Outcome;
  readonly cost_units?: number;
};

// PGlite und pg.Pool passen beide.
export type Queryable = { query(sql: string, params: unknown[]): Promise<unknown> };

// Gesperrte Aktion: nichts wird ausgeführt, der Eintrag bekommt outcome "gesperrt".
export async function recordAction(db: Queryable, entry: ActionEntry): Promise<{ level: Stufe; outcome: Outcome }> {
  if (!entry.workspace_id) throw new Error("workspace_id fehlt");
  const level = decide(entry.action_kind);
  const outcome = level === "gesperrt" ? "gesperrt" : entry.outcome;
  await db.query(
    `INSERT INTO action_log (workspace_id, agent, model, task_type, action_kind, level, outcome, cost_units)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [entry.workspace_id, entry.agent, entry.model, entry.task_type, entry.action_kind, level, outcome, entry.cost_units ?? 0],
  );
  return { level, outcome };
}
