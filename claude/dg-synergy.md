# Death Guard detachment synergies: seeded list evolution (2026-12-04)

See also: `claude/dg-strategies.md` (2026-12-05) for the harder test, more evolution and the strategies found.

Tools: `tools/incursion/dg-synergy.js` (synergy map, datasheet weights, enhancement preferences, seed lists) and
`tools/incursion/synevo.js` (seeded evolution). Data: `/mnt/project-files/data/dg-syn/`.

Method: for Virulent Vectorium, Mortarion's Hammer and Flyblown Host, 2 variants of each hand-built synergy seed plus the
4 best random lists from the detachment test played a gauntlet of the 12 strongest panel armies (24 games per list),
then evolved with synergy-weighted mutations (8 kids per generation, best 8 survive). The top 3 per detachment then
played 20 fresh random armies from every faction (40 games each).

## Gauntlet win % by origin

| Detachment | Origin | Start | Evolved |
|---|---|---|---|
| Virulent Vectorium | best random lists | 86% | 84% |
| Virulent Vectorium | Daemon Prince + Plague Marines + Predators | 86% | 92% |
| Virulent Vectorium | random-Attacks guns (Generosity) | 88% | 84% |
| Virulent Vectorium | infantry on objectives + guns | 83% | - |
| Virulent Vectorium | Deadly Demise park | 75% | - |
| Mortarion's Hammer | best random lists | 72% | - |
| Mortarion's Hammer | Land Raider + Defiler | 90% | 86% (whole final population) |
| Mortarion's Hammer | Defiler + Helbrutes | 85% | - |
| Mortarion's Hammer | Land Raiders + Lord of Virulence | 85% | - |
| Mortarion's Hammer | Annihilator/Destructor gunline | 79% | - |
| Flyblown Host | best random lists | 63% | - |
| Flyblown Host | three Plague Marines squads + armour | 90% | 85% |
| Flyblown Host | two led Plague Marines squads | 86% | 89% |
| Flyblown Host | Daemon Prince + Plague Marines | 75% | - |

## Validation (gauntlet / 20 fresh armies)

| List | Detachment | Origin | Gauntlet | Fresh |
|---|---|---|---|---|
| Y1_X1_1 | Mortarion's Hammer | Land Raider + Defiler seed | 100% | 100% |
| Y1_X3_3 | Mortarion's Hammer | Land Raider + Defiler seed | 98% | 98% |
| Y0_X1_2 | Virulent Vectorium | Daemon Prince seed | 96% | 98% |
| D8_7 | Virulent Vectorium | random | 100% | 100% |
| Y2_S1_0 | Flyblown Host | three squads seed | 96% | 97% |
| Y2_X0_2 | Flyblown Host | two led squads seed | 96% | 88% |

## What held up
- Mortarion's Hammer: big Vehicles (Land Raider + Defiler + Blight-hauler) under a Lord of Virulence lifted the detachment from 72% (random) to 85-90%. Evolution swapped Tendrilous Emissions for Eye of Affliction and dropped the second Land Raider.
- Flyblown Host: several Plague Marines squads lifted it the most, 63% -> 86-90%. The detachment is about the Plague Marines.
- Virulent Vectorium: already strong at random (86%); Daemon Prince with Revolting Regeneration + Plague Marines + Predator Destructors was the best evolved line (92%). Deadly Demise vehicle park was the weakest seed (75%).
- Gunlines without big hulls (Predator gunline, Daemon Prince in Flyblown) were the weakest seeds.

## Caveats
- Near saturation: top lists score 96-100%, so they cannot be separated by these opponents.
- Flyblown enhancements (Insectile Murmuration, Plagueveil) were never applied: the generator's eligibility check ("Plague Marines unit only") rejects characters. Flyblown results are without them.
- A generation-number bug stopped Flyblown Host after generation 0 (plus part of 1); fixed in synevo.js, not rerun.
