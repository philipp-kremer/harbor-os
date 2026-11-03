import { EREIGNIS_LIMIT } from "../domain/ereignisse.ts";
import { WORKSPACE_KINDS } from "../domain/workspace.ts";
import type { Todo } from "../domain/todo.ts";
import { createPool } from "../db/client.ts";
import { ereignisseFuer, schrittenFuer } from "../db/listen.ts";
import { wartendeFuer } from "../db/freigaben.ts";
import { listeFuer } from "../db/todos.ts";
import { Startseite, type Daten } from "./Startseite.tsx";

// Je Anfrage laden, die Umgebung entscheidet erst zur Laufzeit.
export const dynamic = "force-dynamic";

const LEER: Daten = { ereignisse: [], handzeichen: [], todos: [] };

// Ohne DATABASE_URL oder bei Fehlern bleiben die Leerzustände, die Seite bricht nie ab.
async function laden(): Promise<Daten> {
  if (!process.env.DATABASE_URL) return LEER;
  try {
    const pool = createPool();
    try {
      const d: Daten = { ereignisse: [], handzeichen: [], todos: [] };
      for (const w of WORKSPACE_KINDS) {
        const [ev, st, hz, td] = await Promise.all([ereignisseFuer(pool, w, EREIGNIS_LIMIT), schrittenFuer(pool, w), wartendeFuer(pool, w), listeFuer(pool, w)]);
        const ids = new Set(ev.map((e) => e.id));
        d.ereignisse.push(...ev, ...st.filter((e) => !ids.has(e.id)));
        d.handzeichen.push(...hz);
        d.todos.push(...td.map((t, i): Todo => ({ id: d.todos.length + i, workspace: w, text: t.text, done: t.erledigt })));
      }
      return d;
    } finally {
      await pool.end();
    }
  } catch {
    return LEER;
  }
}

export default async function Home() {
  return <Startseite {...(await laden())} />;
}
