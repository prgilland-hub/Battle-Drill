# Secondary missions (Mission Deck 2026-27)

Last updated 2026-12-06, build with "Secondaries: how-to tooltips..." (branch `claude/project-thread-caxrb0`).

## Rules facts
- **Combat Patrol (11th edition) has no secondary missions.** The official Combat Patrol mission scores only each patrol's own
  mission, plus 10 VP for a Battle Ready army ([Wahapedia, Combat Patrol Mission](https://wahapedia.ru/wh40k11ed/the-rules/combat-patrol-mission)).
- The full game uses the 18 cards of the [Mission Deck 2026-27](https://wahapedia.ru/wh40k11ed/the-rules/mission-deck-2026-27):
  No Prisoners, Overwhelming Force, Plunder, Display of Might, Outflank, Beacon, Cleanse, A Grievous Blow, Defend Stronghold,
  Engage on All Fronts, Secure No Man's Land, Forward Position, Centre Ground, Assassination, A Tempting Target,
  Behind Enemy Lines, Bring It Down, Burden of Trust. Attacker and Defender decks are identical.
- Tactical: draw 2 at the start of each Command phase; once per battle pay 1 CP at the end of your Command phase to swap one;
  at the end of your turn discard one or more for 1 CP; scored cards are discarded. Fixed: pick 2, up to 20 VP each.
  Secondaries cap at 15 VP a battle round and 45 a battle. Scoring is optional.
- The app already had these 18 cards (since build 2026.11.30-0130); its "stand-in" wording was stale and is gone.

## What changed in the app
- Every card's tooltip (setup chips, Fixed picks, side-panel cards) shows when it scores, the card text and a
  "How to achieve it" line; the side-panel card also shows the How line.
- Rules fixes: Burden of Trust guards only count while you still control the objective (guards are kept by objective index so
  self-play label swaps don't break them); Beacon picks a unit on the battlefield (or embarked), not one in reserve, with a
  sensible default (fast, sturdy, not a Character) instead of a random one; cards scored "at the end of your opponent's turn or
  the fifth battle round" (Beacon, Defend Stronghold, Burden of Trust) now also score at the end of round 5 when you take the
  last turn, once per round.
- **Combat Patrol house rule:** setup has a "Secondary missions" select, off by default ("None (official Combat Patrol rules)").
  "Mission Deck secondaries (house rule)" adds the secondaries step and scoring for both sides. Hidden for online games.
- **AI:** each turn it sends free units on errands for its active cards (centre, enemy deployment zone, a board edge,
  No Man's Land, empty table quarters, beacon out of its half, home / enemy home / tempting-target / No Man's Land objectives,
  objectives to cleanse, terrain to plunder, Burden of Trust guards stay put), at most half its free units, never units the
  primary-mission logic is holding (Inexorable Conquest centre/home units, Sanctifiers). Kill cards (No Prisoners, Overwhelming
  Force, Grievous Blow, Bring It Down, Assassination) weight its shooting targets. It prefers Plunder/Cleanse actions to a
  random shot, swaps one dead card once per battle (CP 2+), and discards dead cards (or any beyond four in hand) for 1 CP.
  It still always plays Tactical. Test switches: `window.CP_SEC_FORCE = true` (house rule on), `window.SEC_AI_OFF = true`
  (AI ignores its cards when moving, shooting and discarding).

## Balance: Maggot Lords vs every patrol with the house rule on
Self-play, 160 games per patrol, seed 1000, `--defreact 1`, both sides Tactical:
`node tools/sp/run.js --app index.html --p cp-maggot-lords --a <patrol> --n 160 --seed 1000 --defreact 1 --split 1 --setup "window.CP_SEC_FORCE=true"`.
"Before" is the 2026-12-06 official-rules run (160 games, 400 vs Grey Knights). With the switch off this build plays
identically to main (same seed gives the same games), so that run stays the official-rules baseline.
The last column compares average secondary VP per side per game with the AI's secondary play off (40 games per patrol)
and on. Raw data: project files `data/secondaries-2026-12-06/`.

| Opponent | DG win before | DG win with secondaries | change | DG sec VP | Opp sec VP | Sec VP per side: AI pursuit off vs on |
|---|---|---|---|---|---|---|
| crowes-sanctifiers | 33% | 42% | +10 | 15.1 | 11.2 | 10.4 vs 13.1 |
| assault-force | 38% | 44% | +6 | 14.3 | 13.7 | 11.6 vs 14.0 |
| sanguinary-spearhead | 30% | 41% | +10 | 11.2 | 13.1 | 6.6 vs 12.2 |
| vengeful-brethren | 12% | 15% | +3 | 14.6 | 15.3 | 10.6 vs 15.0 |
| askars-wolfpack | 78% | 71% | -7 | 12.2 | 11.7 | 7.2 vs 12.0 |
| vow-sworn-of-vedrenn | 44% | 64% | +21 | 11.6 | 12.3 | 6.3 vs 11.9 |
| sanctuary-guardians | 24% | 32% | +8 | 13.5 | 9.2 | 8.2 vs 11.3 |
| tristraens-gilded-blades | 44% | 53% | +9 | 17.6 | 12.6 | 11.2 vs 15.1 |
| ardmob | 66% | 63% | -2 | 18.1 | 12.7 | 13.1 vs 15.4 |
| kygharils-protectors | 43% | 56% | +12 | 14.9 | 12.9 | 10.1 vs 13.9 |
| prism-of-zadophon | 73% | 82% | +8 | 17.4 | 11.4 | 12.4 vs 14.4 |
| sudden-dawn-cadre | 46% | 49% | +3 | 17.6 | 11.5 | 12.3 vs 14.5 |
| drayden-s-lance | 28% | 46% | +18 | 11.8 | 4.8 | 4.8 vs 8.3 |
| amonhotekhs-guard | 53% | 55% | +2 | 18.4 | 14.4 | 12.5 vs 16.4 |
| the-vardenghast-swarm | 68% | 66% | -3 | 17.1 | 14.3 | 10.8 vs 15.7 |
| coven-of-agonies | 62% | 63% | +1 | 17.5 | 12.5 | 11.1 vs 15.0 |
| bane-slayers-bulwark | 75% | 69% | -6 | 15.3 | 10.7 | 8.8 vs 13.0 |
| zarkans-daemonkin | 39% | 42% | +4 | 12.1 | 10.8 | 7.3 vs 11.4 |
| callous-blades | 69% | 56% | -13 | 8.0 | 7.5 | 4.2 vs 7.7 |
| frenzied-reavers | 59% | 73% | +14 | 12.6 | 8.8 | 7.1 vs 10.7 |
| claw-of-ascension | 94% | 89% | -5 | 16.4 | 9.0 | 11.5 vs 12.7 |
| inquisitors-hand | 37% | 63% | +26 | 11.7 | 6.0 | 6.3 vs 8.9 |
| maggot-lords | 48% | 45% | -3 | 14.0 | 14.5 | 11.6 vs 14.3 |
| purge-corps-deltic-9 | 44% | 58% | +14 | 16.5 | 11.7 | 12.0 vs 14.1 |
avg excl mirror: before 50.4 after 56.2; games 3840; errors 0

Findings:
- No errors or timeouts in 4,800 games; no matchup at 0% or 100% (range 15% to 89%, was 12% to 94%).
- Death Guard average rises from 50% to 56%. Maggot Lords score about 14.6 secondary VP a game against 11.2 for opponents,
  likely because their primary already sends tough units to the centre and the enemy home objective, which also scores Centre
  Ground, Behind Enemy Lines, Forward Position and Display of Might.
- Biggest swings toward Death Guard: Inquisitor's Hand +26, Vow-Sworn +21, Drayden's Lance +18, Purge Corps and Frenzied
  Reavers +14. Toward the opponent: Callous Blades -13, Wolfpack -7, Bulwark -6.
- AI secondary play is worth about +3.5 secondary VP per side per game (9.5 to 13.0); primary VP is unchanged (15.1 to 15.3).
- Full-rules games (built-in sample armies, 6 games) ran without errors; total secondary VP rose from 229 to 296.

Possible next steps: let the AI choose Fixed when two cards suit its army; let the player discard single Tactical cards
(the end-of-turn prompt discards all of them for 1 CP).
