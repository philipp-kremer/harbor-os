// shortcut: reine Funktionen, Zeiten als Minuten (z. B. ab Mitternacht). Kalender und Datenbank folgen in eigenen Schritten von #14.
// Die Energie kommt nur aus Zahlen, die der Nutzer selbst eingibt (Q3), es gibt keine Deutung.
export type Schwere = "hoch" | "mittel" | "niedrig";
export type FokusAufgabe = { readonly id: number; readonly dauer: number; readonly schwere: Schwere };
export type Fenster = { readonly start: number; readonly ende: number; readonly energie?: number };
export type Slot = { readonly aufgabe: FokusAufgabe; readonly start: number; readonly ende: number };

const RANG: Record<Schwere, number> = { hoch: 0, mittel: 1, niedrig: 2 };

const nutzbar = (f: Fenster) => Number.isInteger(f.energie) && f.energie! >= 1 && f.energie! <= 5 && f.ende > f.start;

// Schwere Aufgaben zuerst in die Fenster mit der höchsten Energie. Aufgaben werden nie geteilt oder gekürzt:
// was in kein Fenster mehr passt, steht in `rest`. Gleiche Schwere und gleiche Energie behalten ihre Reihenfolge.
export function planFokus(aufgaben: readonly FokusAufgabe[], fenster: readonly Fenster[]) {
  const frei = fenster
    .filter(nutzbar)
    .sort((a, b) => b.energie! - a.energie!)
    .map((f) => ({ cursor: f.start, ende: f.ende }));
  const plan: Slot[] = [];
  const rest: FokusAufgabe[] = [];
  for (const a of [...aufgaben].sort((x, y) => RANG[x.schwere] - RANG[y.schwere])) {
    const f = a.dauer > 0 ? frei.find((w) => w.ende - w.cursor >= a.dauer) : undefined;
    if (!f) {
      rest.push(a);
      continue;
    }
    plan.push({ aufgabe: a, start: f.cursor, ende: f.cursor + a.dauer });
    f.cursor += a.dauer;
  }
  return { plan, rest };
}
