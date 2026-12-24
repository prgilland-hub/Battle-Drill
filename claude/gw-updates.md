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
   - Datasheets, stratagems, enhancements and detachment rules: write them, in your own words, in `tools/gw/changes/<faction>.json` (copy an entry that is already there), then `python3 tools/gw/gw.py fixes app.html`. It writes the `GW_FIX` line and stops on a field it does not know. Add `fx` when the app can play the effect; list the rest under `text_only`.
   - Core rules and new kinds of effect: edit `app.html`.
   - Maps: the updated layouts in the Event Companion are pictures. The scripts that read them are in the project files, `data/gw-baseline/layout-reader/`.
   - Then `python3 tools/build.py app.html`.
4. **Test.**
   - `node tools/selfplay/smoke.js` (one game per patrol) and the scripts in `tools/tests/` that cover what changed.
   - Balance, before and after, same seed: `node tools/sp/run.js --app index.html --p cp-maggot-lords --a <patrol> --n 80 --seed 2001 --defreact 1`, for each patrol. Only needed when rules or datasheets changed: points do not affect Combat Patrol. Look for swings over about 10 points and anything at 0% or 100%.
5. **Ask Pete.** Show the changes and the win rates before and after. Publish only after a yes.
6. **Record.** Once the patch is merged, run `python3 tools/gw/gw.py pull --accept`, commit `tools/gw/sources.json`, and update the log below.

`tools/gw/sources.json` records the version, date and hash of each document. The text itself is GW's copyright and this repository is public, so it stays in the project files under `data/gw-baseline/`.

## How the app uses the prices

`GW_PTS` is laid over the datasheet library each time the app loads, in memory only. It covers every squad size, the higher price of repeat units, detachment points and enhancement prices. A datasheet from a Wahapedia export dated later than GW's list keeps its own points. Saved armies keep their old points until you open them in the builder and press "Use the current points".

Wargear that GW charges for ("per Multi-melta 5 pts") is added to the army total, not to the unit's own points box, from the weapons chosen in the builder. Items the library cannot pick (Shield-Captain's Praesidium Shield, Retributors' multi-meltas, Banner of Macragge) have to be added by hand.

`GW_FIX` works the same way for rules: it is laid over the library, saved armies and saved detachments when they are read, never written back, and skips datasheets from a later export. Combat Patrol armies are never touched: they have their own datasheets.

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
| Datasheets, stratagems, enhancements, detachments | v1.7, every faction; see the log for what is text only |
| Event Companion maps | 9 December 2026, all 45 layouts |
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

**Balance of this first part** (Maggot Lords vs 23 patrols, 40 games each, same seeds, before and after): average win rate 49.5% before, 48.9% after. Biggest swing 6 points (Sanguinary Spearhead 28% to 34%). Nothing at 0% or 100%; the extremes are still Vengeful Brethren 8% and Claw of Ascension 91%. No errors in 1,840 games.

### v1.7, second part: every other faction

All 187 remaining entries of the update log, 19 factions. Data in `tools/gw/changes/`, test `tools/tests/gw-fixes.js`.

**Shared rules**
- Stealth auras and detachment Stealth now only work against attackers more than 12" away (Be'lakor, Shadow Legion, Venomthropes, Skitarii Hunter Cohort, Traitoris Lance and others). Printed Stealth is unchanged.
- [BLAST 2] and [BLAST 3] now give 2 or 3 extra attacks per five models. The app used to ignore the number, and the whole keyword, on 75 weapons.
- Wargear prices: 156, see above.
- 26 redrawn Event Companion maps. Terrain is placed to about half an inch. An objective that spans two touching footprints counts for one of them, as in the earlier maps. On Priority Assets (mirror) A the two outer objectives carry the central symbol in GW's picture; the app treats them as expansion objectives, as on maps B and C.

The rules this part left as text only are played out in the third part, below.

Not in our library, so nothing to change: heavy wraithcannon on the Wraithknight with Ghostglaive, the Acolyte Leader's bio-weapons, the Winged Hive Tyrant's gun options, the Auxiliary Cadre's stratagems.

**Balance of the second part**
- Combat Patrol: 920 games on the same seeds, every result identical.
- Full size: 100 random 1,000 pt armies from 25 factions, 190 finished games on each version with the same armies and seeds (about 15 per faction, so a faction can move 15 to 20 points by chance). Largest swings: Drukhari 40% to 20%, Daemons 43% to 57%, Grey Knights 57% to 43%, Astra Militarum 47% to 60%, Black Templars 33% to 20%. Nothing newly at 0% or 100%. T'au won 0 of 13 both before and after: that is older than this update; see claude/tau-full-games.md.
- Knights bigger than War Dogs and Armigers were tested rule by rule, not in these games: the army generator leaves Titanic units out.
- 9 games on the two versions together (7 old, 2 new) hit the 3-minute limit in the AI's charge search, a known slow spot.

