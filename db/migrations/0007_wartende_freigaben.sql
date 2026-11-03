-- Wartende Freigaben (#33). Je Workspace, mit unveränderlicher workspace_id (Trigger aus 0002).
-- Nur Metadaten: Agent, Art der Aktion und ein kurzes Ziel, nie Inhalte (Mailtexte, Notizen, Journal).
-- Ausgeführt wird hier nichts: "bestaetigt" heißt nur, dass der Nutzer in der Oberfläche zugestimmt hat.

CREATE TABLE freigabe (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id     uuid NOT NULL REFERENCES workspace(id),
  agent            text NOT NULL CHECK (length(agent) BETWEEN 1 AND 50),
  aktion           text NOT NULL CHECK (aktion IN ('schreiben', 'senden', 'loeschen')),
  ziel             text NOT NULL CHECK (length(ziel) BETWEEN 1 AND 200),
  stufe            text NOT NULL CHECK (stufe IN ('bestaetigen', 'gesperrt')),
  zustand          text NOT NULL DEFAULT 'wartet' CHECK (zustand IN ('wartet', 'bestaetigt', 'verworfen')),
  bestaetigt_durch text,
  angelegt_am      timestamptz NOT NULL DEFAULT now(),
  -- Die Stufe folgt der Aktion (decide, #3): Schreiben bestätigen, Senden und Löschen gesperrt.
  CONSTRAINT freigabe_stufe_passt CHECK ((aktion = 'schreiben') = (stufe = 'bestaetigen')),
  -- Gesperrte Aktionen werden nie bestätigt.
  CONSTRAINT freigabe_gesperrt_nie_bestaetigt CHECK (stufe <> 'gesperrt' OR zustand <> 'bestaetigt'),
  -- Bestätigt wird nur von der Oberfläche, nie von einem Agenten.
  CONSTRAINT freigabe_nur_oberflaeche CHECK (zustand <> 'bestaetigt' OR coalesce(bestaetigt_durch, '') = 'oberflaeche')
);

CREATE INDEX freigabe_workspace_zustand ON freigabe (workspace_id, zustand, angelegt_am);

CREATE TRIGGER freigabe_workspace_fixed BEFORE UPDATE ON freigabe
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
