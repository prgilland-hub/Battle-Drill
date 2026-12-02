# Rules coverage: what Battle Drill simulates

Checked 2026-11-30 against the code (`CP_ABFX`/`CP_ABFX2`, `GS`, `CP_REACT`, `FO_STRATS`, `DET_SIM`, the `abIn` name handlers, the army-rules module and the new rules-gaps module) and the rules text stored with each Combat Patrol in `CP_PATROLS`.

## Summary

Combat Patrol, all 24 patrols, 307 rules (detachment rules, stratagems, enhancements, army rules, datasheet abilities):

| | Before pass 1 | After pass 1 | After pass 2 | After pass 3 |
|---|---|---|---|---|
| Simulated | 158 | 242 | 262 | 287 |
| Partly (approximation, or one side only) | – | 24 | 28 | 6 |
| Not simulated | 136 | 27 | 3 | 0 |
| No game effect here (already in the profile, list building, transport capacity) | 13 | 14 | 14 | 14 |

"Before" is a strict count (a rule counts only if some code is attached to it). The biggest single cause of the gap: about 40 datasheet abilities had no effect because the patrol text is paraphrased and the text parser (`autoMods`) did not recognise it, even though the engine already had the effect (Plasmacyte, Zealot, Psychic Guidance, Melta Mine, Defend the Divine Work, Nuncio-Aquila and others). They are now mapped by name.

Full 40k games: detachments come from the faction packs imported into your library, so there is no fixed list to audit. 279 stratagem slugs are simulated (`DET_SIM`: 66 attack/phase stratagems in `GS`, 10 Combat Patrol reactions, 10 fight-on, 11 reactive moves, 19 Necron/other reactions, plus the faction modules for Death Guard, Thousand Sons, Black Templars, Adepta Sororitas, Orks, Tyranids, Necrons, Space Marines). Anything else shows as "not simulated" on the stratagem card in game.

## What this pass added

Code: `tools/rules-gaps/rg.js` (module, names prefixed `rg`) and `tools/rules-gaps/patch_rg.py` (applies it plus one-line hooks; run after `tools/army-rules/patch_ca.py`). `dump.js` + `coverage.py` regenerate the table below from a built `index.html`.

