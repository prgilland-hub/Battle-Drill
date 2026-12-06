# How the AI plays the Death Guard Combat Patrol (Maggot Lords)

Written 2026-12-06 from a code read of `app.html` and 960 self-play games on main build 2026.12.06-1701 (f2f56db). Line numbers are for that build.

## Summary

- **Plan:** the Deathshroud Terminators (with Sholgor) go for the centre of the table, worth 5 VP. Everything else goes for the enemy home objective, worth 10 VP. The Chaos Rhino carries the Tallyman and the Plague Marines most of the way there. Kills only matter when they clear an objective, because Combat Patrol has no secondaries in the app. Only the primary scores.
- **Results:** over the six opponents tested, the AI won 53% (VP 17.1 vs 16.4). By opponent: Claw of Ascension 95%, Amonhotekh's Guard 63%, Frenzied Reavers 62%, Sudden Dawn 54%, Grey Knights (Crowe's Sanctifiers) 37%, Vengeful Brethren 9%.
- **Stratagems:** the AI uses about **7.5 per game and spends 7.5 CP**, almost all it gets. About 1.9 CP is left over at the end. Vomitous Salvoes (2.1 per game) and Fire Overwatch (1.9) take half of it. Then come Command Re-roll, Sickening Horror, Smokescreen, Heroic Intervention and Insane Bravery. **Inexorable Executioners was never used in 960 games**, Epic Challenge almost never, and Counter-offensive never.
- **Biggest weakness:** the **Tallyman** dies in 81% of games (95% against Grey Knights), usually in round 3. He also earns almost no CP. He rides in the Rhino, and while he is embarked he is not on the battlefield, so Seven-fold Chant does not roll. He averages 0.7 rolls a game, worth about 0.45 CP.
- **Second weakness:** the enemy home objective is the 10 VP half of the mission, and the AI holds it in only about 30% of rounds 4 and 5, even in matchups it wins. The centre works: 75–85% of rounds 3–5.

## 1. Deployment

The pre-battle steps run in this order: formations, then deployment, then Scouts.

