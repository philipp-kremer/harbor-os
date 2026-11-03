import { WORKSPACE_KINDS, type WorkspaceKind } from "../../domain/workspace.ts";
import { WORKSPACE_LABELS } from "../heute.ts";
import s from "./Explorer.module.scss";

// Rollen laut AGENTS.md. Status gibt es erst mit den Ereignissen (#31), darum hier keiner.
const SQUAD = [
  ["Gold", "Lead"], ["Blue", "Builder"], ["Amber", "Scout"], ["Coral", "Design"],
  ["Slate", "Tester"], ["Violet", "Wächter"], ["Ivory", "Chronist"],
] as const;
const WS_CLASS: Record<WorkspaceKind, string> = { job: s.job, selbststaendig: s.self, privat: s.priv };

type Props = { workspace: WorkspaceKind; onWorkspace: (k: WorkspaceKind) => void };

export function Explorer({ workspace, onWorkspace }: Props) {
  return (
    <aside className={s.explorer} aria-label="Explorer">
      <section aria-labelledby="ex-ws">
        <h2 id="ex-ws" className={s.label}>Workspaces</h2>
        <nav className={s.ws} aria-label="Workspace">
          {WORKSPACE_KINDS.map((k) => (
            <button key={k} type="button" className={WS_CLASS[k]} aria-pressed={k === workspace} onClick={() => onWorkspace(k)}>
              <span className={s.ini} aria-hidden="true">{WORKSPACE_LABELS[k][0]}</span>
              {WORKSPACE_LABELS[k]}
            </button>
          ))}
        </nav>
      </section>
      <section aria-labelledby="ex-squad" className={s.minor}>
        <h2 id="ex-squad" className={s.label}>Squad</h2>
        <ul className={s.squad}>
          {SQUAD.map(([name, rolle]) => (
            <li key={name}>
              <i style={{ background: `var(--squad-${name.toLowerCase()})` }} aria-hidden="true" />
              <b>{name}</b>
              <small>{rolle}</small>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="ex-repo" className={s.repo}>
        <h2 id="ex-repo" className={s.label}>Repo</h2>
        <p>Noch kein Repo verbunden.</p>
      </section>
    </aside>
  );
}
