-- Aktionslog (#3). Jede Agent-Aktion wird protokolliert: Zeit, Workspace, Agent, Modell, Kosten.
-- Kosten in Nutzungseinheiten, nicht in Euro.
-- Kein Inhaltsfeld mit Absicht: Das Log hält nur Metadaten, nie Journal-Inhalte, Mailtexte oder
-- Notizen (Regel aus AGENTS.md, Abschnitt Journal). Neue Spalten dürfen keinen Freitext aus
-- Workspace-Inhalten aufnehmen.

CREATE TABLE action_log (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  occurred_at  timestamptz NOT NULL DEFAULT now(),
  workspace_id uuid NOT NULL REFERENCES workspace(id),
  agent        text NOT NULL,            -- Name aus dem Squad, z. B. Blue
  model        text NOT NULL,            -- haiku, sonnet, opus
  task_type    text NOT NULL,            -- Aufgabentyp, z. B. planen, code, sortieren
  action_kind  text NOT NULL CHECK (action_kind IN ('lesen', 'schreiben', 'senden', 'loeschen')),
  level        text NOT NULL CHECK (level IN ('frei', 'bestaetigen', 'gesperrt')),
  outcome      text NOT NULL CHECK (outcome IN ('ausgefuehrt', 'abgelehnt', 'gesperrt', 'fehlgeschlagen')),
  cost_units   integer NOT NULL DEFAULT 0 CHECK (cost_units >= 0)
);

CREATE INDEX action_log_workspace_time ON action_log (workspace_id, occurred_at);

-- Append-only: Einträge werden weder geändert noch gelöscht.
CREATE FUNCTION forbid_action_log_change() RETURNS trigger AS $$
BEGIN
  RAISE EXCEPTION 'action_log ist append-only (%)', TG_OP
    USING ERRCODE = 'check_violation';
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER action_log_append_only BEFORE UPDATE OR DELETE ON action_log
  FOR EACH ROW EXECUTE FUNCTION forbid_action_log_change();
CREATE TRIGGER action_log_no_truncate BEFORE TRUNCATE ON action_log
  FOR EACH STATEMENT EXECUTE FUNCTION forbid_action_log_change();
