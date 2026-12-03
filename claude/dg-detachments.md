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