### v1.7, third part: the rules that were text only

Test: `tools/tests/gw-rules3.js` (one group of checks per rule). The code is one block in `app.html`: "GAMES WORKSHOP RULES UPDATE 1.7, third part". Full games only: Combat Patrol keeps its own army rules.

You get buttons in your own turn and questions in the AI's turn. The AI decides for itself. In a hot-seat game the player who is not taking the turn has these optional reactions made for them.

**Army rules**
- **Battle Focus** (Aeldari): 2, 4 or 6 tokens a round by battle size, all six Agile Manoeuvres, Star Engines at D6+1".
- **Power from Pain** (Drukhari): 2 tokens to start, the four ways to gain them, and every (Pain) ability in the library. Hit, wound and other bonuses that used to be always on now cost a token (Kabalite Warriors).
- **Cult Ambush** (Genestealer Cults): 6, 10 or 14 Resurgence points, markers more than 8" from the enemy, units that come back. The app places the marker for you.
- **Code Chivalric** (Imperial Knights): choose or roll your Oath in round 1, 1 CP when it is done, 2 CP if you rolled. The Quality applies from the start of the battle.
- **Harbingers of Dread** (Chaos Knights): one Dread ability of your choice or two at random in rounds 1, 2 and 4; all six for the Traitoris Lance.
- **Super-heavy Walker**: MOBILE for one move, with the D6 afterwards.
- **Yield Points** (Leagues of Votann): both postures, and what the Hearthfyre Arsenal adds and buys.

**Detachments**: Unleash the Lions, Lethal Intent, Parting the Veil, Merciless Fusillade, Marked Prey (Lethal Hits or Sustained Hits 1, whichever is better for each attack), Scrambled Coordinates, Soul Link, Siegecraft, Double-Cross, First Concern, Dispersed Formation, Writ of Acquisition, Grot Shields, Grab It, Into Darkness and Unparalleled Tactician, Localised Stealth Projectors, Photon Grenades, Umbralefic Crystal, Untrammelled Ferocity in both phases. In the builder: a War Dog can be the Houndpack Lance's Warlord, and Deathwatch Support has its limits.

**Datasheets**: Hallucinogen Grenades, Acrobatic Escape, Yarrick (Counterstrategist, Decisive Command), Spotter, Canis Rex and Sir Hekhtur, the Lion's 3+ save and Lone Operative, Wolf-Touched, Hunting Hounds, High King of Fenris, Meet Any Challenge, Unleash Wrath.

**Still not played out**
- Auxiliary Cadre: Alien Expertise is a stratagem, and our library holds this detachment without its stratagems.
- Nothing to play out: Wave Serpent and Leader wording, Assigned Agents, Artemis' CAPTAIN keyword (already in the library).

**Our reading, where GW's text leaves room**
- Grot Shields: GW's errata says left over hits carry on when the Gretchin are destroyed, one of its FAQs says that weapon's attacks end. The app follows the errata.
- The AI marks Scrambled Coordinates, Siegecraft and similar cards by a simple estimate of the threat, so it will not always pick the unit you would.

**Two older bugs fixed on the way**
- Any unit that Advanced could shoot with every weapon, not only [ASSAULT] ones: two functions in the app had the same name, and the wrong one was asked. This one also changes Combat Patrol.
- Hunting Hounds had stopped working when the second part changed its wording.

**Balance of the third part** (measured before PR #50 was merged in)
- Combat Patrol, 23 patrols x 40 games, same seeds. The new rules alone: all 920 results identical. With the Advance bug fixed: Maggot Lords average 48.9% to 46.6%. Largest swings: Vow-Sworn 44% to 30%, Amonhotekh's Guard 58% to 44%, Frenzied Reavers 56% to 42%, Gilded Blades 40% to 28%. The extremes are still Vengeful Brethren (8% to 5%) and Claw of Ascension (91% to 89%).
- Full size, 197 finished pairs of games with the same armies and seeds (about 16 per faction, so 15 to 20 points can be chance). Drukhari 20% to 37%, Imperial Knights 50% to 62%, Chaos Knights 56% to 62%, Genestealer Cults 41% to 38%, Aeldari 31% to 31%, Leagues of Votann 94% to 94%. Largest swings: Black Templars 19% to 44%, Daemons 53% to 33%, Death Guard 81% to 62%. T'au still win none (explained in claude/tau-full-games.md; a bigger Drukhari test is there too).
- After those games the AI's threat estimate for Siegecraft, Photon Grenades and Unleash Wrath was corrected (it always came out as 0, so it never used the first and rarely the others). 12 more themed games finished cleanly with it.
- 40 themed games (one or two per detachment above, with Titanic Knights): 38 finished without an error, 2 hit the time limit in the AI's charge search, the slow spot that was already known. The computer used most of the new rules in them. The ones it had no occasion for were only checked in the test.
