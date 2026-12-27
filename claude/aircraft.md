# Aircraft and reserves (2026-12-24)

Random armies keep taking planes (Pete's call: they are legal units). This is what was wrong with how they, and other units from reserves, were played.

**Fixed**
- **Reserves flag.** `u.reserve` stayed true after a unit arrived (396 of 396 arrivals in 60 test games), Deep Strikers included. About 225 checks of the form "placed and not in reserve" then skipped it: secondaries, actions, some auras and Stratagems, and every plane bomb. Arrivals now clear it. This also applies in Combat Patrol.
- **Rapid Ingress (15.07)** can't be used on Aircraft, by the AI or the player.
- **AI placement.** The AI set planes up like ground units. `aiAirSpots` now tries every legal spot and takes the one with the most expected damage, with a little extra for a bomb target in reach.
- **Plunging Fire (23.03)** never applies to attacks by or against Aircraft.
- **New abilities:** Void Mine, Stasis Bomb, Spore Mine Cysts, Infernus Firebombs, Atavistic Instigation, Fiery Vengeance. Skyhunter also gets its +1 to wound. As with the Ork bombs, the game picks bomb targets for both sides.

**Effect** (T'au, Ork and Drukhari lists with at least one plane, 1,000 pts, AI against AI, 120 paired games on the same seeds)

| | Before | After |
| --- | --- | --- |
| Wins, all three | 34% | 41% (paired difference +6, ±9) |
| T'au (48 games) | 21% | 27% |
| Orks (48 games) | 46% | 58% |
| Drukhari (24 games) | 35% | 33% |
| Plane bombs dropped | 0 (16 games checked) | 147 |

The win-rate change is within what luck could produce. Planes can't hold objectives (OC 0), so lists heavy in them stay weaker.

**Still open:** Titan Hunter (AX-1-0 Tiger Shark) has no effect. Combat Patrol balance numbers were not rerun.

Test: `node tools/tests/aircraft-rules.js --lib lib.json --dets dets.json`.
