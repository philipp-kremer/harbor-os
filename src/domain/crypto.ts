// Verschlüsselung sensibler Felder (#60): AES-256-GCM, Schlüssel per scrypt aus einer Passphrase.
// Nur node:crypto. Schlüssel und Passphrase werden nie gespeichert oder geloggt.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "node:crypto";

// OWASP: N=2^17, r=8, p=1 (128 MiB), maxmem mit Reserve.
export const SCRYPT = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 } as const;
export const MIN_PASSPHRASE = 12;
export const SALT_BYTES = 16;
const KEY_BYTES = 32;
const NONCE_BYTES = 12;
const TAG_BYTES = 16;

export function newSalt(): Buffer {
  return randomBytes(SALT_BYTES);
}

export function deriveKey(passphrase: string, salt: Buffer): Buffer {
  if (!passphrase) throw new Error("Passphrase fehlt");
  if (passphrase.length < MIN_PASSPHRASE) throw new Error(`Passphrase zu kurz: mindestens ${MIN_PASSPHRASE} Zeichen`);
  return scryptSync(passphrase, salt, KEY_BYTES, SCRYPT);
}

// Payload: Nonce (12) | Auth-Tag (16) | Chiffretext.
export function encrypt(klartext: string, key: Buffer): Buffer {
  const nonce = randomBytes(NONCE_BYTES);
  const cipher = createCipheriv("aes-256-gcm", key, nonce);
  const ct = Buffer.concat([cipher.update(klartext, "utf8"), cipher.final()]);
  return Buffer.concat([nonce, cipher.getAuthTag(), ct]);
}

export function decrypt(payload: Buffer, key: Buffer): string {
  if (payload.length < NONCE_BYTES + TAG_BYTES) throw new Error("Entschlüsselung fehlgeschlagen: Payload zu kurz");
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, payload.subarray(0, NONCE_BYTES));
    decipher.setAuthTag(payload.subarray(NONCE_BYTES, NONCE_BYTES + TAG_BYTES));
    return Buffer.concat([decipher.update(payload.subarray(NONCE_BYTES + TAG_BYTES)), decipher.final()]).toString("utf8");
  } catch {
    throw new Error("Entschlüsselung fehlgeschlagen: falscher Schlüssel oder veränderte Daten");
  }
}
