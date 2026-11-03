import { zustaendigkeit, type Aenderung, type GitIssue, type Konflikt, type SquadZeile } from "./github-sync.ts";

// Filter und Zählung für das GitHub-Dashboard (#8). Reine Funktionen, kein Netz.

export type ZustFilter = "alle" | "github" | "squad" | "niemand";
export type Filter = { readonly suche: string; readonly zyklus: string; readonly tags: readonly string[]; readonly zustaendig: ZustFilter };
export const KEIN_FILTER: Filter = { suche: "", zyklus: "", tags: [], zustaendig: "alle" };

export function filtern(issues: readonly GitIssue[], f: Filter, squad: readonly SquadZeile[]): GitIssue[] {
  const q = f.suche.trim().toLowerCase();
  const nr = q.replace(/^#/, "");
  return issues.filter((i) => {
    if (q && !i.titel.toLowerCase().includes(q) && !(nr && String(i.nummer).includes(nr))) return false;
    if (f.zyklus && i.zyklus !== f.zyklus) return false;
    if (!f.tags.every((t) => i.tags.includes(t))) return false;
    if (f.zustaendig === "alle") return true;
    const z = zustaendigkeit(i, squad);
    return f.zustaendig === "niemand" ? z.length === 0 : z.some((x) => x.quelle === f.zustaendig);
  });
}

export function zaehlen(alle: readonly GitIssue[], treffer: readonly GitIssue[]) {
  const offen = treffer.filter((i) => i.status === "offen").length;
  return { gesamt: alle.length, treffer: treffer.length, offen, geschlossen: treffer.length - offen };
}

// Auswahl für die Filter kommt aus den Daten, nichts ist fest verdrahtet.
export function optionen(issues: readonly GitIssue[]) {
  const sortiert = (l: string[]) => [...new Set(l)].sort((a, b) => a.localeCompare(b, "de"));
  return { zyklen: sortiert(issues.flatMap((i) => (i.zyklus ? [i.zyklus] : []))), tags: sortiert(issues.flatMap((i) => i.tags)) };
}

export function spalten(issues: readonly GitIssue[]) {
  return { offen: issues.filter((i) => i.status === "offen"), geschlossen: issues.filter((i) => i.status === "geschlossen") };
}

// Konflikt entscheiden, nur in der Oberfläche. "github": der Stand von GitHub bleibt, nichts ist zu tun.
// "lokal": die lokale Fassung soll nach GitHub, das ist nur eine Änderung für die Liste "Warten auf dich".
export function entscheiden(k: Konflikt, wahl: "lokal" | "github"): Aenderung | null {
  return wahl === "lokal" ? { nummer: k.nummer, feld: k.feld, von: k.entfernt, nach: k.lokal } : null;
}
