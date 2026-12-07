// Status der Anbindungen (#6, #8, #58). Reine Funktion: bekommt Zustände, liest nichts.
import type { WorkspaceKind } from "./workspace.ts";

export type QuelleId = "google" | "github" | "apple-health" | "hevy" | "strava" | "wetter" | "arbeitskalender";
export type Status = "nicht verbunden" | "wartet auf Token" | "wartet auf Erlaubnis" | "wartet auf Erlaubnis des Arbeitgebers" | "verbunden";
export type Zustand = { token?: boolean; erlaubnis?: boolean };
export type Zustaende = Partial<Record<QuelleId, Zustand>>;
export type Anbindung = { id: QuelleId; name: string; workspaces: readonly WorkspaceKind[]; status: Status; fehlt: string };

type Quelle = { id: QuelleId; name: string; workspaces: readonly WorkspaceKind[]; token?: string; erlaubnis?: string };

const QUELLEN: readonly Quelle[] = [
  { id: "google", name: "Google (Gmail, Kalender)", workspaces: ["selbststaendig", "privat"], token: "Google-Zugang (OAuth) auf dem Server einrichten.", erlaubnis: "Lesezugriff auf Gmail und Kalender in Google bestätigen." },
  { id: "github", name: "GitHub", workspaces: ["job", "selbststaendig", "privat"], token: "GitHub-Token je Workspace auf dem Server ablegen." },
  { id: "apple-health", name: "Apple Health", workspaces: ["privat"], erlaubnis: "Export aus Health auf dem iPhone freigeben. Gesundheitsdaten bleiben verschlüsselt im Privatbereich." },
  { id: "hevy", name: "Hevy", workspaces: ["privat"], token: "Hevy-API-Schlüssel auf dem Server ablegen." },
  { id: "strava", name: "Strava", workspaces: ["privat"], token: "Strava-Zugang (OAuth) auf dem Server einrichten.", erlaubnis: "Lesezugriff auf Aktivitäten in Strava bestätigen." },
  { id: "wetter", name: "Wetter", workspaces: ["privat"], erlaubnis: "Standort nur auf Wunsch freigeben, sonst gilt der Standardort." },
  { id: "arbeitskalender", name: "Arbeitskalender", workspaces: ["job"] },
];

const ARBEITGEBER: Pick<Anbindung, "status" | "fehlt"> = {
  status: "wartet auf Erlaubnis des Arbeitgebers",
  fehlt: "Der Arbeitgeber muss externe KI-Dienste erst erlauben. Bis dahin nur manueller Export.",
};

// Nichts gegeben: "nicht verbunden". Sonst gilt die erste fehlende Voraussetzung (Token vor Erlaubnis).
// Der Arbeitskalender bleibt immer bei der Erlaubnis des Arbeitgebers (Grill-Runde 2).
export function anbindungen(zustaende: Zustaende): Anbindung[] {
  return QUELLEN.map(({ id, name, workspaces, token, erlaubnis }): Anbindung => {
    const z = zustaende[id] ?? {};
    const basis = { id, name, workspaces };
    if (id === "arbeitskalender") return { ...basis, ...ARBEITGEBER };
    const fehltToken = !!token && !z.token;
    const fehltErlaubnis = !!erlaubnis && !z.erlaubnis;
    if (!fehltToken && !fehltErlaubnis) return { ...basis, status: "verbunden", fehlt: "Nichts fehlt." };
    const nichts = fehltToken === !!token && fehltErlaubnis === !!erlaubnis;
    return {
      ...basis,
      status: nichts ? "nicht verbunden" : fehltToken ? "wartet auf Token" : "wartet auf Erlaubnis",
      fehlt: (fehltToken ? token : erlaubnis) as string,
    };
  });
}
