import { test } from "node:test";
import assert from "node:assert/strict";
import { abgleich, ausfuehren, bestaetigen, schreibvorschlaege, zustaendigkeit, type GitIssue } from "./github-sync.ts";

const basis: GitIssue = { nummer: 8, titel: "GitHub", status: "offen", zyklus: "Z1", tags: ["a", "b"], zustaendig: ["phil"] };
const mit = (p: Partial<GitIssue>): GitIssue => ({ ...basis, ...p });

test("Änderung nur lokal geht nach GitHub", () => {
  const r = abgleich([mit({ status: "geschlossen" })], [basis], [basis]);
  assert.deepEqual(r.nachGitHub, [{ nummer: 8, feld: "status", von: "offen", nach: "geschlossen" }]);
  assert.deepEqual([r.nachLokal, r.konflikte], [[], []]);
});

test("Änderung nur entfernt geht nach lokal, Reihenfolge der Tags egal", () => {
  const r = abgleich([mit({ tags: ["b", "a"] })], [mit({ zyklus: "Z2" })], [basis]);
  assert.deepEqual(r.nachLokal, [{ nummer: 8, feld: "zyklus", von: "Z1", nach: "Z2" }]);
  assert.deepEqual([r.nachGitHub, r.konflikte], [[], []]);
});

test("beide ändern dasselbe Feld: Konflikt, nichts wird aufgelöst", () => {
  const r = abgleich([mit({ titel: "L" })], [mit({ titel: "E" })], [basis]);
  assert.deepEqual(r.konflikte, [{ nummer: 8, feld: "titel", stand: "GitHub", lokal: "L", entfernt: "E" }]);
  assert.deepEqual([r.nachGitHub, r.nachLokal], [[], []]);
});

test("beide ändern verschieden Felder: kein Konflikt; gleicher Zielwert: auch nicht", () => {
  const r = abgleich([mit({ titel: "L", status: "geschlossen" })], [mit({ zyklus: null, status: "geschlossen" })], [basis]);
  assert.equal(r.konflikte.length, 0);
  assert.equal(r.nachGitHub.length, 1);
  assert.equal(r.nachLokal.length, 1);
});

test("Schreibvorschlag wartet und fasst je Issue zusammen", () => {
  const r = abgleich([mit({ titel: "N", status: "geschlossen" })], [basis], [basis]);
  const v = schreibvorschlaege(r.nachGitHub);
  assert.equal(v.length, 1);
  assert.equal(v[0].zustand, "wartet");
  assert.equal(v[0].aenderungen.length, 2);
});

test("ohne Bestätigung keine Ausführung, mit Bestätigung genau einmal", async () => {
  const [v] = schreibvorschlaege([{ nummer: 8, feld: "status", von: "offen", nach: "geschlossen" }]);
  const calls: unknown[] = [];
  const schreibe = async (n: number, f: unknown) => void calls.push([n, f]);
  assert.equal((await ausfuehren(v, schreibe)).zustand, "wartet");
  assert.equal(calls.length, 0);
  const fertig = await ausfuehren(bestaetigen(v), schreibe);
  assert.equal(fertig.zustand, "ausgefuehrt");
  assert.deepEqual(calls, [[8, { status: "geschlossen" }]]);
  await ausfuehren(fertig, schreibe);
  assert.equal(calls.length, 1);
});

test("Zuständigkeit nennt beide Quellen mit Kennzeichnung", () => {
  const z = zustaendigkeit(basis, [
    { nummer: 8, agent: "Blue" },
    { nummer: 8, agent: "Blue" },
    { nummer: 9, agent: "Gold" },
  ]);
  assert.deepEqual(z, [
    { name: "phil", quelle: "github" },
    { name: "Blue", quelle: "squad" },
  ]);
});
