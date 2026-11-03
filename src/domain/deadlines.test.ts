import { test } from "node:test";
import assert from "node:assert/strict";
import { nextDue, reminderDate, dueSoon, type DeadlineRule } from "./deadlines.ts";

const rule = (o: Partial<DeadlineRule> = {}): DeadlineRule => ({
  workspace: "privat", name: "Kontrolle", intervallTage: 30, vorlaufTage: 7, erinnerung: true, sensibel: false, ...o,
});
const d = (s: string) => new Date(`${s}T00:00:00Z`);
const iso = (x: Date) => x.toISOString().slice(0, 10);

test("Intervall: nächster Termin = letzter + Tage", () => {
  assert.equal(iso(nextDue(rule({ intervallTage: 14 }), d("2026-03-01"))), "2026-03-15");
  assert.equal(iso(nextDue(rule({ intervallTage: 365 }), d("2026-01-01"))), "2027-01-01");
});

test("Vorlauf: Erinnerung = Fälligkeit minus Vorlauf, auch über Monatsgrenze", () => {
  assert.equal(iso(reminderDate(rule({ vorlaufTage: 7 }), d("2026-03-03"))), "2026-02-24");
  assert.equal(iso(reminderDate(rule({ vorlaufTage: 0 }), d("2026-03-03"))), "2026-03-03");
});

test("Schaltjahr: 28.02. + 1 Tag", () => {
  assert.equal(iso(nextDue(rule({ intervallTage: 1 }), d("2028-02-28"))), "2028-02-29");
  assert.equal(iso(nextDue(rule({ intervallTage: 1 }), d("2027-02-28"))), "2027-03-01");
  assert.equal(iso(nextDue(rule({ intervallTage: 366 }), d("2028-01-01"))), "2029-01-01");
});

test("Monatsende: 31.01. + 30 Tage", () => {
  assert.equal(iso(nextDue(rule(), d("2027-01-31"))), "2027-03-02");
  assert.equal(iso(nextDue(rule(), d("2028-01-31"))), "2028-03-01");
  assert.equal(iso(nextDue(rule({ intervallTage: 1 }), d("2026-12-31"))), "2027-01-01");
});

test("dueSoon: fällig und im Vorlauf, nicht zu früh", () => {
  const items = [
    { rule: rule({ name: "überfällig" }), letzterTermin: d("2026-01-01") },
    { rule: rule({ name: "im Vorlauf" }), letzterTermin: d("2026-10-12") }, // fällig 11.11., Erinnerung 04.11.
    { rule: rule({ name: "später" }), letzterTermin: d("2026-10-30") },
  ];
  const r = dueSoon(items, d("2026-11-05"), "privat");
  assert.deepEqual(r.map((x) => [x.rule.name, x.overdue]), [["überfällig", true], ["im Vorlauf", false]]);
});

test("dueSoon: ohne Erinnerung erst am Fälligkeitstag", () => {
  const items = [{ rule: rule({ erinnerung: false }), letzterTermin: d("2026-10-12") }];
  assert.equal(dueSoon(items, d("2026-11-05"), "privat").length, 0);
  assert.equal(dueSoon(items, d("2026-11-11"), "privat").length, 1);
});

test("dueSoon: Regeln anderer Workspaces erscheinen nie, sensibel oder nicht", () => {
  const items = [
    { rule: rule({ workspace: "privat", sensibel: true, name: "Arzt" }), letzterTermin: d("2026-01-01") },
    { rule: rule({ workspace: "job", name: "USt" }), letzterTermin: d("2026-01-01") },
  ];
  assert.deepEqual(dueSoon(items, d("2026-11-05"), "job").map((x) => x.rule.name), ["USt"]);
  assert.deepEqual(dueSoon(items, d("2026-11-05"), "selbststaendig"), []);
});
