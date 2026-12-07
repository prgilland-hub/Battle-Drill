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

## Full-rules library audit (data/lib.json, Incursion/Strike Force)
223 unique datasheet abilities mention a re-roll. Before 2026-12-07, 60 had no simulation at all and 11 more only looked handled (their name appeared in code, but for another rule). All 71 are now mapped in `rr2Fx()` (app.html, just above `autoMods`), except Cluster Caltrops. A name only counts when the ability's text mentions a re-roll, and a few names with other meanings also check the wording, so Combat Patrol data is unchanged (checked: every CP ability's effects are identical).

New engine pieces (all display their rule name in the dice tray and log):
- `vs-prey` (a unit's chosen enemy: the biggest enemy unit, re-picked when it dies): Focused Hunters, Prey of the Blood God, Psychic Spoor, Purgatus Quarry, Forward Assault Warsuit, Machine Vengeance, Mentor.
- `mark-rr` (army-wide marks): Invocation of Machine Vengeance, Herald of Ynnead (engaged with Yvraine, melee), Symphony of Pain (Battle-shocked, within 12"), Spirit Thief (ranged vs Vehicles), Divinator-class Auspexes (visible within 18"), Priority Objective Identified (objective nearest the centre), Forgefather (Torrent/Melta vs visible within 24").
- Marks from hits and kills: On My Signal, Fire! (this phase), Advanced Scouting (this turn, other Kroot), Lethal Obsession (charge re-roll vs the unit it shot), Prophet of Destruction (nearest other Destroyer Cult unit within 9").
- Pain (Hatred Eternal, Splinter Racks, Winged Strike, Lithe Agility): spends 1 Pain token automatically when the unit shoots or fights, or on an Advance of 1-2 / a failed charge.
- Bondsman (Atrapos', Gallant's, Errant's Duty, Mentor): applies to the nearest friendly Armiger within 12", otherwise the Knight itself.
- Charge re-rolls: Seeker's Instincts, Raider's Due, Plummeting Descent, Master of Shadows (one unit per turn), Terminatus Assault, Phaeron of the Blades, Lithe Agility, Gallant's Duty. The charge button and log name the rule.
- Battle-shock/Leadership re-rolls: Shadow of Khorne, Lord of the Traitor Legions, Aura of Fervour, Political Overwatch. The log names the rule.
- Others: Incensor Cherub / Cherub (a free Command Re-roll once per battle), Shadow Field / Shadowfield (no Command Re-roll on its invulnerable saves), Structural Collapse (re-roll Damage 1s; any Damage vs Titanic), Point-blank Devastation (re-roll the Attacks dice at half range), Fated Hero (keyword = the most common one in the enemy army), Crystal Matrix / Ascended Daemon / Seething Hatred (one Hit and/or one Wound re-roll, in melee too), Geomantic Hunters (twice per battle), Daemonforge (after a Dark Pact), The Blood God's Favour (re-rolls up to six Blessings dice of 3 or less).
- **Faction keywords in full games**: library datasheets carry no Faction keyword (ADEPTUS ASTARTES, HERETIC ASTARTES, AELDARI...), so every aura that names one (for these rules and older ones) never applied in full games. `auraKwOk` now reads the keyword from the unit's faction (`FAC_KW`), outside Combat Patrol only.

Approximations:
- The army player and the AI make choices the same way: the "chosen enemy" is always the biggest enemy unit, and Pain is spent whenever a token is available.
- Pain, For the Greater Good (Spotted / Guided) and Blessings of Khorne only run in Combat Patrol games. So Precise Targeting, Coordinated Strike, Forward Observers, the Pain re-rolls and The Blood God's Favour only trigger there, and none of those datasheets is in a Combat Patrol. Running those army rules in full games is separate engine work.
- Not simulated: **Cluster Caltrops** (Ynnari Reavers). It re-rolls dice for Eviscerating Fly-by, which the engine does not have.

Test: `node tools/tests/reroll-rules.js --lib lib.json --dets dets.json` (charges, marks, Prophet, Bondsman, Priority Objective, Pain, Battle-shock aura).
