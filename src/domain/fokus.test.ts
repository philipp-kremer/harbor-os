import { test } from "node:test";
import assert from "node:assert/strict";
import { planFokus, type FokusAufgabe } from "./fokus.ts";

const a = (id: number, dauer: number, schwere: FokusAufgabe["schwere"]): FokusAufgabe => ({ id, dauer, schwere });

test("schwere Aufgabe kommt ins Fenster mit der höchsten Energie", () => {
  const { plan, rest } = planFokus(
    [a(1, 60, "niedrig"), a(2, 60, "hoch")],
    [{ start: 480, ende: 540, energie: 2 }, { start: 600, ende: 660, energie: 5 }],
  );
  assert.deepEqual(plan.map((s) => [s.aufgabe.id, s.start, s.ende]), [[2, 600, 660], [1, 480, 540]]);
  assert.deepEqual(rest, []);
});

test("Rest bei zu wenig Zeit, Aufgabe wird nicht gekürzt", () => {
  const { plan, rest } = planFokus([a(1, 90, "hoch"), a(2, 30, "mittel")], [{ start: 0, ende: 60, energie: 4 }]);
  assert.deepEqual(plan.map((s) => s.aufgabe.id), [2]);
  assert.deepEqual(rest.map((x) => x.id), [1]);
});

test("Fenster ohne oder mit ungültiger Energie werden ignoriert", () => {
  const { plan, rest } = planFokus(
    [a(1, 30, "hoch")],
    [{ start: 0, ende: 60 }, { start: 60, ende: 120, energie: 0 }, { start: 120, ende: 180, energie: 6 }],
  );
  assert.equal(plan.length, 0);
  assert.equal(rest.length, 1);
});

test("leere Eingaben", () => {
  assert.deepEqual(planFokus([], []), { plan: [], rest: [] });
  assert.deepEqual(planFokus([], [{ start: 0, ende: 60, energie: 3 }]), { plan: [], rest: [] });
  assert.deepEqual(planFokus([a(1, 30, "hoch")], []).rest.map((x) => x.id), [1]);
});

test("gleiche Energie und Schwere bleiben stabil", () => {
  const { plan } = planFokus(
    [a(1, 30, "mittel"), a(2, 30, "mittel")],
    [{ start: 0, ende: 30, energie: 3 }, { start: 100, ende: 130, energie: 3 }],
  );
  assert.deepEqual(plan.map((s) => [s.aufgabe.id, s.start]), [[1, 0], [2, 100]]);
});

test("Dauer 0 oder negativ bleibt im Rest", () => {
  assert.deepEqual(planFokus([a(1, 0, "hoch")], [{ start: 0, ende: 60, energie: 5 }]).rest.map((x) => x.id), [1]);
});
