# Incursion army search: random armies, self-play tournaments, ranking

Requested by Pete (2026-12-02): generate random legal Incursion (1000 pt) armies with random detachments, play them
against each other, optimise them, and rank which factions, detachments, units, wargear and dispositions perform well.
Tooling: `tools/incursion/` (see its README). Everything ran on build 2026.12.02-1605 (main 5c28226) with the app's
Standard AI on both sides. Full machine-generated tables: [incursion-ranking.md](incursion-ranking.md).

## Results (3,096 games, 230 armies, build 2026.12.02-1605)

### Best armies
Validation scores are against 20 fresh random armies the list never trained against (40 games each).

| Army | Faction / detachment | Validation | All games |
|---|---|---|---|
| L15 | Death Guard / Virulent Vectorium | 95% | 92% of 110 |
| E1_1, E5_5, E7_7, E8_0 | Imperial Agents / Ordo Xenos Alien Hunters (evolved) | 90-93% | 94% of 60 (E5_5) |
| L60 | Imperial Agents / Ordo Xenos Alien Hunters | 84% | |
| L5 | Orks / Brute Bosses | 80% | |
| L113 | Salamanders / 1st Company Task Force | 76% | |
| L94 | Adepta Sororitas / Penitent Host | 74% | |
| L87 | Leagues of Votann / Brandfast Oathband | 68% | |
| L138 | Chaos Knights / Bastions of Tyranny | 64% | |
| L101 | Imperial Knights / Valourstrike Lance | 55% | |

**L15, Death Guard Virulent Vectorium (Take and Hold, 995 pts):** Typhus (Warlord); Chaos Land Raider (combi-bolter);
10 Plague Marines (bolt pistol, power fist, 2 plasma guns); 5 Plague Marines (2 heavy plague weapons) + Lord of Poxes;
Chaos Predator Annihilator; Foetid Bloat-drone (heavy blight launcher); Myphitic Blight-hauler.

**E5_5, Imperial Agents Ordo Xenos (Purge the Foe):** Inquisitor Kroyle (Warlord); 2 Aquila Kill Teams (one with power
weapon and storm shield, one with frag cannon); Corvus Blackstar (twin lascannon); 10 Battle Sisters; Immolator;
11 Subductors + Ministorum Priest; 5 Deathwatch Kill Team; 6 Voidsmen.

### Death Guard
29 random Death Guard lists in the league, plus a probe of 3 random lists per detachment (27 lists, 20 games each
against the same 10-army gauntlet). Samples are thin: 3 lists per detachment, so a detachment's average depends on the
units it happened to get.

| Detachment | Probe average | Best probe list |
|---|---|---|
| Shamblerot Vectorium | ~82% | DG6_2 90% |
| Mortarion's Hammer | ~78% | DG4_0 90% |
| Champions of Contagion | ~73% | DG0_0 90% |
| Contagion Engines | ~72% | |
| Virulent Vectorium | ~71% | (L15 95% in validation) |
| Tallyband Summoners | ~60% | (evolved E8_7 90% of 20, with 2 Blight-haulers) |
| Death Lord's Chosen | ~58% | |
| Flyblown Host | ~56% | |
| Paragons of Putrescence | ~51% | |

**DG6_2, Shamblerot Vectorium:** 6 Blightlord Terminators (plague spewer) + Noxious Blightbringer [Sorrowsyphon];
3 Blightlords + Typhus; Chaos Predator Annihilator (lascannons); Defiler; Chaos Rhino.
Common thread of the winning DG lists: Typhus, an armoured anti-tank piece (Predator, Land Raider, Defiler or
Blight-hauler) and one large durable infantry block.

### Feature effects (regression, win-probability points vs an average army)
- **Factions:** top Death Guard +30.6 (29 armies), Imperial Agents +25.4 (4), Space Marines +18.1 (9); bottom Black
  Templars -28.2 (5), T'au Empire -26.4 (11), Chaos Daemons -11.4 (6).
