-- Sensible Fristen verschlüsselt speichern (#60). Für sensible Regeln steht der Name nur in
-- name_verschluesselt (Salt | Nonce | Auth-Tag | Chiffretext), name hält den Platzhalter.
-- Der Schlüssel wird aus der Passphrase abgeleitet und nie gespeichert.

ALTER TABLE deadline_rule ADD COLUMN name_verschluesselt bytea;

ALTER TABLE deadline_rule ADD CONSTRAINT deadline_rule_sensibel_verschluesselt
  CHECK (NOT sensibel OR (name = '[verschlüsselt]' AND name_verschluesselt IS NOT NULL));
