import { test } from "node:test";
import assert from "node:assert/strict";
import { montag, trend, wochenZahlen, type Eintrag, type Wochenzahlen } from "./wochenreview.ts";

const MO = new Date(Date.UTC(2026, 10, 2)); // Montag
const e = (typ: Eintrag["typ"], tag: string, workspace: Eintrag["workspace"] = "job"): Eintrag => ({ workspace, datum: new Date(tag), typ });
const w = (anteilErledigtProzent: number): Wochenzahlen => ({ erledigt: 0, offen: 0, fristenGehalten: 0, anteilErledigtProzent });

test("zählt erledigt, offen, gehaltene Fristen und Anteil", () => {
  const z = wochenZahlen(
    [e("erledigt", "2026-11-02"), e("erledigt", "2026-11-04"), e("erledigt", "2026-11-08T23:59:59Z"), e("offen", "2026-11-05"), e("frist_gehalten", "2026-11-06")],
    "job",
    MO,
  );
  assert.deepEqual(z, { erledigt: 3, offen: 1, fristenGehalten: 1, anteilErledigtProzent: 75 });
});

test("Anteil bei 0 Einträgen ist 0, kein Teilen durch 0", () => {
  const z = wochenZahlen([], "job", MO);
  assert.equal(z.anteilErledigtProzent, 0);
  assert.equal(wochenZahlen([e("frist_gehalten", "2026-11-03")], "job", MO).anteilErledigtProzent, 0);
});

test("fremder Workspace zählt nicht", () => {
  const z = wochenZahlen([e("erledigt", "2026-11-03", "privat"), e("offen", "2026-11-03", "selbststaendig")], "job", MO);
  assert.deepEqual(z, { erledigt: 0, offen: 0, fristenGehalten: 0, anteilErledigtProzent: 0 });
});

test("Woche läuft Montag bis Sonntag, Nachbarwochen zählen nicht", () => {
  const z = wochenZahlen([e("erledigt", "2026-11-01T23:59:59Z"), e("erledigt", "2026-11-09T00:00:00Z")], "job", MO);
  assert.equal(z.erledigt, 0);
});

test("Wochenstart ist Montag", () => {
  for (const tag of ["2026-11-02", "2026-11-04T15:00:00Z", "2026-11-08T23:00:00Z"]) assert.equal(montag(new Date(tag)).toISOString(), "2026-11-02T00:00:00.000Z");
  assert.equal(montag(new Date("2026-11-09")).toISOString(), "2026-11-09T00:00:00.000Z");
});

test("Trend: Grenze bei 5 Punkten", () => {
  assert.equal(trend([w(50), w(55)]), "gleich");
  assert.equal(trend([w(55), w(50)]), "gleich");
  assert.equal(trend([w(50), w(55.1)]), "steigend");
  assert.equal(trend([w(55.1), w(50)]), "fallend");
});

test("Trend: weniger als zwei Wochen ist gleich, nur die letzten zwei zählen", () => {
  assert.equal(trend([]), "gleich");
  assert.equal(trend([w(10)]), "gleich");
  assert.equal(trend([w(0), w(80), w(90)]), "steigend");
});
