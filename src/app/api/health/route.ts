// POST /api/health (#58): Messungen von Apple Health (z. B. Health Auto Export). Ablauf und Prüfung in empfang.ts.
import { createPool } from "../../../db/client.ts";
import { speichereMessungen } from "../../../db/gesundheit.ts";
import { empfange } from "./empfang.ts";

let pool: ReturnType<typeof createPool> | undefined;

export function POST(req: Request): Promise<Response> {
  return empfange(req, {
    token: process.env.HARBOR_HEALTH_TOKEN,
    passphrase: process.env.HARBOR_PASSPHRASE,
    speichern: (messungen, passphrase) => speichereMessungen((pool ??= createPool()), messungen, passphrase),
    log: (zeile) => console.info(zeile),
  });
}
