# Death Guard detachments: rules pass and detachment test (2026-12-03)

## What changed in the app
- **Crash fix:** `d3()` is now defined globally. `fightStartAll` (Black Templars Hammer Aflame / High Marshal), Revenant
  returns and Blessings of the Omnissiah called it before it existed, which ended the game.
- **Rules:** Rabid Infusion counts every attached Leader (a Biologus Putrifier can join a unit that already has one).
  Simultaneous Contamination lets a Death Guard Character start an Action and still shoot (AI and player). Aggravus Spasms
  and Plagueveil already used detection range; the help text said otherwise and is fixed.
- **Better approximations:** Mireslick and Soulrot Flux now answer AI fall backs too (before, only the AI could use them).
  Bloodrust Deluge afflicts the enemy the Engine hurts most; Overwhelming Generosity picks the enemy your random-Attacks
  weapons hurt most and is used at the start of the Shooting phase; Blighted Land and Signal Pox pick the ruin or
  objective with the most enemies in or near it (and need line of sight); Stinking Mire targets the enemy most likely to
  charge; Putrid Detonation is only spent when the blast hits more enemy than friendly units; the AI changes its Plague
  each round with Manifold Maladies.
- **AI Stratagem use:** every Death Guard Stratagem has a value check (`dgAiWorth`, `dgReactWorth`). New AI uses:
  Aggravus Spasms, Relentless Grind / Fleshy Avalanche (when a ruin blocks the way), Mobile Vector, Hidden Amongst the
  Dead, Malignance Magnified when shooting, Rabid Infusion only when the enemy would strike first, Font of Filth /
  Mortarion's Teachings when the unit Advanced. Reactions (Disgustingly Resilient, Grotesque Fortitude, Shambling Wall,
  Undying Spite, Grip of the Walking Pox) are used when they save more wounds than they cost. The AI keeps 1 CP back for
  reactions until round 4.
- Still approximated: Undying Spite's fight-back happens right after the attack that killed the models.

## Harness changes (affect every full-rules self-play comparison)
- Before this, the defending side in Incursion self-play never used a Stratagem in the opponent's turn (every prompt was
  answered "no"). Now `tools/incursion/page.js` plays with defender reactions (`NO_DEFREACT=1` restores the old way);
  Death Guard defenders decide with the AI's judgement (`G.autoDef`), other factions' prompts are answered "yes" with 2+ CP.
- The defender also uses Fight-phase Stratagems as the AI would, and the second Death Guard army gets the AI's formation
  choices (Plague, Verminous Haze); before, it always had Skullsquirm Blight and no Infiltrators.
- `evo.js probe` takes `--panel file`, `--split K` and `--only ids`; `tools/incursion/dets-report.js` makes the tables below.

## Before / after (same 27 lists, same seeds, same harness)
3 random lists per detachment, each against 8 of the 24 panel armies, 2 games per opponent (432 games per build, 0 errors).

| Detachment | New build | Old build (2026.12.02-2112) | Difference |
|---|---|---|---|
| Champions of Contagion | 77% | 84% | -7 |
| Mortarion's Hammer | 75% | 79% | -4 |
| Death Lord's Chosen | 71% | 77% | -6 |
| Contagion Engines | 68% | 50% | +18 |
| Flyblown Host | 67% | 65% | +2 |
| Virulent Vectorium | 65% | 73% | -8 |
| Shamblerot Vectorium | 63% | 57% | +5 |
| Paragons of Putrescence | 58% | 56% | +2 |
| Tallyband Summoners | 57% | 43% | +15 |
| All | 67% | 65% | +2 |

48 games per row, so a row's standard error is about 7 points; only Contagion Engines and Tallyband Summoners moved by
about 2 standard errors (their Soulrot Flux / Mireslick now also fire, and Bloodrust Deluge picks a better target). No
detachment-vs-opponent matchup is at 0% or 100%. The old build spent CP on Disgustingly Resilient whenever it could (the
harness said "yes" to every prompt); the new AI is pickier, which is the likely reason Virulent Vectorium dipped.
The reaction threshold was relaxed slightly after this run (save more wounds than CP + 0.5, or a quarter of the unit).

