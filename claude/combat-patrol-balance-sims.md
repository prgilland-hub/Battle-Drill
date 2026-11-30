# Combat Patrol balance sims

Death Guard (Maggot Lords) against every other Combat Patrol, AI vs AI self-play. 80 games per patrol (20 seeds × both seats × attacker/defender), defenders use reaction stratagems (`DEF=1`). Win % counts a draw as half. Standard error is about ±5–6 points per row.

How to rerun: `cd tools/selfplay && TAG=X W=4 bash runall.sh` (needs `app.html` at the repo root; `python3 balan2.py cpf_X` summarises). `node smoke.js` plays one game per patrol and reports errors.

## Results, build 2026.11.30-0215 (engine fixes after the merge)

Fixes: (1) Combat Patrol weapons with several profiles ("Plasma incinerator - Standard / - Supercharge", "Manreaper - Sweep / - Strike", Vaultswords, psychic powers) now fire or swing one profile per model; before, every profile was used, so those units attacked two or three times over. 49 profiles in 20 patrols. (2) Oath of Moment only for patrols whose army rules name it (Sanguinary Spearhead); Assault Force, Vengeful Brethren and Askar's Wolfpack list other army rules and had been given it too.

1,840 games, 0 errors or stalls.

| Patrol | dc57506 | 2026.11.30-0130 | **2026.11.30-0215** | DG avg VP margin |
|---|---|---|---|---|
| askars-wolfpack | 69% | 69% | **84%** | +6.3 |
| claw-of-ascension | 79% | 83% | **78%** | +5.2 |
| the-vardenghast-swarm | 73% | 71% | **69%** | +3.4 |
| bane-slayers-bulwark | 63% | 65% | **68%** | +3.1 |
| callous-blades | 51% | 55% | **54%** | +0.1 |
| kygharils-protectors | 42% | 46% | **46%** | -1.4 |
| coven-of-agonies | 41% | 38% | **45%** | -2.6 |
| ardmob | 34% | 36% | **42%** | -2.6 |
| frenzied-reavers | 43% | 42% | **42%** | -0.4 |
| sanguinary-spearhead | 41% | 36% | **41%** | -3.2 |
| vow-sworn-of-vedrenn | 34% | 41% | **39%** | -1.6 |
| tristraens-gilded-blades | 23% | 32% | **34%** | -7.6 |
| amonhotekhs-guard | 25% | 24% | **32%** | -6.9 |
| sudden-dawn-cadre | 40% | 29% | **32%** | -8.4 |
| purge-corps-deltic-9 | 24% | 34% | **31%** | -6.6 |
| prism-of-zadophon | 59% | 31% | **31%** | -3.8 |
| zarkans-daemonkin | 21% | 20% | **21%** | -8.4 |
| assault-force | 16% | 12% | **21%** | -5.4 |
| inquisitors-hand | 24% | 16% | **19%** | -8.6 |
| drayden-s-lance | 12% | 14% | **13%** | -14.7 |
| sanctuary-guardians | 22% | 11% | **12%** | -12.1 |
| crowes-sanctifiers | 12% | 14% | **10%** | -17.0 |
| vengeful-brethren | 2% | 0% | **2%** | -24.2 |

- Vengeful Brethren is still 2%. The cause is the missions, not combat: kills are about even, but Seize Their Strongholds pays 10 VP a round for holding the home objective plus any other one, while Inexorable Conquest needs Death Guard to take the enemy home objective. Death Guard averages 5 to 10 VP against them. Whether the mission texts are right needs the 11th edition Combat Patrol cards.
- Askar's Wolfpack went from 69% to 84% after losing Oath of Moment (it is listed with Curse of the Wulfen, Sagas, Sons of Russ, none of which is simulated yet).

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
- Artifact "Battle Drill" (28828fa5-9bd3-4aca-a0a8-6f2980af9c97): version `1795995993-814c` = build 2026.11.29-2346 (dc57506). To restore, republish `index.html` from the backup branch.
- Source: `app.html` at the repo root is the unminified app (index.html minus the head tools/build.py injects). Build with `python3 tools/build.py app.html <version>`.
