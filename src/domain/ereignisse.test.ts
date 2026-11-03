import { test } from "node:test";
import assert from "node:assert/strict";
import { ereignisseFor, formatEreignis, type EreignisZeile } from "./ereignisse.ts";

const z = (id: string, minute: number, workspace: EreignisZeile["workspace"] = "job"): EreignisZeile => ({
  id, occurred_at: new Date(Date.UTC(2026, 10, 3, 9, minute)), workspace, agent: "Blue", task_type: "code", model: "sonnet", cost_units: 2, outcome: "ausgefuehrt",
});

test("filtert hart auf den Workspace", () => {
  const out = ereignisseFor([z("a", 1), z("b", 2, "privat"), z("c", 3, "selbststaendig")], "job");
  assert.deepEqual(out.map((e) => e.id), ["a"]);
});

test("neueste zuerst, Eingabe bleibt unverändert", () => {
  const input = [z("a", 1), z("c", 3), z("b", 2)];
  assert.deepEqual(ereignisseFor(input, "job").map((e) => e.id), ["c", "b", "a"]);
  assert.deepEqual(input.map((e) => e.id), ["a", "c", "b"]);
});

test("Limit gilt, Standard 50", () => {
  assert.equal(ereignisseFor([z("a", 1), z("b", 2), z("c", 3)], "job", 2).length, 2);
  const viele = Array.from({ length: 60 }, (_, i) => z(`e${i}`, i));
  assert.equal(ereignisseFor(viele, "job").length, 50);
  assert.equal(ereignisseFor(viele, "job")[0].id, "e59");
});

test("leere Liste und fremder Workspace ergeben nichts", () => {
  assert.deepEqual(ereignisseFor([], "job"), []);
  assert.deepEqual(ereignisseFor([z("a", 1)], "privat"), []);
});

test("Anzeigezeile: Zeit in Berlin, Kosten, Ergebnis", () => {
  assert.deepEqual(formatEreignis(z("a", 5)), {
    id: "a", zeit: "03.11. 10:05", workspace: "job", agent: "Blue", schritt: "code", modell: "sonnet", kosten: "2 Einheiten", ergebnis: "ausgeführt",
  });
  const row = formatEreignis({ ...z("b", 0), cost_units: 1, outcome: "gesperrt" });
  assert.equal(row.kosten, "1 Einheit");
  assert.equal(row.ergebnis, "gesperrt");
});