## Combat Patrol regression (Maggot Lords vs 22 patrols, 40 games each, seed 2001, defenders react)
Old build vs new build, same harness: every patrol within about 1.5 standard errors (largest moves: Vardenghast Swarm
73% → 60%, Sudden Dawn Cadre 43% → 55%, Askar's Wolfpack 84% → 75%), 0 errors or timeouts, no patrol newly at 0% or 100%
(Vengeful Brethren stays at 8%, Claw of Ascension 91% → 93%).

## Detachment test (2026-12-03, new build)
20 random legal Incursion lists per Death Guard detachment (180 lists). Each list plays 8 of the 24 panel armies (the
best-rated army of every other faction in the earlier Incursion league; `--split 3` shares the panel out evenly), 2 games
per opponent with sides, Attacker/Defender and seeds swapped. 2,880 games, 2,877 finished (2 timeouts, 1 error).
Win % counts a draw as half; the interval is a 90% bootstrap over lists. Data: project files `data/dg-dets/`.

| # | Detachment | Win % (90% CI) | Games | Lists | VP margin | Best list (win %, games) | Lists at 0% / 100% | Went first / second | Attacker / Defender |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Virulent Vectorium | 76% (68%–82%) | 320 | 20 | +18.2 | D8_7 (100%, 16) | 0 / 2 | 87% / 66% | 78% / 73% |
| 2 | Mortarion's Hammer | 75% (67%–81%) | 320 | 20 | +15.8 | D4_11 (94%, 16) | 0 / 0 | 82% / 65% | 74% / 76% |
| 3 | Flyblown Host | 65% (57%–71%) | 320 | 20 | +7.1 | D3_12 (88%, 16) | 0 / 0 | 75% / 55% | 63% / 66% |
| 4 | Champions of Contagion | 64% (57%–70%) | 320 | 20 | +10.4 | D0_19 (94%, 16) | 0 / 0 | 79% / 50% | 66% / 62% |
| 5 | Shamblerot Vectorium | 63% (57%–69%) | 319 (+1 err) | 20 | +7.1 | D6_16 (94%, 16) | 0 / 0 | 79% / 47% | 62% / 65% |
| 6 | Paragons of Putrescence | 61% (53%–66%) | 319 (+1 err) | 20 | +5.8 | D5_4 (81%, 16) | 0 / 0 | 76% / 45% | 58% / 63% |
| 7 | Death Lord's Chosen | 59% (52%–65%) | 320 | 20 | +6.0 | D2_6 (81%, 16) | 0 / 0 | 74% / 41% | 60% / 57% |
| 8 | Contagion Engines | 57% (50%–63%) | 320 | 20 | +3.1 | D1_14 (75%, 16) | 0 / 0 | 70% / 44% | 57% / 57% |
| 9 | Tallyband Summoners | 53% (47%–59%) | 319 (+1 err) | 20 | +1.7 | D7_6 (78%, 16) | 0 / 0 | 66% / 37% | 45% / 60% |

### Stratagems used per game (top 6)
| Detachment | Stratagems |
|---|---|
| Virulent Vectorium | smoke 2.4, overwhelming-generosity 1.1, leechspore-eruption 1.0, reroll 0.9, bravery 0.8, putrid-detonation 0.7 |
| Mortarion's Hammer | relentless-grind 3.3, eyestinger-storm 1.9, smoke 1.1, drawn-to-despair 1.0, bravery 0.9, reroll 0.3 |
| Flyblown Host | smoke 2.8, reroll 2.6, bravery 0.8, droning-horror 0.7, crush 0.3, explosives 0.3 |
| Champions of Contagion | smoke 2.2, reroll 2.2, blessings-of-filth 1.0, bravery 0.8, malignance-magnified 0.4, grotesque-fortitude 0.3 |
| Shamblerot Vectorium | smoke 2.4, reroll 1.2, hidden-amongst-the-dead 1.1, gnawing-hunger 1.0, bravery 0.9, shock-and-horror 0.5 |
| Paragons of Putrescence | reroll 2.6, smoke 2.5, bravery 0.8, simultaneous-contamination 0.4, territorial-infection 0.4, crush 0.3 |
| Death Lord's Chosen | reroll 3.0, smoke 2.2, bravery 0.8, mortarions-teachings 0.4, blooming-pestilence 0.3, crush 0.3 |
| Contagion Engines | reroll 2.4, smoke 2.3, bravery 0.8, bloodrust-deluge 0.7, fresh-vectors 0.6, crush 0.3 |
| Tallyband Summoners | reroll 3.7, smoke 2.2, bravery 0.8, persistent-pests 0.4, crush 0.3, explosives 0.2 |

### Win % against each panel army (games)
| Opponent | Virulent Vectorium | Mortarion's Hammer | Flyblown Host | Champions of Contagion | Shamblerot Vectorium | Paragons of Putrescence | Death Lord's Chosen | Contagion Engines | Tallyband Summoners | All |
|---|---|---|---|---|---|---|---|---|---|---|
| B2_52 Adeptus Mechanicus | 64% (14) | 43% (14) | 21% (14) | 64% (14) | 43% (14) | 43% (14) | 36% (14) | 21% (14) | 14% (14) | 39% (126) |
| L18 Chaos Knights | 58% (12) | 67% (12) | 25% (12) | 42% (12) | 42% (12) | 33% (12) | 42% (12) | 50% (12) | 17% (12) | 42% (108) |
| B4_27 Leagues of Votann | 64% (14) | 54% (14) | 21% (14) | 57% (14) | 29% (14) | 64% (14) | 57% (14) | 21% (14) | 21% (14) | 43% (126) |
| B3_0 Tyranids | 57% (14) | 64% (14) | 57% (14) | 71% (14) | 14% (14) | 14% (14) | 25% (14) | 57% (14) | 43% (14) | 45% (126) |
| V11 Space Marines | 58% (12) | 42% (12) | 71% (12) | 42% (12) | 33% (12) | 63% (12) | 13% (12) | 58% (12) | 54% (12) | 48% (108) |
| B3_42 Adepta Sororitas | 57% (14) | 71% (14) | 50% (14) | 29% (14) | 54% (14) | 43% (14) | 71% (14) | 50% (14) | 36% (14) | 51% (126) |
| L5 Orks | 63% (12) | 67% (12) | 75% (12) | 25% (12) | 67% (12) | 42% (12) | 33% (12) | 50% (12) | 55% (11) | 53% (107) |
| B3_44 Necrons | 64% (14) | 64% (14) | 43% (14) | 50% (14) | 86% (14) | 29% (14) | 64% (14) | 32% (14) | 50% (14) | 54% (126) |
| B2_46 Astra Militarum | 67% (12) | 83% (12) | 92% (12) | 63% (12) | 50% (12) | 42% (12) | 33% (12) | 67% (12) | 25% (12) | 58% (108) |
| B4_56 Salamanders | 79% (12) | 67% (12) | 50% (12) | 33% (12) | 75% (12) | 54% (12) | 67% (12) | 33% (12) | 67% (12) | 58% (108) |
| B3_18 Chaos Space Marines | 86% (14) | 64% (14) | 57% (14) | 71% (14) | 43% (14) | 86% (14) | 64% (14) | 57% (14) | 50% (14) | 64% (126) |
| E5_5 Imperial Agents | 79% (14) | 82% (14) | 71% (14) | 32% (14) | 96% (14) | 85% (13) | 61% (14) | 29% (14) | 64% (14) | 66% (125) |
| L78 Emperor's Children | 93% (14) | 93% (14) | 57% (14) | 79% (14) | 79% (14) | 57% (14) | 36% (14) | 71% (14) | 39% (14) | 67% (126) |
| B4_28 Thousand Sons | 100% (14) | 68% (14) | 71% (14) | 86% (14) | 71% (14) | 71% (14) | 50% (14) | 57% (14) | 39% (14) | 68% (126) |
| B2_15 Black Templars | 79% (14) | 79% (14) | 57% (14) | 57% (14) | 89% (14) | 100% (14) | 79% (14) | 50% (14) | 43% (14) | 70% (126) |
| B4_43 Drukhari | 79% (14) | 93% (14) | 64% (14) | 57% (14) | 54% (14) | 71% (14) | 86% (14) | 50% (14) | 86% (14) | 71% (126) |
| B2_26 Adeptus Custodes | 75% (12) | 58% (12) | 58% (12) | 67% (12) | 83% (12) | 83% (12) | 92% (12) | 92% (12) | 33% (12) | 71% (108) |
| B4_30 T'au Empire | 75% (12) | 100% (12) | 75% (12) | 100% (12) | 58% (12) | 67% (12) | 50% (12) | 75% (12) | 67% (12) | 74% (108) |
| B3_50 Genestealer Cults | 100% (14) | 86% (14) | 71% (14) | 86% (14) | 64% (14) | 57% (14) | 57% (14) | 75% (14) | 71% (14) | 74% (126) |
| L3 Aeldari | 100% (14) | 100% (14) | 100% (14) | 93% (14) | 79% (14) | 43% (14) | 43% (14) | 79% (14) | 57% (14) | 77% (126) |
| B4_50 Grey Knights | 64% (14) | 79% (14) | 86% (14) | 89% (14) | 79% (14) | 64% (14) | 100% (14) | 64% (14) | 71% (14) | 77% (126) |
| B3_56 Imperial Knights | 83% (12) | 100% (12) | 83% (12) | 67% (12) | 64% (11) | 75% (12) | 58% (12) | 83% (12) | 83% (12) | 78% (107) |
| B3_5 World Eaters | 79% (14) | 86% (14) | 100% (14) | 71% (14) | 82% (14) | 71% (14) | 79% (14) | 86% (14) | 71% (14) | 81% (126) |
| B2_35 Chaos Daemons | 93% (14) | 82% (14) | 93% (14) | 93% (14) | 86% (14) | 93% (14) | 100% (14) | 71% (14) | 100% (14) | 90% (126) |

0% / 100% matchups with 6+ games: Virulent Vectorium vs B4_28 Thousand Sons: 100% of 14; Virulent Vectorium vs B3_50 Genestealer Cults: 100% of 14; Virulent Vectorium vs L3 Aeldari: 100% of 14; Mortarion's Hammer vs B4_30 T'au Empire: 100% of 12; Mortarion's Hammer vs L3 Aeldari: 100% of 14; Mortarion's Hammer vs B3_56 Imperial Knights: 100% of 12; Flyblown Host vs L3 Aeldari: 100% of 14; Flyblown Host vs B3_5 World Eaters: 100% of 14; Champions of Contagion vs B4_30 T'au Empire: 100% of 12; Paragons of Putrescence vs B2_15 Black Templars: 100% of 14; Death Lord's Chosen vs B4_50 Grey Knights: 100% of 14; Death Lord's Chosen vs B2_35 Chaos Daemons: 100% of 14; Tallyband Summoners vs B2_35 Chaos Daemons: 100% of 14.

### Top 10 lists
| List | Detachment | Win % | Games | VP margin | Units |
|---|---|---|---|---|---|
| D8_7 | Virulent Vectorium | 100% | 16 | +35.4 | Lord of Virulence (Warlord); Myphitic Blight-hauler; 10 Plague Marines {1 bubotic weapons, 1 blight launcher, 1 meltagun, 1 plasma gun, 1 bubotic weapons}; Helbrute {1 plasma cannon}; Chaos Rhino; 5 Plague Marines {1 plasma gun, 1 power fist, 1 plague belcher, 1 plasma gun, 1 bubotic weapons, 1 heav |
| D8_13 | Virulent Vectorium | 100% | 16 | +31.7 | Lord of Virulence; Chaos Predator Annihilator {2 lascannons}; Chaos Rhino {1 additional combi-bolter, 1 havoc launcher or can replace 1 combi-bolter with 1 havoc launcher}; Chaos Predator Destructor {2 lascannons, 1 combi-bolter, 1 havoc launcher}; Chaos Predator Annihilator {2 heavy bolters, 1 comb |
| D8_5 | Virulent Vectorium | 94% | 16 | +30.7 | Daemon Prince of Nurgle [Revolting Regeneration] (Warlord); Chaos Predator Destructor {1 havoc launcher}; Helbrute; 5 Plague Marines {1 bubotic weapons, 1 plague belcher} + Lord of Poxes [Daemon Weapon of Nurgle]; Plagueburst Crawler {1 rothail volley gun}; Chaos Predator Annihilator {2 lascannons,  |
| D0_19 | Champions of Contagion | 94% | 16 | +28.3 | Daemon Prince of Nurgle (Warlord); Foetid Bloat-drone with Heavy Blight Launcher; Foetid Bloat-drone with Heavy Blight Launcher; 10 Plague Marines {1 plasma pistol, 1 power fist, 1 plague spewer, 1 plasma gun, 3x 1 heavy plague weapon} + Noxious Blightbringer [Visions of Virulence]; 4 Chaos Spawn; 4 |
| D4_11 | Mortarion's Hammer | 94% | 16 | +25.1 | Foul Blightspawn (Warlord); Helbrute; Chaos Rhino {1 combi-weapon, 1 havoc launcher or can replace 1 combi-bolter with 1 havoc launcher}; Biologus Putrifier [Bilemaw Blight]; 3 Blightlord Terminators; Foetid Bloat-drone with Heavy Blight Launcher; Chaos Predator Destructor {2 lascannons, 1 combi-wea |
| D8_12 | Virulent Vectorium | 94% | 16 | +24.6 | Lord of Poxes [Daemon Weapon of Nurgle] (Warlord); Helbrute {1 twin autocannon, 1 missile launcher}; 20 Poxwalkers; Foetid Bloat-drone; Biologus Putrifier; Defiler; Chaos Predator Destructor {2 heavy bolters}; 2 Chaos Spawn |
| D8_19 | Virulent Vectorium | 94% | 16 | +23.6 | Daemon Prince of Nurgle (Warlord); Lord of Virulence; Chaos Land Raider; Chaos Predator Destructor {2 heavy bolters, 1 combi-weapon}; Helbrute {1 twin autocannon}; Myphitic Blight-hauler; 4 Chaos Spawn |
| D4_6 | Mortarion's Hammer | 94% | 16 | +22.3 | Lord of Virulence [Eye of Affliction] (Warlord); Chaos Land Raider; Foetid Bloat-drone with Heavy Blight Launcher; 4 Chaos Spawn; Chaos Land Raider {1 combi-weapon}; Daemon Prince of Nurgle with Wings |
| D4_2 | Mortarion's Hammer | 94% | 16 | +21.2 | Icon Bearer (Warlord); Helbrute; Chaos Land Raider {1 combi-bolter}; Lord of Contagion; Chaos Land Raider; Defiler {1 electroscourge (a model cannot be equipped with more than one electroscourge)} |
| D6_16 | Shamblerot Vectorium | 94% | 16 | +19.9 | Tallyman (Warlord); Helbrute {1 twin autocannon}; Icon Bearer [Sorrowsyphon]; Chaos Land Raider {1 combi-weapon}; Defiler {1 ectoplasma destructor, 1 heavy reaper autocannon}; Chaos Predator Annihilator; Chaos Predator Annihilator {2 lascannons, 1 combi-bolter} |
