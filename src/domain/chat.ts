// Chat mit dem Assistenten (#13): eine Claude-Code-Sitzung je Workspace, kein API-Key.
// Dieser Schritt baut nur den Befehl. Gestartet wird nichts.
import { WORKSPACE_KINDS, type WorkspaceKind } from "./workspace.ts";

export const MAX_ZEICHEN = 4000;

export type SitzungsBefehl =
  | { ok: true; datei: string; args: string[]; gekuerzt: boolean }
  | { ok: false; fehler: string };

// Befehl als Programm plus Argumentliste, nie als Shell-Zeile: die Nachricht bleibt ein einzelnes Argument.
export function sitzungsBefehl(workspace: string, nachricht: string): SitzungsBefehl {
  if (!(WORKSPACE_KINDS as readonly string[]).includes(workspace)) return { ok: false, fehler: "Unbekannter Workspace." };
  const text = nachricht.trim();
  if (!text) return { ok: false, fehler: "Die Nachricht ist leer." };
  const gekuerzt = text.length > MAX_ZEICHEN;
  const wert = gekuerzt ? text.slice(0, MAX_ZEICHEN) : text;
  return { ok: true, datei: "scripts/workspace-run.sh", args: [workspace as WorkspaceKind, "claude", "-p", wert], gekuerzt };
}

export const HINWEIS_GEKUERZT = `Die Nachricht war länger als ${MAX_ZEICHEN} Zeichen und wurde abgeschnitten.`;
