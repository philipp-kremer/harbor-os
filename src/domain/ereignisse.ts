import type { WorkspaceKind } from "./workspace.ts";

// Ereignisstrom (#31): Lesesicht auf action_log. Nur Tabellenfelder, nie Texte oder Journal-Inhalte.
export type EreignisZeile = {
  readonly id: string;
  readonly occurred_at: Date;
  readonly workspace: WorkspaceKind;
  readonly agent: string;
  readonly task_type: string;
  readonly model: string;
  readonly cost_units: number;
  readonly outcome: "ausgefuehrt" | "abgelehnt" | "gesperrt" | "fehlgeschlagen";
};

export type Anzeigezeile = {
  readonly id: string;
  readonly zeit: string;
  readonly workspace: WorkspaceKind;
  readonly agent: string;
  readonly schritt: string;
  readonly modell: string;
  readonly kosten: string;
  readonly ergebnis: string;
};

export const EREIGNIS_LIMIT = 50;

const ERGEBNIS = { ausgefuehrt: "ausgeführt", abgelehnt: "abgelehnt", gesperrt: "gesperrt", fehlgeschlagen: "fehlgeschlagen" } as const;

// Feste Zeitzone, damit Server und Browser dieselbe Zeit zeigen.
const ZEIT = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });

export function formatEreignis(z: EreignisZeile): Anzeigezeile {
  return {
    id: z.id,
    zeit: ZEIT.format(z.occurred_at).replace(", ", " "),
    workspace: z.workspace,
    agent: z.agent,
    schritt: z.task_type,
    modell: z.model,
    kosten: `${z.cost_units} ${z.cost_units === 1 ? "Einheit" : "Einheiten"}`,
    ergebnis: ERGEBNIS[z.outcome],
  };
}

// Harter Filter auf den Workspace (Isolationsregel, #2), neueste zuerst. Die Liste wird nicht verändert.
export function ereignisseFor(zeilen: readonly EreignisZeile[], workspace: WorkspaceKind, limit = EREIGNIS_LIMIT): EreignisZeile[] {
  return zeilen
    .filter((z) => z.workspace === workspace)
    .sort((a, b) => b.occurred_at.getTime() - a.occurred_at.getTime())
    .slice(0, limit);
}
