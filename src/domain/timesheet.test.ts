import { test } from "node:test";
import assert from "node:assert/strict";
import { fromCommits, totalMinutes, merge, dayOf } from "./timesheet.ts";

const c = (zeit: string, workspace = "job", issue?: number) => ({ workspace, zeit, issue });

test("leere Liste ergibt keine Blöcke und Summe 0", () => {
  assert.deepEqual(fromCommits([]), []);
  assert.equal(totalMinutes([]), 0);
});

test("Lücke genau 60 Minuten bleibt ein Block, 61 startet einen neuen", () => {
  const eins = fromCommits([c("2026-11-03T08:00:00Z"), c("2026-11-03T09:00:00Z")]);
  assert.equal(eins.length, 1);
  assert.equal(eins[0].ende, "2026-11-03T09:00:00.000Z");
  const zwei = fromCommits([c("2026-11-03T08:00:00Z"), c("2026-11-03T09:01:00Z")]);
  assert.equal(zwei.length, 2);
});

test("Mindestdauer 15 Minuten für einzelne und dichte Commits", () => {
  const [einzeln] = fromCommits([c("2026-11-03T08:00:00Z")]);
  assert.equal(totalMinutes([einzeln]), 15);
  const [dicht] = fromCommits([c("2026-11-03T08:00:00Z"), c("2026-11-03T08:05:00Z")]);
  assert.equal(totalMinutes([dicht]), 15);
  const [lang] = fromCommits([c("2026-11-03T08:00:00Z"), c("2026-11-03T08:20:00Z")]);
  assert.equal(totalMinutes([lang]), 20);
});

test("Eingabereihenfolge egal, Workspaces getrennt", () => {
  const blocks = fromCommits([
    c("2026-11-03T08:30:00Z", "privat"),
    c("2026-11-03T08:10:00Z", "job"),
    c("2026-11-03T08:00:00Z", "job"),
  ]);
  assert.equal(blocks.length, 2);
  assert.equal(blocks.find((b) => b.workspace === "job")!.ende, "2026-11-03T08:15:00.000Z");
});

test("Tageswechsel in Berlin trennt Blöcke, auch bei kurzer Lücke", () => {
  // Winter: 22:50Z = 23:50 Berlin, 23:10Z = 00:10 Berlin am Folgetag
  const blocks = fromCommits([c("2026-11-03T22:50:00Z"), c("2026-11-03T23:10:00Z")]);
  assert.equal(blocks.length, 2);
  assert.equal(dayOf("2026-11-03T22:50:00Z"), "2026-11-03");
  assert.equal(dayOf("2026-11-03T23:10:00Z"), "2026-11-04");
});

test("Sommerzeit: Berlin-Tag wechselt um 22:00 UTC", () => {
  assert.equal(dayOf("2026-07-01T21:59:00Z"), "2026-07-01");
  assert.equal(dayOf("2026-07-01T22:00:00Z"), "2026-07-02");
  assert.equal(fromCommits([c("2026-07-01T21:50:00Z"), c("2026-07-01T22:10:00Z")]).length, 2);
});

test("Issues werden je Block gesammelt, ohne Issue kein Feld", () => {
  const [mit] = fromCommits([
    c("2026-11-03T08:00:00Z", "job", 22),
    c("2026-11-03T08:10:00Z", "job", 6),
    c("2026-11-03T08:20:00Z", "job", 22),
  ]);
  assert.deepEqual(mit.issues, [6, 22]);
  const [ohne] = fromCommits([c("2026-11-03T08:00:00Z")]);
  assert.equal("issues" in ohne, false);
});

test("ungültige Zeit wirft", () => {
  assert.throws(() => fromCommits([c("kaputt")]), /Ungültige Zeit/);
});

test("Summe über mehrere Blöcke", () => {
  const blocks = fromCommits([c("2026-11-03T08:00:00Z"), c("2026-11-03T08:30:00Z"), c("2026-11-03T12:00:00Z")]);
  assert.equal(totalMinutes(blocks), 30 + 15);
});

test("merge vereint Überlappung je Workspace, zählt nichts doppelt", () => {
  const commits = fromCommits([c("2026-11-03T08:00:00Z", "job", 22), c("2026-11-03T08:30:00Z", "job")]);
  const kal = [
    { workspace: "job", start: "2026-11-03T08:15:00.000Z", ende: "2026-11-03T09:00:00.000Z" },
    { workspace: "privat", start: "2026-11-03T08:00:00.000Z", ende: "2026-11-03T09:00:00.000Z" },
  ];
  const m = merge(commits, kal);
  assert.equal(m.length, 2);
  assert.equal(totalMinutes(m.filter((b) => b.workspace === "job")), 60);
  assert.deepEqual(m.find((b) => b.workspace === "job")!.issues, [22]);
  assert.equal(totalMinutes(merge(commits, [])), totalMinutes(commits));
});
