import { test } from "node:test";
import assert from "node:assert/strict";
import { journalSichtbar, stimmungSchnitt } from "./journal.ts";

test("Journal nur im Workspace Privat", () => {
  assert.equal(journalSichtbar("privat"), true);
  assert.equal(journalSichtbar("job"), false);
  assert.equal(journalSichtbar("selbststaendig"), false);
});

test("Stimmung: Durchschnitt auf eine Stelle, ohne Einträge null", () => {
  assert.equal(stimmungSchnitt([]), null);
  assert.equal(stimmungSchnitt([4]), 4);
  assert.equal(stimmungSchnitt([3, 4, 4]), 3.7);
});

test("Stimmung: ungültige Werte zählen nicht", () => {
  assert.equal(stimmungSchnitt([0, 6, 2.5, NaN]), null);
  assert.equal(stimmungSchnitt([5, 0, 3]), 4);
});
