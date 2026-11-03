// Kalenderprüfung (#20): Fehlt zu einer fälligen Regel ein Termin, fragt der Assistent nach.
// Reine Logik, nur ein Vorschlag, nichts wird angelegt. Termine kommen später aus dem Kalender (#6).
import { reminderDate, type Due, type DeadlineRule } from "./deadlines.ts";
import type { WorkspaceKind } from "./workspace.ts";

export type Termin = { readonly workspace: WorkspaceKind; readonly start: Date };
export type Rueckfrage = {
  readonly frage: { readonly regel: DeadlineRule; readonly faelligAm: Date; readonly frage: string };
};

const TAG_MS = 24 * 60 * 60 * 1000;
const datum = (d: Date): string => d.toISOString().slice(0, 10).split("-").reverse().join(".");

// Zeitraum je Regel: Fälligkeit minus Vorlauf bis Fälligkeit plus 1 Tag (beide Grenzen eingeschlossen).
// Regeln und Termine anderer Workspaces zählen nie. Regeln ohne gültige Fälligkeit werden übersprungen.
export function checkDueWithoutAppointment(
  faelligeRegeln: readonly Due[],
  termine: readonly Termin[],
  workspace: WorkspaceKind,
): Rueckfrage[] {
  const eigene = termine.filter((t) => t.workspace === workspace);
  const out: Rueckfrage[] = [];
  for (const { rule, due } of faelligeRegeln) {
    if (rule.workspace !== workspace || !(due instanceof Date) || Number.isNaN(due.getTime())) continue;
    const von = reminderDate(rule, due).getTime();
    const bis = due.getTime() + TAG_MS;
    if (eigene.some((t) => t.start.getTime() >= von && t.start.getTime() <= bis)) continue;
    out.push({
      frage: {
        regel: rule,
        faelligAm: due,
        frage: `Für „${rule.name}“ (fällig am ${datum(due)}) ist noch kein Termin eingetragen. Soll ich einen vorschlagen?`,
      },
    });
  }
  return out;
}
