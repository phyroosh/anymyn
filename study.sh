#!/usr/bin/env bash
# ANYMYN STUDY PLAYER — Personal Learning Mode Launcher
# Binds strictly to 127.0.0.1:4343 (separate from YouTube Studio :4242)
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=========================================================="
echo "  Starting ANYMYN STUDY PLAYER — Learn Concepts like a Baby"
echo "  Target URL: http://127.0.0.1:4343"
echo "=========================================================="

if command -v lsof >/dev/null 2>&1; then
  LINGERING_PID="$(lsof -ti :4343 2>/dev/null || true)"
  if [ -n "$LINGERING_PID" ]; then
    echo "[ANYMYN Study] Releasing lingering process (PID: $LINGERING_PID) on port 4343..."
    kill -15 $LINGERING_PID 2>/dev/null || kill -9 $LINGERING_PID 2>/dev/null || true
    sleep 0.3
  fi
fi

exec node scripts/study/server.mjs "$@"
