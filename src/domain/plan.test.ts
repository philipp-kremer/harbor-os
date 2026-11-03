import { test } from "node:test";
import assert from "node:assert/strict";
import { planAction } from "./plan.ts";

test("unter dem Limit: Modell und Begründung vom Router", () => {
  const p = planAction({ type: "architektur" }, 10, 100);
  assert.equal(p.model, "opus");
  assert.equal(p.budget, "ok");
  assert.ok(!p.reason.includes("herabgestuft"));
});

test("an der Grenze: Modell eine Stufe kleiner, Begründung nennt es", () => {
  const p = planAction({ type: "architektur" }, 100, 100);
  assert.equal(p.model, "sonnet");
  assert.equal(p.budget, "grenze");
  assert.match(p.reason, /herabgestuft von opus auf sonnet/);
});

test("Haiku bleibt an der Grenze Haiku", () => {
  assert.equal(planAction({ type: "planen" }, 150, 100).model, "haiku");
});

test("Aktion: Senden ist gesperrt, Lesen frei", () => {
  assert.equal(planAction({ type: "code" }, 0, 100, "senden").action, "gesperrt");
  assert.equal(planAction({ type: "code" }, 0, 100).action, "frei");
});
