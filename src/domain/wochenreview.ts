// Wochenreview (#15). Nur Zahlen (Q3): kein Sprachmodell, keine Deutung. Reine Funktionen, Tage in UTC, Woche beginnt Montag.
// shortcut: Eingabe ist eine Liste, die Datenbank folgt in einem eigenen Schritt.
import type { WorkspaceKind } from "./workspace.ts";

export type Eintrag = {
  readonly workspace: WorkspaceKind;
  readonly datum: Date;
  readonly typ: "erledigt" | "offen" | "frist_gehalten";
  readonly issue?: number;
};
export type Wochenzahlen = { readonly erledigt: number; readonly offen: number; readonly fristenGehalten: number; readonly anteilErledigtProzent: number };
export type Trend = "steigend" | "gleich" | "fallend";

export const TOLERANZ_PUNKTE = 5;
const TAG = 86_400_000;

// Montag 00:00 UTC der Woche, in der `d` liegt.
export const montag = (d: Date): Date => {
  const tag = (d.getUTCDay() + 6) % 7;
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - tag));
};

// Zählt Einträge des Workspaces in [wochenStart, wochenStart + 7 Tage). Anteil = erledigt / (erledigt + offen), bei 0 Einträgen 0.
export function wochenZahlen(eintraege: readonly Eintrag[], workspace: WorkspaceKind, wochenStart: Date): Wochenzahlen {
  const von = wochenStart.getTime();
  const z = { erledigt: 0, offen: 0, frist_gehalten: 0 };
  for (const e of eintraege) {
    const t = e.datum.getTime();
    if (e.workspace === workspace && t >= von && t < von + 7 * TAG) z[e.typ]++;
  }
  const summe = z.erledigt + z.offen;
  return { erledigt: z.erledigt, offen: z.offen, fristenGehalten: z.frist_gehalten, anteilErledigtProzent: summe === 0 ? 0 : (z.erledigt / summe) * 100 };
}

// Vergleicht die letzte mit der vorletzten Woche (Reihenfolge: alt nach neu). Differenz bis 5 Prozentpunkte zählt als gleich.
export function trend(wochen: readonly Wochenzahlen[]): Trend {
  if (wochen.length < 2) return "gleich";
  const diff = wochen[wochen.length - 1]!.anteilErledigtProzent - wochen[wochen.length - 2]!.anteilErledigtProzent;
  return diff > TOLERANZ_PUNKTE ? "steigend" : diff < -TOLERANZ_PUNKTE ? "fallend" : "gleich";
}
