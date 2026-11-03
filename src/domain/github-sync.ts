import { decide } from "./freigabe.ts";

// GitHub-Abgleich (#8): reine Funktionen, kein Netz, keine Datenbank.
// Zuordnung über die Issue-Nummer. Issues, die nur auf einer Seite stehen, bleiben außen vor.

export type GitIssue = {
  readonly nummer: number;
  readonly titel: string;
  readonly status: "offen" | "geschlossen";
  readonly zyklus: string | null; // Milestone-Name
  readonly tags: readonly string[]; // Labels
  readonly zustaendig: readonly string[]; // GitHub-Assignees
};

export type Feld = "titel" | "status" | "zyklus" | "tags" | "zustaendig";
const FELDER: readonly Feld[] = ["titel", "status", "zyklus", "tags", "zustaendig"];

export type Wert = GitIssue[Feld];
export type Aenderung = { readonly nummer: number; readonly feld: Feld; readonly von: Wert; readonly nach: Wert };
export type Konflikt = { readonly nummer: number; readonly feld: Feld; readonly stand: Wert; readonly lokal: Wert; readonly entfernt: Wert };

// Listen zählen als Menge: Reihenfolge ist egal.
const schluessel = (w: Wert): string => (Array.isArray(w) ? JSON.stringify([...w].sort()) : JSON.stringify(w));
const gleich = (a: Wert, b: Wert) => schluessel(a) === schluessel(b);

export type Abgleich = {
  readonly nachGitHub: Aenderung[]; // nur lokal geändert: als Schreibvorschlag
  readonly nachLokal: Aenderung[]; // nur entfernt geändert: lokal übernehmen
  readonly konflikte: Konflikt[]; // beide geändert: entscheidet der Nutzer, nie automatisch
};

export function abgleich(lokal: readonly GitIssue[], entfernt: readonly GitIssue[], letzterStand: readonly GitIssue[]): Abgleich {
  const l = new Map(lokal.map((i) => [i.nummer, i]));
  const s = new Map(letzterStand.map((i) => [i.nummer, i]));
  const out: Abgleich = { nachGitHub: [], nachLokal: [], konflikte: [] };
  for (const e of entfernt) {
    const lo = l.get(e.nummer);
    const st = s.get(e.nummer);
    if (!lo || !st) continue;
    for (const feld of FELDER) {
      const lokalGeaendert = !gleich(lo[feld], st[feld]);
      const entferntGeaendert = !gleich(e[feld], st[feld]);
      if (lokalGeaendert && entferntGeaendert) {
        if (!gleich(lo[feld], e[feld])) out.konflikte.push({ nummer: e.nummer, feld, stand: st[feld], lokal: lo[feld], entfernt: e[feld] });
      } else if (lokalGeaendert) {
        out.nachGitHub.push({ nummer: e.nummer, feld, von: st[feld], nach: lo[feld] });
      } else if (entferntGeaendert) {
        out.nachLokal.push({ nummer: e.nummer, feld, von: st[feld], nach: e[feld] });
      }
    }
  }
  return out;
}

// Schreibvorschlag: jede Änderung nach GitHub ist erst ein Vorschlag und braucht Bestätigung (#3).
export type Zustand = "wartet" | "bestaetigt" | "ausgefuehrt";
export type Schreibvorschlag = { readonly nummer: number; readonly aenderungen: readonly Aenderung[]; readonly zustand: Zustand };

export function schreibvorschlaege(aenderungen: readonly Aenderung[]): Schreibvorschlag[] {
  const je = new Map<number, Aenderung[]>();
  for (const a of aenderungen) je.set(a.nummer, [...(je.get(a.nummer) ?? []), a]);
  return [...je].map(([nummer, liste]) => ({ nummer, aenderungen: liste, zustand: "wartet" }));
}

export function bestaetigen(v: Schreibvorschlag): Schreibvorschlag {
  return v.zustand === "wartet" ? { ...v, zustand: "bestaetigt" } : v;
}

// Führt nur einen bestätigten Vorschlag aus. Sonst passiert nichts.
export async function ausfuehren(v: Schreibvorschlag, schreibe: (nummer: number, felder: Partial<Record<Feld, Wert>>) => Promise<void>): Promise<Schreibvorschlag> {
  if (decide("schreiben") !== "bestaetigen" || v.zustand !== "bestaetigt") return v;
  await schreibe(v.nummer, Object.fromEntries(v.aenderungen.map((a) => [a.feld, a.nach])));
  return { ...v, zustand: "ausgefuehrt" };
}

// Zuständigkeit: zwei Quellen, jede mit Kennzeichnung. Squad-Zeilen stammen aus dem Aktionslog.
export type Zustaendigkeit = { readonly name: string; readonly quelle: "github" | "squad" };
export type SquadZeile = { readonly nummer: number; readonly agent: string };

export function zustaendigkeit(issue: GitIssue, squad: readonly SquadZeile[]): Zustaendigkeit[] {
  const agenten = [...new Set(squad.filter((z) => z.nummer === issue.nummer).map((z) => z.agent))];
  return [...issue.zustaendig.map((name) => ({ name, quelle: "github" as const })), ...agenten.map((name) => ({ name, quelle: "squad" as const }))];
}
