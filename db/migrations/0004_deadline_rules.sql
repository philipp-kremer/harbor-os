-- Wiederkehrende Fristen als Regeln (#19). Sensible Regeln (Gesundheit, Nachweise) bleiben im Workspace.
-- Das Flag sensibel wird hier nur gespeichert: der Filter sitzt in src/domain/deadlines.ts.

CREATE TABLE deadline_rule (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id   uuid NOT NULL REFERENCES workspace(id),
  name           text NOT NULL,
  intervall_tage integer NOT NULL CHECK (intervall_tage > 0),
  vorlauf_tage   integer NOT NULL DEFAULT 0 CHECK (vorlauf_tage >= 0),
  erinnerung     boolean NOT NULL DEFAULT true,
  sensibel       boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER deadline_rule_workspace_fixed BEFORE UPDATE ON deadline_rule
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
