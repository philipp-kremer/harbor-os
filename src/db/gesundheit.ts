// Gesundheitsmessungen speichern (#58). Der Wert liegt nur verschlüsselt in der Zeile, nur im Workspace privat (Migration 0009).
// Ohne Passphrase wird nichts gespeichert. Ein Schlüssel je Aufruf (ein scrypt-Lauf), Nonce je Zeile.
import { deriveKey, encrypt, newSalt } from "../domain/crypto.ts";
import type { Readable } from "./ereignisse.ts";

// Freigegebene Typen. Alles andere wird verworfen.
export const TYPEN = ["training", "schlaf", "puls", "schritte"] as const;
export type MessTyp = (typeof TYPEN)[number];
export type Messung = { readonly typ: MessTyp; readonly start: Date; readonly wert: number; readonly einheit: string };

export async function speichereMessungen(db: Readable, messungen: readonly Messung[], passphrase?: string): Promise<number> {
  if (!passphrase) throw new Error("Passphrase fehlt: Gesundheitsdaten werden nie unverschlüsselt gespeichert");
  if (messungen.length === 0) return 0;
  const salt = newSalt();
  const key = deriveKey(passphrase, salt);
  const blobs = messungen.map((m) => Buffer.concat([salt, encrypt(JSON.stringify({ wert: m.wert, einheit: m.einheit }), key)]).toString("hex"));
  const { rows } = await db.query(
    `INSERT INTO gesundheit_messung (workspace_id, kind, typ, zeit, wert_verschluesselt)
     SELECT w.id, w.kind, t.typ, t.zeit, decode(t.blob, 'hex')
       FROM workspace w, unnest($1::text[], $2::timestamptz[], $3::text[]) AS t(typ, zeit, blob)
      WHERE w.kind = 'privat' RETURNING id`,
    [messungen.map((m) => m.typ), messungen.map((m) => m.start.toISOString()), blobs],
  );
  return rows.length;
}
