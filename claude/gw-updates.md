# Games Workshop updates: where they come from and how the app follows them

## Where GW publishes (checked 2026-12-23)

Both sources are official and readable by a script. No PDF hunting and no third-party site is needed for points, FAQs or detachments.

| Source | What it has | How we read it |
|---|---|---|
| [40k-rules.warhammer-community.com](https://40k-rules.warhammer-community.com/en) | Munitorum Field Manual (points, one page per faction), full core rules, monthly update log with errata and FAQs. One version number for the site (v1.7) | Plain HTML |
| [Warhammer Community downloads](https://www.warhammer-community.com/en-gb/downloads/warhammer-40000/) | Faction Packs (detachments, new and changed datasheets, rules updates), Universal Rules Updates, event companions, Legends | The page's own JSON search, `/api/search/downloads/`: every PDF with its last-updated date |

There is no separate "Balance Dataslate" file in the 11th edition feed: the update log and Faction Packs do that job.

Not available there:
- **Codex datasheets.** Faction Packs only carry new or changed ones. The full datasheet library still comes from the Wahapedia export (ask Pete before fetching it).
- **Combat Patrol rules.** Neither source lists any for 11th edition, so a GW points update does not touch the 24 patrols in the app. Core rules changes do.

The JSON search is undocumented. If GW changes it, `gw.py` stops with an error instead of reporting "no change".

## The routine

1. **Alert.** A scheduled task runs `python3 tools/gw/gw.py check` and speaks up only when something changed.
2. **Pull.** `python3 tools/gw/gw.py pull` downloads only what changed and writes a line-by-line diff per document. `python3 tools/gw/gw.py points` lists every unit and enhancement whose price differs from the library.
3. **Patch.** Points and detachments go in the library data. Rules changes go in `app.html`. Then `python3 tools/build.py app.html`.
4. **Test.**
   - `node tools/selfplay/smoke.js` (one game per patrol) and the scripts in `tools/tests/` that cover what changed.
   - Balance, before and after, same seed: `node tools/sp/run.js --app index.html --p cp-maggot-lords --a <patrol> --n 80 --seed 2001 --defreact 1`, for each patrol. Only needed when rules or datasheets changed: points do not affect Combat Patrol. Look for swings over about 10 points and anything at 0% or 100%.
5. **Ask Pete.** Show the changes and the win rates before and after. Publish only after a yes.
6. **Record.** Once the patch is merged, run `python3 tools/gw/gw.py pull --accept`, commit `tools/gw/sources.json`, and update the log below.

`tools/gw/sources.json` records the version, date and hash of each document. The text itself is GW's copyright and this repository is public, so it stays in the project files under `data/gw-baseline/`.

## What the app matches

| | Matches | Evidence |
|---|---|---|
| Library points (export of 2026-12-02) | v1.6, 23 October 2026 | 323 of 1,078 matched datasheets differ from v1.7; 258 of those hold exactly the pre-v1.7 price |
| Core rules in the engine | Not checked against v1.7 | See below |
| Text baseline for future diffs | v1.7, 9 December 2026 | `tools/gw/sources.json` |

The 9 December text is the starting baseline because GW does not keep the older text online. `pull` will therefore not list the December changes; they are the first entry in the log.

## Log

### v1.7, 9 December 2026: NOT APPLIED

- **Points:** run `gw.py points`. Death Guard: Mortarion 375 to 390, Typhus 90 to 105, Plague Marines (5) 90 to 100, Malignant Plaguecaster 60 to 75, Chaos Rhino 75 to 85; Daemon Prince of Nurgle 185 to 170, Great Unclean One 265 to 255 and the other Nurgle daemons down.
- **Points the library cannot hold yet:** prices for larger squads and for repeat units (for example a third Blightlord Terminators unit costs more). The library keeps one price per datasheet and the builder scales it by model count, so with the new price 10 Plague Marines would come out at 200 instead of 190.
- **Core rules to check in the engine:** Ignores Cover no longer beats Stealth; Monsters and Vehicles move through friendly Monsters and Vehicles; Super-heavy Walkers through enemy ones (not Titanic); emergency disembark within 3"; ongoing consolidation; the new Warlord CP ability (Strategic Commander).
- **Death Guard rules:** Strategic Commander for seven characters, reworded Shambling Wall and Unholy Resilience. The update log is cumulative, so some of these may be older than v1.7.
