// Zeiterfassung (#22): Zeitblöcke aus Commits. Reine Funktionen, keine Verbindung zu GitHub.
export type CommitInput = { workspace: string; zeit: string; issue?: number };
export type CalendarBlock = { workspace: string; start: string; ende: string };
export type TimeBlock = CalendarBlock & { issues?: number[] };

const MIN = 60_000;
export const GAP_MINUTES = 60;
export const MIN_BLOCK_MINUTES = 15;
export const ZONE = "Europe/Berlin";

const dayFormat = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit" });

// Kalendertag (YYYY-MM-DD) in Europe/Berlin.
export function dayOf(iso: string): string {
  return dayFormat.format(new Date(iso));
}

// Je Tag und Workspace: Lücke über 60 Minuten startet einen neuen Block, Mindestdauer 15 Minuten.
export function fromCommits(commits: CommitInput[]): TimeBlock[] {
  const sorted = commits
    .map((c) => ({ ...c, ms: Date.parse(c.zeit) }))
    .map((c) => {
      if (Number.isNaN(c.ms)) throw new Error(`Ungültige Zeit: ${c.zeit}`);
      return c;
    })
    .sort((a, b) => a.ms - b.ms);

  const open = new Map<string, { workspace: string; start: number; last: number; issues: Set<number> }>();
  const blocks: TimeBlock[] = [];
  const close = (key: string) => {
    const b = open.get(key)!;
    const block: TimeBlock = {
      workspace: b.workspace,
      start: new Date(b.start).toISOString(),
      ende: new Date(Math.max(b.last, b.start + MIN_BLOCK_MINUTES * MIN)).toISOString(),
    };
    if (b.issues.size) block.issues = [...b.issues].sort((x, y) => x - y);
    blocks.push(block);
    open.delete(key);
  };

  for (const c of sorted) {
    const key = `${c.workspace}|${dayOf(c.zeit)}`;
    const b = open.get(key);
    if (b && c.ms - b.last > GAP_MINUTES * MIN) close(key);
    const cur = open.get(key) ?? { workspace: c.workspace, start: c.ms, last: c.ms, issues: new Set<number>() };
    cur.last = c.ms;
    if (c.issue !== undefined) cur.issues.add(c.issue);
    open.set(key, cur);
  }
  for (const key of [...open.keys()]) close(key);
  return blocks.sort((a, b) => a.start.localeCompare(b.start) || a.workspace.localeCompare(b.workspace));
}

export function totalMinutes(blocks: CalendarBlock[]): number {
  return blocks.reduce((sum, b) => sum + (Date.parse(b.ende) - Date.parse(b.start)) / MIN, 0);
}

// Kalender-Schnittstelle (#6), noch ungenutzt. Überlappende Blöcke eines Workspaces werden vereint, nichts doppelt gezählt.
export function merge(commitBlocks: TimeBlock[], calendarBlocks: CalendarBlock[]): TimeBlock[] {
  const all: TimeBlock[] = [...commitBlocks, ...calendarBlocks].sort(
    (a, b) => a.workspace.localeCompare(b.workspace) || Date.parse(a.start) - Date.parse(b.start),
  );
  const out: TimeBlock[] = [];
  for (const b of all) {
    const prev = out[out.length - 1];
    if (prev && prev.workspace === b.workspace && Date.parse(b.start) <= Date.parse(prev.ende)) {
      if (Date.parse(b.ende) > Date.parse(prev.ende)) prev.ende = b.ende;
      if (b.issues) prev.issues = [...new Set([...(prev.issues ?? []), ...b.issues])].sort((x, y) => x - y);
    } else {
      out.push({ ...b, ...(b.issues ? { issues: [...b.issues] } : {}) });
    }
  }
  return out.sort((a, b) => a.start.localeCompare(b.start) || a.workspace.localeCompare(b.workspace));
}
