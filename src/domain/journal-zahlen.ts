// Zahlen für die Wochenreflexion (#46). Nur Stimmung, nie der Text (Q3, Q4). Reine Funktionen, Woche beginnt Montag (UTC).
import type { Trend } from "./wochenreview.ts";
import type { WorkspaceKind } from "./workspace.ts";

export type StimmungsEintrag = { readonly workspace: WorkspaceKind; readonly datum: Date; readonly stimmung: number | null };

export const STIMMUNG_TOLERANZ = 0.3;
const WOCHE = 7 * 86_400_000;

// Durchschnitt der Stimmung des Workspaces in [wochenStart, wochenStart + 7 Tage). Ohne Stimmung in der Woche: null.
export function stimmungsDurchschnitt(eintraege: readonly StimmungsEintrag[], workspace: WorkspaceKind, wochenStart: Date): number | null {
  const von = wochenStart.getTime();
  const werte = eintraege.filter((e) => e.workspace === workspace && e.stimmung !== null && e.datum.getTime() >= von && e.datum.getTime() < von + WOCHE);
  return werte.length === 0 ? null : werte.reduce((s, e) => s + e.stimmung!, 0) / werte.length;
}

// Vergleicht die letzten zwei Wochen mit Stimmung (alt nach neu, leere Wochen zählen nicht). Unterschied bis 0,3 gilt als gleich.
export function stimmungsTrend(durchschnitte: readonly (number | null)[]): Trend {
  const w = durchschnitte.filter((d): d is number => d !== null);
  if (w.length < 2) return "gleich";
  const diff = w[w.length - 1]! - w[w.length - 2]!;
  return diff > STIMMUNG_TOLERANZ ? "steigend" : diff < -STIMMUNG_TOLERANZ ? "fallend" : "gleich";
}
