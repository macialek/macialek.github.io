#!/usr/bin/env bash
# Build the site the way GitHub Pages' branch build does: the github-pages gem
# (Jekyll 3.10, safe mode, whitelisted plugins only), JEKYLL_ENV=production.
# The repo is mounted read-only; output goes to a directory under /tmp.
#
# Usage: bash .claude/skills/verify-site/scripts/build.sh [OUT_DIR]
#   OUT_DIR  default /tmp/aidealist-site (must be under /tmp)
#   FUTURE=1 also build posts dated in the future (production does NOT)
set -euo pipefail

IMAGE="ghcr.io/actions/jekyll-build-pages:v1.0.13"
ROOT="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)"
OUT="${1:-/tmp/aidealist-site}"

case "$OUT" in
  /tmp/?*) ;;
  *) echo "OUT_DIR must be under /tmp, got: $OUT" >&2; exit 2 ;;
esac

if ! docker info >/dev/null 2>&1; then
  echo "Docker is not running (start Rancher Desktop), cannot build." >&2
  exit 2
fi

rm -rf "$OUT"
mkdir -p "$OUT"

# The image's own entrypoint needs a GitHub token; calling github-pages
# directly builds without one (expect a harmless "No GitHub API
# authentication" warning).
docker run --rm \
  --entrypoint /usr/local/bundle/bin/github-pages \
  --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -w /tmp \
  -v "$ROOT":/src:ro \
  -v "$OUT":/out \
  -e JEKYLL_ENV=production \
  -e PAGES_REPO_NWO=macialek/macialek.github.io \
  "$IMAGE" build --source /src --destination /out ${FUTURE:+--future}

echo "Built $(find "$OUT" -name '*.html' | wc -l) HTML files into $OUT"
