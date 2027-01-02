#!/bin/bash
# Runs every test script against the site served on http://localhost:8191 (start it first:
#   cd <site folder> && python3 -m http.server 8191 &
# ), one after another, from a private copy of this folder so that nothing changing in the
# outputs folder can pull the floor out from under a running test.
# Needs: node, playwright (NODE_PATH set to the global node_modules), mkdir /tmp/dmt.
# Result lines go to /tmp/dmt/gate/_summary.txt; each script's output is /tmp/dmt/gate/<NAME>.log.
# A script that exits 0 finished; read its log for PASS/FAIL words. SYNCLIB.js and REPSIM.js are helpers, not tests.
SRC="$(cd "$(dirname "$0")" && pwd)"
WORK=/tmp/dmt/gt; OUT=/tmp/dmt/gate
rm -rf "$WORK" "$OUT"; mkdir -p "$OUT" /tmp/dmt; cp -r "$SRC" "$WORK"; cd "$WORK"
export NODE_PATH=${NODE_PATH:-$(npm root -g)}
for f in $(ls *.js | grep -v '^SYNCLIB.js$\|^REPSIM.js$\|^REPLAY.js$'); do
  n=${f%.js}; s=$(date +%s)
  timeout 300 node "$f" > "$OUT/$n.log" 2>&1; rc=$?
  echo "$n rc=$rc $(( $(date +%s)-s ))s" >> "$OUT/_summary.txt"
done
echo DONE >> "$OUT/_summary.txt"