- **Abilities mapped onto existing engine effects** (`RG_ABFX`): Malicious Calculations, Obstinate Resistance, Enemy Spotted, Gravis Protection, Bladeguard, Punishing Volley, Heroic Last Stand, Exploit Their Cowardice, Cherub, Simulacrum Imperialis, Divine Guidance, Extremis Trigger Word, Sworn Protectors, From Golden Light, Indiscriminate Detonations, Psychic Guidance, Aspect Shrine Token, Engulfing Flames, Tears of Isha, Spirit Mark, Guidance of the Ancients, Prophesied Doom, Bestial Prophet, Sacrificial Blessing, Spirit Snare, Glamour of Tzeentch, Grav-inhibitor Drone, Melta Mine, Over There, Medi-pack, Rad-saturation, Defend the Divine Work, Searing Conflagration, Pinning Fire, Mechanical Guidance, Iron Will, Plasmacyte, Pouncing Leap, Bio-stimulus, Disruption Bombardment, Bio-Reserves, Torturer's Craft, Fear Incarnate, Fast-firing Targeters, Breaching Fire, Sacrificial Dagger, Daemonkin, Priority Target, Survey Augur, Crossfire, Tome Skull, Zealot, Holy Hatred, Merciless Judgement, Nuncio-Aquila, Overkill.
- **Detachment rules on every unit they cover** (16): Rapid Manoeuvres, Honoured Knights (defence stance after an enemy charge), Hidden Hunters and Graceful Warriors (detection range, Stealth), Blessed Believers, 'Ard As Nails, Strike from the Warp, Committed to the Ritual, Co-ordinated Eradication, Experienced Veterans (Damage re-rolls), Territorial Imperatives, Skittering Hordes, Secure Resources, Abject Fear, Xenos Resilience, Marked for Death.
- **Enhancements** (34): every passive stat/keyword one, the once-per-battle heals (Divine Miracle, Call Up the Reserves, Miniaturised Autosimulacra), Rallying War Cry, Shattering Charge, Blade Masters, Practiced Eye, Sanctic Slayers, Earth Caste Modifications, Brôkhyr Barrage, fight-on ones.
- **Stratagems** (25): Bring It Down, Relentless Aggression, Gilded Spear, Exigent Assignments (consolidation), Terrifying Charge and Angelic Terror (Battle-shock), Show No Mercy and Daemonic Frenzy (forced Desperate Escape), Take Cover and Reinforced Resilience (+1 save), Focused Strikes and Focus Attacks (marked target), Suppressing Storm and Suppressing Fire (suppressed/pinned), Get Stuck In, Opportune Advance and Inevitable Wrath (surge after being shot), Fervent Devotion, Aggression Protocols, Guerrilla Warriors and Fading Fusillade (shoot/charge after Advance or Fall Back), Embroiling Energies, Bestial Dominance, Skulking Hunters, Brute Speed.
- **Army rules from Wahapedia** (fetched 2026-11-30 with Pete's approval, `wahapedia.ru/wh40k11ed_cp/factions/<patrol>`):
  - Doctrina Imperatives (Purge Corps Deltic-9): at the start of each battle round one Imperative is active. Protector: ranged weapons [HEAVY] and +1 BS; melee attacks against Battleline units (or units within 6" of one) get -1 to Hit. Conqueror: ranged weapons [ASSAULT] and +1 WS; +1 AP for Battleline units (or units within 6" of one). Picked automatically for both sides: Protector in round 1 or at range, Conqueror once at least half the units are within 9" of the enemy or engaged. Imperative Overload gives the unit closest to the fight both.
  - Prioritised Efficiency (Bane-slayer's Bulwark): Yield Points at each Command phase (1 for holding an objective in your deployment zone; from round 2, +1 for one objective outside it, +1 for two, +1 for holding more than the opponent). Below 7 YP the army has Hostile Acquisition (+1 to Hit against units on objectives, re-roll Advance and Charge rolls); from 7 YP Fortify Takeover (+1 to Hit while on an objective you control; -1 to Wound from attacks with Strength above Toughness, not Vehicles). Combat Patrol has nothing to spend YP on.
  - Assigned Agents (Inquisitor's Hand) only governs list building (Agents allied into other Imperium armies), so it has no effect in a game.
- **Engine fixes found on the way:** the AI never took Desperate Escape tests when falling back, so Bane of the Craven and Savage Frenzy did nothing against it. It now does. Self-play can now let the defender use its reactions (`run.js --defreact 1`); before, reactions only ever fired for the AI.

## Pass 2 (2026-11-30, second PR)

Pass 2 is written straight into `app.html` (the source now lives in the repo). Search for `rules coverage pass 2` and `rgThru`.

- **Now simulated:** Master of War (a free counter-charge, roll capped at 6), Sentinel Storm (shoots again once per battle), Daemonic Patrons (Critical Wounds on 3+, and a model is lost if nothing dies; the AI only uses it when it wounds on 4+ or worse), and Fearless and Unrelenting (one Battle-shock re-roll per turn).
- **Moving through models:** Inexorable Executioners is offered only when a target can be reached just by moving through enemy models. Nimble Strikes covers Normal, Advance and Charge moves through enemy models. Monsters and Vehicles still block both.
- **Moving after shooting:** Preservation Imperatives and Master Outrider. You are asked. The AI moves toward an objective when it isn't about to charge.
- **Transports:** Rapid Disembark (6" set-up) and Proximity Scanners (+1 Attack after disembarking).
- **Attacks re-rolls:** Psychoclastic Overload, Superior Soulcraft, Experienced Veterans and Empowered Mechanisms.
- **Small rules:**
  - Sanctified Auspexes: re-roll one Hit roll.
  - Drayden's Drill: snap shooting hits on 4+.
  - Dutiful Defenders: Heroic Intervention discount.
  - Divine Endurance: Desperate Escape Hazard rolls auto-pass.
  - Point-Blank Fusillade: lets an engaged unit shoot.
  - Spiritseer and Lord of Murder: Lone Operative.
- **Reactive Normal moves for your units:** Born Hunters, Veteran Skirmishers, Alert to Danger, Skulking Horrors and Foresight of the Changer. These are "partly", like the other reactive moves: the AI never makes reactive moves.
- **Maggot Lords AI for Inexorable Conquest:**
  - The Deathshroud deploy and scout toward the centre, and run when they are still far from it.
  - The one unit scoring the centre doesn't charge off it. Neither does the only unit holding the enemy home objective. This also applies to the AI in Strike From On High and Defenders of the Golden Throne.
  - Before this, the Deathshroud reached the centre in round 4 or 5 and then usually charged away from it before the last scoring.

## Pass 3 (2026-12-02, third PR)

Pass 3 is in `app.html` after the pass 2 code (search for `rules coverage pass 3`; all names start with `p3`). A copy of the module is in `tools/rules-gaps/p3.js`. Rule text for Thrill Seekers, Pact of Excess, Dark Pacts, Shadow in the Warp, Gate of Infinity, Orders, Master Vox and Warrior Elite was checked against the 11th-edition Combat Patrol pages on Wahapedia on 2026-12-02 (the 'Ardmob page could not be fetched; Grot Infestation uses the app's text).

**The three rules that were not simulated now are:**
- Grot Infestation ('Ardmob): the first time the Gretchin are destroyed (before round 5), they go back into Strategic Reserves at full strength with Deep Strike.
- Swift Embarkation (Sudden Dawn Cadre): at the end of the opponent's Fight phase an unengaged Infantry unit wholly within 6" of its Devilfish embarks. You are asked. The AI does it for a unit that is off objectives and either below half strength or in danger from an enemy melee unit within 9".
- Warrior Elite (Drayden's Lance Kasrkin): once per battle round a second Order, picked at the start of a phase (Move! when far away, Take Aim! or First Rank, Fire! when shooting, Fix Bayonets! in a fight, Take Cover! in the opponent's Shooting phase). Picked automatically for both sides; the log says which.

**Bugs found on the way:**
- **Drayden's Lance never issued Orders.** The Command Squad's Orders text did not match the Orders parser, so the army rule did nothing in any game. It now issues up to 2 Orders a round, at 24" with Master Vox.
- **Vardenghast Swarm had no Synapse.** The Synapse keyword is on the Terror of Vardenghast, which leads the Termagants, and the engine only looked at the unit's own keywords. Synapse and Shadow in the Warp now work while it leads.

**Both sides now use the rules that only worked for one side:**
- Reactive Normal moves (Born Hunters, Veteran Skirmishers, Alert to Danger, Skulking Horrors, Foresight of the Changer): the AI now makes them after your units move. A melee unit closes on the enemy (stopping outside Engagement Range), a unit off an objective moves onto a nearby one, and a unit threatened by a stronger melee unit backs away. The AI keeps a CP in hand, as with its other stratagems.
- Skulking Hunters: you are asked at the start of the AI's Shooting phase, for the Infantry unit that the most enemy shooters can only just detect.
- Bestial Dominance: you are asked after the attack in which your Wulfen destroyed a unit.
- Brute Speed: the AI turns an Advance roll of 1 or 2 into a 6, from round 2.
- Self-play (`run.js --defreact 1`): the defender now makes the reactive moves and uses Skulking Hunters with the same logic. Before, these prompts were always answered "no".

**Approximations replaced with the real rule:**
- D3+3" moves are rolled: Gilded Spear and Exigent Assignments (consolidation), Overwhelming Charge (pile-in).
- Engulfing Flames: [ANTI-INFANTRY 3+], once per battle.
- Lone Hunter: Lone Operative at 9", plus Stealth and +1 T.
- Seer's Hand: at the end of your Movement phase a Wraithblades unit within 12" heals D3 and has [PRECISION] until your next Movement phase.
- Tears of Isha: returns a destroyed model to a Wraith Construct within 6", or heals D3.
- Spirit Mark: at the start of your Movement phase, Wraith Constructs within 6" get [SUSTAINED HITS 1] against the nearest visible enemy until your next Movement phase.
- Mechanical Guidance: once per turn, for the first Purge Corps unit within 12" (or visible) that wounds on 4+ or worse.
- Fear Incarnate: enemy units below Starting Strength within 6" also take a Battle-shock test.
- Bladeguard (Vengeful Brethren): +1 to Hit when the unit is selected to fight first in a turn, -1 to be hit when it is attacked first.
- Gate of Infinity (Crowe's Sanctifiers): at the end of the opponent's Fight phase up to 2 unengaged units go into Strategic Reserves and can arrive in the next Movement phase, wholly within 6" of an edge and more than 8" from the enemy (not in the enemy deployment zone before round 3), or anywhere with Deep Strike. You are asked. The AI teleports units that are far from both objectives and enemies, so it uses it rarely.

**Slaanesh and Dark Pacts:**
- Thrill Seekers (Callous Blades): after an Advance or Fall Back a unit can still shoot and charge, but it can't target a unit it started the turn engaged with, or one another unit has already charged or attacked this phase. This now applies to shooting and charge targets for both sides.
- Pact of Excess only stops you taking a Legions of Excess army, so it has no game effect.
- Dark Pacts (Zarkan's Daemonkin): the rule says the unit *can* make a pact, takes the Leadership test first and then chooses. It is now skipped when a failed test (D3 mortal wounds) would probably wipe out a unit with 2 wounds or fewer left. The ability is chosen for the likely target: [LETHAL HITS] when the best weapon needs 5+ to wound, otherwise [SUSTAINED HITS 1]. Before, it always picked by the number of Attacks.

**Still partly simulated (6):**

| Patrol | Rule | What's missing |
|---|---|---|
| Sanguinary Spearhead | Show No Mercy | spent automatically for you when you have 2+ CP (the fall-back code can't stop for a question) |
| Zarkan's Daemonkin | Daemonic Frenzy | same as Show No Mercy |
| Vow-Sworn of Vedrenn | Bladeguard | always the attack option; the save re-roll option needs a new hook |
| Kygharil's Protectors | Suppressing Storm | works for both sides; kept as partly because you are asked after every shooting attack |
| Tristraen's Gilded Blades | From Golden Light | uses the engine's general reserve rule |
| Callous Blades | Nimble Strikes | moves through enemy models; friendly models still block |

Other approximations: Sentinel Storm picks its second target for you, Warrior Elite and the Blessings of Khorne choices are automatic, and the AI's reactive moves use simple goals (enemy, objective, or away).

## Balance check

### Pass 3

Maggot Lords (Death Guard) against each patrol: 40 self-play games per pairing, seed 2001, `run.js --defreact 1`. Old is main at d808c6f (build 2026.11.30-2200). Self-play is deterministic, so the old column is the pass 2 "new" column; re-running the first three pairings on the old build gave identical results. 920 games, no errors or timeouts.

| Opponent | Old DG win % | New DG win % | Change |
|---|---|---|---|
| Amonhotekh's Guard | 30 | 30 | +0 |
| 'Ardmob | 68 | 61 | -7 |
| Askar's Wolfpack | 75 | 75 | +0 |
| Assault Force | 23 | 23 | +0 |
| Bane-slayer's Bulwark | 76 | 76 | +0 |
| Callous Blades | 65 | 61 | -4 |
| Claw of Ascension | 89 | 89 | +0 |
| Coven of Agonies | 63 | 61 | -2 |
| Crowe's Sanctifiers | 16 | 23 | +7 |
| Drayden's Lance | 15 | 16 | +1 |
| Frenzied Reavers | 56 | 56 | +0 |
| Inquisitor's Hand | 19 | 19 | +0 |
| Kygharil's Protectors | 28 | 31 | +3 |
| Prism of Zadophon | 60 | 64 | +4 |
| Purge Corps Deltic-9 | 18 | 19 | +1 |
| Sanctuary Guardians | 13 | 13 | +0 |
| Sanguinary Spearhead | 19 | 18 | -1 |
| Sudden Dawn Cadre | 38 | 38 | +0 |
| Vardenghast Swarm | 68 | 63 | -5 |
| Tristraen's Gilded Blades | 38 | 39 | +1 |
| Vengeful Brethren | 1 | 1 | +0 |
| Vow-Sworn of Vedrenn | 51 | 51 | +0 |
| Zarkan's Daemonkin | 21 | 24 | +3 |
| **Average** | **41** | **41** | 0 |

No pairing moved by more than noise (about ±7 points at 40 games). Nothing new reached 0% or 100%; Vengeful Brethren stays at 1% (the known mission asymmetry). The biggest moves: 'Ardmob -7 (Grot Infestation brings the Gretchin back), Crowe's Sanctifiers +7, Vardenghast Swarm -5 (Synapse and Shadow in the Warp now work, plus the defender's reactive moves). Drayden's Lance barely moved (15% → 16%) even though its Orders now work: it already won 85% of games against the Death Guard.

### Pass 2

Maggot Lords (Death Guard) against each patrol: 40 self-play games per pairing, seed 2001, `run.js --defreact 1`. Old is main at 00f66e5 (build 2026.11.30-0215). New is this PR. Win % counts a draw as half a win.

| Opponent | Old DG win % | New DG win % |
|---|---|---|
| Amonhotekh's Guard | 26 | 30 |
| 'Ardmob | 38 | 68 |
| Askar's Wolfpack | 63 | 75 |
| Assault Force | 24 | 23 |
| Bane-slayer's Bulwark | 50 | 76 |
| Callous Blades | 46 | 65 |
| Claw of Ascension | 61 | 89 |
| Coven of Agonies | 38 | 63 |
| Crowe's Sanctifiers | 9 | 16 |
| Drayden's Lance | 13 | 15 |
| Frenzied Reavers | 48 | 56 |
| Inquisitor's Hand | 16 | 19 |
| Kygharil's Protectors | 13 | 28 |
| Prism of Zadophon | 30 | 60 |
| Purge Corps Deltic-9 | 15 | 18 |
| Sanctuary Guardians | 10 | 13 |
| Sanguinary Spearhead | 23 | 19 |
| Sudden Dawn Cadre | 34 | 38 |
| Vardenghast Swarm | 39 | 68 |
| Tristraen's Gilded Blades | 28 | 38 |
| Vengeful Brethren | 0 | 1 |
| Vow-Sworn of Vedrenn | 19 | 51 |
| Zarkan's Daemonkin | 16 | 21 |
| **Average** | **29** | **41** |

No pairing hits 0% or 100% that didn't before. Vengeful Brethren stays near 0% (0 → 1%); that's the mission asymmetry noted in the balance doc. Claw of Ascension is the new high at 89%.

Almost all of the gain comes from the Maggot Lords AI change, not from the new rules. In a partial run with only the AI change, the patrols measured moved the same way. For example:
- 'Ardmob: 38% → 73%
- Vow-Sworn: 19% → 44%
- Crowe's Sanctifiers: 9% → 28%

Why Maggot Lords lost before:
- The Deathshroud are the only terminators, and they score the 5 VP centre. They walked 5" a turn from a corner deployment and reached the centre in round 4 or 5, then usually charged off it before the last scoring.
- The other units go for the enemy home objective for 10 VP. That objective is across the board and rarely taken.
- DG averaged about 6-11 VP per game. With the change, DG's average VP rises in 20 of 23 pairings.

Purge Corps and Drayden's Lance were re-run on the final build, which adds Attacks re-rolls to Empowered Mechanisms and Experienced Veterans.

### Pass 1 (PR #4)

Death Guard (Maggot Lords) win % against each patrol, 40 games each on the same seeds, defenders use reactions (`run.js --defreact 1`). "Old" is main before this pass, "new" is this branch.

| Patrol | Old | New | Change |
|---|---|---|---|
| Purge Corps Deltic-9 | 29% | 8% | -21 (with Doctrina Imperatives; -11 before) |
| Coven of Agonies | 38% | 26% | -11 |
| Vardenghast Swarm | 52% | 42% | -10 |
| Assault Force | 22% | 15% | -8 |
| Sanguinary Spearhead | 32% | 26% | -6 |
| 'Ardmob | 36% | 31% | -5 |
| Prism of Zadophon | 32% | 28% | -5 |
| Kygharil's Protectors | 18% | 14% | -4 |
| Claw of Ascension | 66% | 62% | -4 |
| Vengeful Brethren | 1% | 0% | -1 |
| Drayden's Lance | 9% | 8% | -1 |
| Amonhotekh's Guard | 18% | 16% | -1 |
| Gilded Blades | 30% | 30% | 0 |
| Callous Blades | 42% | 42% | 0 |
| Frenzied Reavers | 45% | 45% | 0 |
| Bane-slayer's Bulwark | 52% | 55% | +3 (with Prioritised Efficiency) |
| Sanctuary Guardians | 11% | 14% | +2 |
| Inquisitor's Hand | 11% | 14% | +2 |
| Sudden Dawn Cadre | 32% | 36% | +4 |
| Crowe's Sanctifiers | 6% | 11% | +5 |
| Askar's Wolfpack | 51% | 58% | +6 |
| Zarkan's Daemonkin | 12% | 25% | +12 |
| Vow-Sworn of Vedrenn | 12% | 28% | +15 |

No errors or timeouts in 1,920 games. With 40 games a single result moves about ±7 points by chance, so only the Purge Corps, Vow-Sworn and Zarkan swings are clearly real. Nothing new hits 0% or 100% (Vengeful Brethren was already at 0-1%). Purge Corps' drop is the Protector Imperative working as written (+1 BS and [HEAVY] on every gun). The bigger story is unchanged: Maggot Lords lose to most patrols in the current build (28% average), so "evenly matched" picks from earlier passes need rechecking. Frenzied Reavers (45%) and Callous Blades (42%) are still the closest Chaos opponents.

## Full checklist

Regenerate: `node tools/rules-gaps/dump.js index.html /tmp/cp.json && python3 tools/rules-gaps/coverage.py /tmp/cp.json index.html`.

### Assault Force (Space Marines)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Indomitable Resolve | yes | OC in profiles; Combat Doctrines engine |
| Stratagem | Relentless Aggression | yes | AI uses it |
| Stratagem | Decapitating Strike | yes | AI uses it |
| Stratagem | Terrifying Charge | yes |  |
| Enhancement | Blade Masters | yes |  |
| Enhancement | Battle-line Veterans | yes | profile |
| Ability | Relic Shield | n/a | in the profile |
| Ability | Master of War | yes | free counter-charge, roll capped at 6; you are asked |
| Ability | Stalwart Defenders | yes |  |
| Ability | Empyric Insight | yes |  |
| Ability | Rapid Reactions | yes |  |

### Maggot Lords (Death Guard)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Creeping Rot | yes | Scouts in profiles |
| Stratagem | Inexorable Executioners | yes | offered when a target is only reachable through enemy models |
| Stratagem | Vomitous Salvoes | yes | AI uses it |
| Stratagem | Sickening Horror | yes | AI uses it |
| Enhancement | Noisome Veil | yes |  |
| Enhancement | Bountiful Regeneration | yes |  |
| Ability | Sevenfold Chant | yes |  |
| Ability | Malicious Calculations | yes |  |
| Ability | Obstinate Resistance | yes |  |
| Ability | Enemy Spotted | yes |  |
| Ability | Transport | n/a | transports are simulated |
| Ability | Infused with the Blessings of Nurgle | yes |  |

### Sanguinary Spearhead (Space Marines)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Rapid Manoeuvres | yes |  |
| Stratagem | Angelic Terror | yes | AI uses it |
| Stratagem | Dauntless Bravery | yes |  |
| Stratagem | Show No Mercy | partly | AI uses it automatically; the player version is automatic too when you have 2+ CP |
| Enhancement | Masterful Fighter | yes |  |
| Enhancement | Overwhelming Charge | yes | D3+3" pile-in |
| Ability | Targeted Intercession | yes |  |
| Ability | Born To Fight | yes |  |

### The Vengeful Brethren (Space Marines)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Honoured Knights | yes |  |
| Stratagem | For the Lion | yes | AI uses it |
| Stratagem | Mission Focus | yes | AI uses it |
| Stratagem | Determined to the Last | yes |  |
| Enhancement | Dutiful Defenders | yes | Heroic Intervention discount |
| Enhancement | Supreme Combatant | yes |  |
| Ability | Gravis Protection | yes |  |
| Ability | Bladeguard | yes | attack option when it fights first in a turn, defence option when it is attacked first |
| Ability | Punishing Volley | yes |  |
| Ability | Objective Secured | yes |  |

### Askar's Wolfpack (Space Marines)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Hidden Hunters | yes | -3" detection range |
| Stratagem | Born Hunters | yes | you are asked; the AI uses it too |
| Stratagem | Bestial Dominance | yes | AI uses it; you are asked after the attack |
| Stratagem | Bring It Down | yes | AI uses it |
| Enhancement | Aggressive Response | yes |  |
| Enhancement | Lone Hunter | yes | +1 T, Stealth, Lone Operative 9" |
| Ability | Berserk Charge | yes |  |
| Ability | Heroic Last Stand | yes |  |
| Ability | Rugged Resilience | yes |  |
| Ability | Death Totem | yes |  |
| Ability | Savage Frenzy | yes |  |

### Vow-Sworn of Vedrenn (Black Templars)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Close-range Destruction | yes |  |
| Stratagem | Come to Their Aid | yes | bespoke charge-roll code |
| Stratagem | Heavy Strikes | yes | AI uses it |
| Stratagem | Blessed Aura | yes | AI uses it |
| Enhancement | Divine Protection | yes |  |
| Enhancement | Divine Endurance | yes | the unit near the Champion that needs it |
| Ability | Deft Riposte | yes |  |
| Ability | Bladeguard | partly | always takes the attack option (save re-rolls need a new hook) |
| Ability | Righteous Zeal | yes |  |
| Ability | Exploit Their Cowardice | yes |  |

### Sanctuary Guardians (Adepta Sororitas)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Blessed Believers | yes |  |
| Stratagem | Take Cover | yes |  |
| Stratagem | Fervent Devotion | yes | AI uses it |
| Stratagem | Fires of Damnation | yes | AI uses it |
| Enhancement | Righteous Fervour | yes |  |
| Enhancement | Divine Miracle | yes | when 4+ wounds are lost |
| Ability | Defenders of the Faith | yes |  |
| Ability | Cherub | yes |  |
| Ability | Simulacrum Imperialis | yes |  |
| Ability | Null Rod | yes |  |
| Ability | Divine Guidance | yes | once per turn per army, first attack that turn |
| Ability | Extremis Trigger Word | yes |  |
| Ability | Sworn Protectors | yes |  |

### Tristraen's Gilded Blades (Adeptus Custodes)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Fearless and Unrelenting | yes | one Battle-shock re-roll per turn; reserves timing too |
| Stratagem | Gilded Spear | yes | D3+3" consolidation |
| Stratagem | Inevitable Wrath | yes |  |
| Stratagem | Never Outmatched | yes | AI uses it |
| Enhancement | Comrades in Wrath | yes |  |
| Enhancement | Shattering Charge | yes |  |
| Ability | Rapid Strike | yes |  |
| Ability | Slayers of Tyrants | yes |  |
| Ability | From Golden Light | partly | engine reserve-end rule |
| Ability | Praesidium Shield | n/a | in the profile |
| Ability | Sentinel Storm | yes | shoots again once per battle (same target if it can, otherwise the nearest); you are asked |
| Ability | Stand Vigil | yes |  |
| Ability | Divine Protection | yes |  |

### 'Ardmob (Orks)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | 'Ard As Nails | yes | while Waaagh! is active |
| Stratagem | Krump 'Em | yes | AI uses it |
| Stratagem | Get Stuck In | yes |  |
| Stratagem | Medi-Squigs | yes |  |
| Enhancement | Extra Platin' | yes | profile |
| Enhancement | Rallying War Cry | yes | when 2+ models are lost |
| Army rule | Waaagh! | yes | Ork engine (AI calls it from round 2) |
| Ability | Grab Dat Scrap | yes |  |
| Ability | Smash 'Em Up | yes |  |
| Ability | Totem of Mork | yes |  |
| Ability | Grot Infestation | yes | pass 3: back into Strategic Reserves at full strength with Deep Strike, once per battle (used before round 5) |
| Ability | Indiscriminate Detonations | yes |  |

### Kygharil's Protectors (Aeldari)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Graceful Warriors | yes |  |
| Stratagem | Fading Fusillade | yes | AI uses it |
| Stratagem | Suppressing Storm | partly | AI uses it; you are asked after each shooting attack |
| Stratagem | Focused Strikes | yes | AI uses it |
| Enhancement | Seer's Hand | yes | end of your Movement phase: heals D3 and [PRECISION] |
| Enhancement | Guided Jump | yes | profile |
| Army rule | Battle Focus | yes |  |
| Ability | Psychic Guidance | yes |  |
| Ability | Forceshield | n/a | in the profile |
| Ability | Malevolent Souls | yes |  |
| Ability | Spiritseer | yes | Lone Operative when on its own near a Wraith Construct |
| Ability | Spirit Mark | yes | start of your Movement phase: Sustained Hits 1 against the nearest visible enemy until your next Movement phase |
| Ability | Tears of Isha | yes | returns a model, or heals D3 |
| Ability | Aspect Shrine Token | yes |  |
| Ability | Bladestorm | yes |  |
| Ability | Shimmershield | n/a | in the profile |
| Ability | Engulfing Flames | yes | [ANTI-INFANTRY 3+], once per battle |

### Crowe's Sanctifiers (Grey Knights)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Strike from the Warp | yes | after arriving from reserves |
| Stratagem | Refusal to Yield | yes |  |
| Stratagem | Exigent Assignments | yes | D3+3" consolidation |
| Stratagem | Psi-Reactive Ammunition | n/a | Psychic keyword has no effect against these patrols |
| Enhancement | Purifying Force | yes |  |
| Enhancement | Sanctified Auspexes | yes |  |
| Army rule | Gate of Infinity | yes | pass 3: end of the opponent's Fight phase, up to 2 units into Strategic Reserves; you are asked, the AI teleports units far from objectives and enemies |
| Ability | Sanctifying Ritual | yes |  |
| Ability | Combat Squad | n/a | list building |
| Ability | Foesight | yes |  |
| Ability | Force Edge | yes |  |
| Ability | Guidance of the Ancients | yes |  |

### Prism of Zadophon (Thousand Sons)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Committed to the Ritual | yes | +1 Ld on objectives; Binding Ritual in army-rules module |
| Stratagem | Twist of Fate | yes |  |
| Stratagem | Spell-Warded Armour | yes |  |
| Stratagem | Embroiling Energies | yes | AI uses it |
| Enhancement | Foresight of the Changer | yes | you are asked; the AI moves too |
| Enhancement | Warp-tainted Shells | n/a | Psychic keyword added; no effect against these patrols |
| Army rule | Cabal of Sorcerers | yes | Rituals simulated by the Thousand Sons engine |
| Ability | Prophesied Doom | yes |  |
| Ability | Bestial Prophet | yes |  |
| Ability | Sacrificial Blessing | yes |  |
| Ability | Icon of Flame | yes |  |
| Ability | Bringers of Change | yes |  |
| Ability | Spirit Snare | yes |  |
| Ability | Glamour of Tzeentch | yes |  |

### Sudden Dawn Cadre (T'au Empire)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Co-ordinated Eradication | yes | AI and player: first good target |
| Stratagem | Suppressing Fire | yes |  |
| Stratagem | Rapid Acquisition | yes | AI uses it |
| Stratagem | Swift Embarkation | yes | you are asked; the AI embarks a threatened unit that is off objectives |
| Enhancement | Proximity Scanners | yes | +1 A after disembarking |
| Enhancement | Earth Caste Modifications | yes |  |
| Army rule | For the Greater Good | yes |  |
| Ability | Shield Drone | n/a | in the profile |
| Ability | Superior Weapon Support System | yes |  |
| Ability | Breach and Clear | yes |  |
| Ability | Grav-inhibitor Drone | yes |  |
| Ability | Target Uploaded | yes | part of For the Greater Good (Markerlight) |
| Ability | Rapid Disembark | yes | 6" set-up distance |
| Ability | Transport | n/a | transports are simulated |

### Drayden's Lance (Astra Militarum)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Experienced Veterans | yes | Damage and Attacks re-rolls |
| Stratagem | Focus Attacks | yes | AI uses it |
| Stratagem | First Wave | yes | AI uses it |
| Stratagem | Veteran Skirmishers | yes | you are asked; the AI uses it too |
| Enhancement | Drayden's Drill | yes | snap shooting hits on 4+ |
| Enhancement | Call Up the Reserves | yes | most damaged unit, 4+ wounds lost |
| Army rule | Orders | yes | pass 3: up to 2 Orders a round (they never fired before: the rule text did not parse); Master Vox 24" |
| Ability | Medi-pack | yes | profile (FNP 6+) |
| Ability | Over There | yes |  |
| Ability | Regimental Standard | n/a | in the profile |
| Ability | Master Vox | yes |  |
| Ability | Horsemasters | yes |  |
| Ability | Warrior Elite | yes | pass 3: second Order picked automatically at the start of a phase, both sides |
| Ability | Melta Mine | yes |  |
| Ability | Vox-caster | yes | CP gain on 5+ |

### Purge Corps Deltic-9 (Adeptus Mechanicus)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Imperative Overload | yes | unit closest to the fight |
| Stratagem | Lockdown Protocols | yes |  |
| Stratagem | Preservation Imperatives | yes | you are asked; the AI moves toward an objective |
| Stratagem | Optimised Targeting | yes | AI uses it |
| Enhancement | Miniaturised Autosimulacra | yes | most damaged unit, 4+ wounds lost |
| Enhancement | Empowered Mechanisms | yes | [ANTI-INFANTRY 4+] and Attacks re-rolls |
| Army rule | Doctrina Imperatives | yes | picked automatically each round for both sides (Conqueror once most units are within 9" of the enemy) |
| Ability | Omnispex | yes |  |
| Ability | Rad-saturation | yes |  |
| Ability | Defend the Divine Work | yes |  |
| Ability | Mechanical Guidance | yes | once per turn, first Purge Corps unit within 12" that wounds on 4+ or worse |
| Ability | Searing Conflagration | yes |  |
| Ability | Pinning Fire | yes |  |

### Amonhotekh's Guard (Necrons)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Territorial Imperatives | yes |  |
| Stratagem | Aggression Protocols | yes | AI uses it |
| Stratagem | Reinforced Resilience | yes |  |
| Stratagem | Gauss Storm | yes | AI uses it |
| Enhancement | Metalline Might | yes |  |
| Enhancement | Unblemished Legions | yes |  |
| Ability | Reanimation Protocols | yes |  |
| Ability | Iron Will | yes |  |
| Ability | Their Number is Legion | yes |  |
| Ability | Plasmacyte | yes |  |
| Ability | Whirling Onslaught | yes |  |
| Ability | Scarab Interference | yes |  |

### The Vardenghast Swarm (Tyranids)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Skittering Hordes | yes |  |
| Stratagem | Swarm-marked | yes | AI uses it |
| Stratagem | Skulking Hunters | yes | AI uses it; you are asked at the start of the AI's Shooting phase |
| Stratagem | Brute Speed | yes | player card; the AI turns an Advance roll of 1-2 into a 6 from round 2 |
| Enhancement | Psychoclastic Overload | yes |  |
| Enhancement | Adapted Organism | yes |  |
| Army rule | Shadow in the Warp / Synapse | yes | pass 3: the Terror of Vardenghast now gives Synapse while leading; Shadow in the Warp once per battle |
| Ability | Skulking Horrors | yes | you are asked; the AI moves too |
| Ability | Death Blow | yes |  |
| Ability | Bio-Reserves | yes |  |
| Ability | Disruption Bombardment | yes |  |
| Ability | Pouncing Leap | yes |  |
| Ability | Feeding Frenzy | yes |  |
| Ability | Bio-stimulus | yes | FNP 6+ within 6" |

### Coven of Agonies (Drukhari)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Pain Enlivens | yes | army-rules module |
| Stratagem | Hardened Physiology | yes |  |
| Stratagem | Powerful Creations | yes | AI uses it |
| Stratagem | Agonising Onslaught | yes | AI uses it |
| Enhancement | Toxin-laced Blades | yes |  |
| Enhancement | Superior Soulcraft | yes |  |
| Army rule | Pain tokens | yes |  |
| Ability | Torturer's Craft | yes |  |
| Ability | Experimental Enhancements | yes |  |
| Ability | Pain Adept | yes |  |
| Ability | Fear Incarnate | yes | -1 Ld aura and the extra Battle-shock test |
| Ability | Vile Weaponry | yes |  |
| Ability | Empowered Engines | yes |  |
| Ability | Pain Engine | yes |  |
| Ability | Mindless Killing Machines | yes |  |
| Ability | Torture Device | yes |  |

### Bane-slayer's Bulwark (Leagues of Votann)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Secure Resources | yes |  |
| Stratagem | Opportune Advance | yes |  |
| Stratagem | Point-Blank Fusillade | yes | lets an engaged unit shoot |
| Stratagem | Claimed for the Kindred | yes | AI uses it |
| Enhancement | Indomitable Exemplar | yes |  |
| Enhancement | Brôkhyr Barrage | yes |  |
| Army rule | Prioritised Efficiency | yes | Yield Points; Hostile Acquisition below 7 YP, Fortify Takeover from 7 |
| Ability | Decisive Destruction | yes |  |
| Ability | Weavefield Crest | n/a | in the profile |
| Ability | Fast-firing Targeters | yes |  |
| Ability | Breaching Fire | yes |  |
| Ability | Panspectral Scanning | yes |  |

### Zarkan's Daemonkin (Heretic Astartes)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Abject Fear | yes |  |
| Stratagem | Vindictive Strategy | yes | AI uses it |
| Stratagem | Daemonic Frenzy | partly | AI uses it automatically; the player version is automatic too when you have 2+ CP |
| Stratagem | Alert to Danger | yes | you are asked; the AI uses it too |
| Enhancement | Infernal Infusion | yes |  |
| Enhancement | Prey on the Weak | yes | profile |
| Army rule | Dark Pacts | yes | optional; Lethal Hits against targets it wounds on 5+, otherwise Sustained Hits 1; skipped when a failed test could wipe the unit |
| Ability | Combat Squad | n/a | list building |
| Ability | Chaos Icon | yes |  |
| Ability | Veterans of the Long War | yes |  |
| Ability | Sacrificial Dagger | yes |  |
| Ability | Daemonkin | yes |  |
| Ability | Unholy Bloodshed | yes |  |
| Ability | For the Dark Gods | yes |  |

### Callous Blades (Emperor's Children)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Nimble Strikes | partly | through enemy models (not Monsters/Vehicles); friendly models still block |
| Stratagem | Duellist's Death | yes |  |
| Stratagem | Shatter Strike | yes | AI uses it |
| Stratagem | Profane Desecration | yes | AI uses it |
| Enhancement | Invigorating Agonies | yes |  |
| Enhancement | Martial Perfection | yes |  |
| Army rule | Pact of Excess / Thrill Seekers | yes | shoot and charge after an Advance or Fall Back, with both targeting limits; Pact of Excess only limits list building |
| Ability | Icon of Excess | yes |  |
| Ability | Excessive Assault | yes |  |
| Ability | Invigorating Agonies | yes |  |
| Ability | Peerless Killer | yes |  |
| Ability | Daemonic Patrons | yes | Critical Wounds on 3+, loses a model if nothing dies; AI uses it when it wounds on 4+ |

### Frenzied Reavers (World Eaters)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Berzerker Charge | yes |  |
| Stratagem | Berserk Resilience | yes |  |
| Stratagem | Horrifying Butchery | yes | AI uses it |
| Stratagem | Rabid Response | yes |  |
| Enhancement | Fearsome Presence | yes |  |
| Enhancement | Bane of the Craven | yes |  |
| Army rule | Blessings of Khorne | yes |  |
| Ability | Icon of Khorne | yes |  |
| Ability | Blood Surge | yes |  |
| Ability | Bane of the Craven | yes |  |
| Ability | A Worthy Skull | yes |  |
| Ability | Objective Ravaged | yes |  |
| Ability | Lord of Murder | yes | Lone Operative near Frenzied Reavers Infantry |
| Ability | Direct the Slaughter | yes |  |
| Ability | Devastating Assault | yes |  |

### Claw of Ascension (Genestealer Cults)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Xenos Resilience | yes |  |
| Stratagem | Cult Zealotry | yes | AI uses it |
| Stratagem | Dedicated to the End | yes |  |
| Stratagem | Guerrilla Warriors | yes | AI uses it |
| Enhancement | Practiced Eye | yes |  |
| Enhancement | Heavy Munitions | yes | profile |
| Army rule | Cult Ambush | yes |  |
| Ability | Adaptable Fighters | yes |  |
| Ability | Priority Target | yes |  |
| Ability | Master Outrider | yes | you are asked; the AI moves toward an objective |
| Ability | Brood Claim | yes |  |
| Ability | Survey Augur | yes |  |
| Ability | Crossfire | yes |  |

### Inquisitor's Hand (Imperial Agents)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Marked for Death | yes |  |
| Stratagem | Urban Enforcers | yes |  |
| Stratagem | Superior Weaponry | yes | AI uses it |
| Stratagem | Inquisitorial Mandate | yes | AI uses it |
| Enhancement | Killer Reflexes | yes |  |
| Enhancement | Sanctic Slayers | yes |  |
| Army rule | Assigned Agents | n/a | list building (allies in non-Agents armies) |
| Ability | Tome Skull | yes |  |
| Ability | Loyal To The Cause | yes |  |
| Ability | Zealot | yes |  |
| Ability | Holy Hatred | yes |  |
| Ability | Merciless Judgement | yes |  |
| Ability | Nuncio-Aquila | yes |  |
| Ability | Overkill | yes |  |
