// Nutzungsanzeige (#5): Stellwerk läuft über Claude-Code-Abos, es gibt keine Euro-Beträge.
// Das Limit legt der Nutzer selbst fest, in abstrakten Einheiten (Aufrufe oder Nutzungspunkte).

export const WARN_PERCENT = 80;
export const LIMIT_PERCENT = 100;

export const MODELS = ["opus", "sonnet", "haiku"] as const;
export type Model = (typeof MODELS)[number];

export type BudgetStatus = "ok" | "warnung" | "grenze";

export function budgetStatus(used: number, limit: number): BudgetStatus {
  if (!Number.isFinite(limit) || limit <= 0) throw new RangeError("Limit muss größer als 0 sein");
  if (!Number.isFinite(used) || used < 0) throw new RangeError("Nutzung darf nicht negativ sein");
  // Multiplikation statt Division: keine Rundungsfehler an den Schwellen.
  if (used * 100 >= limit * LIMIT_PERCENT) return "grenze";
  if (used * 100 >= limit * WARN_PERCENT) return "warnung";
  return "ok";
}

// Bei "grenze" eine Stufe kleiner (Opus, Sonnet, Haiku), sonst unverändert. Kein Abbruch.
export function downgrade(model: Model, status: BudgetStatus): Model {
  if (status !== "grenze") return model;
  return MODELS[Math.min(MODELS.indexOf(model) + 1, MODELS.length - 1)];
}
