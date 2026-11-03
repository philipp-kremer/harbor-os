// Apple-Health-Empfänger (#58): Prüfung und Ablauf der Anfrage, ohne Next. route.ts reicht nur die echten Abhängigkeiten durch.
// Geloggt werden nur Anzahlen, nie Werte oder Token.
import { createHash, timingSafeEqual } from "node:crypto";
import { TYPEN, type Messung, type MessTyp } from "../../../db/gesundheit.ts";

export const MAX_BYTES = 1024 * 1024;

export type Abhaengigkeiten = {
  readonly token: string | undefined;
  readonly passphrase: string | undefined;
  readonly speichern: (messungen: Messung[], passphrase: string) => Promise<number>;
  readonly log?: (zeile: string) => void;
};

const antwort = (status: number, body: Record<string, unknown>) => Response.json(body, { status });

// Beide Seiten werden gehasht, so ist die Länge egal und der Vergleich läuft in konstanter Zeit.
const gleich = (a: string, b: string) => timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

const istTyp = (t: string): t is MessTyp => (TYPEN as readonly string[]).includes(t);

export async function empfange(req: Request, dep: Abhaengigkeiten): Promise<Response> {
  if (!dep.token) return antwort(503, { fehler: "Endpunkt ist aus" });
  const m = /^Bearer (.+)$/.exec(req.headers.get("authorization") ?? "");
  if (!m || !gleich(m[1]!, dep.token)) return antwort(401, { fehler: "Nicht erlaubt" });
  if (!dep.passphrase) return antwort(503, { fehler: "Speicherung nicht möglich" });

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return antwort(413, { fehler: "Zu groß (höchstens 1 MB)" });
  const roh = Buffer.from(await req.arrayBuffer());
  if (roh.length > MAX_BYTES) return antwort(413, { fehler: "Zu groß (höchstens 1 MB)" });

  let daten: unknown;
  try {
    daten = JSON.parse(roh.toString("utf8"));
  } catch {
    return antwort(400, { fehler: "Kein gültiges JSON" });
  }
  const liste = (daten as { messungen?: unknown } | null)?.messungen;
  if (!Array.isArray(liste)) return antwort(400, { fehler: "messungen fehlt" });

  const ok: Messung[] = [];
  let verworfen = 0;
  for (const e of liste as Record<string, unknown>[]) {
    if (typeof e !== "object" || e === null || typeof e.typ !== "string" || typeof e.einheit !== "string" || typeof e.wert !== "number" || !Number.isFinite(e.wert) || typeof e.start !== "string" || Number.isNaN(Date.parse(e.start)))
      return antwort(400, { fehler: "Messung hat falsche Felder (typ, start, wert, einheit)" });
    if (!istTyp(e.typ)) verworfen++;
    else ok.push({ typ: e.typ, start: new Date(e.start), wert: e.wert, einheit: e.einheit });
  }

  let gespeichert: number;
  try {
    gespeichert = await dep.speichern(ok, dep.passphrase);
  } catch {
    dep.log?.("health: speichern fehlgeschlagen");
    return antwort(500, { fehler: "Nicht gespeichert" });
  }
  dep.log?.(`health: ${gespeichert} gespeichert, ${verworfen} verworfen`);
  return antwort(200, { gespeichert, verworfen });
}
