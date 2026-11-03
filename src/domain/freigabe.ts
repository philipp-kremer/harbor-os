// Freigabe-Stufen (#3): Lesen frei, Schreiben nur mit Bestätigung, Senden und Löschen nie automatisch.

export const ACTION_KINDS = ["lesen", "schreiben", "senden", "loeschen"] as const;
export type ActionKind = (typeof ACTION_KINDS)[number];

export type Stufe = "frei" | "bestaetigen" | "gesperrt";

// Einstellungen können die Stufe nie lockern. Das Feld steht nur im Typ, damit Aufrufer es
// mitgeben können und der Test beweist, dass es nichts ändert.
export type FreigabeContext = { readonly autoApprove?: boolean };

export function decide(actionKind: ActionKind, _context: FreigabeContext = {}): Stufe {
  switch (actionKind) {
    case "lesen":
      return "frei";
    case "schreiben":
      return "bestaetigen";
    case "senden":
    case "loeschen":
      return "gesperrt";
  }
}
