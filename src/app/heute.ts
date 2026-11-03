import type { WorkspaceKind } from "../domain/workspace.ts";

export const WORKSPACE_LABELS: Record<WorkspaceKind, string> = {
  job: "Job",
  selbststaendig: "Selbstständigkeit",
  privat: "Privat",
};

export function greeting(hour: number): string {
  if (hour < 11) return "Guten Morgen.";
  if (hour < 18) return "Guten Tag.";
  return "Guten Abend.";
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" });
}
