# Re-roll display and audit (2026-12-07)

## What the app now shows
- **Before rolling** (shooting weapon list and fight weapon picker): a "Re-rolls in play" box lists every rule that will re-roll this unit's attacks, per target (e.g. `↻ Hits: Oath of Moment`, `↻ Wounds of 1: Chaos Lord`). Hover a chip for the rule text. It also says when a Command Re-roll is available.
- **Dice tray**: each roll row names the rule (`Hit rolls: 3+, re-rolling misses (Oath of Moment)`); re-rolled dice carry a ↻ badge and a tooltip `Rolled 2, re-rolled to 5 by Oath of Moment`; a line under the row sums it up: `↻ Oath of Moment re-rolled 2 hit rolls (2→5, 1→6): +2 hits`.
- **Battle log**: after every attack that re-rolled anything (either side, AI included) a `↻ Re-rolls (unit, weapon): …` line names each rule, the dice before and after, and the net effect. Hit, wound, save, damage and random-Attacks re-rolls are covered, including Twin-linked, one-die budgets ("re-roll one Hit roll"), Wrath, and Command Re-roll. Advance and charge re-rolls now name their rule in the log and on the button.

## How it works (code)
- `profile()` collects `rrSrc` (rule name per re-roll kind) next to `rrHit/rrWound/rrDmg`. Sub-blocks (`dgAttackMods`, `tsMods`, `btProfile`, and everything they call: `rgMods`, `p3Mods`, `smUnitMods`, `asProfile`...) use `rrNoter(r)` as their note function: the rule named right after a re-roll field changes is recorded as its source.
- `resolve()` records `r0` (first roll) and `rrBy` on each re-rolled die in `rec`. `rrSummary(rec)` turns that into the text lines. Dice consumption is unchanged, so self-play games are identical seed for seed (checked: 4 patrols x 12 games, DG vs each; smoke 24/24).
- Test: `node tools/tests/reroll-log.js [--a cp-vengeful-brethren] [--n 4]`.

## Combat Patrol audit (all 24 patrols)
37 abilities, enhancements, Stratagems and detachment rules mention a re-roll. All but two were already applied by the engine (checked in code and by seeing them fire in self-play logs: Oath of Moment, Divine Guidance, Bringers of Change, Mechanical Guidance, Panspectral Scanning, Foesight, Vindictive Strategy, Targeted Intercession, Slayers of Tyrants, Decisive Destruction, Agonising Onslaught, Veterans of the Long War, Death Totem, Optimised Targeting, Empowered Mechanisms, Stand Vigil, Sanctified Auspexes, Experienced Veterans, Whirling Onslaught, Superior Soulcraft, Psychoclastic Overload, Breach and Clear, Cult Zealotry, Excessive Assault...).