- **Detachments:** top Advanced Acquisition Cadre (T'au) +16.6, Virulent Vectorium +15.6, Shamblerot Vectorium +12.8;
  bottom Paragons of Putrescence -20.5, Flyblown Host -18.1, Flyboyz (Orks) -17.3. Each has only 3-4 armies.
- **Dispositions:** Purge the Foe +9.2 (27 armies) best, Priority Assets -9.0 (46 armies) worst.
- **Units:** top Inceptors (Salamanders), Forgefiend (World Eaters), Sanctifiers, Defiler (DG), Kroot Carnivores;
  bottom Imperial Navy Breachers, Black Templars Terminator Assault Squad, Aleya, Seekers, Eightbound.
- **Wargear:** top Ministorum Priest holy pistol + power weapon, Chaos Rhino havoc launcher; bottom transuranic
  arquebus on Skitarii (both units), Forgefiend ectoplasma cannons.
- **Going first:** +12.7 points (90% interval +9.9 to +13.5); the biggest single effect after faction.

### After three batches of new random armies (4,724 games, 501 armies, build 2026.12.02-2112)
180 more random armies (3 batches of 60, each with 20 earlier armies as anchors, Swiss pairings). Batches 1 and 2 were cut
short by machine restarts (29 and 360 of 480 games). The picture is stable:
- **Factions:** top Death Guard +30.2 (31 armies), Space Marines +16.8 (20), Chaos Knights +15.6 (16); bottom Black
  Templars -19.0 (16), T'au Empire -17.7 (19), World Eaters -14.7 (20).
- **Detachments:** top Ordo Xenos Alien Hunters +26.8, Might of the Moritoi (Custodes) +21.6, Cryptek Conclave (Necrons)
  +18.4; bottom Synaptic Nexus (Tyranids) -23.6, Chorus of Condemnation (Sororitas) -20.6, Paragons of Putrescence -20.6.
- **Dispositions:** Purge the Foe +8.0 best, Priority Assets -9.7 worst (108 armies).
- **Units:** top Desolation Squad, Aggressors, Salamanders Lieutenant, Mawloc, Allarus Custodians; bottom Black Templars
  Terminator Assault Squad, Tiger Shark, Grey Knights Stormraven, Fenrisian Wolves, Trygon.
- **New armies to watch** (12 games each): Tyranids Vanguard Onslaught and Crusher Stampede 83%, Adeptus Mechanicus
  Rad-Zone Corps 92%, Sororitas Sacred Champions 92%, Salamanders Devastator Brethren 88%.

### Health
12 of 4,036 games errored (all re-played cleanly), 22 games ended 0-0, 24% of games ended in a tabling. One army scored
0% (V0, World Eaters Butchers of Khorne, 24 games). 45 of 240 early lists used the builder wargear bug and are left out.
Full tables: [incursion-ranking.md](incursion-ranking.md).


## Method
1. **Generator** (`gen-page.js`): drives the app's own army builder (`B`, `capFor`, `canAttach`, `enhEligible`,
   `rosterToUnits`, `armyLegality`), so every list is one the builder would save: 1000 pts, Rule of Two (4 for
   Battleline / Dedicated Transport, 1 per Epic Hero), Detachment Points (one detachment up to 3 DP, or two adding to
   2), Warlord, Leaders only on units they can lead, up to 2 different enhancements on eligible non-Epic characters,
   random wargear (half the option rules left at default), at most 12 units, Force Disposition chosen from the
   detachment's list. Legends, Fortifications and Titanic units are excluded. Library: 1,738 datasheets and 273
   detachments from the artifact database, 25 factions.
2. **League**: 160 random armies, Swiss-style pairings (random for 2 rounds, then by rating), 2 games per pairing.
3. **Evolution**: mutate the best lists (swap / add / drop a unit, model count, leader, wargear, enhancements,
   detachment, disposition, warlord), fitness = score against a fixed gauntlet of 10 league armies (5 strong, 5 spread),
   20 games per list. Keep the best 8, 8 children per generation.
4. **Validation**: the best evolved lists plus the best league army of each of the top 8 factions play 20 fresh random
   armies they never trained against (40 games each).
