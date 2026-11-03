// Eingabeprüfung der Knöpfe Freigeben und Ablehnen (#33). Die Server Actions in src/app/freigabe-actions.ts rufen nur diese Funktionen.
// Der Workspace kommt von der Seite, wird aber nie ungeprüft übernommen. Es wird nichts ausgeführt, nur der Zustand ändert sich.
import { WORKSPACE_KINDS } from "../domain/workspace.ts";
import type { Readable } from "./ereignisse.ts";
import { bestaetigen, verwerfen } from "./freigaben.ts";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type Ergebnis = { ok: true } | { ok: false; fehler: string };

async function aendern(db: Readable, workspace: unknown, id: unknown, fn: (w: (typeof WORKSPACE_KINDS)[number], id: string) => Promise<boolean>): Promise<Ergebnis> {
  const w = WORKSPACE_KINDS.find((k) => k === workspace);
  if (!w) return { ok: false, fehler: "Unbekannter Workspace." };
  if (typeof id !== "string" || !UUID.test(id)) return { ok: false, fehler: "Ungültige Freigabe." };
  return (await fn(w, id)) ? { ok: true } : { ok: false, fehler: "Freigabe nicht gefunden oder nicht freigebbar." };
}

export const freigabeBestaetigen = (db: Readable, workspace: unknown, id: unknown) => aendern(db, workspace, id, (w, i) => bestaetigen(db, w, i, "oberflaeche"));
export const freigabeVerwerfen = (db: Readable, workspace: unknown, id: unknown) => aendern(db, workspace, id, (w, i) => verwerfen(db, w, i));
