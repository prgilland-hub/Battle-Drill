# Incursion self-play ranking

Source: `run2`, tags league, batch, probe, gauntlet, validate. 4213 games between different armies, 4196 finished (17 errors or timeouts, 0%). 441 armies (45 flagged lists and their games left out). Bootstrap: 60 resamples, intervals are 90%.

## Army ratings (Bradley-Terry, Elo scale)
| # | Army | Faction · Detachment · Disposition | Elo (90% CI) | Games | Win | VP margin (SD) | Pri / Sec VP | Obj held / turn | Tabled them / us | CP spent / left | Decided by round |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | B3_0 | Tyranids · Vanguard Onslaught · reconnaissance | 2206 (2313–2518) | 12 | 83% | +15.5 (23) | 30.5 / 21.9 | 2.5 | 25% / 0% | 6.8 / 3.1 | 3.5 |
| 2 | B3_58 | Tyranids · Crusher Stampede · purge the foe | 2160 (1834–2248) | 12 | 83% | +21.7 (24) | 35.5 / 21.6 | 2.0 | 0% / 8% | 7.0 / 3.0 | 2.7 |
| 3 | B2_52 | Adeptus Mechanicus · Rad-Zone Corps · take and hold | 2153 (2169–2365) | 12 | 92% | +33.2 (22) | 35.3 / 22.9 | 2.2 | 17% / 0% | 6.5 / 3.2 | 2.4 |
| 4 | L15 | Death Guard · Virulent Vectorium · take and hold | 2093 (2141–2222) | 110 | 92% | +29.0 (22) | 36.8 / 22.3 | 2.4 | 46% / 2% | 7.5 / 1.7 | 2.8 |
| 5 | B3_42 | Adepta Sororitas · Sacred Champions · take and hold | 2092 (2084–2369) | 12 | 92% | +21.9 (23) | 38.8 / 26.4 | 2.4 | 17% / 0% | 7.0 / 3.0 | 3.4 |
| 6 | E5_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2038 (1988–2079) | 60 | 94% | +31.5 (22) | 38.1 / 25.6 | 2.5 | 27% / 3% | 6.4 / 3.2 | 2.8 |
| 7 | E7_7 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2038 (1938–2056) | 60 | 94% | +29.9 (20) | 35.8 / 24.5 | 2.6 | 33% / 2% | 6.1 / 3.3 | 2.7 |
| 8 | E5_3 | Death Guard · Virulent Vectorium · take and hold | 2023 (1942–2050) | 20 | 95% | +30.9 (17) | 34.4 / 18.9 | 2.5 | 75% / 0% | 7.3 / 1.4 | 2.1 |
| 9 | E7_2 | Death Guard · Virulent Vectorium · take and hold | 2023 (1923–2034) | 20 | 95% | +32.5 (17) | 33.9 / 20.1 | 2.5 | 65% / 0% | 7.0 / 1.5 | 2.5 |
| 10 | V11 | Space Marines (Deathwatch) · Deathwatch Support + Ironstorm Spearhead · disruption | 2022 (2067–2255) | 24 | 73% | +14.3 (27) | 25.8 / 21.3 | 2.0 | 33% / 0% | 6.1 / 3.2 | 2.6 |
| 11 | E1_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2009 (1939–2266) | 72 | 92% | +30.5 (22) | 36.4 / 23.6 | 2.5 | 40% / 3% | 5.9 / 3.3 | 2.4 |
| 12 | B3_18 | Chaos Space Marines · Pactbound Zealots · disruption | 1994 (2045–2262) | 12 | 83% | +11.7 (12) | 27.4 / 17.7 | 1.9 | 17% / 0% | 6.7 / 3.3 | 4.0 |
| 13 | B2_7 | Tyranids · Vanguard Onslaught · reconnaissance | 1971 (1846–2038) | 12 | 75% | +5.0 (29) | 27.4 / 16.5 | 1.9 | 8% / 8% | 5.4 / 4.4 | 2.1 |
| 14 | E8_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1970 (1912–1976) | 60 | 92% | +30.9 (21) | 36.4 / 22.9 | 2.4 | 47% / 2% | 6.2 / 3.1 | 2.9 |
| 15 | E6_4 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1967 (1863–2001) | 20 | 93% | +31.8 (23) | 36.4 / 24.2 | 2.7 | 55% / 0% | 6.3 / 2.9 | 2.9 |
| 16 | E2_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1948 (1891–2069) | 32 | 88% | +25.7 (20) | 36.0 / 24.4 | 2.5 | 41% / 0% | 6.4 / 2.9 | 2.9 |
| 17 | DG4_0 | Death Guard · Mortarion's Hammer · purge the foe | 1923 (1956–2180) | 20 | 90% | +24.6 (21) | 34.6 / 20.8 | 2.5 | 45% / 0% | 7.5 / 1.4 | 3.0 |
| 18 | E6_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1923 (1775–1892) | 20 | 90% | +29.9 (20) | 36.5 / 22.4 | 2.4 | 30% / 0% | 5.8 / 3.4 | 2.8 |
| 19 | E7_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1923 (1812–2038) | 20 | 90% | +26.0 (22) | 34.4 / 25.4 | 2.4 | 50% / 5% | 5.9 / 3.5 | 3.0 |
| 20 | E8_7 | Death Guard · Tallyband Summoners · disruption | 1923 (1888–2024) | 20 | 90% | +23.1 (20) | 28.2 / 24.5 | 2.5 | 40% / 0% | 5.6 / 3.6 | 3.4 |
| 21 | DG0_0 | Death Guard · Champions of Contagion · take and hold | 1923 (1764–1976) | 20 | 90% | +26.6 (17) | 34.1 / 22.1 | 2.2 | 35% / 5% | 6.2 / 3.0 | 3.0 |
| 22 | DG6_2 | Death Guard · Shamblerot Vectorium · disruption | 1923 (1791–2002) | 20 | 90% | +20.6 (19) | 27.5 / 20.4 | 2.4 | 50% / 0% | 7.0 / 2.2 | 2.5 |
| 23 | E3_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1921 (1848–2168) | 32 | 86% | +19.8 (20) | 34.3 / 22.0 | 2.4 | 31% / 6% | 6.0 / 3.6 | 3.4 |
| 24 | E2_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1914 (1821–2291) | 16 | 81% | +16.4 (26) | 34.6 / 20.6 | 2.2 | 25% / 6% | 6.3 / 3.2 | 2.5 |
| 25 | B2_26 | Adeptus Custodes · Might of the Moritoi · take and hold | 1907 (1875–2110) | 12 | 67% | +12.0 (31) | 30.3 / 21.3 | 1.8 | 17% / 0% | 5.9 / 3.9 | 2.7 |

## What wins: feature attribution
Model A (army-level choices) uses 3220 games; model B (army choices plus units, leaders, enhancements, wargear) uses 3220 games with unit data. Ridge λ=1. Features with fewer than 20 games or fewer than 3 different armies are left out (152 in A, 1630 in B). The intervals resample games, not armies, so they are optimistic for features carried by few armies; treat the Armies column as part of the confidence.

Controls (model A): side p +1.4 pts (+0.1 to +2.5); p is Attacker +0.0 pts (-1.5 to +0.8); p went first +11.6 pts (+10.6 to +13.4).

### Factions (model A) (25 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Faction | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Death Guard | +30.6 (+29.5 to +32.6) ★ | 664 | 30 | 66% |
| 2 | Space Marines | +18.6 (+17.6 to +22.3) ★ | 272 | 19 | 61% |
| 3 | Chaos Knights | +15.0 (+12.6 to +18.3) ★ | 439 | 16 | 51% |
| 4 | Orks | +9.5 (+6.4 to +13.8) ★ | 258 | 16 | 53% |
| 5 | Salamanders | +8.7 (+4.1 to +18.1) ★ | 267 | 17 | 52% |
| 6 | Leagues of Votann | +8.1 (-7.7 to +8.9) | 354 | 18 | 56% |
| 7 | Adepta Sororitas | +7.9 (+2.1 to +12.0) ★ | 277 | 16 | 54% |
| 8 | Thousand Sons | +7.9 (+3.7 to +12.1) ★ | 154 | 13 | 52% |
| 9 | Adeptus Mechanicus | +5.9 (+5.3 to +17.5) ★ | 136 | 11 | 54% |
| 10 | Chaos Space Marines | +2.1 (-0.7 to +3.9) | 240 | 9 | 39% |
| 11 | Tyranids | -0.1 (-5.5 to +2.7) | 160 | 13 | 59% |
| 12 | Imperial Knights | -0.7 (-6.9 to +7.2) | 344 | 13 | 45% |
| … | | | | | |
| 14 | Genestealer Cults | -2.8 (-7.4 to +7.4) | 133 | 11 | 51% |
| 15 | Chaos Daemons | -3.3 (-6.8 to +0.2) | 288 | 18 | 38% |
| 16 | Astra Militarum | -3.8 (-5.7 to +5.1) | 160 | 14 | 49% |
| 17 | Necrons | -6.4 (-13.6 to -1.7) ★ | 257 | 19 | 47% |
| 18 | Aeldari | -6.5 (-10.6 to -2.9) ★ | 226 | 17 | 42% |
| 19 | Drukhari | -7.6 (-9.7 to -1.2) ★ | 299 | 22 | 36% |
| 20 | Adeptus Custodes | -7.9 (-16.2 to -5.6) ★ | 244 | 20 | 51% |
| 21 | Emperor's Children | -8.6 (-13.6 to +2.6) | 228 | 20 | 46% |
| 22 | World Eaters | -13.2 (-19.1 to -4.6) ★ | 226 | 20 | 41% |
| 23 | Grey Knights | -16.1 (-20.7 to -3.1) ★ | 72 | 10 | 35% |
| 24 | T'au Empire | -18.2 (-22.2 to -13.2) ★ | 218 | 16 | 31% |
| 25 | Black Templars | -22.3 (-30.0 to -16.9) ★ | 132 | 12 | 31% |

