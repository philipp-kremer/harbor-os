import type { Feld, GitIssue, Wert } from "../domain/github-sync.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";

// Schmaler GitHub-Client (#8). Ein Token je Workspace, nie geteilt.

export type GithubClient = {
  listIssues(): Promise<GitIssue[]>;
  listMilestones(): Promise<string[]>;
  listLabels(): Promise<string[]>;
  updateIssue(nummer: number, felder: Partial<Record<Feld, Wert>>): Promise<void>;
};

const TOKEN_VAR: Record<WorkspaceKind, string> = {
  job: "GITHUB_TOKEN_JOB",
  selbststaendig: "GITHUB_TOKEN_SELBSTSTAENDIG",
  privat: "GITHUB_TOKEN_PRIVAT",
};

export function tokenFuer(workspace: WorkspaceKind, env: Record<string, string | undefined> = process.env): string {
  const name = TOKEN_VAR[workspace];
  const token = env[name]?.trim();
  if (!token) throw new Error(`GitHub-Token fehlt: ${name} ist nicht gesetzt (Workspace ${workspace}).`);
  return token;
}

type RestIssue = { number: number; title: string; state: string; milestone: { title: string } | null; labels: ({ name: string } | string)[]; assignees: { login: string }[]; pull_request?: unknown };

export function restClient(workspace: WorkspaceKind, repo: string, env: Record<string, string | undefined> = process.env, f: typeof fetch = fetch): GithubClient {
  const token = tokenFuer(workspace, env);
  const base = `https://api.github.com/repos/${repo}`;
  const call = async (pfad: string, init?: RequestInit) => {
    const r = await f(base + pfad, { ...init, headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json" } });
    if (!r.ok) throw new Error(`GitHub ${r.status} bei ${pfad}`);
    return r.json();
  };
  return {
    async listIssues() {
      const roh = (await call("/issues?state=all&per_page=100")) as RestIssue[];
      return roh
        .filter((i) => !i.pull_request)
        .map((i): GitIssue => ({
          nummer: i.number,
          titel: i.title,
          status: i.state === "closed" ? "geschlossen" : "offen",
          zyklus: i.milestone?.title ?? null,
          tags: i.labels.map((l) => (typeof l === "string" ? l : l.name)),
          zustaendig: i.assignees.map((a) => a.login),
        }));
    },
    async listMilestones() {
      return ((await call("/milestones?state=all&per_page=100")) as { title: string }[]).map((m) => m.title);
    },
    async listLabels() {
      return ((await call("/labels?per_page=100")) as { name: string }[]).map((l) => l.name);
    },
    async updateIssue(nummer, felder) {
      const body: Record<string, unknown> = {};
      if (felder.titel !== undefined) body.title = felder.titel;
      if (felder.status !== undefined) body.state = felder.status === "geschlossen" ? "closed" : "open";
      if (felder.tags !== undefined) body.labels = felder.tags;
      if (felder.zustaendig !== undefined) body.assignees = felder.zustaendig;
      if (felder.zyklus !== undefined) {
        const ms = (await call("/milestones?state=all&per_page=100")) as { number: number; title: string }[];
        const m = ms.find((x) => x.title === felder.zyklus);
        if (felder.zyklus !== null && !m) throw new Error(`Zyklus nicht gefunden: ${felder.zyklus}`);
        body.milestone = m?.number ?? null;
      }
      await call(`/issues/${nummer}`, { method: "PATCH", body: JSON.stringify(body) });
    },
  };
}

// Testmodus ohne Token: Beispieldaten je Workspace, gleiche Schnittstelle, kein Netz.
export function testdatenClient(daten: Partial<Record<WorkspaceKind, GitIssue[]>>, workspace: WorkspaceKind): GithubClient {
  const issues = (daten[workspace] ?? []).map((i) => ({ ...i }));
  return {
    async listIssues() {
      return issues.map((i) => ({ ...i }));
    },
    async listMilestones() {
      return [...new Set(issues.flatMap((i) => (i.zyklus ? [i.zyklus] : [])))];
    },
    async listLabels() {
      return [...new Set(issues.flatMap((i) => i.tags))];
    },
    async updateIssue(nummer, felder) {
      const i = issues.findIndex((x) => x.nummer === nummer);
      if (i < 0) throw new Error(`Issue ${nummer} nicht gefunden`);
      issues[i] = { ...issues[i], ...felder } as GitIssue;
    },
  };
}
