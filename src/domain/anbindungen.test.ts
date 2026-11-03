import { test } from "node:test";
import assert from "node:assert/strict";
import { anbindungen, type QuelleId, type Zustaende } from "./anbindungen.ts";

const von = (z: Zustaende, id: QuelleId) => anbindungen(z).find((a) => a.id === id)!;

test("alle sieben Quellen in fester Reihenfolge, ohne Zustand nicht verbunden", () => {
  const l = anbindungen({});
  assert.deepEqual(l.map((a) => a.id), ["google", "github", "apple-health", "hevy", "strava", "wetter", "arbeitskalender"]);
  assert.deepEqual(l.filter((a) => a.id !== "arbeitskalender").map((a) => a.status), Array(6).fill("nicht verbunden"));
  assert.ok(l.every((a) => a.fehlt.length > 0));
});

test("Token vor Erlaubnis: erst Token fehlt, dann Erlaubnis, dann verbunden", () => {
  assert.equal(von({ google: { erlaubnis: true } }, "google").status, "wartet auf Token");
  const g = von({ google: { token: true } }, "google");
  assert.equal(g.status, "wartet auf Erlaubnis");
  assert.match(g.fehlt, /Gmail/);
  assert.equal(von({ google: { token: true, erlaubnis: true } }, "google").status, "verbunden");
});

test("Quelle mit nur einer Voraussetzung ist mit ihr verbunden", () => {
  assert.equal(von({ github: { token: true } }, "github").status, "verbunden");
  assert.equal(von({ hevy: { token: true } }, "hevy").status, "verbunden");
  assert.equal(von({ wetter: { erlaubnis: true } }, "wetter").status, "verbunden");
  assert.equal(von({ github: { erlaubnis: true } }, "github").status, "nicht verbunden");
});

test("Arbeitskalender wartet immer auf den Arbeitgeber, auch mit Token und Erlaubnis", () => {
  const a = von({ arbeitskalender: { token: true, erlaubnis: true } }, "arbeitskalender");
  assert.equal(a.status, "wartet auf Erlaubnis des Arbeitgebers");
  assert.deepEqual(a.workspaces, ["job"]);
  assert.equal(von({}, "arbeitskalender").status, a.status);
});

test("ändert die Eingabe nicht", () => {
  const z = { google: { token: true } };
  anbindungen(z);
  assert.deepEqual(z, { google: { token: true } });
});
