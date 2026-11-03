// Wiederkehrende Fristen (#19). Reine Funktionen, Tage in UTC gerechnet (kein Sommerzeit-Versatz).
import type { WorkspaceKind } from "./workspace.ts";

export type DeadlineRule = {
  readonly workspace: WorkspaceKind;
  readonly name: string;
  readonly intervallTage: number;
  readonly vorlaufTage: number;
  readonly erinnerung: boolean;
  readonly sensibel: boolean;
};

export type Tracked = { readonly rule: DeadlineRule; readonly letzterTermin: Date };
export type Due = { readonly rule: DeadlineRule; readonly due: Date; readonly overdue: boolean };

const addDays = (d: Date, n: number): Date => {
  const r = new Date(d);
  r.setUTCDate(r.getUTCDate() + n);
  return r;
};

export const nextDue = (rule: DeadlineRule, letzterTermin: Date): Date => addDays(letzterTermin, rule.intervallTage);

export const reminderDate = (rule: DeadlineRule, due: Date): Date => addDays(due, -rule.vorlaufTage);

// Fällige und bald fällige Regeln, nur aus dem übergebenen Workspace. Harter Filter: Regeln anderer
// Workspaces (sensibel oder nicht) erscheinen nie. Bald fällig = Erinnerung an oder vor heute.
export function dueSoon(items: readonly Tracked[], heute: Date, workspace: WorkspaceKind): Due[] {
  const out: Due[] = [];
  for (const { rule, letzterTermin } of items) {
    if (rule.workspace !== workspace) continue;
    const due = nextDue(rule, letzterTermin);
    const overdue = due <= heute;
    if (overdue || (rule.erinnerung && reminderDate(rule, due) <= heute)) out.push({ rule, due, overdue });
  }
  return out.sort((a, b) => a.due.getTime() - b.due.getTime());
}