5. **Probes**: 3 random lists for each Death Guard detachment, played against the same gauntlet.
6. **Batches** (`loop.sh`): new random armies plus 20 anchor armies, Swiss rounds, re-ranked after each batch.
7. **Ranking** (`rank.js`): Bradley-Terry ratings per army (bootstrap 90% intervals); L2-regularised logistic
   regression on the difference of the two armies' features, controlling for side, Attacker/Defender and first turn;
   features need 20+ games in 3+ different armies to be ranked. Per-game metrics: VP margin and spread, primary vs
   secondary VP, objectives held per turn, damage dealt and taken per 100 pts, kills, survival, first-casualty round,
   tabling, CP spent vs left, Stratagem use, rules that never appear in the game log, matchups, splits by side, role,
   first turn, mission and layout, errors and timeouts.

## Bias guards and health
- Each pairing is two games with the armies swapping the first-side slot; the role is random per pairing, so side and
  role are not confounded. Layout, deployment edge and first-turn roll vary per game; the driver swaps side labels each
  turn so the acting side is always the AI.
- Mirror check (same army both sides, 40 games): first side 41%, Attacker 64% (±16 points is noise at 40 games).
  In the regression over all games the side and role effects are small; **going first is worth about +14 points**
  (the side that went first won 61% of 1,280 league games).
- 0%/100% flags: see the health section of the ranking file. 100% scores against the 10-army gauntlet over 20 games
  happened for the Imperial Agents lists in evolution; validation against fresh armies is the check on that.

## Bugs found on the way
- **Builder wargear cap** (app): "any number of X can replace their Y" rules were capped by model count, not by how many
  Y the unit has (Inquisitorial Agents could take 6 plasma cannons for their 1 heavy bolter). The first evolution run
  converged on this exploit. The generator now caps by the taken weapon's count (`takeCap`/`clampW`); `evo.js audit`
  flagged 45 of 240 earlier lists, and `rank.js` leaves them and their games out. Fixed in the app by PR #10.
- **Deployment hang** (app, fixed in PR #9): `modelsGroupSvg` crashed when only an attached Leader had a miniature
  pose family. The harness draws no miniatures (`MINI.on = false`) and no board (`render` stubbed; same results by seed).
- **Spore Mines placeholder weapon** (data): Biovores spawn Spore Mines whose library profile has Damage "-", which
  crashes the AI's damage estimate (`avgDice`). The harness drops unparsable weapon profiles on load; 12 datasheets
  with such profiles are never picked.
- **Undefined `d3()`** (app, build 2026.12.02-2112): `fightStartAll` (Black Templars Hammer Aflame / High Marshal)
  calls a `d3` helper that does not exist, ending the game. The harness defines it; 48 such games were re-played.
- **Harness**: full-rules self-play used to skip secondary missions for both sides; both now play Tactical.

## Caveats
- The AI plays both sides. Results say which lists the app's AI wins with, not what a human would do with them.
- Many detachment rules, enhancements and Stratagems are not simulated (see the "never seen in the log" column), so
  detachment rankings mostly reflect the units the detachment happened to get, plus whatever the engine does simulate.
- The library is the app's database as of 2026-12-02 (including its quirks: Genestealer Cults lists can contain Astra
  Militarum datasheets, some characters allow 2 models).
- Feature effects for things carried by few armies are confounded with the rest of those armies; the regression
  intervals resample games, so treat the Armies column as part of the confidence.

## Re-running
```
# export the library once (artifact DB collections `datasheets`, `detachments`) to lib.json / dets.json, then:
C="--lib lib.json --dets dets.json --out run --maxms 150000"
node tools/incursion/evo.js league   $C --armies 160 --rounds 8
node tools/incursion/evo.js mirror   $C --n 40
node tools/incursion/evo.js evolve   $C --gens 5 --pop 8 --kids 8 --gauntlet 10
node tools/incursion/evo.js validate $C --top 4 --leaguetop 8 --fresh 20
node tools/incursion/evo.js probe    $C --faction "Death Guard" --per 3 --prefix DG
node tools/incursion/rank.js run --md claude/incursion-ranking.md
# accumulate more random armies (3 batches of 60), re-ranking after each
tools/incursion/loop.sh 3 lib.json dets.json run
```
About 12 games a minute on 4 cores.
