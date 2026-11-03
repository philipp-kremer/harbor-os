import { test } from "node:test";
import assert from "node:assert/strict";
import { checkDueWithoutAppointment, type Termin } from "./termin-check.ts";
import type { DeadlineRule, Due } from "./deadlines.ts";

const rule: DeadlineRule = { workspace: "privat", name: "Zahnarzt", intervallTage: 180, vorlaufTage: 7, erinnerung: true, sensibel: true };
const due: Due = { rule, due: new Date("2026-06-10T00:00:00Z"), overdue: false };
const termin = (iso: string, workspace: Termin["workspace"] = "privat"): Termin => ({ workspace, start: new Date(iso) });

test("Termin vorhanden: keine Rückfrage", () => {
  assert.deepEqual(checkDueWithoutAppointment([due], [termin("2026-06-08T09:00:00Z")], "privat"), []);
});

test("Termin fehlt: Rückfrage auf Deutsch, nichts angelegt", () => {
  const [r] = checkDueWithoutAppointment([due], [], "privat");
  assert.equal(r.frage.regel, rule);
  assert.equal(r.frage.faelligAm, due.due);
  assert.match(r.frage.frage, /Zahnarzt.*10\.06\.2026.*kein Termin/);
});

test("Termin im fremden Workspace zählt nicht", () => {
  assert.equal(checkDueWithoutAppointment([due], [termin("2026-06-08T09:00:00Z", "job")], "privat").length, 1);
});

test("Regel eines fremden Workspaces erscheint nie", () => {
  assert.deepEqual(checkDueWithoutAppointment([due], [], "job"), []);
});

test("Vorlauf-Grenzen: von Fälligkeit minus Vorlauf bis plus 1 Tag, beide inklusive", () => {
  const check = (iso: string) => checkDueWithoutAppointment([due], [termin(iso)], "privat").length;
  assert.equal(check("2026-06-03T00:00:00Z"), 0);
  assert.equal(check("2026-06-02T23:59:59Z"), 1);
  assert.equal(check("2026-06-11T00:00:00Z"), 0);
  assert.equal(check("2026-06-11T00:00:01Z"), 1);
});

test("Regel ohne Fälligkeit wird übersprungen", () => {
  const ohne = { rule, due: new Date(NaN), overdue: false } as Due;
  assert.deepEqual(checkDueWithoutAppointment([ohne], [], "privat"), []);
});
