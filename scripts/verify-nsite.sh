#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

BASE="https://npub1q2nuvjexlp0lcf5tqq6wtvd2usnrvmyt64gyfvge2wntdaneggws844z3p.nsite.run"

PASSED=0
FAILED=0

test -f dist/index.html

while IFS= read -r -d '' FILE; do
  PATHNAME="${FILE#dist/}"
  EXPECTED=$(sha256sum "$FILE" | cut -d' ' -f1)

  if ACTUAL=$(curl -fsSL --max-time 60 \
    "$BASE/$PATHNAME" | sha256sum | cut -d' ' -f1) &&
    [ "$EXPECTED" = "$ACTUAL" ]; then
    echo "PASS: $PATHNAME"
    PASSED=$((PASSED + 1))
  else
    echo "FAIL: $PATHNAME"
    FAILED=$((FAILED + 1))
  fi
done < <(find dist -type f -print0)

echo "=== VERIFICATION SUMMARY ==="
echo "Passed: $PASSED"
echo "Failed: $FAILED"

test "$FAILED" -eq 0
test "$PASSED" -gt 0
