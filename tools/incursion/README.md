# Incursion army search (self-play)

Finds strong 1000 pt (Incursion) armies by generating random legal lists, playing them against each other in headless
Chromium with the app's own AI on both sides, and hill-climbing the best lists. Nothing here changes the shipped app.

## Files
- `gen-page.js`: injected into the app page. Random legal army generator and mutator. It drives the army builder's own
  state (`B`) and helpers (`capFor`, `canAttach`, `enhEligible`, `rosterToUnits`, `armyLegality`), so every list is one the
  builder would save: 1000 pts, 2 per datasheet (4 for Battleline / Dedicated Transports, 1 per Epic Hero), Detachment Points
  (one detachment up to 3 DP, or two adding to 2 or less), a Warlord, Leaders attached only to units they can lead, up to
  2 different enhancements on eligible non-Epic characters, at most 12 units (the battle only uses the first 12).
  Legends, Fortifications and Titanic units are left out. Space Marine lists pick a random Chapter (or none) and use the
  builder's Chapter filter.
- `page.js`: opens the app pages and plays one full-rules game (`SP.play` from `tools/sp/sp-page.js` with `full: true`).
- `evo.js`: `mirror`, `league`, `evolve`, `validate` (see the header comment for options). Writes `<out>/games.jsonl`
  and `<out>/armies.json`, so a run can be stopped, resumed and summarised.
- `report.js <out> [--md file]`: league table, faction and disposition averages, evolution and validation tables, warnings.

## Data
The datasheet library and detachments live in the Battle Drill artifact's database, not in this repo (the repo is public).
Export them to two JSON arrays (`lib.json` = `datasheets` collection, `dets.json` = `detachments` collection), for example
with Claude's ArtifactData tool (list, `out_dir`, then concatenate the documents), or from a browser console on the app:
`copy(JSON.stringify(LIB))` and `copy(JSON.stringify(DETS))`.

## Run
```
node tools/incursion/evo.js mirror   --lib lib.json --dets dets.json --out run --n 40
node tools/incursion/evo.js league   --lib lib.json --dets dets.json --out run --armies 40 --rounds 6 --maxms 150000
node tools/incursion/evo.js evolve   --lib lib.json --dets dets.json --out run --gens 6 --pop 8 --kids 8 --gauntlet 8
node tools/incursion/evo.js validate --lib lib.json --dets dets.json --out run --top 6 --fresh 16
node tools/incursion/report.js run --md run/report.md
```
About 4 to 6 games a minute on 4 cores (Incursion games take 15 to 60 s each with the AI on both sides).

## Bias guards
- Each pairing is 2 games: army X as the first side with role r, then army Y as the first side with the same role r,
  with different seeds, so each army plays each side once and each role once; r is random per pairing, so side and
  role are not confounded across games. Layout (A/B/C) and which side deploys on the red edge
  are random per game; the self-play driver swaps side labels every turn, so the acting side is always the AI.
- Missions come from each army's Force Disposition (part of the genome, limited to its detachment's dispositions), so
  the primary mission and layout vary with the matchup.
- `mirror` plays the same army on both sides to measure side and role bias.
- `report.js` flags errors/timeouts, games where a side scored 0 VP, and any army at 0% or 100% over 10+ games.
- Fitness in `evolve` is the score against a fixed gauntlet of league armies (comparable between generations), and
  `validate` re-tests the winners against fresh random armies they never trained against.

## Harness notes
- `MINI.on = false` (plain discs, no painted miniatures): cosmetic, and it avoids a renderer crash in `modelsGroupSvg`
  when only an attached Leader has a miniature pose family (`poses` is null), which hangs deployment.
- `sp-page.js` now records unhandled promise rejections and, on a timeout, where the game was stuck.
