// Regeln speichern und lesen (#60). Sensible Namen liegen nur verschlüsselt in der Zeile.
// Gespeichert wird Salt | Payload (Nonce, Auth-Tag, Chiffretext); Salt je Datensatz.
import { SALT_BYTES, decrypt, deriveKey, encrypt, newSalt } from "../domain/crypto.ts";
import type { Queryable } from "./action-log.ts";

export const PLATZHALTER = "[verschlüsselt]";

export type NewRule = {
  readonly workspace_id: string;
  readonly name: string;
  readonly intervall_tage: number;
  readonly vorlauf_tage?: number;
  readonly sensibel?: boolean;
};

export type StoredRule = NewRule & { readonly id: string };

type Row = { id: string; workspace_id: string; name: string; intervall_tage: number; vorlauf_tage: number; sensibel: boolean; name_verschluesselt: Uint8Array | null };
export type ReadDb = { query(sql: string, params: unknown[]): Promise<{ rows: Row[] }> };

// Die Passphrase kommt nur zur Laufzeit aus der Umgebung.
export function passphraseFromEnv(): string {
  const p = process.env.HARBOR_PASSPHRASE;
  if (!p) throw new Error("HARBOR_PASSPHRASE fehlt");
  return p;
}

export async function saveRule(db: Queryable, rule: NewRule, passphrase?: string): Promise<void> {
  let name = rule.name;
  let blob: Buffer | null = null;
  if (rule.sensibel) {
    if (!passphrase) throw new Error("Passphrase fehlt");
    const salt = newSalt();
    blob = Buffer.concat([salt, encrypt(rule.name, deriveKey(passphrase, salt))]);
    name = PLATZHALTER;
  }
  await db.query(
    `INSERT INTO deadline_rule (workspace_id, name, intervall_tage, vorlauf_tage, sensibel, name_verschluesselt)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [rule.workspace_id, name, rule.intervall_tage, rule.vorlauf_tage ?? 0, rule.sensibel ?? false, blob],
  );
}

// Ohne Passphrase werden sensible Regeln nicht geliefert, auch nicht mit Platzhalter.
export async function readRules(db: ReadDb, workspace_id: string, passphrase?: string): Promise<StoredRule[]> {
  const { rows } = await db.query(
    `SELECT id, workspace_id, name, intervall_tage, vorlauf_tage, sensibel, name_verschluesselt
     FROM deadline_rule WHERE workspace_id = $1 ORDER BY created_at, id`,
    [workspace_id],
  );
  return rows.flatMap((r) => {
    const base = { id: r.id, workspace_id: r.workspace_id, intervall_tage: r.intervall_tage, vorlauf_tage: r.vorlauf_tage, sensibel: r.sensibel };
    if (!r.sensibel) return [{ ...base, name: r.name }];
    if (!passphrase) return [];
    const blob = Buffer.from(r.name_verschluesselt!);
    const key = deriveKey(passphrase, blob.subarray(0, SALT_BYTES));
    return [{ ...base, name: decrypt(blob.subarray(SALT_BYTES), key) }];
  });
}
