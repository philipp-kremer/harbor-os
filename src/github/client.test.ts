import { test } from "node:test";
import assert from "node:assert/strict";
import { restClient, testdatenClient, tokenFuer } from "./client.ts";
import type { GitIssue } from "../domain/github-sync.ts";

const issue = (nummer: number, titel: string): GitIssue => ({ nummer, titel, status: "offen", zyklus: "Z1", tags: ["x"], zustaendig: [] });

test("fehlendes Token wirft klaren Fehler mit Variablennamen", () => {
  assert.throws(() => tokenFuer("job", {}), /GITHUB_TOKEN_JOB/);
  assert.throws(() => tokenFuer("privat", { GITHUB_TOKEN_PRIVAT: "  " }), /GITHUB_TOKEN_PRIVAT/);
  assert.throws(() => restClient("selbststaendig", "o/r", {}), /GITHUB_TOKEN_SELBSTSTAENDIG/);
});

test("Token kommt je Workspace aus eigener Variable", () => {
  const env = { GITHUB_TOKEN_JOB: "j", GITHUB_TOKEN_PRIVAT: "p" };
  assert.equal(tokenFuer("job", env), "j");
  assert.equal(tokenFuer("privat", env), "p");
  assert.throws(() => tokenFuer("selbststaendig", env));
});

test("Testdaten-Client liefert Issues je Workspace getrennt", async () => {
  const daten = { job: [issue(1, "Job")], privat: [issue(2, "Privat")] };
  assert.deepEqual((await testdatenClient(daten, "job").listIssues()).map((i) => i.titel), ["Job"]);
  assert.deepEqual((await testdatenClient(daten, "privat").listIssues()).map((i) => i.titel), ["Privat"]);
  assert.deepEqual(await testdatenClient(daten, "selbststaendig").listIssues(), []);
  assert.deepEqual(await testdatenClient(daten, "job").listLabels(), ["x"]);
});

test("Testdaten-Client schreibt nur in seinen Workspace", async () => {
  const daten = { job: [issue(1, "Job")], privat: [issue(1, "Privat")] };
  const job = testdatenClient(daten, "job");
  await job.updateIssue(1, { status: "geschlossen" });
  assert.equal((await job.listIssues())[0].status, "geschlossen");
  assert.equal((await testdatenClient(daten, "privat").listIssues())[0].status, "offen");
  await assert.rejects(job.updateIssue(99, {}), /nicht gefunden/);
});

test("REST-Client mappt Issues und filtert Pull Requests (fetch ersetzt)", async () => {
  const urls: string[] = [];
  const f = (async (url: string) => {
    urls.push(url);
    return { ok: true, json: async () => [
      { number: 3, title: "T", state: "closed", milestone: { title: "Z" }, labels: [{ name: "l" }], assignees: [{ login: "u" }] },
      { number: 4, title: "PR", state: "open", milestone: null, labels: [], assignees: [], pull_request: {} },
    ] };
  }) as unknown as typeof fetch;
  const c = restClient("job", "o/r", { GITHUB_TOKEN_JOB: "t" }, f);
  assert.deepEqual(await c.listIssues(), [{ nummer: 3, titel: "T", status: "geschlossen", zyklus: "Z", tags: ["l"], zustaendig: ["u"] }]);
  assert.match(urls[0], /^https:\/\/api\.github\.com\/repos\/o\/r\/issues/);
});
