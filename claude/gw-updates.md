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
3. **Patch.**
   - Points: `python3 tools/gw/gw.py embed app.html`. It writes GW's prices into the app (the `GW_PTS` line), so every copy gets them with the next app update. No library edit and no import needed.
   - `embed` also adds the new version to the Points history tab (`tools/gw/points-history.json`). On its own: `python3 tools/gw/gw.py history`.
   - Rules: edit `app.html`.
   - Then `python3 tools/build.py app.html`.
4. **Test.**
   - `node tools/selfplay/smoke.js` (one game per patrol) and the scripts in `tools/tests/` that cover what changed.
   - Balance, before and after, same seed: `node tools/sp/run.js --app index.html --p cp-maggot-lords --a <patrol> --n 80 --seed 2001 --defreact 1`, for each patrol. Only needed when rules or datasheets changed: points do not affect Combat Patrol. Look for swings over about 10 points and anything at 0% or 100%.
5. **Ask Pete.** Show the changes and the win rates before and after. Publish only after a yes.
6. **Record.** Once the patch is merged, run `python3 tools/gw/gw.py pull --accept`, commit `tools/gw/sources.json`, and update the log below.

`tools/gw/sources.json` records the version, date and hash of each document. The text itself is GW's copyright and this repository is public, so it stays in the project files under `data/gw-baseline/`.

## How the app uses the prices

`GW_PTS` is laid over the datasheet library each time the app loads, in memory only. It covers every squad size, the higher price of repeat units, detachment points and enhancement prices. A datasheet from a Wahapedia export dated later than GW's list keeps its own points. Saved armies keep their old points until you open them in the builder and press "Use the current points".

## Points history tab

Pick a faction to see every unit's price from list to list, the faction's average, and a change log per version. The data is `tools/gw/points-history.json`, the page is `tools/bd-history.js`; `tools/build.py` puts both into `index.html`.

It grows with the routine above. `gw.py check` saves a copy of each new version in the project files (`data/gw-baseline/history/`), so a version that GW replaces before we apply it is not lost. `embed` then writes every saved version into the history file. GW's site also prints the change next to each new price, so the version just before the current one can always be worked out.

What GW still has online (checked 2026-12-23):

| Lists | Status |
|---|---|
| 11th edition v1.7 | On the rules site |
| 11th edition v1.6 | Worked out from the changes printed with v1.7. 1,321 of 1,331 prices agree with the 2 December library; the rest are mostly Black Templars units, which the library prices separately |
| 11th edition v1.0 to v1.5 (June to October 2026) | Gone. The unofficial site mfmdiff.com has them |
| 10th edition v1.13 to v4.3 (October 2024 to May 2026) | 20 PDFs still on GW's server, addresses in `tools/gw/history.py` |
| 10th edition v2.2, v2.8, v3.4, v3.9 | Not found. v3.0 and v3.1 only in Japanese |
| 10th edition v1.0 to v1.12 (June 2023 to autumn 2024) | Gone |

A change made in a missing version shows up in the next one we have. Legends are left out. `python3 tools/gw/history.py backfill` rebuilds the file from these sources. Tests: `python3 tools/tests/gw_test.py`, `node tools/tests/points-history.js`.

## What the app matches

| | Matches |
|---|---|
| Points, detachment points, enhancement prices | v1.7, 9 December 2026 |
| Core rules | v1.7 changes checked; see the log for what is and is not simulated |
| Text baseline for future diffs | v1.7, 9 December 2026 (`tools/gw/sources.json`) |

GW does not keep the older text online, so the 9 December text is the starting baseline.

## Log

### v1.7, 9 December 2026: applied

**Points.** All factions, from the rules site. Before this, 323 of 1,078 matched library datasheets had a different price.

**Rules now in the app** (test: `tools/tests/gw-v17.js`):
- [IGNORES COVER] has no effect on a unit with Stealth. "Cannot have the benefit of cover" effects still work on it.
- Monsters and Vehicles move through enemy models that are not Monsters or Vehicles on normal and advance moves (17.01). The app used to block this. Moving through friendly models was already allowed.
- Strategic Commander: 1 CP at the start of the battle round while your Warlord has it and is alive. Full games only.
- Tactical Leader (-1 CP on one core stratagem per round) replaces 25 older abilities, for example Fevered Strategist on the Daemon Prince of Nurgle.
- Emergency disembark: the unit is set up engaged when there is no unengaged spot, instead of being destroyed.
- Determined Acquisition: the home objective no longer scores, and taking objectives scores 2 VP once.

**Already matched:** Shambling Wall, Unholy Resilience, Death Approaches, the Death Guard weapon changes, dense terrain for Infantry, Beasts and Swarms, ongoing consolidation, moving Super-heavy Walkers through enemy models.

**Not applied:**
- Datasheet, stratagem and detachment text changes for factions other than Death Guard. They are in the update log and Faction Packs. The app still uses the imported text for them.
- The new "more than 12 inches away" limit on army-wide and aura Stealth (Be'lakor, Shadow Legion and similar).
- The Super-heavy Walker's optional MOBILE roll, wargear that costs points (for example the Defiler's lascannons), and the changed map layouts for Force Dispositions.

**Balance** (Maggot Lords vs 23 patrols, 40 games each, same seeds, before and after): average win rate 49.5% before, 48.9% after. Biggest swing 6 points (Sanguinary Spearhead 28% to 34%). Nothing at 0% or 100%; the extremes are still Vengeful Brethren 8% and Claw of Ascension 91%. No errors in 1,840 games.
