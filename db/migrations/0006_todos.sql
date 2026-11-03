-- To-dos (#63). Je Workspace, mit unveränderlicher workspace_id (Trigger aus 0002).
-- Nur der kurze Aufgabentext, keine Journal-Inhalte, Mailtexte oder Notizen.

CREATE TABLE todo (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspace(id),
  text         text NOT NULL CHECK (length(text) BETWEEN 1 AND 200),
  erledigt     boolean NOT NULL DEFAULT false,
  angelegt_am  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX todo_workspace_time ON todo (workspace_id, angelegt_am);

CREATE TRIGGER todo_workspace_fixed BEFORE UPDATE ON todo
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
