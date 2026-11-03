import { test } from "node:test";
import assert from "node:assert/strict";
import { canRead, busyBlocksFor, type Scoped } from "./workspace.ts";

test("Inhalte aus Job landen nie im Privat-Kontext", () => {
  const jobNote: Scoped = { workspace: "job" };
  assert.equal(canRead(jobNote, "privat"), false);
  assert.equal(canRead(jobNote, "job"), true);
});

test("Zeitblöcke sind übergreifend, Inhalte nicht", () => {
  const blocks = [
    { workspace: "job" as const, start: new Date("2026-11-03T09:00Z"), end: new Date("2026-11-03T10:00Z") },
  ];
  const seen = busyBlocksFor(blocks);
  assert.equal(seen.length, 1);
  assert.equal(Object.keys(seen[0]).sort().join(","), "end,start,workspace");
  assert.equal(busyBlocksFor([{ ...blocks[0], end: blocks[0].start }]).length, 0);
});
