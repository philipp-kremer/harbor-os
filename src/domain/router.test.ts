import { test } from "node:test";
import assert from "node:assert/strict";
import { route, TASK_TYPES, type TaskType } from "./router.ts";

const expected: Record<TaskType, string> = {
  planen: "haiku",
  sortieren: "haiku",
  zusammenfassen: "haiku",
  code: "sonnet",
  entwurf: "sonnet",
  architektur: "opus",
  fehler_schwer: "opus",
  wichtiger_text: "opus",
};

test("jede Aufgabenart bekommt ihr Modell und eine Begründung", () => {
  for (const type of TASK_TYPES) {
    const d = route({ type });
    assert.equal(d.model, expected[type], type);
    assert.ok(d.reason.length > 0, type);
  }
});

test("Eskalation bei failedTwice: genau eine Stufe höher, nie dieselbe", () => {
  assert.equal(route({ type: "planen", failedTwice: true }).model, "sonnet");
  assert.equal(route({ type: "code", failedTwice: true }).model, "opus");
  assert.match(route({ type: "code", failedTwice: true }).reason, /zweimal gescheitert/);
  assert.equal(route({ type: "code", failedTwice: false }).model, "sonnet");
});

test("Opus-Grenze: einfache Aufgaben bekommen nie Opus, auch nicht nach Scheitern", () => {
  for (const type of ["planen", "sortieren", "zusammenfassen"]) {
    assert.notEqual(route({ type }).model, "opus");
    assert.notEqual(route({ type, failedTwice: true }).model, "opus");
  }
});

test("Opus-Aufgaben bleiben bei Opus, die Begründung sagt warum", () => {
  const d = route({ type: "architektur", failedTwice: true });
  assert.equal(d.model, "opus");
  assert.match(d.reason, /höher als Opus/);
});

test("unbekannter Typ fällt auf Sonnet zurück und die Begründung nennt das", () => {
  const d = route({ type: "kochen" });
  assert.equal(d.model, "sonnet");
  assert.match(d.reason, /Unbekannt.*kochen.*Standard sonnet/);
  assert.equal(route({ type: "kochen", failedTwice: true }).model, "opus");
  assert.equal(route({ type: "toString" }).model, "sonnet");
});
