import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const script = join(import.meta.dirname, "workspace-run.sh");
const vars = ["GH_CONFIG_DIR", "GIT_CONFIG_GLOBAL", "CLAUDE_CONFIG_DIR", "GIT_SSH_COMMAND"];

function run(home: string, ...args: string[]) {
  return spawnSync("bash", [script, ...args], { env: { ...process.env, HOME: home }, encoding: "utf8" });
}

function withHome(fn: (home: string) => void) {
  const home = mkdtempSync(join(tmpdir(), "harbor-ws-"));
  try {
    fn(home);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

test("Variablen sind je Workspace verschieden und liegen unter HOME", () =>
  withHome((home) => {
    const seen = new Map<string, string[]>();
    for (const ws of ["job", "selbststaendig", "privat"]) {
      const r = run(home, ws, "sh", "-c", vars.map((v) => `echo "$${v}"`).join(";"));
      assert.equal(r.status, 0, r.stderr);
      const values = r.stdout.trim().split("\n");
      values.forEach((v) => assert.ok(v.includes(`${home}/.config/harbor-os/${ws}/`), v));
      seen.set(ws, values);
    }
    vars.forEach((_, i) => {
      const column = [...seen.values()].map((v) => v[i]);
      assert.equal(new Set(column).size, 3);
    });
  }));

test("Kindprozess sieht HARBOR_PASSPHRASE und DATABASE_URL nicht", () =>
  withHome((home) => {
    const env = { ...process.env, HOME: home, HARBOR_PASSPHRASE: "geheim-geheim-1", DATABASE_URL: "postgres://x" };
    const r = spawnSync("bash", [script, "job", "sh", "-c", 'echo "[$HARBOR_PASSPHRASE][$DATABASE_URL]"'], { env, encoding: "utf8" });
    assert.equal(r.stdout.trim(), "[][]", r.stderr);
  }));

test("git config --global liest nur den Workspace-Wert", () =>
  withHome((home) => {
    for (const ws of ["job", "privat"]) {
      run(home, ws, "git", "config", "--global", "user.name", `Name ${ws}`);
    }
    assert.equal(run(home, "job", "git", "config", "--global", "user.name").stdout.trim(), "Name job");
    assert.equal(run(home, "privat", "git", "config", "--global", "user.name").stdout.trim(), "Name privat");
  }));

test("unbekannter Workspace scheitert", () =>
  withHome((home) => {
    const r = run(home, "firma", "true");
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /unbekannt/);
  }));

test("ohne Argumente scheitert", () =>
  withHome((home) => {
    const r = run(home);
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /fehlt/);
  }));

test("ohne Befehl scheitert", () =>
  withHome((home) => {
    assert.notEqual(run(home, "job").status, 0);
  }));
