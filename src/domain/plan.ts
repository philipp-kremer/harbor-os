// Verdrahtung (#3, #4, #5): Modellwahl, Budget und Freigabe-Stufe in einem Aufruf.
import { decide, type ActionKind, type Stufe } from "./freigabe.ts";
import { route, type Model, type Task } from "./router.ts";
import { budgetStatus, downgrade, type BudgetStatus } from "./budget.ts";

export type Plan = { model: Model; reason: string; budget: BudgetStatus; action: Stufe };

// Bei "grenze" eine Stufe kleiner, kein Abbruch. actionKind fehlt: Lesen.
export function planAction(task: Task, usage: number, limit: number, actionKind: ActionKind = "lesen"): Plan {
  const decision = route(task);
  const budget = budgetStatus(usage, limit);
  const model = downgrade(decision.model, budget);
  const reason =
    model === decision.model
      ? decision.reason
      : `${decision.reason}; Budget an der Grenze, herabgestuft von ${decision.model} auf ${model}`;
  return { model, reason, budget, action: decide(actionKind) };
}