### Detachments (model A) (65 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Detachment | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ordo Xenos Alien Hunters (Imperial Agents) | +28.8 (+22.5 to +36.6) ★ | 126 | 4 | 81% |
| 2 | Might of the Moritoi (Adeptus Custodes) | +25.0 (+23.8 to +34.6) ★ | 46 | 3 | 67% |
| 3 | Unending Swarm (Tyranids) | +23.6 (+18.6 to +35.7) ★ | 58 | 3 | 76% |
| 4 | Vessels of Wrath (World Eaters) | +16.4 (+10.1 to +26.9) ★ | 56 | 5 | 48% |
| 5 | Cryptek Conclave (Necrons) | +15.7 (+9.7 to +23.3) ★ | 116 | 5 | 50% |
| 6 | Virulent Vectorium (Death Guard) | +15.6 (+6.3 to +28.0) ★ | 148 | 4 | 85% |
| 7 | Solar Watch (Adeptus Custodes) | +14.3 (-6.8 to +14.7) | 58 | 4 | 59% |
| 8 | Shamblerot Vectorium (Death Guard) | +13.6 (+9.1 to +24.3) ★ | 60 | 3 | 82% |
| 9 | Brazen Engines (World Eaters) | +11.4 (-7.9 to +24.2) | 40 | 3 | 38% |
| 10 | Vanguard Onslaught (Tyranids) | +10.5 (+1.9 to +24.3) ★ | 52 | 4 | 55% |
| 11 | Mercurial Host (Emperor's Children) | +10.2 (-4.1 to +19.7) | 78 | 6 | 56% |
| 12 | Peerless Bladesmen (Emperor's Children) | +9.9 (-6.2 to +20.0) | 80 | 4 | 41% |
| … | | | | | |
| 54 | Retaliation Cadre (T'au Empire) | -12.3 (-19.6 to -4.8) ★ | 38 | 3 | 34% |
| 55 | Contagion Engines (Death Guard) | -13.1 (-13.5 to -3.3) ★ | 144 | 4 | 48% |
| 56 | Firestorm Assault Force (Space Marines) | -13.3 (-10.5 to +4.4) | 32 | 3 | 47% |
| 57 | Legion of Excess (Chaos Daemons) | -13.5 (-29.7 to -0.1) ★ | 26 | 3 | 29% |
| 58 | Kauyon (T'au Empire) | -13.5 (-20.1 to -4.1) ★ | 64 | 3 | 26% |
| 59 | Warpmeld Pact (Thousand Sons) | -13.6 (-21.7 to +3.7) | 54 | 3 | 44% |
| 60 | Flyboyz (Orks) | -15.2 (-16.1 to -5.1) ★ | 48 | 3 | 27% |
| 61 | Kroot Hunting Pack (T'au Empire) | -18.4 (-29.9 to -1.9) ★ | 50 | 3 | 20% |
| 62 | Cavalcade of Chaos (Chaos Daemons) | -19.3 (-24.6 to -10.0) ★ | 80 | 3 | 30% |
| 63 | Paragons of Putrescence (Death Guard) | -19.7 (-28.0 to -15.1) ★ | 144 | 4 | 40% |
| 64 | Flyblown Host (Death Guard) | -22.1 (-27.1 to -14.8) ★ | 60 | 3 | 56% |
| 65 | Chorus of Condemnation (Adepta Sororitas) | -23.5 (-22.2 to +1.9) | 62 | 3 | 39% |

### Force Dispositions (model A) (5 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Disposition | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | purge the foe | +8.6 (+6.1 to +11.7) ★ | 1101 | 54 | 58% |
| 2 | reconnaissance | +3.5 (+1.2 to +4.7) ★ | 1257 | 88 | 48% |
| 3 | take and hold | +1.2 (+1.4 to +4.2) ★ | 1141 | 89 | 55% |
| 4 | disruption | -3.5 (-7.3 to -2.9) ★ | 912 | 69 | 47% |
| 5 | priority assets | -10.1 (-13.0 to -9.5) ★ | 1367 | 102 | 44% |

### Datasheets (model B, effect per copy) (446 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Unit | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Decimus Kill Team (Space Marines) | +31.3 (+28.8 to +36.3) ★ | 40 | 4 | 77% |
| 2 | Thulia Ghuld (Adeptus Mechanicus) | +29.0 (+22.6 to +35.8) ★ | 36 | 3 | 81% |
| 3 | Lictor (Tyranids) | +25.9 (+16.3 to +32.0) ★ | 48 | 3 | 77% |
| 4 | Wolf Scouts (Space Marines) | +24.4 (+21.3 to +33.7) ★ | 68 | 4 | 70% |
| 5 | Lieutenant (Salamanders) | +24.4 (+5.6 to +27.2) ★ | 38 | 3 | 45% |
| 6 | Venatari with Kinetic Destroyers (Adeptus Custodes) | +22.2 (+11.1 to +34.2) ★ | 42 | 4 | 52% |
| 7 | Allarus Custodians (Adeptus Custodes) | +22.1 (+11.2 to +28.9) ★ | 70 | 4 | 52% |
| 8 | Skorpius Disintegrator (Adeptus Mechanicus) | +21.2 (+16.5 to +24.9) ★ | 56 | 5 | 71% |
| 9 | Incursor Squad (Salamanders) | +20.8 (+8.3 to +28.4) ★ | 160 | 4 | 58% |
| 10 | Desolation Squad (Space Marines) | +19.7 (+8.7 to +20.7) ★ | 20 | 3 | 65% |
| 11 | Fortis Kill Team (Space Marines) | +19.6 (-1.2 to +24.9) | 46 | 3 | 67% |
| 12 | Lord on Juggernaut (World Eaters) | +19.3 (+15.3 to +25.1) ★ | 32 | 5 | 59% |
| 13 | Chaos Lord In Terminator Armour (Chaos Daemons) | +19.0 (+7.0 to +24.1) ★ | 46 | 3 | 60% |
| 14 | Intercessor Squad (Salamanders) | +18.9 (+6.4 to +27.3) ★ | 43 | 6 | 53% |
| 15 | Mortifiers (Adepta Sororitas) | +17.6 (+7.1 to +21.5) ★ | 72 | 5 | 41% |
| … | | | | | |
| 432 | Riptide Battlesuit (T'au Empire) | -16.7 (-22.7 to -9.2) ★ | 46 | 3 | 30% |
| 433 | Cadian Shock Troops (Genestealer Cults) | -16.9 (-19.0 to -6.0) ★ | 50 | 3 | 44% |
| 434 | Big'ed Bossbunka (Orks) | -17.0 (-33.5 to -4.7) ★ | 24 | 5 | 31% |
| 435 | Vigilator Squad (Adeptus Custodes) | -17.4 (-24.7 to -17.5) ★ | 76 | 8 | 48% |
| 436 | Retributor Squad (Adepta Sororitas) | -18.4 (-21.4 to -10.1) ★ | 100 | 6 | 36% |
| 437 | Crusader Squad (Black Templars) | -18.6 (-33.5 to -12.8) ★ | 40 | 4 | 35% |
| 438 | AX-1-0 Tiger Shark (T'au Empire) | -19.6 (-23.1 to -13.5) ★ | 118 | 6 | 27% |
| 439 | Thunderwolf Cavalry (Space Marines) | -19.7 (-32.7 to -1.1) ★ | 60 | 3 | 62% |
| 440 | Fenrisian Wolves (Space Marines) | -20.3 (-21.1 to -5.1) ★ | 76 | 7 | 54% |
| 441 | Shield-Captain in Allarus Terminator Armour (Adeptus Custodes) | -20.7 (-32.1 to -15.6) ★ | 86 | 5 | 54% |
| 442 | Starweaver (Aeldari) | -21.4 (-25.1 to -10.0) ★ | 46 | 5 | 37% |
| 443 | Sporocyst (Tyranids) | -24.8 (-26.3 to -15.4) ★ | 54 | 4 | 31% |
| 444 | Trygon (Tyranids) | -26.5 (-27.0 to -18.5) ★ | 64 | 3 | 41% |
| 445 | Death Korps Of Krieg (Astra Militarum) | -26.9 (-29.2 to -19.2) ★ | 46 | 4 | 38% |
| 446 | Terminator Assault Squad (Black Templars) | -29.2 (-39.4 to -27.3) ★ | 84 | 6 | 23% |

### Leader pairings (model B) (20 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Leader | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ministorum Priest → Sanctifiers | +10.8 (+5.2 to +16.9) ★ | 132 | 3 | 74% |
| 2 | Chaplain in Terminator Armour → Terminator Assault Squad | +8.8 (-2.0 to +18.9) | 34 | 3 | 26% |
| 3 | Lord of Poxes → Plague Marines | +8.7 (+1.5 to +16.0) ★ | 148 | 4 | 90% |
| 4 | Berehk Stornbröw → Cthonian Beserks | +6.7 (+3.5 to +12.0) ★ | 32 | 3 | 66% |
| 5 | Tech-priest Dominus → Skitarii Rangers | +6.4 (-0.2 to +9.8) | 260 | 6 | 46% |
| 6 | Lokhust Lord → Lokhust Destroyers | +5.0 (-7.0 to +8.6) | 24 | 3 | 42% |
| 7 | Skitarii Marshal → Skitarii Rangers | +4.8 (-3.3 to +17.5) | 26 | 3 | 56% |
| 8 | Cultist Firebrand → Accursed Cultists | +4.3 (-3.1 to +8.8) | 65 | 4 | 29% |
| 9 | Technomancer → Canoptek Wraiths | +4.2 (+4.9 to +11.5) ★ | 41 | 3 | 43% |
| 10 | Commissar Yarrick → Cadian Shock Troops | +3.1 (+0.4 to +10.2) ★ | 36 | 3 | 53% |
| 11 | Dark Commune → Cultist Mob | +0.1 (-0.6 to +4.8) | 68 | 3 | 62% |
| 12 | Tech-priest Dominus → Skitarii Vanguard | -0.2 (-7.6 to +6.0) | 210 | 6 | 42% |
| 13 | Cultist Firebrand → Cultist Mob | -0.7 (-7.6 to +14.9) | 124 | 4 | 39% |
| 14 | Chaplain with Jump Pack → Assault Intercessors with Jump Packs | -1.2 (-5.0 to +4.9) | 36 | 3 | 38% |
| 15 | Memnyr Strategist → Ironkin Steeljacks with Heavy Volkanite Disintegrators | -2.3 (-2.6 to +0.2) | 44 | 3 | 58% |
| 16 | Skitarii Marshal → Skitarii Vanguard | -3.1 (-6.9 to +4.1) | 28 | 4 | 50% |
| 17 | Lucius the Eternal → Flawless Blades | -3.5 (-8.3 to +6.3) | 26 | 3 | 58% |
| 18 | Haemonculus → Wracks | -4.6 (-11.2 to +3.7) | 32 | 3 | 38% |
| 19 | Canoness with Jump Pack → Seraphim Squad | -5.8 (-9.4 to -5.5) ★ | 40 | 3 | 40% |
| 20 | Traitor Enforcer → Traitor Guardsmen Squad | -8.0 (-16.2 to -7.2) ★ | 119 | 8 | 34% |

### Enhancements (model B) (8 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Enhancement | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Perfervid Haste (Adepta Sororitas) | +8.3 (+2.1 to +10.4) ★ | 36 | 3 | 53% |
| 2 | Venator Omni-auspex (Salamanders) | +5.1 (-3.7 to +12.1) | 22 | 3 | 50% |
| 3 | Chosen of the Blood God (World Eaters) | +3.0 (-6.1 to +7.7) | 46 | 3 | 47% |
| 4 | Tales of Heroism (Imperial Knights) | +2.5 (-2.0 to +8.3) | 22 | 3 | 45% |
| 5 | Loathsome Dexterity (Emperor's Children) | +0.3 (-4.7 to +8.9) | 60 | 4 | 62% |
| 6 | Rejuvenating Swarm (Death Guard) | -0.3 (-6.5 to -1.0) ★ | 126 | 3 | 38% |
| 7 | Leechbite Plate (Drukhari) | -2.1 (-5.5 to +2.0) | 32 | 3 | 38% |
| 8 | Blessed Plate (Imperial Knights) | -8.7 (-13.5 to +6.2) | 58 | 3 | 41% |

### Wargear options (model B) (192 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Wargear | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Blood Claws: 1 Plasma Pistol | +31.7 (+14.2 to +30.3) ★ | 78 | 3 | 60% |
| 2 | Tyrannofex: 1 rupture cannon | +29.8 (+24.6 to +32.1) ★ | 44 | 3 | 79% |
| 3 | Hydra: 1 heavy flamer | +16.8 (+13.5 to +22.5) ★ | 24 | 3 | 58% |
| 4 | Plague Marines: 1 meltagun | +15.2 (+11.9 to +27.8) ★ | 52 | 3 | 79% |
| 5 | Land Raider: 1 multi-melta | +14.8 (+8.5 to +23.8) ★ | 22 | 3 | 50% |
| 6 | Battle Sisters Squad: 1 Ministorum flamer | +14.4 (+13.4 to +22.3) ★ | 139 | 5 | 61% |
| 7 | Plague Marines: 1 plague belcher | +14.1 (+14.0 to +20.3) ★ | 112 | 6 | 80% |
| 8 | Skorpius Disintegrator: 1 ferrumite cannon | +13.8 (+9.6 to +17.0) ★ | 26 | 3 | 77% |
| 9 | Kasrkin: 1 plasma pistol. | +13.6 (+5.9 to +21.2) ★ | 20 | 4 | 60% |
| 10 | Chaos Rhino: 1 combi-weapon | +13.5 (+9.9 to +20.5) ★ | 146 | 8 | 63% |
| … | | | | | |
| 183 | Khorne Berzerkers: 1 plasma pistol | -10.6 (-22.3 to -6.3) ★ | 118 | 7 | 43% |
| 184 | Sisters of Battle Squad: 1 meltagun | -10.8 (-10.8 to +0.2) | 44 | 5 | 55% |
| 185 | Chaos Terminators: 1 paired accursed weapons | -11.8 (-17.9 to -6.7) ★ | 40 | 3 | 20% |
| 186 | Goremongers: 1 blood harpoon | -12.0 (-17.7 to -8.6) ★ | 42 | 4 | 37% |
| 187 | Heldrake: 1 baleflamer | -12.6 (-19.2 to -6.0) ★ | 50 | 5 | 27% |
| 188 | Blood Claws: 1 Power Weapon | -12.7 (-15.4 to -1.8) ★ | 72 | 3 | 62% |
| 189 | Carnifexes: 1 spine banks | -14.3 (-21.3 to -8.4) ★ | 26 | 3 | 50% |
| 190 | Plague Marines: 1 blight launcher | -15.2 (-25.4 to -10.2) ★ | 104 | 5 | 71% |
| 191 | Venerable Dreadnought: 1 heavy flamer | -15.5 (-19.5 to -9.4) ★ | 28 | 3 | 39% |
| 192 | AX-1-0 Tiger Shark: 2 cyclic ion blasters | -15.8 (-23.2 to -13.5) ★ | 78 | 4 | 28% |

## Unit performance (units incl. attached leaders, 10+ appearances)
Damage = wounds removed by the unit's attacks (mortal wounds from abilities outside an attack are not credited). Survived = still on the table at the end.

### Most damage per 100 pts
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Servitor Battleclade (Adeptus Mechanicus) | 26 | 75 | 24.9 | 15.4 | 1.35 | 54% | 3.9 | 50% |
| Corsair Voidscarred (Drukhari) | 74 | 87 | 20.0 | 3.8 | 1.47 | 46% | 3.3 | 46% |
| Aquila Kill Team (Imperial Agents) | 1726 | 116 | 18.5 | 6.7 | 1.72 | 71% | 3.5 | 83% |
| Ogryn Bodyguard (Astra Militarum) | 12 | 40 | 17.3 | 10.6 | 0.67 | 58% | 3.6 | 58% |
| Gaunt's Ghosts (Astra Militarum) | 14 | 176 | 15.5 | 8.7 | 3.00 | 43% | 2.8 | 64% |
| Brutalis Dreadnought (Space Marines) | 20 | 160 | 15.5 | 3.3 | 1.90 | 75% | 2.8 | 45% |
| Commander Farsight (T'au Empire) | 20 | 70 | 15.2 | 7.4 | 1.15 | 45% | 3.5 | 50% |
| Taurox Prime (Astra Militarum) | 16 | 75 | 14.3 | 2.9 | 0.38 | 88% | 4.0 | 75% |
| Desolation Squad (Space Marines) | 20 | 140 | 14.3 | 4.7 | 1.25 | 40% | 3.2 | 65% |
| Havocs (Chaos Space Marines) | 60 | 135 | 14.2 | 7.4 | 1.38 | 25% | 3.1 | 37% |
| Overlord (Necrons) | 12 | 90 | 14.1 | 6.9 | 1.08 | 25% | 4.1 | 50% |
| Commissar Graves (Astra Militarum) | 12 | 125 | 14.1 | 3.7 | 2.00 | 83% | 4.0 | 58% |
| Defiler (World Eaters) | 14 | 270 | 14.0 | 3.5 | 2.79 | 57% | 3.0 | 57% |
| Thulia Ghuld (Adeptus Mechanicus) | 36 | 180 | 13.5 | 2.6 | 1.36 | 64% | 3.5 | 81% |
| Aquila Kill Team + Watch Captain Artemis (Imperial Agents) | 12 | 185 | 13.3 | 6.6 | 1.50 | 58% | 4.2 | 58% |

### Toughest (least damage taken per 100 pts, most often alive at the end)
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| C'tan Shard of the Void Dragon (Necrons) | 12 | 345 | 5.0 | 0.3 | 1.83 | 100% | - | 50% |
| Wolf Guard Terminators (Space Marines) | 20 | 360 | 7.9 | 1.4 | 2.50 | 100% | - | 85% |
| Terminator Assault Squad (Black Templars) | 50 | 360 | 3.6 | 2.3 | 1.34 | 100% | - | 20% |
| Deathshroud Terminators + Lord of Contagion (Death Guard) | 20 | 410 | 8.2 | 2.4 | 3.05 | 100% | - | 33% |
| Sisters Novitiate Squad + Junith Eruita (Adepta Sororitas) | 12 | 195 | 1.8 | 2.5 | 0.50 | 100% | - | 42% |
| Terminator Assault Squad + Chaplain in Terminator Armour (Black Templars) | 34 | 462 | 3.8 | 2.6 | 1.74 | 100% | - | 26% |
| Custodian Guard Sodality + Shield-Captain (Adeptus Custodes) | 12 | 420 | 5.5 | 2.6 | 1.75 | 100% | - | 42% |
| Tyrant Guard + The Swarmlord (Tyranids) | 12 | 290 | 10.5 | 3.5 | 2.42 | 100% | - | 67% |
| Decimus Kill Team + Techmarine (Space Marines) | 24 | 165 | 10.1 | 3.0 | 1.42 | 96% | 5.0 | 75% |
| Blightlord Terminators + Typhus (Death Guard) | 20 | 205 | 7.3 | 1.3 | 1.50 | 95% | 5.0 | 90% |
| Aquilon Terminators with Solarite Power Gauntlets + Shield-Captain in Allarus Terminator Armour (Adeptus Custodes) | 20 | 485 | 4.8 | 1.9 | 1.85 | 95% | 5.0 | 20% |
| Pink Horrors + Daemonic Herald (Thousand Sons) | 20 | 310 | 4.6 | 2.4 | 1.50 | 95% | 5.0 | 45% |

## Detachments: CP, Stratagems and rules that never show up
Stratagem keys are the engine's internal names. "Never seen" = the rule, Stratagem or enhancement name never appears in the game log in any game with that detachment (a strong hint it is not simulated or the AI never uses it).
| Detachment | Armies x games | CP spent / left per game | Stratagems used (per game) | Never seen in the log |
|---|---|---|---|---|
| Ordo Xenos Alien Hunters (Imperial Agents) | 878 | 6.3 / 3.2 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.2 | Rule: Deathwatch Mission Tactics; Strat: Armour of Contempt; Strat: Adaptive Tactics; Strat: Rapid Tactical Relocation; Strat: Dragonfire Rounds; Strat: Hellfire Rounds; +1 more |
| Bastions of Tyranny (Chaos Knights) | 268 | 6.4 / 3.4 | reroll 4.3, bravery 0.9, explosives 0.6, crush 0.6 | Rule: Annihilate the Unworthy; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder |
| Virulent Vectorium (Death Guard) | 230 | 7.3 / 1.9 | plaguesurge 1.2, overwhelming-generosity 1.0, creeping-blight 1.0, reroll 1.0 | - |
| Mercenary Oathband (Leagues of Votann) | 218 | 5.8 / 3.9 | reroll 4.7, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Ruthless Reinvestment; Strat: Grand Artifice; Strat: Auxiliary Contract; Strat: New Horizons; Strat: Mobile Exploitation; Strat: Optimal Expenditure; +3 more |
| 1st Company Task Force (Salamanders) | 207 | 6.3 / 3.5 | reroll 3.7, explosives 1.6, bravery 0.8, crush 0.1 | Rule: Extremis-level Threat; Strat: Armour of Contempt; Strat: Heroes of the Chapter; Strat: Terrifying Proficiency; Strat: Duty and Honour; Strat: Orbital Teleportarium; +1 more |
| Valourstrike Lance (Imperial Knights) | 206 | 6.1 / 3.6 | reroll 5.0, bravery 0.9, crush 0.5, challenge 0.0 | Rule: Bold Gallantry; Strat: Thunderstomp; Strat: Full Tilt; Strat: Tactical Foil; Strat: Vow of Retribution; Strat: Run Them Through!; +1 more |
| Traitoris Lance (Chaos Knights) | 190 | 6.5 / 3.2 | reroll 4.0, explosives 1.0, bravery 0.9, crush 0.6 | Rule: Paragons of Terror; Strat: Conquerors Without Mercy; Strat: Imperious Advance; Strat: A Long Leash; Strat: Disdain for the Weak; Strat: Storm of Darkness; +2 more |
| Throne-Bonded Outriders + Dominus Foebreakers (Imperial Knights) | 162 | 5.9 / 3.6 | reroll 4.7, bravery 0.9, crush 0.6, challenge 0.1 | Rule: Driven from Their Lairs / Rain of Devastation; Strat: Honoured to Serve; Strat: Neural Lash; Strat: Helm Conditioning; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; +2 more |
| Contagion Engines + Paragons of Putrescence (Death Guard) | 156 | 8.5 / 2.6 | bloodrust-deluge 2.8, territorial-infection 2.2, reroll 2.1, bravery 0.9 | Rule: Warped and Rusted Animus / Hypervirulent Strains; Strat: Soulrot Flux; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Daemonic Incursion (Chaos Daemons) | 156 | 6.3 / 3.3 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.4 | Rule: Warp Rifts; Strat: Daemonic Invulnerability; Strat: The Realm of Chaos; Strat: Draught of Terror; Strat: Denizens of the Warp; Strat: Warp Surge; +1 more |
| Fellhammer Siege-host (Chaos Space Marines) | 148 | 5.4 / 3.7 | reroll 2.8, explosives 1.5, bravery 0.9, crush 0.2 | Rule: Iron Fortitude; Strat: Pitiless Cannonade; Strat: Point-Blank Destruction; Strat: Persistent Assailants; Strat: Brutal Attrition; Strat: Steadfast Determination; +1 more |
| Exhibition of Slaughter (Drukhari) | 146 | 4.8 / 4.2 | reroll 3.0, explosives 0.8, bravery 0.8, crush 0.2 | Rule: Exacting Cruelty; Strat: Acrobatic Display; Strat: Planned Strikes; Strat: Sculpting the Stage; Enh: Periapt of Torments |
| Cryptek Conclave (Necrons) | 116 | 6.9 / 3.7 | reroll 5.8, bravery 0.8, crush 0.4, challenge 0.0 | Strat: Molecular Targeting; Strat: Untapped Power; Strat: Synergistic Empowerment; Strat: Potentiality Syphon; Strat: Microscarab Swarm; Strat: Animus Curse; +2 more |
| Brute Bosses (Orks) | 110 | 6.3 / 3.5 | reroll 5.0, bravery 0.9, crush 0.3, challenge 0.0 | - |
| Brandfast Oathband (Leagues of Votann) | 110 | 5.9 / 3.9 | reroll 5.0, bravery 0.7, crush 0.1, explosives 0.0 | Rule: Mobile Sensor Relays; Strat: Bastion Running; Strat: Inexorable Efficiency; Strat: Vengeance Flare; Strat: Opportunistic Escalation; Strat: Secure Positions; +3 more |
| Penitent Host (Adepta Sororitas) | 102 | 7.3 / 2.6 | reroll 4.1, explosives 2.1, bravery 0.9, crush 0.3 | Rule: Desperate for Redemption; Strat: Passion of the Penitent; Strat: Purity of Suffering; Strat: Lash of Guilt; Strat: Final Redemption; Strat: Boundless Zeal; +2 more |
| Cult of Blood (World Eaters) | 82 | 6.5 / 3.4 | reroll 4.6, bravery 0.9, crush 0.6, explosives 0.4 | Rule: Idols of Khorne; Strat: Bloodthirsty Horde; Strat: Brazen Idol; Strat: Bloody Vengeance; Strat: Drawn to the Slaughter; Strat: In the Shadow of Brass Idols; +4 more |
| Peerless Bladesmen (Emperor's Children) | 80 | 6.9 / 3.1 | reroll 4.7, crush 0.8, bravery 0.8, explosives 0.5 | Rule: Exquisite Swordsmanship; Strat: Incessant Violence; Strat: Cruel Bladesman; Strat: Deft Parry; Strat: Death Ecstasy; Strat: Terrifying Spectacle; +1 more |
| Chaos Cult (Chaos Space Marines) | 80 | 5.6 / 4.1 | reroll 3.7, explosives 0.9, bravery 0.8, crush 0.1 | Rule: Desperate Devotion / KEYWORDS; Strat: Chosen for Glory; Strat: Infernal Sacrifice; Strat: Crazed Focus; Strat: Selfless Demise; Strat: Reckless Haste; +1 more |
| Dominus Foebreakers (Imperial Knights) | 80 | 6.3 / 3.5 | reroll 5.1, bravery 0.8, crush 0.7, challenge 0.0 | Rule: Rain of Devastation; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; Strat: Fire Shocked; Enh: Blessed Plate; Enh: Archeotech Autoloaders |
| Mercurial Host (Emperor's Children) | 80 | 6.8 / 3.5 | reroll 4.6, explosives 1.1, bravery 0.8, crush 0.2 | Rule: Quicksilver Grace; Strat: Capricious Reactions; Strat: Honour the Prince; Strat: Combat Stimms; Strat: Violent Excess; Strat: Dark Vigour; +3 more |
| Tallyband Summoners (Death Guard) | 80 | 6.6 / 3.0 | reroll 4.5, avatars-of-decay 1.1, bravery 0.9, crush 0.5 | Rule: Reverberant Rancidity; Strat: Mireslick; Strat: Fleshy Avalanche; Strat: Persistent Pests; Enh: Entropic Knell |
| Lions of the Emperor (Adeptus Custodes) | 74 | 6.2 / 3.3 | reroll 4.9, bravery 0.8, crush 0.4 | Rule: On Gilded Wings; Strat: Fury of the Emperor; Strat: Unleash the Lions; Strat: Vigil Unending |
| Advanced Acquisition Cadre (T'au Empire) | 72 | 6.5 / 4.0 | reroll 5.1, bravery 0.8, explosives 0.7, crush 0.2 | Rule: Expert Fieldcraft; Strat: Microdrone Support; Strat: Autoreactive Camouflage; Strat: Marker Beacon |
| Bastions of Tyranny + Iconoclast Fiefdom (Chaos Knights) | 66 | 6.3 / 3.0 | reroll 4.0, explosives 0.9, bravery 0.8, crush 0.4 | Rule: Annihilate the Unworthy / Wretched Thralls; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Houndpack Lance (Chaos Knights) | 64 | 6.1 / 3.4 | reroll 4.0, explosives 0.9, bravery 0.9, crush 0.3 | Rule: Marked Prey; Strat: Hungry for Combat; Strat: Vox-Howl; Strat: Animalistic Rage; Strat: Encircling Pack; Strat: Harrying Hounds; +3 more |
| Kauyon (T'au Empire) | 64 | 6.5 / 3.4 | reroll 5.1, bravery 0.9, explosives 0.4, crush 0.2 | Rule: Patient Hunter; Strat: Point-Blank Ambush; Strat: A Tempting Trap; Strat: Wall of Mirrors; Strat: Coordinate to Engage; Strat: Combat Embarkation; +1 more |
| Realspace Raiders (Drukhari) | 62 | 6.3 / 3.5 | reroll 3.6, explosives 1.6, bravery 0.8, crush 0.2 | Rule: Alliance of Agony; Strat: Insensible to Pain; Strat: Instinctive Spite; Strat: Eager for the Kill; Strat: Fighting Shadows; Strat: Dark Harvest; +4 more |
| Warpmeld Pact (Thousand Sons) | 62 | 6.1 / 3.7 | reroll 4.8, bravery 0.8, crush 0.4, explosives 0.1 | Rule: Warpmeld Sacrifice; Strat: Gift of Change; Strat: Deranged Ferocity; Strat: Blessed Transmutations; Strat: Touched by Tzeentch; Strat: Twisted Mirage; +2 more |
| Mortarion's Hammer (Death Guard) | 62 | 7.9 / 1.5 | blighted-land 3.0, drawn-to-despair 1.3, bravery 0.8, font-of-filth 0.3 | Strat: Relentless Grind; Strat: Stinking Mire; Strat: Eyestinger Storm; Enh: Bilemaw Blight; Enh: Shriekworm Familiar |
| Vanguard Onslaught (Tyranids) | 60 | 7.0 / 4.8 | reroll 6.0, crush 1.1, bravery 0.8, counter 0.0 | Rule: Questing Tendrils; Strat: Assassin Beasts; Strat: Surprise Assault; Strat: Unseen Lurkers; Strat: Invisible Hunter; Strat: Seeded Broods; +1 more |
| Champions of Contagion (Death Guard) | 60 | 6.5 / 3.2 | reroll 3.7, blessings-of-filth 1.0, bravery 0.8, explosives 0.6 | Rule: Manifold Maladies; Strat: Malignance Magnified; Strat: Grotesque Fortitude; Strat: Mobile Vector; Strat: Rabid Infusion |
| Contagion Engines (Death Guard) | 60 | 6.7 / 2.8 | reroll 3.0, bloodrust-deluge 1.9, bravery 0.9, explosives 0.5 | Rule: Warped and Rusted Animus; Strat: Soulrot Flux |
| Death Lord's Chosen (Death Guard) | 60 | 7.2 / 2.6 | reroll 2.5, mortarions-teachings 1.3, signal-pox 1.1, blooming-pestilence 0.8 | Strat: Sickening Impact; Enh: Vile Vigour |
| Flyblown Host (Death Guard) | 60 | 6.4 / 3.9 | reroll 5.2, eye-of-the-swarm 1.0, bravery 0.8, crush 0.4 | Rule: Verminous Haze; Strat: Droning Horror |
| Paragons of Putrescence (Death Guard) | 60 | 7.3 / 2.6 | reroll 3.5, territorial-infection 2.5, bravery 0.7, crush 0.4 | Rule: Hypervirulent Strains; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Shamblerot Vectorium (Death Guard) | 60 | 6.7 / 2.5 | reroll 3.7, gnawing-hunger 1.8, shock-and-horror 1.0, bravery 0.8 | Strat: Shambling Wall; Strat: Hidden Amongst the Dead; Strat: Grip of the Walking Pox; Enh: Sorrowsyphon; Enh: Witherbone Pipes |
| Kroot Hunting Pack (T'au Empire) | 58 | 5.3 / 4.5 | reroll 3.9, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Hunter's Instincts / Skirmish Fighters / KEYWORDS; Strat: Join the Hunt; Strat: A Trap Well Laid; Strat: Hidden Hunters; Strat: The Grisly Feast; Strat: Guerrilla Warriors; +3 more |
| Unending Swarm (Tyranids) | 58 | 6.8 / 5.2 | reroll 5.4, bravery 0.8, crush 0.8, challenge 0.1 | Rule: Insurmountable Odds; Strat: Teeming Masses; Strat: Swarming Masses; Strat: Bounding Advance; Strat: Synaptic Goading; Strat: Preservation Imperative; +2 more |
| Changehost of Deceit (Thousand Sons) | 56 | 6.6 / 3.4 | reroll 5.3, bravery 0.8, explosives 0.2, crush 0.1 | Rule: Infernal Pacts; Strat: Sulphurous Veil; Strat: Deceptive Glamour; Strat: Chronosorcerous Bleed; Strat: Ethereal Phantasm; Strat: Fractal Disjunction; +5 more |
| Vessels of Wrath (World Eaters) | 56 | 6.5 / 3.4 | reroll 4.2, bravery 0.8, explosives 0.7, crush 0.6 | Rule: Wrath of Khorne; Strat: Scorn the Witch; Strat: Aspire to Infamy; Strat: Punish the Craven; Enh: Archslaughterer; Enh: Gateways to Glory |
| Imperialis Fleet (Imperial Agents) | 54 | 7.1 / 2.7 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.3 | Rule: At all Costs; Strat: Close-Quarters Barrage; Strat: Masters of the Void; Strat: Selfless Bodyguard; Strat: Violent Acquisition; Strat: Emperor's Will; +2 more |
| Anvil Siege Force (Space Marines) | 52 | 6.3 / 3.6 | reroll 5.3, bravery 0.8, explosives 0.2, crush 0.1 | Strat: Armour of Contempt; Strat: Rigid Discipline; Strat: Not One Backwards Step; Strat: No Threat Too Great; Strat: Battle Drill Recall; Strat: Hail of Vengeance; +1 more |
| Veiled Blade Elimination Force (Imperial Agents) | 48 | 6.8 / 3.0 | reroll 4.8, bravery 0.9, explosives 0.9, crush 0.2 | Rule: Extremis Sanction; Strat: Prime Target; Strat: Hyperstimms; Strat: Ensnaring Trap; Strat: Will‑sapping Salvo; Strat: Orbital Oversight; +2 more |
| Ordo Malleus Daemon Hunters (Imperial Agents) | 48 | 6.6 / 3.2 | reroll 4.5, explosives 1.0, bravery 0.9, crush 0.2 | Rule: Destroy the Daemonic; Strat: Ritual of Warding; Strat: Rites of Exorcism; Strat: Steel Heart; Strat: Psybolt Ammunition; Strat: Truesilver Armour; +2 more |
| Rad-Zone Corps (Adeptus Mechanicus) | 48 | 6.1 / 3.4 | reroll 5.0, bravery 0.8, crush 0.5, explosives 0.2 | Rule: Rad-bombardment; Strat: Aggressor Imperative; Strat: Baleful Halo; Strat: Pre-Calibrated Purge Solution; Strat: Bulwark Imperative; Strat: Extinction Order; +4 more |
| Sanctified Orators + Chorus of Condemnation (Adepta Sororitas) | 46 | 6.8 / 3.1 | reroll 4.6, explosives 1.8, bravery 0.8, crush 0.3 | Rule: Hymns of Battle / Angelic Judgement; Strat: Devastating Reprise; Strat: Harmonised Exorcism; Strat: Inspirational Battle Canticles; Enh: Clarion of Urgency |
| Tools of Torment (Drukhari) | 46 | 6.8 / 2.9 | reroll 4.0, explosives 1.8, bravery 0.8, crush 0.3 | Rule: Darkest Artifice; Strat: Urgent Metamorphosis; Strat: Salting the Wound; Strat: Dividends of Agony |
| Solar Watch (Adeptus Custodes) | 46 | 5.5 / 4.3 | reroll 4.7, bravery 0.7, challenge 0.1, crush 0.1 | Rule: Talon Sortie; Strat: At Spear's Length; Strat: Gravimetric Grenade; Strat: Inexorable; Enh: Sally Forth |
| Headhunter Task Force (Space Marines) | 44 | 6.0 / 3.6 | reroll 5.1, bravery 1.0, crush 0.0 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Corsair Coterie (Aeldari) | 44 | 6.6 / 3.4 | reroll 3.9, explosives 1.1, bravery 0.9, crush 0.7 | Rule: Relentless Raiders / Veterans of the Void; Strat: Pirates' Due; Strat: Vengeful Sorrow; Strat: Lethal Ruse; Strat: Cloak and Shadow; Strat: Into the Breach; +1 more |
| Siege Regiment (Astra Militarum) | 40 | 6.9 / 3.0 | reroll 4.9, explosives 1.0, bravery 0.8, crush 0.3 | Rule: Artillery Support; Strat: Trench Fighters; Strat: Callous Sacrifice; Strat: Over the Top; Strat: Furious Fusillade; Strat: Flare Burst; +1 more |
| Eldritch Raiders (Aeldari) | 38 | 6.0 / 3.8 | reroll 4.9, bravery 1.0, crush 0.4, explosives 0.0 | Rule: Yriel's Own / Veterans of the Void; Strat: No Prey Too Big; Strat: Yriel's Example; Strat: Withdraw and Reinforce; Strat: Raiders' Spoils; Strat: Ruthless Killers; +1 more |
| Retaliation Cadre (T'au Empire) | 38 | 6.0 / 4.0 | reroll 3.9, explosives 1.0, bravery 0.8, crush 0.3 | Rule: Bonded Heroes; Strat: The Arro'kon Protocol; Strat: Fail-Safe Detonator; Strat: The Torchstar Gambit; Strat: The Shortened Blade; Strat: Grav-Inhibitor Field; +2 more |
| Court of the Phoenician (Emperor's Children) | 38 | 6.7 / 3.2 | reroll 4.5, bravery 0.8, explosives 0.7, crush 0.5 | Rule: Sensational Performance / Master of the Pageant; Strat: Close-Quarters Excruciation; Strat: Sinuous Breach; Strat: Prideful Superiority; Strat: Contemptuous Disregard; Strat: Catalytic Stimulus; +2 more |
| Immaterial Interdiction (Grey Knights) | 38 | 6.4 / 3.4 | reroll 4.6, bravery 0.9, explosives 0.6, crush 0.4 | Rule: Echojump; Strat: Blades from the Beyond; Strat: Responsive Displacement; Strat: By Thought Alone |
| Cursed Legion (Necrons) | 38 | 6.4 / 3.5 | reroll 5.5, bravery 0.9, crush 0.4, challenge 0.0 | Strat: Spreading Madness; Strat: Methodical Murder; Strat: Image of Death; Strat: Unnatural Aggression; Strat: Driven to Butchery; Strat: Mortis Protocols |
| Iconoclast Fiefdom (Chaos Knights) | 36 | 6.4 / 3.4 | reroll 4.5, bravery 0.8, crush 0.6, explosives 0.5 | Rule: Wretched Thralls; Strat: Avenge the Masters!; Strat: Dark Sacrifice; Strat: Coursing Thralls |
| Xenocult Masses (Genestealer Cults) | 36 | 7.1 / 2.8 | reroll 4.3, explosives 1.6, bravery 0.8, crush 0.5 | Rule: Hordes of the Faithful; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail |
| Cavalcade of Chaos + Warptide (Chaos Daemons) | 36 | 8.5 / 4.6 | reroll 7.5, bravery 0.8, crush 0.2, counter 0.0 | Rule: Unholy Avalanche / Shudderblink; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Incorporeal Entities; Strat: Daemonic Infestation; +1 more |
| Madcap Meks + Da Big Hunt (Orks) | 36 | 6.8 / 3.2 | reroll 5.7, bravery 0.8, crush 0.1, challenge 0.1 | Rule: Unpredictable Genius / Da Hunt is On; Strat: Vindictive Artillerists; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters |
| Sanctified Orators (Adepta Sororitas) | 36 | 6.6 / 2.9 | reroll 3.9, explosives 2.1, bravery 1.0, crush 0.3 | Rule: Hymns of Battle |
| Brazen Engines (World Eaters) | 36 | 6.3 / 3.0 | reroll 3.9, explosives 0.9, bravery 0.8, crush 0.6 | Rule: Rampaging Terrors; Strat: Apoplectic Clarity; Strat: Goaded to Fury; Strat: Trail of Destruction |
| Explorator Maniple (Adeptus Mechanicus) | 36 | 6.3 / 3.7 | reroll 5.3, bravery 0.7, explosives 0.3, crush 0.2 | Rule: Acquisition At Any Cost; Strat: Priority Reclamation; Strat: Auto-Oracular Retrieval; Strat: Cached Acquisition; Strat: Reactive Safeguard; Strat: Incense Exhausts; +1 more |
| Renegade Warband (Chaos Space Marines) | 34 | 6.8 / 2.9 | reroll 3.3, explosives 2.6, bravery 0.8, crush 0.1 | Rule: Slaves to None / Vendetta / Twisted Doctrine; Strat: Corrupted Munitions; Strat: Vengeful Destruction; Strat: Never Outgunned; Strat: Renegade Claim; Strat: Reavers' Reaction; +2 more |
| Shadow Legion (Chaos Daemons) | 34 | 7.2 / 2.7 | reroll 4.8, explosives 1.3, bravery 0.9, crush 0.1 | Rule: Thralls of the First Prince / First Prince of Chaos; Strat: Encroaching Darkness; Strat: Death Denied; Strat: Shade Path; Strat: Spiteful Demise; Strat: Channelled Wrath; +2 more |
| Might of the Moritoi (Adeptus Custodes) | 34 | 6.1 / 3.6 | reroll 5.2, bravery 0.9 | Rule: Moritoi Ancients; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught |
| Sacred Champions (Adepta Sororitas) | 34 | 7.7 / 3.3 | reroll 5.3, explosives 1.6, bravery 0.9, crush 0.3 | Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Enh: Perfervid Haste |
| Firestorm Assault Force (Space Marines) | 32 | 6.6 / 3.3 | reroll 5.8, bravery 0.8 | Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; Strat: Burning Vengeance; +1 more |
| Champions of Faith (Adepta Sororitas) | 32 | 7.6 / 3.9 | reroll 4.8, explosives 2.1, bravery 0.8, crush 0.3 | Strat: Path of the Righteous; Strat: Bastion of Faith; Strat: To the Heart of Heresy; Strat: Shield of Denial; Strat: Indefatigable Dedication; Strat: Suffer Not the Unfaithful |
| Kabalite Cartel (Drukhari) | 32 | 6.2 / 3.7 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.3 | Rule: Murderous Agenda; Strat: Taken Alive; Strat: Making a Point; Strat: Tailored Toxins; Strat: Enemies Without Number; Strat: Double-Cross; +3 more |
| Kabalite Agonysts + Exhibition of Slaughter (Drukhari) | 30 | 6.6 / 2.9 | reroll 4.5, bravery 1.0, explosives 0.8, crush 0.4 | Rule: Contracted Harvest / Exacting Cruelty; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Strat: Acrobatic Display; Strat: Planned Strikes; +1 more |
| Fulguris Task Force (Space Marines) | 28 | 6.4 / 3.1 | reroll 5.4, bravery 0.9, explosives 0.2, crush 0.1 | Rule: Skystrike; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge |
| Honoured Companions (Adeptus Custodes) | 28 | 6.0 / 4.0 | reroll 5.4, bravery 0.5, challenge 0.0 | Rule: Companion's Watch; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle |
| Terminator Storm Force (Salamanders) | 28 | 7.1 / 2.9 | reroll 3.7, explosives 2.2, bravery 0.8, crush 0.3 | Rule: Death Blow; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction |
| Persecution Prospect (Leagues of Votann) | 28 | 6.3 / 3.6 | reroll 5.4, bravery 0.9 | Rule: Assailed From Every Angle; Strat: Frontier Momentum; Strat: Exposed Flaws; Strat: Ranger Tactics; Strat: Dispersed Formation; Strat: Claimstaker Reflex; +1 more |
| Cabal of Chaos (Chaos Space Marines) | 26 | 6.2 / 3.8 | reroll 4.5, explosives 1.1, bravery 0.8, crush 0.5 | Rule: Empyric Wellspring; Strat: Infernal Vigour; Strat: Fleshy Curse; Strat: Wreathed in Warpflame |
| Synaptic Nexus (Tyranids) | 26 | 7.2 / 2.8 | reroll 5.4, crush 1.0, bravery 0.9 | Rule: Synaptic Imperatives; Strat: Irresistible Will; Strat: Synaptic Channelling; Strat: Reinforced Hive Node; Strat: Imperative Dominance; Strat: Override Instincts; +1 more |
| Hearthfyre Arsenal (Leagues of Votann) | 26 | 7.0 / 2.9 | reroll 6.1, bravery 0.7, explosives 0.2, challenge 0.1 | Rule: Optimal Application; Strat: Wall of Steel; Strat: Unwavering Accuracy; Strat: Cogitated Need; Strat: First Concern; Strat: Preventative Purge; +2 more |
| Legion of Excess (Chaos Daemons) | 26 | 6.7 / 3.3 | reroll 5.0, bravery 0.8, explosives 0.7, crush 0.1 | Rule: Beguiling Aura / Seductive Gambit; Strat: Archagonists; Strat: Overwhelming Excess; Strat: Cavalcade of Blades; Strat: Rapturous Agony; Strat: Phantasmal Longing; +2 more |
| Farseekers + Armoured Trailblazers (Leagues of Votann) | 24 | 6.3 / 3.6 | reroll 5.4, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Eye of the Hunt / Sagitaur Spearhead; Strat: No Shot Wasted; Strat: Economy of Motion; Strat: Scornful Analysis; Strat: Built to Last; Strat: Coordinated Crossfire; +1 more |
| Wreckas (Orks) | 24 | 5.9 / 4.1 | reroll 4.7, bravery 0.8, crush 0.4 | Rule: Wreckin' and Lootin'; Strat: Gun-Crazy Show-Offs; Strat: Grab It; Strat: Drive-by Bustin' |
| Heroes of the Uprising (Genestealer Cults) | 24 | 7.3 / 2.7 | reroll 4.8, explosives 1.8, bravery 0.9, crush 0.3 | Rule: Killer Reputation; Strat: Living Up to Legend; Strat: Surging Broodworship; Strat: Loyal to the End |
| Ironclad Champions + Gravis Linebreaker Force (Black Templars) | 24 | 6.2 / 3.8 | reroll 4.5, explosives 1.2, bravery 0.5, crush 0.0 | Rule: Enduring Vengeance / Walking Fortress; Strat: Adamantine Terror; Strat: Upstoppable Advance; Strat: Mercy Is Weakness; Strat: Armoured Impact; Strat: Annihilating Force; +1 more |
| Armoured Warhost (Aeldari) | 24 | 6.6 / 3.1 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.5 | Rule: Skilled Crews; Strat: Layered Wards; Strat: Vectored Engines; Strat: Soulsight |
| Fist of the God-Emperor (Black Templars) | 24 | 7.0 / 2.9 | reroll 4.7, explosives 1.5, bravery 0.7, challenge 0.1 | Rule: Purge and Sanctify; Strat: Doctrinal Flexibility; Strat: Avowed Destruction; Strat: Angels Defiant |
| Assault Brethren + Terminator Storm Force (Space Marines) | 24 | 5.8 / 4.2 | reroll 4.6, bravery 0.7, crush 0.4, counter 0.0 | Rule: Assault Mastery / Death Blow; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; +1 more |
| Butchers of Khorne (World Eaters) | 24 | 6.1 / 3.4 | reroll 4.6, bravery 0.9, crush 0.6 | Rule: Adamantine Avalanche; Strat: Wrath Beyond Reason; Strat: A Trophy for the Throne; Strat: Focused Ferocity |
| Sacred Champions + Chorus of Condemnation (Adepta Sororitas) | 24 | 5.8 / 3.5 | reroll 2.7, explosives 2.0, bravery 0.8, crush 0.3 | Rule: Holy Quest / Angelic Judgement; Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Strat: Devastating Reprise; Strat: Harmonised Exorcism; +2 more |
| Veterans of the Long War (Chaos Space Marines) | 24 | 6.0 / 3.0 | reroll 3.5, explosives 1.7, bravery 0.8, crush 0.1 | Rule: Focus of Hatred; Strat: Let the Galaxy Burn; Strat: Contemptuous Disregard; Strat: Bringers of Despair; Strat: Endless Ire; Strat: Millennia of Experience; +1 more |
| Hunting Warpack (Chaos Knights) | 24 | 6.3 / 3.1 | reroll 3.5, explosives 1.4, bravery 1.0, crush 0.5 | Rule: Scenting Fear; Strat: Stalking Focus; Strat: Insensate Bloodthirst; Strat: Leash of the Masters |
| Flyboyz (Orks) | 24 | 6.0 / 3.4 | reroll 4.6, bravery 1.0, crush 0.3, counter 0.0 | Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Firestorm Assault Force (Salamanders) | 24 | 6.4 / 3.5 | reroll 3.9, explosives 1.4, bravery 0.9, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Wurrband + Flyboyz (Orks) | 24 | 6.3 / 3.5 | reroll 4.9, bravery 1.0, crush 0.4 | Rule: Powers of da Waaagh! / Skyborne Loons; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Deathwatch Support + Ironstorm Spearhead (Space Marines) | 24 | 6.1 / 3.2 | reroll 5.1, bravery 1.0, challenge 0.0 | Rule: Mission Tactics / Ironstorm Auto-targeters; Strat: Hellfire Rounds; Strat: Kraken Rounds; Strat: Dragonfire Rounds; Strat: Blackstar Extraction; Strat: Might of the Machine Spirit; +2 more |
| Army of Faith (Adepta Sororitas) | 24 | 8.9 / 4.5 | reroll 5.8, explosives 1.7, bravery 0.8, crush 0.6 | Rule: Sacred Rites; Strat: Shield of Faith; Strat: Light of the Emperor; Strat: Divine Guidance; Strat: Faith and Fury; Strat: Angelic Descent; +1 more |
| Flyboyz + Blitz Brigade (Orks) | 24 | 5.8 / 3.8 | reroll 4.3, bravery 1.0, crush 0.5 | Rule: Skyborne Loons / Unstoppable Momentum; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion; Strat: Impending Krunch; Strat: Keep It Runnin'; +1 more |
| Phobos Shadow Force (Salamanders) | 24 | 6.9 / 2.8 | reroll 3.7, explosives 2.3, bravery 1.0, crush 0.0 | Rule: Shadow Masters; Strat: Tactical Withdrawal; Strat: Mortis Snares; Strat: Strike from the Shadows; Enh: Execute and Redeploy; Enh: Venator Omni-auspex |
| Cavalcade of Chaos + Lords of the Warp (Chaos Daemons) | 24 | 6.7 / 3.2 | reroll 5.2, bravery 0.9, explosives 0.6 | Rule: Unholy Avalanche / Loci of Power; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Carnival of Excess; Strat: Call to Murder; +2 more |
| Seer Council (Aeldari) | 24 | 6.3 / 3.5 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.3 | Rule: Strands of Fate; Strat: Fate Inescapable; Strat: Isha's Fury; Strat: Forewarned; Strat: Presentiment of Dread; Strat: Psychic Shield; +2 more |
| Xenocreed Congregation (Genestealer Cults) | 24 | 6.6 / 3.3 | reroll 4.9, bravery 0.7, explosives 0.7, crush 0.3 | Rule: Unquestioning Fanaticism; Strat: Frenzied Devotion; Strat: Vengeance for the Martyr!; Strat: Tireless Fervour; Strat: The Downtrodden Rise; Strat: The Path of Anguish; +3 more |
| Scintillating Legion (Chaos Daemons) | 24 | 6.2 / 3.6 | reroll 5.5, bravery 0.9, explosives 0.8 | Rule: Fates in Flux; Strat: Pyrogenesis; Strat: Fateborne Nightmares; Strat: Impossible Eclipse; Strat: Flickering Reality; Strat: Ficklefire; +1 more |
| Questoris Companions (Imperial Knights) | 24 | 6.8 / 3.2 | reroll 6.1, bravery 0.8, crush 0.4, challenge 0.0 | Rule: Heroes of Legend / Valour's Reward; Strat: Unstoppable Warrior; Strat: Driven by the Past; Strat: Courageous Stand; Strat: Titanic Duel; Strat: Moment of Glory; +3 more |
| Devoted of Ynnead (Aeldari) | 24 | 6.3 / 3.5 | reroll 5.0, bravery 0.8, crush 0.5, explosives 0.0 | Rule: Strength from Death; Strat: Emissaries of Ynnead; Strat: Macabre Resilience; Strat: Soulsight; Strat: Parting the Veil; Strat: Death Answers Death; +2 more |
| Recon Element (Astra Militarum) | 24 | 6.8 / 3.2 | reroll 5.1, explosives 1.0, bravery 0.8, crush 0.1 | Rule: Masters of Camouflage; Strat: Scouting Outriders; Strat: Crack Shots; Strat: Draw Them Out; Strat: Courageous Diversion; Strat: Scramble Field; +2 more |
| Firestorm Assault Force (Black Templars) | 22 | 6.7 / 3.3 | reroll 4.5, explosives 1.5, bravery 0.6, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Cohort Acquisitus (Adeptus Mechanicus) | 22 | 6.7 / 3.3 | reroll 5.5, bravery 1.0, crush 0.5, challenge 0.1 | Rule: Noospheric Recon; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition |
| Guardians of the Throne (Adeptus Custodes) | 22 | 5.8 / 4.1 | reroll 4.6, bravery 0.9, challenge 0.2, crush 0.1 | Rule: Martial Mastery; Strat: Superhuman Focus; Strat: Shield of Honour; Strat: Unlimited Endurance; Strat: Swift As the Eagle; Strat: In Auramite Clad; +2 more |
| Kult of Speed (Orks) | 22 | 6.2 / 3.7 | reroll 5.2, bravery 0.6, crush 0.4 | Rule: Adrenaline Junkies; Strat: Speediest Freeks; Strat: Delicious Eating Squigs; Strat: Dakkastorm |
| Cavalcade of Chaos (Chaos Daemons) | 22 | 7.0 / 2.9 | reroll 6.3, bravery 0.6 | Rule: Unholy Avalanche; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil |
| Needgaârd Oathband (Leagues of Votann) | 22 | 7.2 / 2.8 | reroll 5.6, bravery 1.0, crush 0.4, explosives 0.2 | Rule: Martial Leverage; Strat: Huntr's Mark; Strat: Ancestral Sentence; Strat: Honour of the Hold; Strat: Ordered Retreat; Strat: Reactive Reprisal; +2 more |
| Spearhead-At-Arms (Imperial Knights) | 22 | 6.5 / 3.5 | reroll 5.7, bravery 0.9, crush 0.4 | Rule: Knightly Teachings; Strat: Exemplar's Wisdom; Strat: Thin Their Ranks; Strat: Virtue of Courage; Strat: Let Duty Be Your Shield; Strat: Mantle of the Mentor; +4 more |
| Auric Champions (Adeptus Custodes) | 20 | 5.5 / 4.5 | reroll 4.6, bravery 0.9, crush 0.1 | Rule: Assemblage of Might; Strat: Duty Unto Death; Strat: Gilded Champion; Enh: Shroud of the Hidden Blade |
| Hand of the Dynasty + The Phaeron's Armoury (Necrons) | 20 | 6.5 / 3.5 | reroll 5.5, bravery 0.8, challenge 0.1, crush 0.1 | Rule: Hypermotility Protocols / Empowered Engines; Strat: Dominance Protocols; Strat: Will of the Conqueror; Strat: Nanosaturation; Strat: Particle Pulse; Strat: Cosmic Storm; +1 more |
| Spirit Conclave (Aeldari) | 20 | 6.0 / 3.8 | reroll 4.5, bravery 0.7, explosives 0.6, crush 0.3 | Rule: Shepherds of the Dead; Strat: Seer's Eye; Strat: Crushing Strides; Strat: Wraithbone Armour; Strat: Blades from Beyond; Strat: Soul Bridge; +1 more |
| Covenite Coterie (Drukhari) | 20 | 6.5 / 3.3 | reroll 4.1, explosives 1.4, bravery 1.0, crush 0.1 | Rule: Stitchflesh Abominations; Strat: Connoisseurs of Pain; Strat: Poisoner's Art; Strat: Symphony of Suffering; Strat: Postmortality; Strat: Enfolding Nightmare; +2 more |
| The Phaeron's Armoury (Necrons) | 20 | 6.4 / 3.6 | reroll 5.4, bravery 0.7, crush 0.2, challenge 0.1 | Rule: Empowered Engines; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave |
| Steel Hammer (Astra Militarum) | 20 | 6.5 / 3.3 | reroll 4.8, explosives 1.2, bravery 0.8, crush 0.2 | Rule: Ceaseless Cannonade; Strat: Accuracy Under Pressure; Strat: Engine of Wrath; Strat: Adamantine Behemoth; Strat: Imposing Arrival; Strat: Withering Firepower; +1 more |
| Goretrack Onslaught (World Eaters) | 20 | 5.9 / 3.6 | reroll 4.3, explosives 0.9, crush 0.8, bravery 0.8 | Rule: Rush to the Fray; Strat: Smash Through; Strat: Full-Throttle Assault; Strat: Unrelenting Advance; Strat: Aggressive Disembarkation; Strat: Endless Pursuit of Violence; +1 more |
| Windrider Host (Aeldari) | 20 | 6.1 / 3.8 | reroll 4.7, explosives 1.1, bravery 0.7, crush 0.4 | Rule: Ride the Wind; Strat: Death from on High; Strat: Spiralling Evasion; Strat: Focused Firepower; Strat: Overflight; Strat: Wind of Blades; +1 more |
| Ordo Hereticus Purgation Force (Imperial Agents) | 20 | 6.4 / 3.5 | reroll 4.3, explosives 1.4, bravery 0.7 | Rule: Root out Heresy; Strat: Dispense Justice; Strat: Execution Order; Strat: Line of Fire; Strat: Exact Punishment; Strat: Inviolate Jurisdiction; +1 more |
| Sekhetar Cohort + Ritual of Regeneration (Thousand Sons) | 18 | 6.4 / 3.4 | reroll 4.3, bravery 0.9, explosives 0.8, crush 0.3 | Rule: Ensorcelled Animus / Sorcerous Invigoration; Strat: Ectoplasmic Extrusion; Strat: Arcane Venting; Strat: Warp Fields; Strat: Multitudinous Limbs; Strat: Relentless Rebirth; +1 more |
| Hammer of the Emperor (Astra Militarum) | 18 | 6.1 / 3.6 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.1 | Rule: Iron Tread; Strat: Blazing Advance; Strat: Furious Cannonade; Strat: Final Hour; Strat: Tactical Withdrawal; Strat: Crash Through; +1 more |
| Kabalite Agonysts (Drukhari) | 18 | 6.7 / 3.0 | reroll 4.6, explosives 1.1, bravery 0.9, crush 0.2 | Rule: Contracted Harvest; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Enh: Towering Arrogance |
| Tactical Brethren (Space Marines) | 18 | 5.7 / 4.2 | reroll 4.4, bravery 0.7, explosives 0.5, challenge 0.1 | Rule: Tactical Mastery; Strat: Armour of Contempt; Strat: Domination Fire; Strat: Masterful Tactics |
| Berzerker Warband (World Eaters) | 16 | 5.7 / 4.1 | reroll 4.2, bravery 0.9, crush 0.4, explosives 0.3 | Rule: Relentless Rage; Strat: Frenzied Resilience; Strat: Hack and Slash; Strat: Blood Offering; Strat: Skulls for the Skull Throne!; Strat: Apoplectic Frenzy; +2 more |
| Fulguris Task Force + Gauntlet Task Force (Space Marines) | 16 | 5.3 / 4.7 | reroll 4.4, bravery 0.8, crush 0.1 | Rule: Skystrike / Combined Deployment; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge; Strat: Duty Is Never Done; Strat: Storm and Secure; +1 more |
| Sanctic Spearhead (Grey Knights) | 16 | 6.3 / 3.8 | reroll 5.1, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Mailed Fist; Strat: Abominus-Class Targets; Strat: Truesilver Will; Strat: Redoubled Assault; Strat: Argent Wrath; Strat: Force Wave; +2 more |
| Warptide (Chaos Daemons) | 16 | 6.1 / 3.4 | reroll 4.1, explosives 1.2, bravery 0.8, challenge 0.1 | Rule: Shudderblink; Strat: Incorporeal Entities; Strat: Daemonic Infestation; Strat: Soulseeing |
| Stormlance Task Force (Salamanders) | 16 | 6.6 / 3.3 | reroll 4.1, explosives 1.6, bravery 0.8, crush 0.2 | Rule: Lightning-fast Strike; Strat: Wind-Swift Evasion; Strat: Sudden Onslaught; Strat: Hurtling Targets |
| Hexwarp Thrallband (Thousand Sons) | 14 | 7.4 / 2.5 | reroll 4.9, crush 1.0, bravery 0.9, explosives 0.6 | Rule: Flow of Magic; Strat: Kaleidoscopic Tempest; Strat: Warding Hex; Strat: Through the Veil; Strat: Strands of Time; Strat: Wrath of the Doomed; +1 more |
| Gauntlet Task Force (Salamanders) | 14 | 6.4 / 3.3 | reroll 3.6, explosives 1.8, bravery 0.7, crush 0.2 | Rule: Combined Deployment; Strat: Duty Is Never Done; Strat: Storm and Secure; Strat: Aggressive Disembarkation; Enh: Damocles-class Uplink |
| Plague Legion (Chaos Daemons) | 14 | 6.4 / 3.6 | reroll 4.6, explosives 1.2, bravery 0.9 | Rule: Melancholic Miasma; Strat: Seeping Virulence; Strat: Fever Visions; Strat: Murkshadows; Strat: Plague of Woes; Strat: Rot and Renewal; +1 more |
| Purestrain Broodswarm (Genestealer Cults) | 14 | 6.1 / 3.7 | reroll 4.9, bravery 0.8, explosives 0.5, crush 0.2 | Rule: Enemy Within; Strat: Lurk and Strike; Strat: Inhuman Reactions; Strat: Crawling Horror |
| Blitz Brigade (Orks) | 14 | 7.0 / 2.8 | reroll 5.5, bravery 0.9, crush 0.3 | Strat: Impending Krunch; Strat: Keep It Runnin'; Strat: Readied Brawlers |
| Rapid Evisceration (Emperor's Children) | 14 | 7.8 / 2.8 | reroll 5.9, crush 0.9, bravery 0.9, explosives 0.1 | Rule: Mechanised Murder; Strat: Dynamic Breakthrough; Strat: Outflanking Strike; Strat: Reactive Disembarkation; Strat: Onto the Next; Strat: Ceaseless Onslaught; +3 more |
| Fateful Performance (Aeldari) | 12 | 6.2 / 3.3 | reroll 4.3, bravery 1.0, crush 0.6, explosives 0.3 | Rule: Acrobatic Onslaught; Strat: Exit the Stage; Strat: Deceptive Feint; Strat: Heroes' Fall |
| Brotherhood Strike (Grey Knights) | 12 | 5.8 / 4.2 | reroll 4.6, bravery 1.0, crush 0.3 | Rule: Fury of Titan; Strat: Purgation Pattern; Strat: Shining Veil; Strat: Combat Manifestation; Strat: Duty Unending; Strat: Expeditious Exit; +2 more |
| Renegade Raiders (Chaos Space Marines) | 12 | 7.8 / 2.2 | reroll 4.7, explosives 2.3, bravery 0.8, crush 0.1 | Rule: Raiders and Reavers; Strat: Scour and Seize; Strat: Unfailingly Obdurate; Strat: Ruinous Raid; Strat: Reavers' Haste; Strat: Opportunistic Raiders; +1 more |
| Gladius Task Force (Black Templars) | 12 | 7.0 / 2.7 | reroll 4.3, explosives 1.7, bravery 0.8, crush 0.1 | Rule: Codex Discipline; Strat: Storm of Devastation; Strat: Responsive Tactics; Strat: A Worthy Death; Strat: Armour of Contempt; Strat: Might of Angels; +1 more |
| Blood Legion (Chaos Daemons) | 12 | 6.7 / 2.8 | reroll 4.8, bravery 1.0, explosives 0.9 | Rule: Murdercall / Blood Tainted; Strat: Sheathed in Brass; Strat: Fools' Flight; Strat: Blood Begets Skulls; Strat: Skulls Beget Blood; Strat: Gore‑hungry Onslaught; +1 more |
| Saga of the Beastslayer + Terminator Storm Force (Space Marines) | 12 | 4.8 / 4.9 | reroll 3.8, bravery 1.0 | Rule: Legendary Slayers / Death Blow; Strat: Unbridled Feroicity; Strat: Co-Ordinated Strike; Strat: Impetuosity; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; +2 more |
| Bridgehead Strike (Astra Militarum) | 12 | 6.4 / 3.3 | reroll 4.5, crush 0.8, bravery 0.7, explosives 0.7 | Rule: Fire Zone Purge; Strat: Servo‑designators; Strat: Firing Hot; Strat: On My Position |
| Orbital Assault Force (Space Marines) | 12 | 5.5 / 4.1 | reroll 4.5, bravery 1.0 | Strat: Suppression Strafing; Strat: Tactical Decapitation; Strat: Shock Onslaught; Strat: Auto-sense Coordination; Strat: Blind Screen; Strat: Onward for the Emperor |
| Headhunter Task Force (Black Templars) | 12 | 6.6 / 3.1 | reroll 4.2, explosives 1.7, bravery 0.8 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Tacticus Attack Force (Black Templars) | 12 | 7.5 / 2.3 | reroll 3.6, explosives 2.8, bravery 0.9, crush 0.3 | Rule: Wrath of the Chapter; Strat: Tactical Focus; Strat: Relentless Assault; Strat: Transhuman Swiftness; Enh: Martial Paragon |
| Haloscreed Battle Clade (Adeptus Mechanicus) | 12 | 6.3 / 3.7 | reroll 5.8, bravery 1.0, crush 0.7 | Rule: Noospheric Transference; Strat: Targeting Override; Strat: Eradication Protocols; Strat: Neural Overload; Strat: Aggressive Impulse; Strat: Guided Retreat; +1 more |
| Hearthguard Covenant (Leagues of Votann) | 12 | 6.5 / 3.5 | reroll 5.1, bravery 0.8, explosives 0.5, challenge 0.1 | Rule: Avatars of the Ancestors; Strat: Materialisation Matrices; Strat: Brëkkeknots; Strat: Fury of the Hearth |
| Bridgehead Strike + Designation Force (Astra Militarum) | 12 | 9.1 / 10.2 | reroll 7.8, explosives 1.2, bravery 0.9, crush 0.3 | Rule: Fire Zone Purge / Designated Targets; Strat: Servo‑designators; Strat: Firing Hot; Strat: On My Position; Strat: Triggered Alerts; Strat: Close-Range Detection; +1 more |
| Canoptek Court (Necrons) | 12 | 5.9 / 3.8 | reroll 5.2, bravery 0.7, challenge 0.1 | Strat: Curse of the Cryptek; Strat: Cynosure of Eradication; Strat: Solar Pulse; Strat: Suboptimal Facade; Strat: Countertemporal Shift; Strat: Reactive Subroutines; +1 more |
| Warhost (Aeldari) | 12 | 6.4 / 7.1 | reroll 5.1, explosives 0.7, bravery 0.7 | Rule: Martial Grace; Strat: Blitzing Firepower; Strat: Lightning-Fast Reactions; Strat: Skyborne Sanctuary; Strat: Webway Tunnel; Strat: Feigned Retreat; +1 more |
| Cohort Cybernetica (Adeptus Mechanicus) | 12 | 5.0 / 4.8 | reroll 4.2, bravery 0.8, explosives 0.2 | Rule: Cyber-Psalm Programming; Strat: Motive Imperative; Strat: Auto-Divinatory Targeting; Strat: Benevolence of the Omnissiah; Strat: Machine Spirit Resurgent; Strat: Machine Superiority; +2 more |
| Vanguard Spearhead (Space Marines) | 12 | 6.3 / 3.4 | reroll 5.3, bravery 0.9, crush 0.1 | Strat: A Deadly Prize; Strat: Armour of Contempt; Strat: Surgical Strikes; Strat: Strike from the Shadows; Strat: Calculated Feint; Strat: Guerrilla Tactics |
| Ambush Predators (Tyranids) | 12 | 6.8 / 3.3 | reroll 5.5, bravery 0.8, crush 0.4 | Rule: Mindhunger; Strat: Scanner Gheist; Strat: Hypersensory Adaptations; Strat: Counterpredation |
| Cohort Acquisitus + Cohort Cybernetica (Adeptus Mechanicus) | 12 | 6.9 / 3.1 | reroll 6.2, bravery 0.9, crush 0.8, explosives 0.2 | Rule: Noospheric Recon / Cyber-Psalm Programming; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition; Strat: Motive Imperative; Strat: Auto-Divinatory Targeting; +4 more |
| Might of the Moritoi + Honoured Companions (Adeptus Custodes) | 12 | 5.2 / 4.8 | reroll 4.2, bravery 0.6, crush 0.3, counter 0.1 | Rule: Moritoi Ancients / Companion's Watch; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught; Strat: Avenge the Fallen; Strat: Emperor's Domain; +1 more |
| Emissaries Imperatus + Lions of the Emperor (Adeptus Custodes) | 12 | 5.3 / 4.6 | reroll 4.2, bravery 0.8, challenge 0.1, counter 0.1 | Rule: Heralds of the Throne / On Gilded Wings; Strat: Bearers of His Light; Strat: Slayers of Nightmares; Strat: Selfless Service; Strat: Fury of the Emperor; Strat: Unleash the Lions; +1 more |
| Ironclad Champions + Tactical Brethren (Salamanders) | 12 | 6.6 / 3.2 | reroll 3.6, explosives 1.8, bravery 1.0, crush 0.7 | Rule: Enduring Vengeance / Tactical Mastery; Strat: Adamantine Terror; Strat: Upstoppable Advance; Strat: Mercy Is Weakness; Strat: Armour of Contempt; Strat: Domination Fire; +1 more |
| Brood Brother Auxilia (Genestealer Cults) | 12 | 6.5 / 3.9 | reroll 5.2, bravery 0.8, explosives 0.3, crush 0.3 | Rule: Integrated Tactics / BROOD BROTHERS; Strat: Symbiotic Destruction; Strat: A Dark Network; Strat: In the Shadow of Iron; Strat: Suppress and Overwhelm; Strat: Acceptable Losses; +1 more |
| Assault Brethren + Darkflight Pursuit (Space Marines) | 12 | 5.9 / 3.8 | reroll 5.3, bravery 0.7 | Rule: Assault Mastery / Black-winged Vigilance; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Strat: Wings of Shadow; Strat: Skyborne Surveillance; +1 more |
| Hunting Warpack + Iconoclast Fiefdom (Chaos Knights) | 12 | 6.8 / 3.2 | reroll 4.8, bravery 0.9, crush 0.7, explosives 0.4 | Rule: Scenting Fear / Wretched Thralls; Strat: Stalking Focus; Strat: Insensate Bloodthirst; Strat: Leash of the Masters; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Awakened Dynasty (Necrons) | 12 | 7.5 / 2.5 | reroll 3.3, protocol-of-the-sudden-storm 3.1, bravery 0.5, protocol-of-the-conquering-tyrant 0.4 | Rule: Command Protocols; Strat: Protocol of the Eternal Revenant; Strat: Protocol of the Vengeful Stars; Strat: Protocol of the Undying Legions |
| Honoured Companions + Solar Watch (Adeptus Custodes) | 12 | 6.4 / 3.6 | reroll 5.0, bravery 1.0, crush 0.3, counter 0.1 | Rule: Companion's Watch / Talon Sortie; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle; Strat: At Spear's Length; Strat: Gravimetric Grenade; +1 more |
| The Phaeron's Armoury + Hand of the Dynasty (Necrons) | 12 | 6.4 / 3.6 | reroll 5.3, bravery 0.8, challenge 0.2, crush 0.1 | Rule: Empowered Engines / Hypermotility Protocols; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave; Strat: Dominance Protocols; Strat: Will of the Conqueror; +1 more |
| Helhunt Lance (Chaos Knights) | 12 | 7.2 / 2.5 | reroll 5.0, explosives 0.8, bravery 0.7, crush 0.5 | Rule: Masters of the Pack; Strat: Flush the Quarry; Strat: Merciless Fusillade; Strat: Beasthide Manifestation; Strat: Contemptuous Volleys; Strat: Feral Arrogance; +2 more |
| Crusher Stampede (Tyranids) | 12 | 7.0 / 3.0 | reroll 5.8, bravery 0.9, crush 0.7, challenge 0.1 | Strat: Rampaging Monstrosities; Strat: Savage Roar; Strat: Swarm-Guided Salvoes; Strat: Massive Impact; Strat: Corrosive Viscera; Strat: Untrammelled Ferocity |
| Butchers of Khorne + Brazen Engines (World Eaters) | 12 | 7.2 / 2.8 | reroll 4.9, crush 1.1, bravery 0.8, explosives 0.3 | Rule: Adamantine Avalanche / Rampaging Terrors; Strat: Wrath Beyond Reason; Strat: A Trophy for the Throne; Strat: Focused Ferocity; Strat: Apoplectic Clarity; Strat: Goaded to Fury; +1 more |
| Combined Arms (Astra Militarum) | 12 | 6.0 / 3.4 | reroll 4.8, explosives 1.3, bravery 0.8, challenge 0.2 | Rule: Born Soldiers; Strat: Stalwart Protector; Strat: Coordinated Action; Strat: Fields of Fire; Strat: Inspired Command; Strat: Flexible Command; +2 more |
| Grizzled Company (Astra Militarum) | 12 | 7.7 / 2.2 | reroll 5.8, bravery 0.9, explosives 0.9, crush 0.4 | Rule: Ruthless Discipline; Strat: Additional Armour; Strat: Veteran Sharpshooters; Strat: No Retreat!; Strat: Snap to It; Strat: Purging Fire; +1 more |
| Elegant Brutes + Spectacle of Slaughter (Emperor's Children) | 12 | 8.5 / 2.8 | reroll 4.4, explosives 3.2, bravery 0.9 | Rule: Eager to Kill / Entitled to Victory; Strat: Warp Plunge; Strat: Delight in Agony; Strat: Psychedelic Soulflame; Strat: Honour Is for Fools; Strat: Single-Minded Strike; +2 more |
| Pactbound Zealots (Chaos Space Marines) | 12 | 6.7 / 3.3 | reroll 4.1, explosives 1.4, bravery 0.8, crush 0.3 | Rule: Marks of Chaos; Strat: Profane Zeal; Strat: Skinshift; Strat: Eye of the Gods; Strat: Torpefying Refrain; Strat: Festering Miasma; +1 more |
| Aspect Host (Aeldari) | 12 | 5.9 / 3.5 | reroll 4.0, bravery 0.9, explosives 0.9, crush 0.1 | Rule: Path of the Warrior; Strat: Preternatural Precision; Strat: Warrior Focus; Strat: Doom Inescapable; Strat: To Their Final Breath; Strat: Khaine's Vengeance; +1 more |
| Xenocult Masses + Heroes of the Uprising (Genestealer Cults) | 12 | 6.9 / 2.8 | reroll 5.2, bravery 0.8, crush 0.6, explosives 0.4 | Rule: Hordes of the Faithful / Killer Reputation; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail; Strat: Living Up to Legend; Strat: Surging Broodworship; +1 more |
| Phobos Shadow Force + Librarius Conclave (Space Marines) | 12 | 6.3 / 3.8 | reroll 5.3, bravery 0.9, crush 0.1 | Rule: Shadow Masters / Psychic Disciplines; Strat: Tactical Withdrawal; Strat: Mortis Snares; Strat: Strike from the Shadows |
| Frenzied Host (Emperor's Children) | 12 | 6.2 / 3.5 | reroll 4.2, bravery 0.8, explosives 0.8, crush 0.4 | Rule: Frantic Focus; Strat: Absolute Sensory Overload; Strat: Agonised Cacophony; Strat: Possessive Mania; Enh: Euphoric Crown |
| Spectacle of Spite (Drukhari) | 11 | 6.4 / 3.1 | reroll 4.5, explosives 0.6, bravery 0.6, crush 0.5 | Rule: Combat Drugs; Strat: A Challenge Met; Strat: Acrobatic Display; Strat: Deadly Debut; Strat: Preternatural Agility; Strat: Feigned Weakness; +1 more |
| Final Day (Genestealer Cults) | 11 | 7.0 / 2.8 | reroll 5.3, bravery 0.9, crush 0.5, explosives 0.1 | Rule: Psionic Parasitism; Strat: Divine Imperative; Strat: Avenge the Star Children; Strat: Hyperferocity; Strat: Psi Surge; Strat: Darting Attacks; +1 more |
| Hypercrypt Legion (Necrons) | 10 | 7.3 / 2.7 | reroll 6.1, bravery 1.0, crush 0.2 | Rule: Hyperphasing; Strat: Hyperphasic Recall; Strat: Reanimation Crypts; Strat: Cosmic Precision; Strat: Dimensional Corridor; Strat: Entropic Damping; +2 more |
| Da Big Hunt (Orks) | 10 | 5.5 / 4.1 | reroll 4.8, bravery 0.7 | Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Enh: It Came from da Drops |
| Vanguard Spearhead (Black Templars) | 8 | 6.6 / 3.3 | reroll 5.3, bravery 0.8, explosives 0.4, crush 0.3 | Rule: Shadow Masters; Strat: A Deadly Prize; Strat: Armour of Contempt; Strat: Surgical Strikes; Strat: Strike from the Shadows; Strat: Calculated Feint; +2 more |
| Hallowed Martyrs (Adepta Sororitas) | 8 | 5.9 / 4.1 | reroll 4.1, explosives 1.1, bravery 0.8, crush 0.5 | Strat: Righteous Vengeance; Strat: Divine Intervention; Strat: Sanctified Immolation; Strat: Suffering and Sacrifice; Strat: Praise the Fallen |
| Dêlve Assault Shift (Leagues of Votann) | 8 | 6.9 / 3.1 | reroll 5.5, bravery 1.0, explosives 0.4, crush 0.1 | Rule: Fury From The Dêlve; Strat: Cyberstimm Infusion; Strat: Weavewërke Buttress; Strat: Tectonic Fracture; Strat: Unstoppable Force; Strat: Hidden Accessways; +2 more |
| Obeisance Phalanx (Necrons) | 8 | 6.0 / 3.8 | reroll 5.1, bravery 0.8, crush 0.1 | Strat: Nanoassembly Protocols; Strat: Suffer No Rival; Strat: Enslaved Artifice; Strat: Sentinels of Eternity; Strat: Your Time Is Nigh; Strat: Territorial Obsession |
| Mechanised Assault (Astra Militarum) | 8 | 5.9 / 4.1 | reroll 4.6, explosives 1.3, bravery 0.8 | Rule: Armoured Fist; Strat: Clear and Secure; Strat: Swift Interception; Strat: Hasty Extraction; Strat: Rapid Dispersal; Strat: Move Out; +1 more |
| Terminator Storm Force + Phobos Shock Force (Salamanders) | 8 | 6.0 / 3.9 | reroll 4.3, bravery 1.0, crush 0.4, explosives 0.3 | Rule: Death Blow / Vanguard Ambushers; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction; Strat: Strike from the Shadows; Strat: Transhuman Reactions; +3 more |
| Starshatter Arsenal (Necrons) | 8 | 6.9 / 3.8 | reroll 6.0, bravery 0.9 | Strat: Unyielding Forms; Strat: Merciless Reclamation; Strat: Dimensional Tunnel; Strat: Chronoshift; Strat: Reactive Reposition; Strat: Endless Servitude; +2 more |
| Taktikal Brigade (Orks) | 8 | 5.0 / 4.9 | reroll 3.8, bravery 0.8, crush 0.5 | Rule: Suspiciously Well Organised; Strat: While Their Backs Are Turned; Strat: Mind Mostly on the Mission; Strat: Dubious Restraint; Enh: Kill Kommanda |
| Da Big Hunt + Wreckas (Orks) | 8 | 6.9 / 3.1 | reroll 5.1, bravery 0.9, crush 0.9 | Rule: Da Hunt is On / Wreckin' and Lootin'; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Strat: Gun-Crazy Show-Offs; Strat: Grab It; +1 more |
| Hallowed Conclave (Grey Knights) | 8 | 6.5 / 3.5 | reroll 3.8, explosives 1.8, bravery 0.9, crush 0.1 | Rule: Duty Before All; Strat: Giants of the Battlefield; Strat: Point-Blank Purgation; Strat: Unending Fidelity; Strat: Grind Them Underfoot; Strat: Precognitive Strategies; +1 more |
| Assault Brethren (Black Templars) | 8 | 6.3 / 3.8 | reroll 4.6, explosives 0.9, bravery 0.6, challenge 0.1 | Rule: Assault Mastery; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Enh: Imperium's Sword |
| Data-Psalm Conclave (Adeptus Mechanicus) | 8 | 6.1 / 3.9 | reroll 5.8, bravery 0.9 | Rule: Benedictions Of The Omnissiah; Strat: Chant of the Remorseless Fist; Strat: Luminescent Blessing; Strat: Incantation of the Iron Soul; Strat: Verse of Vengeance; Strat: Tribute of Emphatic Veneration; +2 more |
| Lords of Dread (Chaos Knights) | 7 | 6.9 / 3.1 | reroll 3.7, explosives 1.7, bravery 1.0, crush 0.4 | Rule: Tyrannical Court; Strat: Crushed Like Vermin; Strat: Trophy Hunter; Strat: Titanic Duel; Strat: Runes of Disdain; Strat: Spiteful Demise; +2 more |
| Auxiliary Cadre (T'au Empire) | 6 | 6.3 / 3.7 | reroll 4.8, bravery 0.8, explosives 0.7, crush 0.2 | Rule: Integrated Command Structure |

## Matchups by faction (row's win rate vs column; cells with fewer than 4 games show ·)
| | IA | DG | CK | IK | LoV | D | CD | S | CSM | AS | O | SM |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Imperial Agents** |  | 72% | 73% | 90% | 69% | 95% | 90% | 70% | 85% | 75% | 83% | 43% |
| **Death Guard** | 28% |  | 66% | 72% | 56% | 82% | 77% | 66% | 80% | 90% | 75% | 100% |
| **Chaos Knights** | 27% | 34% |  | 67% | 57% | 69% | 80% | 26% | 55% | 50% | 47% | 63% |
| **Imperial Knights** | 10% | 28% | 33% |  | 42% | 58% | · | 25% | 50% | 54% | 53% | 35% |
| **Leagues of Votann** | 31% | 44% | 43% | 58% |  | 77% | 58% | 46% | 86% | 29% | 41% | 55% |
| **Drukhari** | 5% | 18% | 31% | 42% | 23% |  | 58% | 50% | 50% | 0% | 63% | 0% |
| **Chaos Daemons** | 10% | 23% | 20% | · | 42% | 42% |  | · | 13% | 35% | 13% | 0% |
| **Salamanders** | 30% | 34% | 74% | 75% | 54% | 50% | · |  | 50% | 61% | 75% | 21% |
| **Chaos Space Marines** | 15% | 20% | 45% | 50% | 14% | 50% | 88% | 50% |  | 50% | 25% | 44% |
| **Adepta Sororitas** | 25% | 10% | 50% | 46% | 71% | 100% | 65% | 39% | 50% |  | 50% | 17% |
| **Orks** | 17% | 25% | 53% | 47% | 59% | 38% | 88% | 25% | 75% | 50% |  | 38% |
| **Space Marines** | 57% | 0% | 38% | 65% | 45% | 100% | 100% | 79% | 56% | 83% | 63% |  |

Key: IA = Imperial Agents, DG = Death Guard, CK = Chaos Knights, IK = Imperial Knights, LoV = Leagues of Votann, D = Drukhari, CD = Chaos Daemons, S = Salamanders, CSM = Chaos Space Marines, AS = Adepta Sororitas, O = Orks, SM = Space Marines.

## Results by situation (first army's win rate; 50% means no bias)
- First army as: defender 46% (2139), attacker 46% (2057)
- First army went first: no 41% (3129), yes 60% (1067)
- Layout: layout-B 45% (1436), layout-A 46% (1384), layout-C 48% (1376)
- Win rate by the army's own Primary Mission: Consecrate 85% (490), Purge and Secure 72% (284), Search and Scour 69% (387), Unstoppable Force 64% (485), Determined Acquisition 62% (202), Destroyer's Wrath 59% (354), Surveil the Foe 58% (244), Punishment 56% (294), Inescapable Dominion 55% (318), Locate and Deny 53% (250), Battlefield Dominance 50% (276), Gather Intel 50% (272), Sabotage 50% (500), Meatgrinder 50% (588), Outmanoeuvre 50% (140), Extract Relic 47% (250), Secure Asset 45% (318), Delaying Action 44% (294), Smoke and Mirrors 42% (244), Vital Link 41% (354), Death Trap 38% (202), Immovable Object 36% (485), Vanguard Operation 31% (387), Reconnaissance Sweep 28% (284), Triangulation 15% (490)

## Health checks
- Errors / timeouts: 18 of 5142 games (0%), 12 of them finished when re-played after a harness fix: async: TypeError: Cannot read properties of null (reading 'flat') / async: ReferenceError: d3 is not defined.
- Games where a side scored 0 VP: 29 (1%).
- Armies at 0% or 100% over 10+ games: V0 0% of 24 (World Eaters, Butchers of Khorne).
- Tabling: 21% of games ended with a side wiped out.
