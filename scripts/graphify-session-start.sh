#!/usr/bin/env bash
# SessionStart-Hook: stellt in Cloud-Sessions die Graphify-CLI und den Skill bereit.
# Lokal wird nichts installiert, nur ein Hinweis ausgegeben.
set -euo pipefail

GRAPHIFY_VERSION="0.9.90"

if ! command -v graphify >/dev/null 2>&1; then
  if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
    if command -v uv >/dev/null 2>&1; then
      uv tool install --quiet "graphifyy==${GRAPHIFY_VERSION}" >/dev/null 2>&1
    else
      pip install --quiet --user "graphifyy==${GRAPHIFY_VERSION}" >/dev/null 2>&1
    fi
    export PATH="$HOME/.local/bin:$PATH"
  else
    echo "graphify fehlt: uv tool install graphifyy==${GRAPHIFY_VERSION}"
    exit 0
  fi
fi

# Skill für /graphify (Nutzerverzeichnis, nicht im Repo)
if [ ! -f "$HOME/.claude/skills/graphify/SKILL.md" ]; then
  graphify install --platform claude >/dev/null 2>&1 || true
fi

cd "${CLAUDE_PROJECT_DIR:-.}"
if [ -f graphify-out/graph.json ]; then
  built=$(python3 -c "import json;print(json.load(open('graphify-out/graph.json')).get('built_at_commit',''))" 2>/dev/null || true)
  head=$(git rev-parse --short=8 HEAD 2>/dev/null || true)
  echo "Graphify-Graph vorhanden (gebaut auf ${built:0:8}, HEAD ${head}). Erst graphify query/path/explain, dann Dateien."
fi
