#!/usr/bin/env bash
# Regenerate docs/data-catalog, docs/code-catalog and docs/page-catalog from the poppins mockup source.
# Usage: run.sh [SOURCE_ROOT] [DOCS_DIR]
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(cd "$HERE/../../../.." && pwd)"
SRC_ROOT="${1:-${POPPINS_SRC:-$REPO/../poppins-code-and-docs}}"
DOCS="${2:-$REPO/docs}"
SRC_ROOT="$(cd "$SRC_ROOT" && pwd)"
[ -f "$SRC_ROOT/db/schema.sql" ] && [ -d "$SRC_ROOT/frontend/src" ] || { echo "ERROR: $SRC_ROOT 에 db/schema.sql 또는 frontend/src 가 없습니다" >&2; exit 1; }

export CATALOG_WORK="$(mktemp -d "${TMPDIR:-/tmp}/catalog-work.XXXXXX")"
export CATALOG_DATE="${CATALOG_DATE:-$(date +%Y-%m-%d)}"
EDITION="$(grep -oE '[0-9]{4}-[0-9]{2}-[0-9]{2} 판' "$SRC_ROOT/README.ko.md" 2>/dev/null | head -1 || true)"
export CATALOG_EDITION="${EDITION:-판 미상}"
echo "source : $SRC_ROOT ($CATALOG_EDITION)"
echo "docs   : $DOCS"
echo "work   : $CATALOG_WORK"

python3 -c "import openpyxl" 2>/dev/null || { echo "ERROR: python3 + openpyxl 이 필요합니다 (pip3 install openpyxl)" >&2; exit 1; }
[ -d "$HERE/node_modules/typescript" ] || (cd "$HERE" && npm install --silent --no-audit --no-fund)

# keep the previous JSON for the change summary
mkdir -p "$CATALOG_WORK/prev"
cp "$DOCS/data-catalog/data-catalog.json" "$CATALOG_WORK/prev/" 2>/dev/null || true
cp "$DOCS/code-catalog/code-catalog.json" "$CATALOG_WORK/prev/" 2>/dev/null || true
cp "$DOCS/page-catalog/page-catalog.json" "$CATALOG_WORK/prev/" 2>/dev/null || true

cd "$CATALOG_WORK"
node "$HERE/extract.mjs" "$SRC_ROOT" "$CATALOG_WORK/catalog.json"
node "$HERE/gen.mjs" "$CATALOG_WORK/catalog.json" "$CATALOG_WORK/pass1" >/dev/null      # pass 1: entities only
node "$HERE/erd-spec.mjs" >/dev/null                                                     # type-reference relations
node "$HERE/idrels.mjs" >/dev/null                                                       # ID-based relations
node "$HERE/gen.mjs" "$CATALOG_WORK/catalog.json" "$CATALOG_WORK/data-catalog"           # pass 2: with relations
export CATALOG_DATA_JSON="$CATALOG_WORK/data-catalog/data-catalog.json"
node "$HERE/extract-codes.mjs" "$SRC_ROOT" "$CATALOG_WORK/codes.json"
node "$HERE/gen-codes.mjs" "$CATALOG_WORK/code-catalog"
python3 "$HERE/gen-code-xlsx.py" "$CATALOG_WORK/code-catalog/code-catalog.json" "$CATALOG_WORK/code-catalog/code-catalog.xlsx"
# page catalog: routes -> data used per page (+ hand-written usage notes in page-notes/)
node "$HERE/extract-pages.mjs" "$SRC_ROOT" "$CATALOG_DATA_JSON" "$CATALOG_WORK/code-catalog/code-catalog.json" "$CATALOG_WORK/pages.json"
node "$HERE/gen-pages.mjs" "$CATALOG_WORK/pages.json" "$CATALOG_DATA_JSON" "$CATALOG_WORK/code-catalog/code-catalog.json" "$HERE/../page-notes" "$CATALOG_WORK/page-catalog" "${PAGE_APPS:-admin,biz,dx}"

# replace the generated folders (all fully generated; no hand edits are kept — page notes live in page-notes/)
for d in data-catalog code-catalog page-catalog; do
  rm -rf "$DOCS/$d"; mkdir -p "$DOCS/$d"; cp -R "$CATALOG_WORK/$d/." "$DOCS/$d/"
done
node "$HERE/check-links.mjs" "$DOCS"
node "$HERE/diff-summary.mjs" "$CATALOG_WORK/prev" "$DOCS"
echo "work dir kept at $CATALOG_WORK"
