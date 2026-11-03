import { test } from "node:test";
import assert from "node:assert/strict";
import { budgetStatus, downgrade } from "./budget.ts";

test("Schwellen genau bei 79, 80, 99, 100 Prozent", () => {
  assert.equal(budgetStatus(79, 100), "ok");
  assert.equal(budgetStatus(80, 100), "warnung");
  assert.equal(budgetStatus(99, 100), "warnung");
  assert.equal(budgetStatus(100, 100), "grenze");
  assert.equal(budgetStatus(250, 100), "grenze");
  assert.equal(budgetStatus(0, 100), "ok");
});

test("Schwellen stimmen auch bei krummen Limits", () => {
  assert.equal(budgetStatus(0.8 * 3, 3), "warnung");
  assert.equal(budgetStatus(2.39, 3), "ok");
});

test("Herunterstufen nur bei Grenze, Haiku bleibt Haiku", () => {
  assert.equal(downgrade("opus", "grenze"), "sonnet");
  assert.equal(downgrade("sonnet", "grenze"), "haiku");
  assert.equal(downgrade("haiku", "grenze"), "haiku");
  assert.equal(downgrade("opus", "ok"), "opus");
  assert.equal(downgrade("opus", "warnung"), "opus");
});

test("Limit 0 wirft klaren Fehler", () => {
  assert.throws(() => budgetStatus(0, 0), /Limit muss größer als 0 sein/);
  assert.throws(() => budgetStatus(1, -5), /Limit/);
});

test("negative oder ungültige Nutzung wird abgelehnt", () => {
  assert.throws(() => budgetStatus(-1, 100), /Nutzung darf nicht negativ sein/);
  assert.throws(() => budgetStatus(NaN, 100), /Nutzung/);
});
