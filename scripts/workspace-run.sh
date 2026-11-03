#!/usr/bin/env bash
# Startet einen Befehl mit den Zugängen genau eines Workspaces (Issue #59).
# Aufruf: scripts/workspace-run.sh <job|selbststaendig|privat> <befehl> [args...]
set -eu

ws="${1:-}"
case "$ws" in
  job|selbststaendig|privat) ;;
  *) echo "workspace-run: Workspace fehlt oder unbekannt ('$ws'). Erlaubt: job, selbststaendig, privat." >&2; exit 2 ;;
esac
shift
[ "$#" -gt 0 ] || { echo "workspace-run: Befehl fehlt." >&2; exit 2; }

# Ordner liegen außerhalb des Repos, nie committen.
dir="$HOME/.config/harbor-os/$ws"
mkdir -p "$dir/gh" "$dir/claude" "$dir/ssh"
touch "$dir/gitconfig"

export HARBOR_WORKSPACE="$ws"
export GH_CONFIG_DIR="$dir/gh"
export GIT_CONFIG_GLOBAL="$dir/gitconfig"
export CLAUDE_CONFIG_DIR="$dir/claude"
export GIT_SSH_COMMAND="ssh -i $dir/ssh/id_ed25519 -o IdentitiesOnly=yes"

# Geheimnisse der App gehen nie an Agent-Sitzungen (#60).
unset HARBOR_PASSPHRASE DATABASE_URL

exec "$@"
