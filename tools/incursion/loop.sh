#!/bin/sh
# Re-runnable batch loop: each batch adds fresh random Incursion armies, plays them against each other and a sample of
# earlier armies, then rebuilds the cumulative ranking (claude/incursion-ranking.md) and a short summary.
# usage: tools/incursion/loop.sh <batches> <lib.json> <dets.json> <run dir> [save dir]
# env: N (new armies per batch, 60), ANCHORS (20), ROUNDS (6), MAXMS (150000)
set -e
B=${1:-1}; LIB=$2; DETS=$3; RUN=$4; SAVE=$5
cd "$(dirname "$0")/../.."
i=0
while [ $i -lt "$B" ]; do
  node tools/incursion/evo.js batch --lib "$LIB" --dets "$DETS" --out "$RUN" --n "${N:-60}" --anchors "${ANCHORS:-20}" --rounds "${ROUNDS:-6}" --maxms "${MAXMS:-150000}" --seed "$(date +%s)"
  node tools/incursion/evo.js retry --lib "$LIB" --dets "$DETS" --out "$RUN" --maxms "${MAXMS:-150000}" --seed "$(date +%s)" || true
  node tools/incursion/rank.js "$RUN" --md claude/incursion-ranking.md --summary "$RUN/summary.txt" > /dev/null
  [ -n "$SAVE" ] && mkdir -p "$SAVE" && cp "$RUN/armies.json" "$RUN/games.jsonl" "$RUN/summary.txt" "$SAVE/" 2>/dev/null || true
  echo "=== batch done $(date -u +%H:%M) ==="; cat "$RUN/summary.txt"
  i=$((i + 1))
done
