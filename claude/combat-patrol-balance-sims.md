# Combat Patrol balance sims

Death Guard (Maggot Lords) against every other Combat Patrol, AI vs AI self-play. 80 games per patrol (20 seeds × both seats × attacker/defender), defenders use reaction stratagems (`DEF=1`). Win % counts a draw as half. Standard error is about ±5–6 points per row.

How to rerun: `cd tools/selfplay && TAG=X W=4 bash runall.sh` (needs `app.html` at the repo root; `python3 balan2.py cpf_X` summarises). `node smoke.js` plays one game per patrol and reports errors.

## Results, AI pushes for the enemy home objective (build 2026.12.02-0100)

Change: in Inexorable Conquest (Maggot Lords' primary, 10 VP for the enemy home objective) every AI unit except the terminators now pushes for that objective. They deploy as close to it as the zone allows, Advance toward it while no enemy is within reach (and always on the last turn), the loaded Chaos Rhino drives all the way to it and drops its cargo there (earlier only if an enemy gets within 9", it gets stuck, or it is round 5), a loaded transport no longer charges, and charges go first at enemy units standing on that objective. The terminators still take the centre. Only the AI playing Maggot Lords is affected; other missions are unchanged. Switches: `AI_HOME` in app.html.

Maggot Lords against each patrol, 80 games per pairing, seed 2001, `node tools/sp/run.js --defreact 1`. Old is main at d808c6f (build 2026.11.30-2200). 3,680 games, 0 errors or stalls. Standard error about ±5 points per row.

| Opponent | Old DG win % | New DG win % | DG avg VP old → new | Opponent avg VP old → new |
|---|---|---|---|---|
| claw-of-ascension | 91 | **94** | 17.8 → 21.1 | 6.8 → 6.1 |
| askars-wolfpack | 71 | **86** | 6.6 → 9.6 | 1.8 → 1.4 |
| prism-of-zadophon | 60 | **77** | 16.8 → 20.3 | 13.2 → 12.6 |
| callous-blades | 62 | **75** | 3.8 → 5.4 | 3.1 → 1.6 |
| bane-slayers-bulwark | 69 | **75** | 14.6 → 15.5 | 10.9 → 9.1 |
| ardmob | 67 | **74** | 17.2 → 22.4 | 13.1 → 14.8 |
| the-vardenghast-swarm | 66 | **71** | 12.6 → 15.6 | 10.0 → 10.6 |
| frenzied-reavers | 55 | **67** | 7.6 → 10.2 | 5.6 → 5.8 |
| coven-of-agonies | 58 | **64** | 14.6 → 18.6 | 13.2 → 14.0 |
| amonhotekhs-guard | 34 | **47** | 17.1 → 20.9 | 21.6 → 20.6 |
| vow-sworn-of-vedrenn | 39 | **44** | 5.1 → 7.4 | 6.9 → 8.0 |
| kygharils-protectors | 28 | **44** | 11.4 → 15.6 | 21.4 → 19.2 |
| assault-force | 20 | **44** | 11.2 → 16.2 | 18.2 → 16.6 |
| sudden-dawn-cadre | 35 | **41** | 16.4 → 19.6 | 21.0 → 19.7 |
| inquisitors-hand | 15 | **41** | 11.9 → 11.9 | 20.6 → 13.9 |
| zarkans-daemonkin | 23 | **39** | 13.2 → 15.5 | 18.0 → 15.3 |
| tristraens-gilded-blades | 28 | **34** | 15.5 → 18.7 | 23.9 → 24.1 |
| purge-corps-deltic-9 | 19 | **34** | 16.4 → 19.2 | 26.9 → 22.2 |
| crowes-sanctifiers | 14 | **30** | 12.9 → 16.3 | 25.5 → 23.3 |
| sanguinary-spearhead | 23 | **28** | 2.8 → 4.5 | 10.2 → 11.1 |
| drayden-s-lance | 12 | **28** | 13.9 → 12.9 | 28.4 → 20.9 |
| sanctuary-guardians | 13 | **22** | 14.8 → 17.6 | 29.6 → 26.3 |
| vengeful-brethren | 1 | **9** | 6.4 → 11.4 | 36.3 → 34.5 |
| **Average** | **39** | **51** | | |

- Death Guard's win rate rises against all 23 patrols (average 39% → 51%). DG scores more VP in 21 of 23 pairings, and opponents score less in most.
- Vengeful Brethren goes from 1% to 9%. Still very lopsided: Death Guard is usually tabled by round 4 and Seize Their Strongholds pays the Brethren 10-15 VP a turn, so the matchup needs a handicap (the average margin is still about 23 VP) rather than more AI work.
- No pairing reaches 0% or 100%. Highest is Claw of Ascension at 94%, then Askar's Wolfpack at 86%.
- Even matchups (40-60%) are now Amonhotekh's Guard, Assault Force, Vow-Sworn, Kygharil's Protectors, Sudden Dawn Cadre and Inquisitor's Hand.
- Tried and dropped: sending the terminators to the enemy home too (no gain), and a one-unit home push for the other 5 VP home missions (Duff 'Em Up, Architects of Agony), which made Coven of Agonies worse (63% → 79% for DG in 40 games).

## Results, build 2026.11.30-0215 (PR #4 rules coverage + PR #5 weapon-profile fix)

Fix in PR #5: Combat Patrol weapons with several profiles ("Plasma incinerator - Standard / - Supercharge", "Manreaper - Sweep / - Strike", Vaultswords, psychic powers) now fire or swing one profile per model; before, every profile was used. 49 profiles in 20 patrols. (An Oath of Moment change was reverted: Wahapedia lists Oath of Moment for the Vengeful Brethren, so Space Marine patrols keep it.)

1,840 games, 0 errors or stalls.

| Patrol | dc57506 | 2026.11.30-0130 | **2026.11.30-0215** | DG avg VP margin |
|---|---|---|---|---|
| claw-of-ascension | 79% | 83% | **66%** | +3.6 |
| askars-wolfpack | 69% | 69% | **65%** | +3.2 |
| the-vardenghast-swarm | 73% | 71% | **61%** | +0.5 |
| bane-slayers-bulwark | 63% | 65% | **59%** | +1.6 |
| callous-blades | 51% | 55% | **52%** | -0.4 |
| vow-sworn-of-vedrenn | 34% | 41% | **44%** | -1.0 |
| coven-of-agonies | 41% | 38% | **42%** | -3.0 |
| frenzied-reavers | 43% | 42% | **40%** | -0.6 |
| kygharils-protectors | 42% | 46% | **34%** | -6.6 |
| sanguinary-spearhead | 41% | 36% | **34%** | -3.4 |
| ardmob | 34% | 36% | **31%** | -4.4 |
| sudden-dawn-cadre | 40% | 29% | **31%** | -7.7 |
| tristraens-gilded-blades | 23% | 32% | **29%** | -8.8 |
| amonhotekhs-guard | 25% | 24% | **28%** | -7.6 |
| prism-of-zadophon | 59% | 31% | **27%** | -4.6 |
| zarkans-daemonkin | 21% | 20% | **27%** | -7.4 |
| purge-corps-deltic-9 | 24% | 34% | **25%** | -10.4 |
| assault-force | 16% | 12% | **17%** | -8.2 |
| inquisitors-hand | 24% | 16% | **16%** | -10.7 |
| drayden-s-lance | 12% | 14% | **13%** | -14.0 |
| crowes-sanctifiers | 12% | 14% | **9%** | -16.4 |
| sanctuary-guardians | 22% | 11% | **8%** | -14.6 |
| vengeful-brethren | 2% | 0% | **4%** | -26.1 |

- Vengeful Brethren (4%): mission scoring checked against Wahapedia (2026-11-30) and matches. Seize Their Strongholds pays 5 VP each for more objectives, home objective, any non-home objective; Inexorable Conquest pays 10 VP for the enemy home objective and 5 VP for a unit within 3" of the centre. Kills are roughly even; Death Guard loses on VP. A real mission asymmetry, plus the AI may not be pushing for the enemy home objective hard enough.
- Claw of Ascension 83% to 66% and Kygharil's 46% to 34% moved most (PR #4 rules).

## Results, build 2026.11.30-0130 (PRs #1 bulk rules, #2 AI difficulty + side-swap fix, #3 army rules)

1,840 games per column, 0 errors or stalls.

| Patrol | dc57506 | PR #1 only | 2026.11.30-0130 (all three) | DG avg VP margin |
|---|---|---|---|---|
| claw-of-ascension | 79% | 79% | **83%** | +6.9 |
| the-vardenghast-swarm | 73% | 64% | **71%** | +2.9 |
| askars-wolfpack | 69% | 69% | **69%** | +3.7 |
| bane-slayers-bulwark | 63% | 61% | **65%** | +3.6 |
| callous-blades | 51% | 51% | **55%** | +0.0 |
| kygharils-protectors | 42% | 47% | **46%** | -2.4 |
| frenzied-reavers | 43% | 43% | **42%** | -1.1 |
| vow-sworn-of-vedrenn | 34% | 29% | **41%** | -1.0 |
| coven-of-agonies | 41% | 39% | **38%** | -4.6 |
| ardmob | 34% | 38% | **36%** | -4.0 |
| sanguinary-spearhead | 41% | 45% | **36%** | -4.2 |
| purge-corps-deltic-9 | 24% | 33% | **34%** | -6.6 |
| tristraens-gilded-blades | 23% | 20% | **32%** | -7.9 |
| prism-of-zadophon | 59% | 54% | **31%** | -3.4 |
| sudden-dawn-cadre | 40% | 31% | **29%** | -9.8 |
| amonhotekhs-guard | 25% | 25% | **24%** | -9.6 |
| zarkans-daemonkin | 21% | 22% | **20%** | -10.1 |
| inquisitors-hand | 24% | 18% | **16%** | -9.6 |
| crowes-sanctifiers | 12% | 8% | **14%** | -15.1 |
| drayden-s-lance | 12% | 9% | **14%** | -13.7 |
| assault-force | 16% | 9% | **12%** | -9.1 |
| sanctuary-guardians | 22% | 13% | **11%** | -13.0 |
| vengeful-brethren | 2% | 1% | **0%** | -26.1 |

### Reading it
- Prism of Zadophon moved from 59% to 31% because PR #3 now scores its Cult Ritual (Binding Ritual, 10 VP per bound objective). Expected, matches PR #3's own run.
- Every other change is within about 2 standard errors of the published build (largest: Purge Corps +10, Tristraen's +9, Sudden Dawn and Sanctuary Guardians −11).
- Vengeful Brethren is at 0% (Death Guard loses every game, margin −26 VP). It was already 2% on the published build, so this is an existing imbalance, not caused by these PRs. Needs a look before it is treated as a fair matchup.
- Even matchups for a second patrol (40–60%): Callous Blades 55%, Kygharil's Protectors 46%, Frenzied Reavers 42%, Vow-Sworn of Vedrenn 41%.

## Restore points
- Git: branch `backup/pre-merge-dc57506` = main before the merge (the backup tag push was refused by the proxy).
- Artifact "Battle Drill" (28828fa5-9bd3-4aca-a0a8-6f2980af9c97): version `1796004615-5c25` = build 2026.11.30-0215 (published 2026-11-30). Previous: `1795995993-814c` = build 2026.11.29-2346 (dc57506); to restore, republish `index.html` from the backup branch.
- Source: `app.html` at the repo root is the unminified app (index.html minus the head tools/build.py injects). Build with `python3 tools/build.py app.html <version>`.
