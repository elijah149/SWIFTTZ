#!/usr/bin/env bash
# Download the Lovable-hosted photos into public/ so they work locally.
# Usage: bash scripts/fetch-photos.sh https://your-site.lovable.app
set -uo pipefail
BASE="${1:?Usage: bash scripts/fetch-photos.sh https://your-site.lovable.app}"
BASE="${BASE%/}"
cd "$(dirname "$0")/.."
ok=0; bad=0
for f in $(find src/assets -name '*.asset.json'); do
  url=$(grep -o '"url": *"[^"]*"' "$f" | sed 's/.*"\(\/[^"]*\)"/\1/')
  out="public$url"
  mkdir -p "$(dirname "$out")"
  if curl -fsSL "$BASE$url" -o "$out" && file "$out" | grep -qi image; then
    echo "OK   $url"; ok=$((ok+1))
  else
    rm -f "$out"; echo "FAIL $url"; bad=$((bad+1))
  fi
done
echo; echo "Picha $ok zimepakuliwa, $bad zimeshindwa."
