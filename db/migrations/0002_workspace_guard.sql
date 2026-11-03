-- Workspace-Sperren (#2, Befunde H2 und H3 aus docs/security/review-2026-11.md).
-- Ein Eintrag bleibt in seinem Workspace. Ein GitHub-Repo gehört höchstens einem Raum,
-- über alle Workspaces hinweg.

ALTER TABLE room_source ADD COLUMN repo_id bigint;
CREATE UNIQUE INDEX room_source_repo_id_unique ON room_source (repo_id) WHERE repo_id IS NOT NULL;

CREATE FUNCTION forbid_workspace_change() RETURNS trigger AS $$
BEGIN
  IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id THEN
    RAISE EXCEPTION 'workspace_id ist unveränderlich (%.%)', TG_TABLE_NAME, OLD.id
      USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER github_connection_workspace_fixed BEFORE UPDATE ON github_connection
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
CREATE TRIGGER room_workspace_fixed BEFORE UPDATE ON room
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
CREATE TRIGGER room_source_workspace_fixed BEFORE UPDATE ON room_source
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
