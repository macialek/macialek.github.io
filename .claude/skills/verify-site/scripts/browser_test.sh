#!/usr/bin/env bash
# Run the browser regression test against a built site.
# Usage: bash browser_test.sh [SITE_DIR]   (default /tmp/aidealist-site; build it with build.sh first)
set -euo pipefail

SITE_DIR="${1:-/tmp/aidealist-site}"
PW_DIR="${AIDEALIST_PW_DIR:-$HOME/.cache/aidealist-pw}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ ! -f "$SITE_DIR/index.html" ]; then
  echo "ERROR: $SITE_DIR/index.html not found. Run: bash $HERE/build.sh first." >&2
  exit 2
fi

if [ ! -d "$PW_DIR/node_modules/playwright" ]; then
  echo "Installing Playwright into $PW_DIR (one-time, outside the repo)..."
  mkdir -p "$PW_DIR"
  ( cd "$PW_DIR"
    [ -f package.json ] || npm init -y >/dev/null
    echo "+ npm i playwright"; npm i playwright
    echo "+ npx playwright install chromium"; npx playwright install chromium )
fi

PORT="$(python3 -c 'import socket; s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1])')"
SERVER_PID=""
cleanup() { [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true; }
trap cleanup EXIT

( cd "$SITE_DIR" && exec python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 ) &
SERVER_PID=$!

for _ in $(seq 1 50); do
  curl -fs -o /dev/null "http://127.0.0.1:$PORT/" && break
  kill -0 "$SERVER_PID" 2>/dev/null || { echo "ERROR: http.server died" >&2; exit 1; }
  sleep 0.1
done
curl -fs -o /dev/null "http://127.0.0.1:$PORT/" || { echo "ERROR: server did not answer" >&2; exit 1; }

echo "Testing $SITE_DIR at http://127.0.0.1:$PORT"
NODE_PATH="$PW_DIR/node_modules" node "$HERE/browser_test.js" "http://127.0.0.1:$PORT"
