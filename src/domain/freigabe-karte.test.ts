import { test } from "node:test";
import assert from "node:assert/strict";
import { freigabeKarten, type Handzeichen } from "./freigabe-karte.ts";

const h = (id: string, actionKind: Handzeichen["actionKind"], workspace: Handzeichen["workspace"] = "job"): Handzeichen => ({
  id, workspace, agent: "Blue", actionKind, beschreibung: `Aktion ${id}`,
});

test("leer: keine Karten", () => {
  assert.deepEqual(freigabeKarten([], "job"), []);
});

test("Schreiben wartet mit Freigeben und Ablehnen", () => {
  const [k] = freigabeKarten([h("a", "schreiben")], "job");
  assert.equal(k.zustand, "wartet");
  assert.deepEqual(k.knoepfe, ["freigeben", "ablehnen"]);
});

test("Senden und Löschen sind gesperrt und haben nie einen Knopf", () => {
  const karten = freigabeKarten([h("a", "senden"), h("b", "loeschen")], "job");
  assert.deepEqual(karten.map((k) => k.zustand), ["gesperrt", "gesperrt"]);
  assert.ok(karten.every((k) => k.knoepfe.length === 0));
});

test("Lesen ist frei und braucht keine Karte", () => {
  assert.deepEqual(freigabeKarten([h("a", "lesen")], "job"), []);
});

test("filtert hart auf den Workspace", () => {
  const karten = freigabeKarten([h("a", "schreiben", "privat"), h("b", "schreiben", "selbststaendig"), h("c", "schreiben")], "job");
  assert.deepEqual(karten.map((k) => k.id), ["c"]);
});

test("Reihenfolge der Eingabe bleibt, Eingabe bleibt unverändert", () => {
  const eingabe = [h("b", "schreiben"), h("a", "senden"), h("c", "schreiben")];
  const kopie = [...eingabe];
  assert.deepEqual(freigabeKarten(eingabe, "job").map((k) => k.id), ["b", "a", "c"]);
  assert.deepEqual(eingabe, kopie);
});
