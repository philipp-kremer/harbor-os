import { test } from "node:test";
import assert from "node:assert/strict";
import { stimmungsDurchschnitt, stimmungsTrend, type StimmungsEintrag } from "./journal-zahlen.ts";

const montag = new Date(Date.UTC(2026, 10, 2));
const e = (tag: number, stimmung: number | null, workspace: StimmungsEintrag["workspace"] = "privat"): StimmungsEintrag => ({ workspace, datum: new Date(Date.UTC(2026, 10, 2 + tag, 12)), stimmung });

test("Durchschnitt über die Woche, Einträge ohne Stimmung zählen nicht", () => {
  assert.equal(stimmungsDurchschnitt([e(0, 2), e(3, 5), e(6, null)], "privat", montag), 3.5);
});

test("Woche halboffen: Montag zählt, nächster Montag nicht", () => {
  assert.equal(stimmungsDurchschnitt([e(0, 4), e(7, 1), e(-1, 1)], "privat", montag), 4);
});

test("leere Woche und fremder Workspace ergeben null", () => {
  assert.equal(stimmungsDurchschnitt([], "privat", montag), null);
  assert.equal(stimmungsDurchschnitt([e(1, 5, "job")], "privat", montag), null);
});

test("Trend: steigend, fallend, gleich, zu wenig Daten, leere Wochen übersprungen", () => {
  assert.equal(stimmungsTrend([3, 4]), "steigend");
  assert.equal(stimmungsTrend([4, 3]), "fallend");
  assert.equal(stimmungsTrend([3, 3.2]), "gleich");
  assert.equal(stimmungsTrend([3]), "gleich");
  assert.equal(stimmungsTrend([2, null, 4, null]), "steigend");
});
