# T'au in full games, and the Drukhari drop (2026-12-24)

Random 1,000 pt armies, AI against AI. "T'au won 0 of 13" was a small, unlucky sample of a real and old weakness (31% of 266 games in the December search, the worst faction).

| T'au lists (21 lists, 10 games each, 46 opponents from the other factions) | Without the new rules | With them |
| --- | --- | --- |
| Random, planes and fortifications allowed | 24% | 26% (paired difference +3, ±6) |
| No planes or fortifications | 40% | 50% (paired difference +9, ±6) |

The two rows are different lists, so the gap between rows is less exact than the gap between columns (each win rate is about ±10).

**Two causes**
1. **Lists.** T'au have the most aircraft and fortifications to roll (7 of 40 units). They hold no objectives. Lists with more than 300 points of them won 6%.
2. **Rules the app never played in full games.** The army rule, For the Greater Good, only worked in Combat Patrol, and six of the seven detachment rules did nothing.

**What changed in the app**
- For the Greater Good: Observers are picked for both sides at the start of the Shooting phase. You can change yours until your first unit shoots.
- Detachment rules: Mont'ka, Kauyon, Retaliation Cadre, Kroot Hunting Pack, Experimental Prototype Cadre, Advanced Acquisition Cadre. Enhancements: Coordinated Exploitation, Through Unity Devastation, Exemplar of the Mont'ka and of the Kauyon. Pathfinders: Target Uploaded.
- Random armies no longer take fortifications. Seven had slipped through (T'au 4, Orks 2, Necrons 1) because the library gives them another role.
- Test: `node tools/tests/tau-rules.js --lib lib.json --dets dets.json`. Combat Patrol: 92 games on the same seeds, all identical.

**Tried, not in the app**
- The AI charges with gun units. Stopping every unit from charging when its melee is worth less than 60% of its shooting: 50% to 53% over 206 pairs (+3, ±5). Too small to call, so the AI is unchanged.

**Still open**
- Random armies keep taking planes, for every faction: they are legal units. How they are played was fixed afterwards, see `claude/aircraft.md`.
- Most T'au stratagems and the other enhancements are not played out in full games.

**Drukhari**: 187 finished pairs with the same armies and seeds: 30% before v1.7, 31% now (paired difference +1, ±9). The drop to 20% seen after the first part of v1.7 is not there in the current version.
