import type { EreignisZeile } from "./ereignisse.ts";
import type { WorkspaceKind } from "./workspace.ts";

// Schrittleiste (#32): die Schritte eines Agenten als flache Linie, gelesen aus dem Ereignisstrom.
export const SCHRITTE = ["issue", "branch", "commit", "push", "review"] as const;
export type Schritt = (typeof SCHRITTE)[number];

export type SchrittPunkt = {
  readonly schritt: Schritt;
  // Ergebnis des jüngsten Ereignisses dieses Schritts, null wenn der Schritt noch nicht vorkam.
  readonly ergebnis: EreignisZeile["outcome"] | null;
};

// Harter Filter auf Workspace (#2) und Agent. Immer fünf Punkte in fester Reihenfolge, die Eingabe bleibt unverändert.
export function schrittLinie(ereignisse: readonly EreignisZeile[], agent: string, workspace: WorkspaceKind): SchrittPunkt[] {
  const eigene = ereignisse.filter((e) => e.workspace === workspace && e.agent === agent);
  return SCHRITTE.map((schritt) => {
    const juengstes = eigene
      .filter((e) => e.task_type === schritt)
      .reduce<EreignisZeile | null>((a, e) => (a === null || e.occurred_at > a.occurred_at ? e : a), null);
    return { schritt, ergebnis: juengstes?.outcome ?? null };
  });
}
