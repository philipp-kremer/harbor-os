// Journal (#46). Nur Zahlen für die Wochenreflexion, der Text kommt hier nie vor.
import type { WorkspaceKind } from "./workspace.ts";

export const STIMMUNGEN = [1, 2, 3, 4, 5] as const;

// Das Journal gibt es nur im Privat-Workspace.
export const journalSichtbar = (workspace: WorkspaceKind): boolean => workspace === "privat";

// Durchschnitt der Stimmung auf eine Stelle, ohne Einträge null. Ungültige Werte zählen nicht.
export function stimmungSchnitt(werte: readonly number[]): number | null {
  const ok = werte.filter((w) => Number.isInteger(w) && w >= 1 && w <= 5);
  if (ok.length === 0) return null;
  return Math.round((ok.reduce((a, b) => a + b, 0) / ok.length) * 10) / 10;
}
