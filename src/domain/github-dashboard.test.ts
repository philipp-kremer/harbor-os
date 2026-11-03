import { test } from "node:test";
import assert from "node:assert/strict";
import { entscheiden, filtern, KEIN_FILTER, optionen, spalten, zaehlen } from "./github-dashboard.ts";
import type { GitIssue, SquadZeile } from "./github-sync.ts";

const i = (nummer: number, p: Partial<GitIssue> = {}): GitIssue => ({ nummer, titel: `Issue ${nummer}`, status: "offen", zyklus: null, tags: [], zustaendig: [], ...p });
const issues = [
  i(1, { titel: "Rechnungsvorlage", zyklus: "KW45", tags: ["docs"], zustaendig: ["phil"] }),
  i(2, { titel: "Login-Fehler", zyklus: "KW45", tags: ["bug", "mobil"] }),
  i(12, { titel: "Import", zyklus: "KW46", tags: ["bug"], status: "geschlossen" }),
];
const squad: SquadZeile[] = [{ nummer: 2, agent: "Blue" }];
const nrn = (l: GitIssue[]) => l.map((x) => x.nummer);

test("ohne Filter bleiben alle Issues", () => {
  assert.deepEqual(nrn(filtern(issues, KEIN_FILTER, squad)), [1, 2, 12]);
});

test("Suche trifft Titel ohne Groß-/Kleinschreibung und Nummer mit oder ohne #", () => {
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, suche: " RECHNUNG" }, squad)), [1]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, suche: "#12" }, squad)), [12]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, suche: "#" }, squad)), []);
});

test("Zyklus und Tags wirken zusammen, mehrere Tags müssen alle passen", () => {
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, zyklus: "KW45", tags: ["bug"] }, squad)), [2]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, tags: ["bug", "mobil"] }, squad)), [2]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, tags: ["bug", "docs"] }, squad)), []);
});

test("Zuständigkeit trennt GitHub, Squad und niemand", () => {
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, zustaendig: "github" }, squad)), [1]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, zustaendig: "squad" }, squad)), [2]);
  assert.deepEqual(nrn(filtern(issues, { ...KEIN_FILTER, zustaendig: "niemand" }, squad)), [12]);
});

test("Zählung: Treffer, Gesamt, offen und geschlossen der Treffer", () => {
  const t = filtern(issues, { ...KEIN_FILTER, tags: ["bug"] }, squad);
  assert.deepEqual(zaehlen(issues, t), { gesamt: 3, treffer: 2, offen: 1, geschlossen: 1 });
  assert.deepEqual(zaehlen([], []), { gesamt: 0, treffer: 0, offen: 0, geschlossen: 0 });
});

test("Optionen sind eindeutig und sortiert, Issues ohne Zyklus zählen nicht", () => {
  assert.deepEqual(optionen([...issues, i(3)]), { zyklen: ["KW45", "KW46"], tags: ["bug", "docs", "mobil"] });
});

test("Kanban-Spalten teilen nach Status", () => {
  const s = spalten(issues);
  assert.deepEqual([nrn(s.offen), nrn(s.geschlossen)], [[1, 2], [12]]);
});

test("Konflikt: Lokal behalten wird eine Änderung für GitHub, GitHub übernehmen tut nichts", () => {
  const k = { nummer: 2, feld: "status", stand: "offen", lokal: "geschlossen", entfernt: "offen" } as const;
  assert.deepEqual(entscheiden(k, "lokal"), { nummer: 2, feld: "status", von: "offen", nach: "geschlossen" });
  assert.equal(entscheiden(k, "github"), null);
});
