// Isolationsregel (#2): Inhalte bleiben im eigenen Workspace.
// Übergreifend sichtbar sind nur Zeitblöcke, und die laufen über eine eigene Funktion.

export const WORKSPACE_KINDS = ["job", "selbststaendig", "privat"] as const;
export type WorkspaceKind = (typeof WORKSPACE_KINDS)[number];

export type Scoped = { readonly workspace: WorkspaceKind };

// Ein Datensatz darf nur im Kontext seines Workspaces gelesen werden.
export function canRead(record: Scoped, context: WorkspaceKind): boolean {
  return record.workspace === context;
}

// Zeitblöcke sind die einzige Ausnahme: sie tragen nur Zeit und Herkunft, keinen Inhalt.
export type BusyBlock = { readonly workspace: WorkspaceKind; readonly start: Date; readonly end: Date };

export function busyBlocksFor(blocks: readonly BusyBlock[]): BusyBlock[] {
  return blocks
    .filter((b) => b.end > b.start)
    .map((b) => ({ workspace: b.workspace, start: new Date(b.start), end: new Date(b.end) }));
}
