import { test } from "node:test";
import assert from "node:assert/strict";
import { sitzungsBefehl, MAX_ZEICHEN } from "./chat.ts";

test("Befehlsform: workspace-run.sh <workspace> claude -p <nachricht>", () => {
  const r = sitzungsBefehl("job", "Hallo");
  assert.deepEqual(r, { ok: true, datei: "scripts/workspace-run.sh", args: ["job", "claude", "-p", "Hallo"], gekuerzt: false });
});

test("Nachricht bleibt ein einzelnes Argument, nie zusammengesetzt", () => {
  const boese = 'x"; rm -rf ~ #  $(id) `id`';
  const r = sitzungsBefehl("privat", boese);
  assert.ok(r.ok);
  assert.equal(r.args.length, 4);
  assert.equal(r.args[3], boese);
  assert.equal(r.datei.includes(" "), false);
});

test("unbekannter Workspace wird abgelehnt", () => {
  for (const ws of ["", "admin", "JOB", "job; ls"]) assert.equal(sitzungsBefehl(ws, "Hallo").ok, false);
});

test("leere oder Leerzeichen-Nachricht wird abgelehnt", () => {
  for (const m of ["", "   ", "\n\t "]) assert.equal(sitzungsBefehl("job", m).ok, false);
});

test("Längenlimit 4000: darüber abgeschnitten und markiert", () => {
  const genau = sitzungsBefehl("job", "a".repeat(MAX_ZEICHEN));
  assert.ok(genau.ok && !genau.gekuerzt && genau.args[3].length === MAX_ZEICHEN);
  const zuLang = sitzungsBefehl("job", "a".repeat(MAX_ZEICHEN + 1));
  assert.ok(zuLang.ok && zuLang.gekuerzt && zuLang.args[3].length === MAX_ZEICHEN);
});
