# Death Guard: harder test, more evolution, and strategies that win (2026-12-05)

Follow-up to `claude/dg-synergy.md`. Tools: `tools/incursion/dgrank.js` (hard test, DG round robin, evolution),
`tools/incursion/dg-analyse.py` (what winning games have in common). Full tables: `claude/dg-strategies-tables.md`
(hard test + round robin) and the detachment-test tables from `dg-analyse.py /mnt/project-files/data/dg-dets --tags dets`.
Data: `/mnt/project-files/data/dg-syn/round2/` (armies.json, games.jsonl, contenders/hard/elite lists).

## What was run (3,300 Incursion games, all full rules, AI on both sides)
1. **Flyblown Host fix.** The generator never gave out Insectile Murmuration or Plagueveil: they are Upgrades for a Plague
   Marines unit, and the generator only offered enhancements to Characters. Fixed in `gen-page.js` (Upgrades now go on any
   eligible unit, as the builder allows). New Flyblown seeds with both upgrades scored 88-92% against the old gauntlet,
   the same as before, so the upgrades did not lift the detachment.
2. **Harder test.** 28 Death Guard lists (the 3-4 best of Virulent Vectorium, Mortarion's Hammer and Flyblown Host, and the
   2 best random lists of each other detachment) played
   - the 16 strongest non-DG armies (the 8 that did best against Death Guard in the detachment test, plus the top
     Bradley-Terry armies of the 1000 pt search: Ordo Xenos Agents, Crimson Fists, Custodes, Chaos Knights, Votann, Tyranids), 2 games each;
   - every other Death Guard list (round robin), 2 games each.
   Unlike the old gauntlet (96-100% for every top list), this separates them: 45-97% against the hard set, 7-77% against other DG lists.
3. **More evolution** for Hammer, Virulent Vectorium and Flyblown: children scored against the 8 hardest non-DG armies plus the
   6 best DG lists (28 games each), 2 generations, then a final round robin.

Each list's numbers come from 32 hard-set games and 54 DG games, so a single list's rate is about ±10 points.

## Best lists

| List | Detachment | vs other DG lists | vs hard set |
|---|---|---|---|
| RViru_G1_3 (evolved) | Virulent Vectorium | **77%** | 91% |
| Y1_X3_3 | Mortarion's Hammer | 70% | 88% |
| RMort_G0_2 (evolved) | Mortarion's Hammer | 69% | **97%** |
| Y0_X3_2 | Virulent Vectorium | 69% | 86% |
| RMort_G1_3 (evolved) | Mortarion's Hammer | 62% | 97% |
| D6_16 (best other detachment) | Shamblerot Vectorium | 59% | 63% |
| RFlyb_G0_0 (best Flyblown) | Flyblown Host | 53% | 73% |
| D5_4 (worst) | Paragons of Putrescence | 7% | 47% |

**RViru_G1_3 (Virulent Vectorium, Purge the Foe, 995 pts):** Lord of Virulence (Warlord, alone); Chaos Land Raider (havoc launcher);
Helbrute (twin lascannon, missile launcher); Myphitic Blight-hauler; Chaos Rhino; 5 Plague Marines + Malignant Plaguecaster
(2 plasma guns, power fist, plague belcher, heavy plague weapon); 5 Plague Marines (plasma pistol); 5 Plague Marines (plague spewer); 2 Chaos Spawn. No enhancements.

