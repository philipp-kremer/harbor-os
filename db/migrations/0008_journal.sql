-- Journal (#46). Nur im Workspace privat. Der Text liegt nur verschlüsselt in der Zeile
-- (Salt | Nonce | Auth-Tag | Chiffretext), der Schlüssel kommt aus der Passphrase und wird nie gespeichert.
-- Stimmung und Tags bleiben lesbar, damit Durchschnitt und Trend ohne Entschlüsselung möglich sind (Q3, Q4).

-- Voraussetzung für den zusammengesetzten Schlüssel unten.
ALTER TABLE workspace ADD CONSTRAINT workspace_id_kind_unique UNIQUE (id, kind);

CREATE TABLE journal_eintrag (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id        uuid NOT NULL,
  kind                workspace_kind NOT NULL DEFAULT 'privat',
  angelegt_am         timestamptz NOT NULL DEFAULT now(),
  stimmung            smallint CHECK (stimmung BETWEEN 1 AND 5),
  tags                text[] NOT NULL DEFAULT '{}',
  text_verschluesselt bytea NOT NULL,
  -- Nur der Workspace privat darf Einträge haben.
  CONSTRAINT journal_nur_privat CHECK (kind = 'privat'),
  CONSTRAINT journal_workspace_privat FOREIGN KEY (workspace_id, kind) REFERENCES workspace (id, kind)
);

CREATE INDEX journal_workspace_zeit ON journal_eintrag (workspace_id, angelegt_am DESC);

CREATE TRIGGER journal_workspace_fixed BEFORE UPDATE ON journal_eintrag
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
