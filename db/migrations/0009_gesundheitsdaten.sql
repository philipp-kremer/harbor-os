-- Gesundheitsdaten (#58), z. B. von Apple Health. Nur im Workspace privat (wie das Journal, 0008).
-- Der Wert liegt nur verschlüsselt in der Zeile (Salt | Nonce | Auth-Tag | Chiffretext), der Schlüssel kommt aus der
-- Passphrase und wird nie gespeichert. Typ und Zeit bleiben lesbar, damit Anzahl, Durchschnitt und Trend möglich sind (Q4).

CREATE TABLE gesundheit_messung (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id        uuid NOT NULL,
  kind                workspace_kind NOT NULL DEFAULT 'privat',
  typ                 text NOT NULL CHECK (typ IN ('training', 'schlaf', 'puls', 'schritte')),
  zeit                timestamptz NOT NULL,
  wert_verschluesselt bytea NOT NULL,
  CONSTRAINT gesundheit_nur_privat CHECK (kind = 'privat'),
  CONSTRAINT gesundheit_workspace_privat FOREIGN KEY (workspace_id, kind) REFERENCES workspace (id, kind)
);

CREATE INDEX gesundheit_workspace_typ_zeit ON gesundheit_messung (workspace_id, typ, zeit);

CREATE TRIGGER gesundheit_workspace_fixed BEFORE UPDATE ON gesundheit_messung
  FOR EACH ROW EXECUTE FUNCTION forbid_workspace_change();
