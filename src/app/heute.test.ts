import { test } from "node:test";
import assert from "node:assert/strict";
import { greeting } from "./heute.ts";

test("Begrüßung nach Stunde", () => {
  assert.equal(greeting(0), "Guten Morgen.");
  assert.equal(greeting(10), "Guten Morgen.");
  assert.equal(greeting(11), "Guten Tag.");
  assert.equal(greeting(17), "Guten Tag.");
  assert.equal(greeting(18), "Guten Abend.");
  assert.equal(greeting(23), "Guten Abend.");
});
