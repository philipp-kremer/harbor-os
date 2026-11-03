import { test } from "node:test";
import assert from "node:assert/strict";
import { decide, ACTION_KINDS, type ActionKind } from "./freigabe.ts";

test("Lesen ist frei", () => {
  assert.equal(decide("lesen"), "frei");
});

test("Schreiben braucht Bestätigung", () => {
  assert.equal(decide("schreiben"), "bestaetigen");
});

test("Senden und Löschen sind gesperrt", () => {
  assert.equal(decide("senden"), "gesperrt");
  assert.equal(decide("loeschen"), "gesperrt");
});

test("Einstellungen lockern keine Stufe", () => {
  const expected: Record<ActionKind, string> = {
    lesen: "frei", schreiben: "bestaetigen", senden: "gesperrt", loeschen: "gesperrt",
  };
  for (const kind of ACTION_KINDS) {
    assert.equal(decide(kind, { autoApprove: true }), expected[kind]);
  }
});
