import { test } from "node:test";
import assert from "node:assert/strict";
import { SCHRITTE, schrittLinie } from "./schritte.ts";
import type { EreignisZeile } from "./ereignisse.ts";

const z = (task_type: string, minute: number, o: Partial<EreignisZeile> = {}): EreignisZeile => ({
  id: `${task_type}${minute}`, occurred_at: new Date(Date.UTC(2026, 10, 3, 9, minute)), workspace: "job", agent: "Blue", task_type, model: "sonnet", cost_units: 1, outcome: "ausgefuehrt", ...o,
});

test("fünf Punkte in fester Reihenfolge, auch ohne Ereignisse", () => {
  const linie = schrittLinie([], "Blue", "job");
  assert.deepEqual(linie.map((p) => p.schritt), [...SCHRITTE]);
  assert.ok(linie.every((p) => p.ergebnis === null));
});

test("Reihenfolge folgt der Linie, nicht der Eingabe", () => {
  const linie = schrittLinie([z("push", 5), z("issue", 1), z("commit", 3)], "Blue", "job");
  assert.deepEqual(linie.map((p) => p.ergebnis), ["ausgefuehrt", null, "ausgefuehrt", "ausgefuehrt", null]);
});

test("filtert hart auf den Workspace", () => {
  const linie = schrittLinie([z("issue", 1, { workspace: "privat" }), z("branch", 2, { workspace: "selbststaendig" })], "Blue", "job");
  assert.ok(linie.every((p) => p.ergebnis === null));
});

test("filtert auf den Agenten", () => {
  const linie = schrittLinie([z("issue", 1, { agent: "Gold" }), z("branch", 2)], "Blue", "job");
  assert.deepEqual(linie.map((p) => p.ergebnis), [null, "ausgefuehrt", null, null, null]);
});

test("jüngstes Ereignis eines Schritts zählt", () => {
  const eingabe = [z("review", 9, { outcome: "ausgefuehrt" }), z("review", 4, { outcome: "abgelehnt" })];
  assert.equal(schrittLinie(eingabe, "Blue", "job")[4].ergebnis, "ausgefuehrt");
  assert.equal(schrittLinie([...eingabe].reverse(), "Blue", "job")[4].ergebnis, "ausgefuehrt");
});

test("fremde Aufgabentypen werden ignoriert, Eingabe bleibt unverändert", () => {
  const eingabe = [z("code", 1), z("issue", 2)];
  const kopie = [...eingabe];
  assert.deepEqual(schrittLinie(eingabe, "Blue", "job").map((p) => p.ergebnis), ["ausgefuehrt", null, null, null, null]);
  assert.deepEqual(eingabe, kopie);
});