**RMort_G0_2 (Mortarion's Hammer, Purge the Foe, 985 pts):** Lord of Virulence (Warlord, Eye of Affliction); Chaos Land Raider
(havoc launcher); Defiler (heavy reaper autocannon); Myphitic Blight-hauler; 10 Plague Marines (plague spewer, 2 heavy plague weapons); 2 Chaos Spawn.

Detachments, DG vs DG (all games): Mortarion's Hammer 63%, Virulent Vectorium 63%, Shamblerot 55%, Flyblown 40%,
Death Lord's Chosen 39%, Contagion Engines 37%, Champions 36%, Tallyband 33%, Paragons 13%.

## Strategies that showed up again and again
1. **Purge the Foe.** Every one of the top 11 lists uses the Purge the Foe Force Disposition, which only Mortarion's Hammer and
   Virulent Vectorium can take. Purge the Foe lists won 72% vs 50% for the rest. Inside Virulent Vectorium (the only DG detachment
   with a choice), random lists on Purge the Foe beat the same detachment on Take and Hold by 17 points (78% vs 61%, 2,877 games).
   Across all factions Purge the Foe was also the best disposition in the 1000 pt search. So part of this is how the app's
   Purge the Foe mission scores, not only Death Guard; worth a look as a mission-balance question.
2. **Win the middle, not the home objective.** Winning games averaged 17 unit-turns on the middle objectives against 10 in
   losses; time on the home objective was the same (9 vs 9), and the enemy home was almost never reached. Winners also lost
   fewer units (3.6 vs 5.7) and scored more primary (33 vs 18) and secondary VP (22 vs 13).
3. **About 4 vehicles plus 3 Plague Marines squads.** By vehicles in the list: 1 = 34%, 2 = 51%, 3 = 60%, **4 = 66%**, 5 = 62%,
   6 = 42%. Lists with no big hull (Land Raider, Defiler, Predator, Crawler) won 40%; one or two was enough (62-64%).
   By Plague Marines squads: none 51%, one or two 60%, **three 70%**. Plague Marines are the best datasheet by any measure:
   +9 points within the same detachment, and the most damage per point (9.7 wounds per 100 pts).
4. **One Character, not a Leader package.** Lists with one Character won 67% vs 58% with two; two led units won 42% vs 62-64%
   with none or one. Unled Plague Marines dealt more damage per point (9.7) than led ones (7.2). The best lists run a lone Lord
   of Virulence as Warlord.
5. **Durable, cheap, objective units.** Chaos Land Raider survives 73% of games and sits on objectives; Chaos Spawn (cheap, mostly
   standing on middle objectives) +4 within detachment (+12 raw); Myphitic Blight-hauler and Predator Destructor are efficient (8-9 wounds per 100 pts).
6. **Units that under-perform:** Poxwalkers (-8 within detachment, 4% survive), Blightlord and Deathshroud Terminators (0-27% win
   when fielded, little damage), Daemon Prince with Wings (24%), Plague Drones, Nurglings, Predator Annihilator (worse than the
   Destructor), Plague Surgeon, Mortarion (-13 in the detachment test).
7. **Wargear:** heavy plague weapons on Plague Marines (+12 within detachment, 2,744 games) and plasma guns (+7); Predator
   Destructor with heavy bolters (+5).
8. **Enhancements matter little.** None moved the win rate reliably (samples of 50-130 games, effects between -15 and +12), and the
   best list carries none. Flyblown's two upgrades did not lift Flyblown.
9. **Stratagems** (same list, used vs not used; signals rather than proof): attacking detachment Stratagems pay off: Creeping
   Blight +14, Drawn to Despair +11, Overwhelming Generosity +9, Insane Bravery +8. Defensive ones used under fire go with losing
   (Putrid Detonation -24, Grotesque Fortitude -25, Disgustingly Resilient -13), as do Command Re-rolls (-8), because they are
   spent when things are already going wrong. Winners spend slightly more CP (7.3 vs 6.9).
10. **Going first** is worth about 13 points (67% vs 54%). Deployment depth and Reserves made no clear difference.

## Caveats
- Self-play with the app's AI on both sides: these are what works for this AI in this engine, a guide for real games, not proof.
- Per-list rates are ±10 points; the patterns above come from 3,200 DG army-games (hard test) and 2,877 (detachment test).
- Same-list Stratagem effects use few games per list for rarely used Stratagems.
- No app code changed, so no new build was published.
