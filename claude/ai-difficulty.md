# AI difficulty and handicaps

Added 2026-11-30. Two pickers on the New game panel, remembered in the browser:

- **AI difficulty** (AI opponents only): Recruit, Trained, Standard (default, unchanged AI), Veteran, Warlord.
- **Handicap** (AI or two players on one device): extra CP each turn or a VP head start for one side. The AI side is offered VP options only, because spare CP did not turn into wins for the AI in testing.

## How levels work (`AI_LEVELS` in the app)

| Level | Mistakes (`slip`) | Skipped Stratagems (`strat`) | Bonus |
|---|---|---|---|
| Recruit | 85% | 90% | none |
| Trained | 40% | 50% | none |
| Standard | 0 | 0 | none |
| Veteran | 0 | 0 | 5 VP head start |
| Warlord | 0 | 0 | 10 VP head start |

A "slip" is checked per decision: a unit holds still or heads for a random objective or enemy instead of its planned move, shoots a random visible target, holds back from a charge (half of slips), or fights in a random order. Skipped Stratagems are decided once per turn, phase, Stratagem and unit. Standard draws no extra dice, so seeded replays are unchanged. VP head starts are stored in `G.vp[side].hc` and counted by `vpTotal`.

## Self-play results (AI vs AI, 80 games per row, levelled side's win rate, draws count half)

| Level | Frenzied Reavers levelled (vs Maggot Lords) | Maggot Lords levelled (vs Frenzied Reavers) | Average |
|---|---|---|---|
| Recruit | 51% | 27% | 39% |
| Trained | 53% | 36% | 45% |
| Standard | 56% | 52% | 54% |
| Veteran | 77% | 65% | 71% |
| Warlord | 87% | 76% | 81% |

Mistakes cost less in AI-vs-AI games than they will against a person, since the opponent AI does not punish them. Frenzied Reavers barely notice (they charge straight in whatever happens).

Handicap check, Maggot Lords vs Vow-Sworn of Vedrenn (Black Templars), 80 games each, Maggot Lords win rate:

| Handicap for Maggot Lords | Win rate |
|---|---|
| none | 29% |
| 5 VP head start | 53% |
| 10 VP head start | 81% |
| +1 CP each turn | 14% (the AI spends spare CP badly) |

So **5 VP is the right handicap for Death Guard against Black Templars.**

## Harness

`tools/sp/` (rebuilt; the old /tmp/sp was lost). `node tools/sp/run.js --app index.html --p <patrol id> --a <patrol id> --n 80 --workers 6 --seed 5000 --after "G.diff.ai='recruit'; diffApply()"`.

The rebuild found that the turn-by-turn side swap did not flip the 'AI home' / 'Your home' objective names, so the side that acted second scored home objectives backwards (Maggot Lords mirror: 94% for one seat). Fixed in `hotSwapState`, which also fixes home-objective scoring for player 2 in two-player games on one device. Balance tables made with the old harness may be skewed by this; rerun them.