Fixed in this change:
1. **Vow-Sworn of Vedrenn, Bladeguard**: "once per turn, re-roll melee Hit rolls of 1, or re-roll saving throws of 1". The save half was never applied, and the hit half applied every time with no once-per-turn choice. Now: the first time in a turn the unit fights it takes the Hit re-roll; the first time it is attacked it takes the save re-roll (same rule the Vengeful Brethren Bladeguard already used). DG vs Vow-Sworn, 80 games, seed 1000: DG win 43% -> 40% (noise level).
2. **Purge Corps, Searing Conflagration**: the second sentence (re-roll all Wound rolls when within 6" of a friendly Adeptus Mechanicus Battleline unit) was missing. Added; it did not trigger in 80 DG games (Sterylizors rarely sit next to the Vanguard on an objective), so results were identical.

Simplifications kept: re-roll Advance rules (Rapid Manoeuvres, Rapid Strike, Waaagh!) re-roll automatically on a 1-3. Targeted Intercession's "choose one" is played as the better choice.

## Full-rules library audit (data/lib.json, Incursion/Strike Force only)
223 unique datasheet abilities mention a re-roll. 144 are parsed into engine effects, 19 are handled by name in code, and **60 have no handling at all** (40 hit/wound, 9 charge/advance, 5 other, 4 battle-shock/Ld, 1 damage, 1 save). None of these are in a Combat Patrol. Listed for a later pass:

### Adeptus Custodes

- **Aquilon Terminators with Solarite Power Talons: Reap a Terrible Tally** (hit/wound): This unit’s attacks that target an INFANTRY unit can: - Re-roll hit rolls of 1. - Re-roll wound rolls of 1.
- **Knight-Centura: Seeker's Instincts** (charge/advance): - This unit has +2" M. - This unit can re-roll advance rolls and charge rolls.
- **Venatari with Kinetic Destroyers: Strike from the Skies** (hit/wound): In your Shooting phase, if this unit made an ingress move this turn, this unit’s ranged attacks can re-roll hit rolls.

### Adeptus Mechanicus

- **Belisarius Cawl: Invocation of Machine Vengeance** (hit/wound): At the start of your Command phase, select one unit from your opponent’s army. Until the start of your next Command phase, that enemy unit is your Machine Vengeance target. Each time a model in a friendly Adeptus Mechani…
- **Sydonian Dragoons With Radium Jezzails: Focused Hunters** (hit/wound): At the start of the battle, select one unit from your opponent’s army. Until the end of the battle, each time a model in this unit makes an attack that targets that unit, you can re-roll the Hit roll.

### Aeldari

- **D-cannon Platform: Structural Collapse** (damage): Each time this model makes an attack with its D-cannon, re-roll a Damage roll of 1. If that attack targets a TITANIC unit, you can re-roll the Damage roll instead.
- **Fire Prism: Crystal Matrix** (hit/wound): Each time this model is selected to shoot, you can re-roll one Hit roll and you can re-roll one Wound roll when resolving those attacks.
- **Wraithknight: Point-blank Devastation** (other): Each time this model’s heavy wraithcannon or suncannon targets a unit within half range, you can re-roll the dice to determine the number of attacks made.
- **Wraithlord: Fated Hero** (hit/wound): At the start of the battle, select one of the following keywords: INFANTRY; MONSTER; MOUNTED; VEHICLE. Each time this model makes an attack that targets a unit with the selected keyword, re-roll a Hit roll of 1 and re-ro…
- **Ynnari Archon: Shadow Field** (save): You cannot re-roll invulnerable saving throws made for the bearer. The first time an invulnerable saving throw made for the bearer is failed, until the end of the battle, the bearer has no invulnerable save.
- **Ynnari Reavers: Cluster Caltrops** (other): Each time you roll to inflict wounds using this unit’s Eviscerating Fly-by ability, you can re-roll one D6 for each model in this unit equipped with cluster caltrops.
- **Yvraine: Herald of Ynnead** (hit/wound): At the start of the Fight phase, select one enemy unit within Engagement Range of this model. Until the end of the phase, each time a friendly AELDARI model makes an attack that targets that unit, you can re-roll a Wound…

### Astra Militarum

- **Commissar: Political Overwatch** (battle-shock/Ld): While another Officer model is in the same unit as this model, you can re-roll Battle-shock tests taken for that unit.

### Chaos Daemons

- **Be'lakor: Shadow Lord (Aura, Psychic)** (hit/wound): While a friendly Legiones Daemonica or Shadow Legion unit is within 6" of this model, each time a model in that unit makes an attack, re-roll a Hit roll of 1.
- **Karanak: Prey of the Blood God** (hit/wound): At the start of the first battle round, select one enemy unit to be this model’s prey. Each time a model in this model’s unit makes a melee attack that targets its prey, you can re-roll the Wound roll. Each time this mod…
- **Skull Altar: Shadow of Khorne (Aura)** (battle-shock/Ld): The area of the battlefield within 6" of this FORTIFICATION is considered to be within your army’s Shadow of Chaos. In addition, while a friendly Khorne Legiones Daemonica unit is within 6" of this FORTIFICATION, each ti…
- **Tranceweaver: Symphony of Pain (Psychic)** (hit/wound): At the end of your Movement phase, you can select one enemy unit that is Battle-shocked and within 12" of this model. Until the end of the turn, each time a Slaanesh Legiones Daemonica model from your army makes an attac…

### Chaos Knights

- **Chaos Cerastus Knight Atrapos: Consumed with Hunger (Aura)** (hit/wound): While a friendly War Dog model is within 6" of this model, each time that WAR DOG model makes an attack that targets a TITANIC or TOWERING unit, you can re-roll the Hit roll.
- **Knight Despoiler: Seething Hatred** (hit/wound): Each time this model is selected to shoot or fight, you can re-roll one Hit roll or you can re-roll one Wound roll when resolving those attacks.

### Chaos Space Marines

- **Abaddon The Despoiler: Paragon of Hatred (Aura)** (hit/wound): While a friendly HERETIC ASTARTES unit is within 6" (excluding DAMNED units) of this model, each time a model in that unit makes an attack, you can re-roll the Hit roll.
- **Abaddon The Despoiler: Lord of the Traitor Legions (Aura)** (battle-shock/Ld): While a friendly HERETIC ASTARTES unit (excluding DAMNED units) is within 6" of this model, you can re-roll Leadership and Battle-shock tests taken for that unit.
- **Defiler: Daemonforge** (hit/wound): Each time this unit makes a Dark Pact, until the end of the phase, each time this model makes an attack, re-roll a Wound roll of 1.
- **Heretic Astartes Daemon Prince: Ascended Daemon** (hit/wound): Each time this model shoot or fights, while resolving those attacks, you can re-roll one Hit roll and you can re-roll one Wound roll.
- **Lord Discordant On Helstalker: Spirit Thief** (hit/wound): At the start of your Shooting phase, select one visible enemy VEHICLE unit. Until the end of the phase, each time a friendly HERETIC ASTARTES model makes an attack that targets that unit, re-roll a Wound roll of 1.
- **Red Corsairs Reave-Captain: Raider's Due** (charge/advance): When this unit declares a charge, If an enemy unit within range of an objective is within 12" of this unit, you can use this ability. If you do: - This unit can re-roll that charge roll. - This unit must end that charge …

### Drukhari

- **Archon: Hatred Eternal (Pain)** (hit/wound): In your Shooting phase or the Fight phase, when you select this model’s unit to shoot or fight, you can spend 1 Pain token to Empower that unit. While that unit is Empowered, each time a model in that unit makes an attac…
- **Archon: Shadowfield** (other): While this model has an InSv, this unit cannot re-roll save rolls. When this model loses a wound (excluding from mortal wounds), this model has no InSv until the end of the battle.
- **Raider: Splinter Racks (Pain)** (hit/wound): In your Shooting phase, when you select this model to shoot, you can spend 1 Pain token to Empower this model. While Empowered, if one or more units are embarked within this model, each time this model makes an attack wi…
- **Scourges with Heavy Weapons: Winged Strike (Pain)** (hit/wound): In your Shooting phase, when you select this unit to shoot, you can spend 1 Pain token to Empower this unit. While Empowered, each time a model in this unit makes a ranged attack, you can re-roll the Hit roll.
- **Succubus: Lithe Agility (Pain)** (charge/advance): In your Movement phase when you select this model’s unit to Advance, or in your Charge phase before you make a Charge roll for this model’s unit, you can spend 1 Pain token to Empower that unit. While that unit is Empowe…

### Emperor's Children

- **Chaos Terminators: Lethal Obsession** (charge/advance): In your Shooting phase, after this unit has shot, you can use this ability. If you do, select one enemy unit hit by those ranged attacks. Until the end of the turn, when this unit declares a charge: - This unit can re-ro…

### Genestealer Cults

- **Sanctus: Psychic Spoor** (hit/wound): At the start of the first battle round, select one enemy unit to be this model’s prey. Each time this model makes an attack that targets its prey, you can re-roll the Hit roll and you can re-roll the Wound roll.

### Imperial Agents

- **Inquisitor Kroyle: On My Signal, Fire!** (hit/wound): After this unit has shot, you can select one enemy unit hit by those attacks. Until the end of the phase, each time an Agents of the Imperium or Imperium Infantry Battleline model from your army makes an attack that targ…
- **Sisters of Battle Squad: Incensor Cherub** (other): Once per battle, you can target this unit with the Command Re-roll Stratagem for 0CP, and can do so even if you have already targeted a different unit with that Stratagem this phase. Designer’s Note: Place an Incensor Ch…
- **Watch Master: Purgatus Quarry** (hit/wound): At the start of the first battle round, select up to one enemy unit to be this unit’s hunted: - This unit’s attacks that target this unit’s hunted unit can re-roll wound rolls of 1. - Each time this unit’s hunted is dest…

### Imperial Knights

- **Cerastus Knight Atrapos: Atrapos' Duty (Bondsman)** (hit/wound): While a model is affected by this ability, each time that model makes an attack that targets a TITANIC or TOWERING model, you can re-roll the Hit roll and you can re-roll the Wound roll.
- **Knight Errant: Errant's Duty (Bondsman)** (charge/advance): While a model is affected by this ability, you can re-roll Advance rolls made for that model and ranged weapons equipped by that model have the [ASSAULT] ability.
- **Knight Gallant: Gallant's Duty (Bondsman)** (hit/wound): While a model is affected by this ability, you can re-roll Charge rolls made for that model and each time that model makes a melee attack, you can re-roll the Hit roll.

### Leagues of Votann

- **Cthonian Earthshakers: Geomantic Hunters** (hit/wound): Up to twice per battle, in your Shooting phase, when this unit is selected to shoot, it can use this ability. If it does, until the end of the phase, each time a model in this unit makes an attack with its breacher ordna…

### Necrons

- **Nekrosor Ammentar: Prophet of Destruction** (hit/wound): Each time this model destroys an enemy unit, select one other friendly Destroyer Cult unit within 9" of it. Until the end of the phase, each time a model in that unit makes an attack, re-roll a Wound roll of 1.
- **The Silent King: Phaeron of the Blades (Aura)** (charge/advance): While a friendly NECRONS unit (excluding Monster units) is within 6" of this unit’s Szarekh model, you can re-roll Charge rolls made for that unit and each time a model in that unit makes a melee attack, add 1 to the Str…

### Orks

- **Boss Zagstruk: Plummeting Descent** (charge/advance): If this unit made an ingress move this turn, this unit can re-roll charge rolls.
- **Kaptin Badrukk: Flashiest Gitz** (hit/wound): This unit’s ranged attacks can re-roll hit rolls.

### Salamanders

- **Lieutenant with Combi-weapon: Priority Objective Identified** (hit/wound): At the start of the first battle round, if your army includes one or more models with this ability, you can select one objective marker on the battlefield. Until the end of the battle, while one or more models with this …

### Space Marines

- **Aethon Shaan: Master of Shadows** (charge/advance): In your Command phase, you can select one friendly Adeptus Astartes Infantry unit. You can re-roll charge rolls for that unit until the start of your next Command phase.
- **Incursor Squad: Divinator-class Auspexes (Once per phase, per unit)** (hit/wound): In your Shooting phase, when a friendly ADEPTUS ASTARTES unit is selected to shoot, you can use this ability. If you do, select one visible enemy unit within 18" of this unit. That unit is scanned: - While a unit is scan…
- **Invictor Tactical Warsuit: Forward Assault Warsuit** (hit/wound): At the start of the first battle round, you can select one enemy unit to be this unit’s mark: - This unit’s attacks that target this unit’s mark can re-roll wound rolls of 1. - Each time this unit’s mark is destroyed, se…
- **Iron Priest: Judgement of the Omnissiah** (hit/wound): This model’s attacks that target an enemy unit engaged with a friendly Space Wolves Vehicle can re-roll wound rolls.
- **Kaius Konorius: Calgar's Champion** (hit/wound): This model’s attacks that target a CHARACTER unit can: - Re-roll hit rolls of 1. - Re-roll wound rolls of 1.
- **Kor'sarro Khan: Trophy Taker** (hit/wound): This unit’s attacks that target a CHARACTER unit can: - Re-roll hit rolls of 1 - Re-roll wound rolls of 1.
- **Lion El'jonson: Martial Exemplar** (hit/wound): While a friendly Dark Angels unit is within 6" of this unit, that unit’s melee attacks can: - Re-roll hit rolls of 1. - Re-roll wound rolls of 1.
- **Roboute Guilliman: Primarch of the XIII (Aura)** (hit/wound): While a friendly ADEPTUS ASTARTES unit is within 6" of this unit, that unit’s attacks can: - Re-roll hit rolls of 1. - Re-roll wound rolls of 1.
- **The Sanguinor: Aura of Fervour** (battle-shock/Ld): Friendly ADEPTUS ASTARTES units within 12" of this model can re-roll leadership rolls.

### T'au Empire

- **Crisis Fireknife Battlesuits: Fireknife** (hit/wound): Each time a model in this unit makes a ranged attack, re-roll a Hit roll of 1. If that attack targets a unit that is at its Starting Strength, you can re-roll the Hit roll instead.
- **Firesight Team: Precise Targeting** (hit/wound): Each time a model in this unit makes an attack that targets a Spotted unit, you can re-roll the Hit roll.
- **Kroot Lone-Spear: Advanced Scouting** (hit/wound): Each time this model makes a ranged attack that hits an enemy unit, until the end of the turn, each time another Kroot model from your army makes an attack that targets that enemy unit, you can re-roll the Hit roll.
- **Stealth Battlesuits: Forward Observers** (hit/wound): Each time this unit is an Observer unit, until the end of the phase, each time a ranged attack is made by a model in a Guided unit that targets their Spotted unit, re-roll a Hit roll of 1 and re-roll a Wound roll of 1.
- **Ta'unar Supremacy Armour: Coordinated Strike** (hit/wound): While this model is a Guided unit, each time it makes an attack that targets its Spotted unit, re-roll a Hit roll of 1.

### World Eaters

- **Angron: The Blood God's Favour** (other): Each time you make a Blessings of Khorne roll, if this model is on the battlefield, you can re-roll up to six of the D6 rolled.
- **Master of Executions: Forwards, for Blood!** (charge/advance): While this model is leading a unit, you can re-roll Advance rolls made for that unit and each time that unit makes a Blood Surge move, you can re-roll the D6 used to determine how far models in that unit move.
