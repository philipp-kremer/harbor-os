import { decide, type ActionKind } from "./freigabe.ts";
import type { WorkspaceKind } from "./workspace.ts";

// Freigabe-Karten (#33): Agenten heben die Hand für Schreibaktionen. Die Stufe kommt allein aus decide (#3).
export type Handzeichen = {
  readonly id: string;
  readonly workspace: WorkspaceKind;
  readonly agent: string;
  readonly actionKind: ActionKind;
  readonly beschreibung: string;
};

export type Knopf = "freigeben" | "ablehnen";

export type Karte = {
  readonly id: string;
  readonly agent: string;
  readonly beschreibung: string;
  readonly actionKind: ActionKind;
  // "wartet": der Nutzer entscheidet. "gesperrt": nur Anzeige, nie ein Knopf (Senden, Löschen).
  readonly zustand: "wartet" | "gesperrt";
  readonly knoepfe: readonly Knopf[];
};

// Harter Filter auf den Workspace (#2). Lesen ist frei und braucht keine Karte.
export function freigabeKarten(zeichen: readonly Handzeichen[], workspace: WorkspaceKind): Karte[] {
  return zeichen.flatMap((h): Karte[] => {
    if (h.workspace !== workspace) return [];
    const stufe = decide(h.actionKind);
    if (stufe === "frei") return [];
    const { id, agent, beschreibung, actionKind } = h;
    return [{ id, agent, beschreibung, actionKind, zustand: stufe === "gesperrt" ? "gesperrt" : "wartet", knoepfe: stufe === "gesperrt" ? [] : ["freigeben", "ablehnen"] }];
  });
}
