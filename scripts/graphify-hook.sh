#!/usr/bin/env bash
# PreToolUse-Hook für Claude Code: gibt dem Agenten passende Knoten aus dem
# Graphify-Graphen mit, bevor er sucht oder liest. Ohne graphify still beenden.
command -v graphify >/dev/null 2>&1 || exit 0
exec graphify hook-guard "$@"
