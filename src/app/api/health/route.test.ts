import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_BYTES, empfange, type Abhaengigkeiten } from "./empfang.ts";

const TOKEN = "test-token-nur-fuer-tests";
const m = (typ: string, wert = 1) => ({ typ, start: "2026-11-03T08:00:00Z", wert, einheit: "x" });

function setup(over: Partial<Abhaengigkeiten> = {}) {
  const gespeichert: unknown[][] = [];
  const logs: string[] = [];
  const dep: Abhaengigkeiten = {
    token: TOKEN,
    passphrase: "test-passphrase-123",
    speichern: async (liste) => (gespeichert.push(liste), liste.length),
    log: (z) => logs.push(z),
    ...over,
  };
  const post = (body: string, auth: string | null = `Bearer ${TOKEN}`) =>
    empfange(new Request("http://x/api/health", { method: "POST", body, headers: auth === null ? {} : { authorization: auth } }), dep);
  return { post, gespeichert, logs };
}

test("kein Token in der Umgebung: 503, nichts gespeichert", async () => {
  const { post, gespeichert } = setup({ token: undefined });
  assert.equal((await post(JSON.stringify({ messungen: [m("puls")] }))).status, 503);
  assert.equal(gespeichert.length, 0);
});

test("Token fehlt oder falsch (auch anderes Schema, andere Länge): 401", async () => {
  const { post, gespeichert } = setup();
  const body = JSON.stringify({ messungen: [m("puls")] });
  for (const auth of [null, "Bearer falsch", `Bearer ${TOKEN}x`, `Basic ${TOKEN}`, "Bearer "]) assert.equal((await post(body, auth)).status, 401);
  assert.equal(gespeichert.length, 0);
});

test("ohne Passphrase: 503, nichts gespeichert", async () => {
  const { post, gespeichert } = setup({ passphrase: undefined });
  assert.equal((await post(JSON.stringify({ messungen: [m("puls")] }))).status, 503);
  assert.equal(gespeichert.length, 0);
});

test("zu groß: 413, genau am Limit nicht", async () => {
  const { post, gespeichert } = setup();
  assert.equal((await post(" ".repeat(MAX_BYTES + 1))).status, 413);
  assert.equal(gespeichert.length, 0);
  const rumpf = JSON.stringify({ messungen: [] });
  assert.equal((await post(rumpf + " ".repeat(MAX_BYTES - rumpf.length))).status, 200);
});

test("kaputtes JSON, falsche Form, falsche Typen: 400", async () => {
  const { post, gespeichert } = setup();
  const bodies = ["nope", "{}", JSON.stringify({ messungen: "x" }), JSON.stringify({ messungen: [{ typ: "puls" }] }), JSON.stringify({ messungen: [{ ...m("puls"), wert: "72" }] }), JSON.stringify({ messungen: [{ ...m("puls"), start: "gestern" }] }), JSON.stringify({ messungen: [null] })];
  for (const body of bodies) assert.equal((await post(body)).status, 400);
  assert.equal(gespeichert.length, 0);
});

test("freigegebene Typen werden gespeichert, andere verworfen und gezählt, Log ohne Werte", async () => {
  const { post, gespeichert, logs } = setup();
  const res = await post(JSON.stringify({ messungen: [m("training"), m("schlaf"), m("puls", 4242), m("schritte"), m("blutzucker"), m("gewicht")] }));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { gespeichert: 4, verworfen: 2 });
  assert.deepEqual((gespeichert[0] as { typ: string }[]).map((x) => x.typ), ["training", "schlaf", "puls", "schritte"]);
  assert.deepEqual(logs, ["health: 4 gespeichert, 2 verworfen"]);
  assert.ok(!logs.join().includes("4242") && !logs.join().includes(TOKEN));
});

test("Fehler beim Speichern: 500 ohne Details", async () => {
  const { post, logs } = setup({ speichern: async () => { throw new Error("geheimer-wert-4242"); } });
  const res = await post(JSON.stringify({ messungen: [m("puls")] }));
  assert.equal(res.status, 500);
  assert.ok(!(await res.text()).includes("4242") && !logs.join().includes("4242"));
});
