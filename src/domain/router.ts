// Modell-Router (#4): wählt das kleinste Modell, das die Aufgabe sicher löst (AGENTS.md, Modellwahl).
// Reine Funktion, keine API-Keys. Stellwerk läuft über Claude Code, der Router liefert nur die Wahl.

export const MODELS = ["haiku", "sonnet", "opus"] as const;
export type Model = (typeof MODELS)[number];

export const TASK_TYPES = [
  "planen",
  "sortieren",
  "zusammenfassen",
  "code",
  "entwurf",
  "architektur",
  "fehler_schwer",
  "wichtiger_text",
] as const;
export type TaskType = (typeof TASK_TYPES)[number];

export type Task = { readonly type: string; readonly failedTwice?: boolean };
export type Decision = { readonly model: Model; readonly reason: string };

const DEFAULT_MODEL: Model = "sonnet";

// Regeltabelle: Aufgabenart -> Modell und Grund.
const RULES: Record<TaskType, Decision> = {
  planen: { model: "haiku", reason: "Planen ist einfach, Haiku reicht" },
  sortieren: { model: "haiku", reason: "Sortieren ist einfach, Haiku reicht" },
  zusammenfassen: { model: "haiku", reason: "Zusammenfassen ist einfach, Haiku reicht" },
  code: { model: "sonnet", reason: "Code schreiben und ändern ist Sonnet-Standard" },
  entwurf: { model: "sonnet", reason: "Entwürfe sind Sonnet-Standard" },
  architektur: { model: "opus", reason: "Architekturentscheidungen brauchen Opus" },
  fehler_schwer: { model: "opus", reason: "Schwer zu findende Fehler brauchen Opus" },
  wichtiger_text: { model: "opus", reason: "Wichtige Texte brauchen Opus" },
};

function isTaskType(type: string): type is TaskType {
  return Object.hasOwn(RULES, type);
}

export function route(task: Task): Decision {
  const base: Decision = isTaskType(task.type)
    ? RULES[task.type]
    : { model: DEFAULT_MODEL, reason: `Unbekannte Aufgabenart "${task.type}", Standard ${DEFAULT_MODEL}` };

  if (!task.failedTwice) return base;

  const next = MODELS[MODELS.indexOf(base.model) + 1];
  if (!next) return { model: base.model, reason: `${base.reason}; zweimal gescheitert, höher als Opus gibt es nichts` };
  return { model: next, reason: `${base.reason}; zweimal gescheitert, eine Stufe höher: ${next}` };
}
