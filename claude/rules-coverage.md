# Rules coverage: what Battle Drill simulates

Checked 2026-11-30 against the code (`CP_ABFX`/`CP_ABFX2`, `GS`, `CP_REACT`, `FO_STRATS`, `DET_SIM`, the `abIn` name handlers, the army-rules module and the new rules-gaps module) and the rules text stored with each Combat Patrol in `CP_PATROLS`.

## Summary

Combat Patrol, all 24 patrols, 307 rules (detachment rules, stratagems, enhancements, army rules, datasheet abilities):

| | Before pass 1 | After pass 1 | After pass 2 |
|---|---|---|---|
| Simulated | 158 | 242 | 262 |
| Partly (approximation, or one side only) | – | 24 | 28 |
| Not simulated | 136 | 27 | 3 |
| No game effect here (already in the profile, list building, transport capacity) | 13 | 14 | 14 |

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

## Still not simulated (3)

| Patrol | Rule | Why |
|---|---|---|
| 'Ardmob | Grot Infestation | returning a destroyed unit to reserves with its models restored |
| Sudden Dawn Cadre | Swift Embarkation | embarking at the end of the Fight phase |
| Drayden's Lance | Warrior Elite | a second Order on the same unit |

Approximations worth knowing:
- D3+3" consolidations are 6".
- Engulfing Flames' [ANTI-INFANTRY 3+] is +1 to Wound against Infantry.
- Bladeguard always takes the attack option.
- Show No Mercy and Daemonic Frenzy are spent automatically (by the AI, or for you when you have 2+ CP).
- Skulking Hunters, Bestial Dominance, Brute Speed and the reactive Normal moves work for one side only (see the table).
- Sentinel Storm picks its second target for you.

## Balance check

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
| Enhancement | Overwhelming Charge | partly | 6" pile-in/consolidate instead of D3+3" |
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
| Ability | Bladeguard | partly | always takes the attack option |
| Ability | Punishing Volley | yes |  |
| Ability | Objective Secured | yes |  |

### Askar's Wolfpack (Space Marines)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Hidden Hunters | yes | -3" detection range |
| Stratagem | Born Hunters | partly | you are asked; the AI makes no reactive moves |
| Stratagem | Bestial Dominance | partly | AI only |
| Stratagem | Bring It Down | yes | AI uses it |
| Enhancement | Aggressive Response | yes |  |
| Enhancement | Lone Hunter | partly | +1 T and Stealth; Lone Operative 9" not |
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
| Ability | Bladeguard | partly | always takes the attack option |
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
| Stratagem | Gilded Spear | partly | 6" consolidation instead of D3+3" |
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
| Ability | Grot Infestation | **no** | returning a destroyed unit to reserves |
| Ability | Indiscriminate Detonations | yes |  |

### Kygharil's Protectors (Aeldari)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Graceful Warriors | yes |  |
| Stratagem | Fading Fusillade | yes | AI uses it |
| Stratagem | Suppressing Storm | partly | AI uses it; you are asked after each shooting attack |
| Stratagem | Focused Strikes | yes | AI uses it |
| Enhancement | Seer's Hand | partly | heals 2 wounds each Command phase; Precision not |
| Enhancement | Guided Jump | yes | profile |
| Army rule | Battle Focus | yes |  |
| Ability | Psychic Guidance | yes |  |
| Ability | Forceshield | n/a | in the profile |
| Ability | Malevolent Souls | yes |  |
| Ability | Spiritseer | yes | Lone Operative when on its own near a Wraith Construct |
| Ability | Spirit Mark | partly | Sustained Hits 1 on the Wraithblades every fight |
| Ability | Tears of Isha | partly | heals 2 wounds each Command phase |
| Ability | Aspect Shrine Token | yes |  |
| Ability | Bladestorm | yes |  |
| Ability | Shimmershield | n/a | in the profile |
| Ability | Engulfing Flames | partly | [ANTI-INFANTRY 3+] approximated as +1 to Wound vs Infantry, once per battle |

### Crowe's Sanctifiers (Grey Knights)

| Kind | Rule | Simulated | Notes |
|---|---|---|---|
| Detachment rule | Strike from the Warp | yes | after arriving from reserves |
| Stratagem | Refusal to Yield | yes |  |
| Stratagem | Exigent Assignments | partly | 6" consolidation instead of D3+3" |
| Stratagem | Psi-Reactive Ammunition | n/a | Psychic keyword has no effect against these patrols |
| Enhancement | Purifying Force | yes |  |
| Enhancement | Sanctified Auspexes | yes |  |
| Army rule | Gate of Infinity | partly | units arrive from reserves; ingress options are not |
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
| Enhancement | Foresight of the Changer | partly | you are asked; the AI makes no reactive moves |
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
| Stratagem | Swift Embarkation | **no** | embark at end of Fight phase |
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
| Stratagem | Veteran Skirmishers | partly | you are asked; the AI makes no reactive moves |
| Enhancement | Drayden's Drill | yes | snap shooting hits on 4+ |
| Enhancement | Call Up the Reserves | yes | most damaged unit, 4+ wounds lost |
| Army rule | Orders | partly | Astra Militarum Orders engine; Master Vox and Warrior Elite only partly |
| Ability | Medi-pack | yes | profile (FNP 6+) |
| Ability | Over There | yes |  |
| Ability | Regimental Standard | n/a | in the profile |
| Ability | Master Vox | yes |  |
| Ability | Horsemasters | yes |  |
| Ability | Warrior Elite | **no** | extra Order |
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
| Ability | Mechanical Guidance | partly | re-rolls this unit's own Wound rolls once per turn |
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
| Stratagem | Skulking Hunters | partly | AI uses it; not offered to the player |
| Stratagem | Brute Speed | partly | player card only; the AI does not use it |
| Enhancement | Psychoclastic Overload | yes |  |
| Enhancement | Adapted Organism | yes |  |
| Army rule | Shadow in the Warp / Synapse | partly | Synapse simulated by the Tyranid engine; Shadow in the Warp is not |
| Ability | Skulking Horrors | partly | you are asked; the AI makes no reactive moves |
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
| Ability | Fear Incarnate | partly | -1 Ld aura; the extra Battle-shock test is not |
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
| Stratagem | Alert to Danger | partly | you are asked; the AI makes no reactive moves |
| Enhancement | Infernal Infusion | yes |  |
| Enhancement | Prey on the Weak | yes | profile |
| Army rule | Dark Pacts | yes | army-rules module |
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
| Army rule | Pact of Excess / Thrill Seekers | yes |  |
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
