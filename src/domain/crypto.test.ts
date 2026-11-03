import { test } from "node:test";
import assert from "node:assert/strict";
import { decrypt, deriveKey, encrypt, newSalt } from "./crypto.ts";

const salt = newSalt();
const key = deriveKey("richtige-passphrase", salt);

test("Round-Trip", () => {
  assert.equal(decrypt(encrypt("Kontrolltermin Arzt äöü", key), key), "Kontrolltermin Arzt äöü");
});

test("falsche Passphrase scheitert", () => {
  assert.throws(() => decrypt(encrypt("geheim", key), deriveKey("falsche-passphrase", salt)), /falscher Schlüssel/);
});

test("anderer Salt ergibt anderen Schlüssel", () => {
  assert.throws(() => decrypt(encrypt("geheim", key), deriveKey("richtige-passphrase", newSalt())), /Entschlüsselung/);
});

test("verändertes Payload scheitert", () => {
  const p = encrypt("geheim", key);
  p[p.length - 1] ^= 1;
  assert.throws(() => decrypt(p, key), /veränderte Daten/);
  assert.throws(() => decrypt(Buffer.alloc(3), key), /zu kurz/);
});

test("zwei Verschlüsselungen desselben Texts unterscheiden sich", () => {
  assert.notDeepEqual(encrypt("gleich", key), encrypt("gleich", key));
});

test("zu kurze Passphrase wird abgelehnt", () => {
  assert.throws(() => deriveKey("elf-zeichen", salt), /zu kurz/);
  assert.doesNotThrow(() => deriveKey("zwoelf-zeich", salt));
});

test("leere Passphrase wird abgelehnt", () => {
  assert.throws(() => deriveKey("", salt), /Passphrase fehlt/);
});
