// Journal speichern und lesen (#46). Der Text liegt nur verschlüsselt in der Zeile: Salt | Nonce | Auth-Tag | Chiffretext.
// Ohne Passphrase gibt es einen Fehler, nie Klartext in der Datenbank. Nur der Workspace privat (Migration 0008).
import { SALT_BYTES, decrypt, deriveKey, encrypt, newSalt } from "../domain/crypto.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";
import type { Readable } from "./ereignisse.ts";

export type NeuerEintrag = { readonly text: string; readonly stimmung?: number | null; readonly tags?: readonly string[] };
export type JournalEintrag = { readonly id: string; readonly angelegt_am: Date; readonly stimmung: number | null; readonly tags: string[]; readonly text: string };

function braucht(passphrase?: string): string {
  if (!passphrase) throw new Error("Passphrase fehlt: Journal wird nie unverschlüsselt gespeichert");
  return passphrase;
}

// Stimmung 1 bis 5 oder leer. Gibt die neue id zurück.
export async function anlegen(db: Readable, workspace: WorkspaceKind, eintrag: NeuerEintrag, passphrase?: string): Promise<string> {
  const pass = braucht(passphrase);
  if (!eintrag.text.trim()) throw new Error("Der Eintrag ist leer");
  const s = eintrag.stimmung ?? null;
  if (s !== null && !(Number.isInteger(s) && s >= 1 && s <= 5)) throw new Error("Stimmung muss 1 bis 5 sein");
  const salt = newSalt();
  const blob = Buffer.concat([salt, encrypt(eintrag.text, deriveKey(pass, salt))]);
  const { rows } = await db.query(
    `INSERT INTO journal_eintrag (workspace_id, kind, stimmung, tags, text_verschluesselt)
     SELECT id, kind, $2, $3, $4 FROM workspace WHERE kind = $1 RETURNING id`,
    [workspace, s, (eintrag.tags ?? []).map((t) => t.trim()).filter(Boolean), blob],
  );
  return (rows[0] as { id: string }).id;
}

// Neueste zuerst. Falsche Passphrase wirft, ohne Passphrase gibt es nichts.
// shortcut: ein scrypt-Lauf je Eintrag (Salt je Zeile); bei langen Journalen später seitenweise laden.
export async function lesen(db: Readable, workspace: WorkspaceKind, passphrase?: string, limit = 100): Promise<JournalEintrag[]> {
  const pass = braucht(passphrase);
  const { rows } = await db.query(
    `SELECT j.id, j.angelegt_am, j.stimmung, j.tags, j.text_verschluesselt
       FROM journal_eintrag j JOIN workspace w ON w.id = j.workspace_id
      WHERE w.kind = $1 ORDER BY j.angelegt_am DESC, j.id LIMIT $2`,
    [workspace, limit],
  );
  return (rows as { id: string; angelegt_am: Date; stimmung: number | null; tags: string[]; text_verschluesselt: Uint8Array }[]).map((r) => {
    const blob = Buffer.from(r.text_verschluesselt);
    const key = deriveKey(pass, blob.subarray(0, SALT_BYTES));
    return { id: r.id, angelegt_am: r.angelegt_am, stimmung: r.stimmung, tags: r.tags, text: decrypt(blob.subarray(SALT_BYTES), key) };
  });
}

// Nur die Funktion. Die Bestätigung des Nutzers holt die Oberfläche vorher. Gibt zurück, ob eine Zeile gelöscht wurde.
export async function loeschen(db: Readable, workspace: WorkspaceKind, id: string): Promise<boolean> {
  const { rows } = await db.query(
    `DELETE FROM journal_eintrag WHERE id = $2 AND workspace_id = (SELECT id FROM workspace WHERE kind = $1) RETURNING id`,
    [workspace, id],
  );
  return rows.length === 1;
}