| Step | What the AI does | Code |
|---|---|---|
| Plague (Nurgle's Gift) | It picks Skullsquirm Blight if more than half the enemy units are "hold" (shooting) units, and Rattlejoint Ague otherwise. | `dgAiSetup` / `dgAiPlague` 9845–9862 |
| Reserves | None. The patrol has no Deep Strike units. The rule would send Deep Strike units to reserves up to the half-army cap. Rapid Ingress is not allowed in Combat Patrol (`canStrat` 5682). | `confirmFormations` 6776 |
| Leaders | Sholgor the Putrid is fixed to the Deathshroud in the patrol data, so the AI makes no choice. The Tallyman is not a Leader and stays a lone Character. | patrol data 13979 |
| Transport | The Rhino is a Dedicated Transport, so the Tallyman starts in it (`fixDedicated`). `aiLoadTransports` then adds up to 2 units, assault units first, then larger ones. That adds the Plague Marines. The Rhino starts the game carrying 8 models. | `aiLoadTransports` 9180 |
| Placement order | One unit per turn, alternating with the opponent, in army order: Deathshroud first, then the Rhino. | `continueDeploy` / `aiPlace` 6817 |
| Where | Terminators set up as close to the **centre** as their zone allows (`aiCentreGoal`). Every other unit sets up as close to the **enemy home objective** as the zone allows (`AI_HOME.deploy`). The AI tries 22 candidate spots nearest that point. No screening logic exists: no unit is placed to block charges or deep strikes. | `aiPlace` 6817–6843 |
| Scouts | The Deathshroud (Creeping Rot gives Scouts 3") makes its 3" scout move straight at the centre, staying more than 8" from enemies. | scouts step 6882 |

## 2. How the AI tries to win

### Mission

Maggot Lords always plays **Inexorable Conquest** (13950). It scores at the end of each Command phase from round 2, and at the end of the turn in round 5:

- **10 VP** for controlling the opponent's home objective.
- **5 VP** for a non-battle-shocked, non-Transport unit within 3" of the centre.

Combat Patrol skips secondaries (6269), so kills count only when they take or protect a scoring position. The AI never chooses between VP and kills. The mission switches (`inexMission`, `AI_HOME` 7942) shape every phase toward the two scoring positions:

### Movement (`aiMove` 7975)

- **Terminators:** walk to the centre, and Advance if it is out of reach. Once within about 2.4" they stay. `aiPostKeep` (7949) stops the last unit scoring the centre from charging off it.
- **Everything else** (the Tallyman, Rhino and Plague Marines are all "hold" units): heads for the enemy home objective (`pickHoldObjective` 7956). The units Advance at it while no enemy is within reach, and always in round 5.
- **Rhino** (`aiDisembarkCoached` 9206): it drives all the way to the enemy home objective and only unloads when one of these is true:
  - it is within 3" of the objective;
  - an enemy is within 9" (`AI_HOME.safe`);
  - it is round 5;
  - it made no progress after round 1.

  A loaded Rhino never charges.
- **Fall back:** an engaged unit falls back only when it is losing the fight, or when it is a shooting unit that would do more good free (`aiFallBackWants`).

### Shooting (`aiShoot0` 8234)

Each weapon picks the visible target where it does the most expected damage, one weapon at a time. The "focus fire" version, which weighs objectives and finishing a unit off, belongs to AI v2 and is off. So fire is often split across units, and the AI does not prefer targets on objectives.

### Charges (`aiCharge` 8280)

- "Hold" units only charge when an enemy is within 7".
- The AI rolls first, then picks the target it does the most melee damage to. In Inexorable Conquest, an enemy standing on the AI's target home objective comes first.
- It spends a Command Re-roll on a failed charge if it has 2+ CP and the target is within 12".
- In the Fight phase, the unit with the best expected damage fights first (`aiPickFight` 7784).

### Difficulty (`AI_LEVELS` 7798)

| Level | Effect |
|---|---|
| Standard (default) | The behaviour above. |
| Recruit / Trained | Adds random mistakes ("slips", 85% / 40% of decisions): stand still, wander, pick a random target, skip a charge. Also skips 90% / 50% of Stratagems. |
| Veteran / Warlord | Unchanged play with a 5 / 10 VP head start. |

## 3. Stratagems

960 games, Death Guard against 6 patrols (160 each), seed 3000. Both sides make their reactive choices with the app's own AI code (new `--aireact 1` harness flag). Every Stratagem used here costs 1 CP.

| Stratagem | Per game | Share of CP | Games used in | When |
|---|---|---|---|---|
| Vomitous Salvoes (Plague Marines Rapid Fire 1) | 2.06 | 27% | 94% | own Shooting, enemy within 14" |
| Fire Overwatch | 1.93 | 26% | 92% | enemy Movement |
| Command Re-roll | 1.07 | 14% | 65% | mostly failed charges |
| Sickening Horror (Battle-shock test) | 0.82 | 11% | 53% | start of Fight, 72% of uses on the enemy turn |
| Smokescreen (Rhino) | 0.68 | 9% | 48% | enemy Shooting |
| Heroic Intervention | 0.57 | 8% | 50% | enemy Charge |
| Insane Bravery | 0.35 | 5% | 35% | own Command, unit on an objective |
| Epic Challenge | <0.01 | 0% | 0.2% | |
| Inexorable Executioners | 0 | 0% | 0% | |
| Counter-offensive | 0 | 0% | 0% | |

- **CP:** the AI spends 7.5 a game and ends with 1.9 left. Opponents averaged 6.3 spent and 2.4 left.
- **Rules that hold a CP back:** most Stratagems need cost + 1 CP in hand (`cpAiStrats` 12058). Overwatch and Heroic Intervention only need 1 CP, with a 70–75% roll.
- **By opponent:** Overwatch is highest against Necrons (2.4 per game). Vomitous Salvoes is highest against Tau (3.0). Sickening Horror is highest against Grey Knights (1.2) and drops to 0.3 against Claw of Ascension, because the Death Guard are rarely in combat there.
- **Not allowed in Combat Patrol** (`canStrat` 5682): Explosives, Crushing Impact and Rapid Ingress. This is a rules restriction, not an AI gap.
- **Why the three unused ones never fire:**
  - Inexorable Executioners only fires when a charge can reach its target only by moving through enemy models (`rgExecutioners` 15078). That almost never happens on these boards.
  - Epic Challenge needs Sholgor's unit to be engaged with an enemy unit that has an attached Character.
  - Counter-offensive needs 3+ CP, plus an unfought AI unit when the enemy still has fights left.

### The Death Guard helpers

`dgAiWorth`, `DG_AI_WANT`, `dgReactWorth`, `dgAiShootStart` and `dgFbGate` are for the **codex Death Guard detachments** used in Incursion and Strike Force games. None of them affect the Maggot Lords patrol:

- `DG_AI_WANT` (10403) lists codex Stratagem slugs, and none of the three Maggot Lords Stratagems are in it. `dgAiStrats` (10380) still runs every phase, but it only reaches the patrol's Stratagems through `cpAiStrats`, which uses each Stratagem's `cpAi` test (`'vomitous-salvoes'` and `'sickening-horror'` at 12041–12043).
- `dgReactWorth` (10133) values codex reactions such as Disgustingly Resilient and Grotesque Fortitude. The patrol has no reaction Stratagems.
- `dgAiShootStart` (10462) handles Overwhelming Generosity and Aggravus Spasms, which are codex only.
- `dgFbGate` (8031) is the other way round: it lets a **human** Death Guard player answer an AI unit falling back (Mireslick, Soulrot Flux).
- `dgCpKeep` (10122), the "keep 1 CP until round 4" rule, only applies to the codex path.

## 4. Weaknesses

All per-unit figures are over the 960 games. Tallyman causes and objective holding come from 160 separately logged games (80 against Grey Knights, 80 against Amonhotekh's Guard).

| Unit | Destroyed | Average round | Damage dealt per game |
|---|---|---|---|
| Tallyman | 81% (GK 95%, Necrons 86%, Tau 51%) | 2.9 | 1.4 |
| Chaos Rhino | 50% (GK 72%) | 3.4 | 2.2 |
| Plague Marines | 34% (GK 70%) | 3.6 | 13.0 |
| Deathshroud + Sholgor | 18% (GK 32%) | 3.4 | 21.1 |

1. **The Tallyman is wasted.**
   - He starts in the Rhino, and embarked units are not on the battlefield, so Seven-fold Chant (9924) does not roll. He averages 0.65–0.84 rolls a game for about 0.45 CP. Standing in cover in his own zone for four Command phases would make about 2.3 CP.
   - When the Rhino unloads near the enemy home objective, he is a 4-wound lone Character in the open.
   - Causes of death against Grey Knights: shooting 41, melee 15, Overwatch 15, his own Hazardous plasma or mortal wounds 5. Against Necrons, melee 40 and shooting 24.
   - Noisome Veil fires in 72–94% of games but does not save him.
   - The AI also supercharges his plasma pistol, which sometimes kills him.
   - *Possible fix:* keep him out of the Rhino, deployed in cover near the home objective, so he banks CP. He would also hold the home objective as a fallback.
2. **The 10 VP push often fails.**
   - Enemy home held at the end of round 3: GK 18%, Necrons 9%. Round 4: 31% for both. Round 5: GK 29%, Necrons 36%.
   - The Rhino dies in about 70% of these games.
   - Its 9" "safe" distance is shorter than a charge threat, so it gets charged while loaded (emergency disembarks happen in 2% of GK games).
   - The infantry then arrive one unit at a time.
   - Vengeful Brethren (9%) is the extreme case: their mission pays for holding several objectives, while Death Guard sends everything at one.
3. **No focus fire.** Each weapon picks its own best target, so damage is split and units are rarely finished off.
4. **Nobody guards the home objective.** Every non-terminator unit leaves it, so an enemy unit can walk in late. This does not cost VP directly, because Inexorable Conquest does not pay for your own home objective. It does hand the opponent their mission points.
5. **Plague choice is crude.** It counts the enemy's "hold" units and ignores matchups, for example Rattlejoint against 2+ saves.
6. **Three Stratagems are dead weight**: Executioners, Epic Challenge and Counter-offensive. This is fine as behaviour, but Pete should know the AI effectively has two patrol Stratagems.

## Win rates in this run

160 games each, seed 3000, `--defreact 1 --aireact 1`. Draws count as half. Standard error is about ±4 points.

| Opponent | DG win | VP (DG vs opp) | DG tabled | Opp tabled |
|---|---|---|---|---|
| Claw of Ascension | 95% | 18.6 – 5.2 | 0% | 74% |
| Amonhotekh's Guard | 63% | 23.0 – 16.8 | 6% | 14% |
| Frenzied Reavers | 62% | 9.8 – 6.0 | 14% | 73% |
| Sudden Dawn Cadre | 54% | 22.3 – 19.2 | 0% | 46% |
| Crowe's Sanctifiers (GK) | 37% | 17.8 – 21.8 | 21% | 28% |
| Vengeful Brethren | 9% | 10.9 – 29.2 | 24% | 39% |

These are a little higher than the 2026-12-06 balance rerun for Amonhotekh's Guard (53%) and Sudden Dawn (46%). That run did not use `--aireact`, so a defender there never fired Overwatch or made a Heroic Intervention. Death Guard benefits more from those Stratagems, so this run's numbers are closer to how the AI plays against a person.

## Reproduce

```
node tools/sp/run.js --app index.html --p cp-maggot-lords --a cp-crowes-sanctifiers --n 160 --workers 4 --seed 3000 --defreact 1 --aireact 1 --metrics 1 --out g.jsonl
```

- `--metrics 1` now also records `stratPh`: each Stratagem by phase, own or enemy turn, and round.
- Raw data and analysis scripts are in the project files under `data/dg-ai-tactics-2026-12-06/`:
  - `games.jsonl`
  - `an.py`, for per-opponent Stratagem and unit tables
  - `diag.js` + `dan.py`, for the logged Tallyman, Rhino and objective details.
