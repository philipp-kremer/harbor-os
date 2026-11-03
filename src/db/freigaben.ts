// Wartende Freigaben (#33). Jede Abfrage ist parametrisiert und filtert hart auf workspace_id.
// Nichts wird ausgeführt: bestaetigen setzt nur den Zustand, und nur wenn die Bestätigung von der Oberfläche kommt.
import { decide, type ActionKind } from "../domain/freigabe.ts";
import type { Handzeichen } from "../domain/freigabe-karte.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";
import type { Readable } from "./ereignisse.ts";

const WS = "(SELECT id FROM workspace WHERE kind = $1)";

// Die Stufe kommt allein aus decide (#3). Lesen ist frei und braucht keine Freigabe, null.
export async function anlegen(db: Readable, workspace: WorkspaceKind, agent: string, aktion: ActionKind, ziel: string): Promise<string | null> {
  const stufe = decide(aktion);
  if (stufe === "frei") return null;
  const { rows } = await db.query(
    `INSERT INTO freigabe (workspace_id, agent, aktion, ziel, stufe) SELECT id, $2, $3, $4, $5 FROM workspace WHERE kind = $1 RETURNING id`,
    [workspace, agent, aktion, ziel, stufe],
  );
  return (rows[0] as { id: string } | undefined)?.id ?? null;
}

// Wartende Freigaben als Handzeichen für die Karten, älteste zuerst.
export async function wartendeFuer(db: Readable, workspace: WorkspaceKind, limit = 50): Promise<Handzeichen[]> {
  const { rows } = await db.query(
    `SELECT f.id, w.kind AS workspace, f.agent, f.aktion AS "actionKind", f.ziel AS beschreibung
       FROM freigabe f JOIN workspace w ON w.id = f.workspace_id
      WHERE w.kind = $1 AND f.zustand = 'wartet' ORDER BY f.angelegt_am, f.id LIMIT $2`,
    [workspace, limit],
  );
  return rows as Handzeichen[];
}

// Nur die Oberfläche bestätigt, der Typ lässt keinen anderen Wert zu. Gesperrte Aktionen und fremde ids ändern nichts, false.
export async function bestaetigen(db: Readable, workspace: WorkspaceKind, id: string, quelle: "oberflaeche"): Promise<boolean> {
  const { rows } = await db.query(
    `UPDATE freigabe SET zustand = 'bestaetigt', bestaetigt_durch = $3
      WHERE id = $2 AND workspace_id = ${WS} AND zustand = 'wartet' AND stufe = 'bestaetigen' RETURNING id`,
    [workspace, id, quelle],
  );
  return rows.length > 0;
}

export async function verwerfen(db: Readable, workspace: WorkspaceKind, id: string): Promise<boolean> {
  const { rows } = await db.query(
    `UPDATE freigabe SET zustand = 'verworfen' WHERE id = $2 AND workspace_id = ${WS} AND zustand = 'wartet' AND stufe = 'bestaetigen' RETURNING id`,
    [workspace, id],
  );
  return rows.length > 0;
}
