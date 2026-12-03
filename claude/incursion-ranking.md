# Incursion self-play ranking

Source: `run2`, tags league, batch, probe, gauntlet, validate. 4741 games between different armies, 4724 finished (17 errors or timeouts, 0%). 501 armies (45 flagged lists and their games left out). Bootstrap: 60 resamples, intervals are 90%.

## Army ratings (Bradley-Terry, Elo scale)
| # | Army | Faction · Detachment · Disposition | Elo (90% CI) | Games | Win | VP margin (SD) | Pri / Sec VP | Obj held / turn | Tabled them / us | CP spent / left | Decided by round |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | B3_0 | Tyranids · Vanguard Onslaught · reconnaissance | 2207 (2026–2640) | 12 | 83% | +15.5 (23) | 30.5 / 21.9 | 2.5 | 25% / 0% | 6.8 / 3.1 | 3.5 |
| 2 | B2_52 | Adeptus Mechanicus · Rad-Zone Corps · take and hold | 2164 (2084–2244) | 12 | 92% | +33.2 (22) | 35.3 / 22.9 | 2.2 | 17% / 0% | 6.5 / 3.2 | 2.4 |
| 3 | B3_58 | Tyranids · Crusher Stampede · purge the foe | 2161 (2007–2263) | 12 | 83% | +21.7 (24) | 35.5 / 21.6 | 2.0 | 0% / 8% | 7.0 / 3.0 | 2.7 |
| 4 | B4_56 | Salamanders · Devastator Brethren · purge the foe | 2098 (1957–2389) | 12 | 88% | +13.1 (13) | 34.7 / 23.4 | 2.3 | 17% / 0% | 5.7 / 4.3 | 3.1 |
| 5 | B3_42 | Adepta Sororitas · Sacred Champions · take and hold | 2091 (2061–2418) | 12 | 92% | +21.9 (23) | 38.8 / 26.4 | 2.4 | 17% / 0% | 7.0 / 3.0 | 3.4 |
| 6 | L15 | Death Guard · Virulent Vectorium · take and hold | 2083 (2003–2158) | 110 | 92% | +29.0 (22) | 36.8 / 22.3 | 2.4 | 46% / 2% | 7.5 / 1.7 | 2.8 |
| 7 | E5_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2027 (2003–2206) | 60 | 94% | +31.5 (22) | 38.1 / 25.6 | 2.5 | 27% / 3% | 6.4 / 3.2 | 2.8 |
| 8 | E7_7 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2027 (1981–2128) | 60 | 94% | +29.9 (20) | 35.8 / 24.5 | 2.6 | 33% / 2% | 6.1 / 3.3 | 2.7 |
| 9 | E5_3 | Death Guard · Virulent Vectorium · take and hold | 2015 (2008–2212) | 20 | 95% | +30.9 (17) | 34.4 / 18.9 | 2.5 | 75% / 0% | 7.3 / 1.4 | 2.1 |
| 10 | E7_2 | Death Guard · Virulent Vectorium · take and hold | 2015 (1832–2201) | 20 | 95% | +32.5 (17) | 33.9 / 20.1 | 2.5 | 65% / 0% | 7.0 / 1.5 | 2.5 |
| 11 | V11 | Space Marines (Deathwatch) · Deathwatch Support + Ironstorm Spearhead · disruption | 2010 (2028–2173) | 24 | 73% | +14.3 (27) | 25.8 / 21.3 | 2.0 | 33% / 0% | 6.1 / 3.2 | 2.6 |
| 12 | E1_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1998 (1855–2107) | 72 | 92% | +30.5 (22) | 36.4 / 23.6 | 2.5 | 40% / 3% | 5.9 / 3.3 | 2.4 |
| 13 | B3_18 | Chaos Space Marines · Pactbound Zealots · disruption | 1997 (1940–2051) | 12 | 83% | +11.7 (12) | 27.4 / 17.7 | 1.9 | 17% / 0% | 6.7 / 3.3 | 4.0 |
| 14 | B4_10 | Adeptus Mechanicus · Cohort Acquisitus + Cohort Cybernetica · take and hold | 1995 (1836–2070) | 12 | 88% | +16.3 (18) | 36.2 / 22.4 | 2.3 | 0% / 0% | 5.9 / 4.1 | 3.5 |
| 15 | B2_7 | Tyranids · Vanguard Onslaught · reconnaissance | 1970 (1818–2481) | 12 | 75% | +5.0 (29) | 27.4 / 16.5 | 1.9 | 8% / 8% | 5.4 / 4.4 | 2.1 |
| 16 | E6_4 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1959 (1873–2044) | 20 | 93% | +31.8 (23) | 36.4 / 24.2 | 2.7 | 55% / 0% | 6.3 / 2.9 | 2.9 |
| 17 | E8_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1959 (1996–2165) | 60 | 92% | +30.9 (21) | 36.4 / 22.9 | 2.4 | 47% / 2% | 6.2 / 3.1 | 2.9 |
| 18 | B4_27 | Leagues of Votann · Brandfast Oathband · take and hold | 1946 (1900–2181) | 12 | 83% | +15.7 (17) | 35.9 / 20.9 | 2.1 | 17% / 8% | 6.8 / 2.7 | 3.6 |
| 19 | B4_40 | Death Guard · Contagion Engines · reconnaissance | 1944 (1935–2136) | 12 | 75% | +16.6 (21) | 30.6 / 25.5 | 2.5 | 0% / 0% | 6.3 / 4.2 | 2.7 |
| 20 | E2_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1940 (1901–2037) | 32 | 88% | +25.7 (20) | 36.0 / 24.4 | 2.5 | 41% / 0% | 6.4 / 2.9 | 2.9 |
| 21 | B2_59 | Leagues of Votann · Brandfast Oathband · take and hold | 1930 (1913–2046) | 24 | 71% | +17.7 (33) | 32.9 / 23.5 | 2.1 | 4% / 4% | 6.3 / 3.6 | 3.0 |
| 22 | B2_26 | Adeptus Custodes · Might of the Moritoi · take and hold | 1918 (1769–1894) | 12 | 67% | +12.0 (31) | 30.3 / 21.3 | 1.8 | 17% / 0% | 5.9 / 3.9 | 2.7 |
| 23 | E6_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1915 (1909–2243) | 20 | 90% | +29.9 (20) | 36.5 / 22.4 | 2.4 | 30% / 0% | 5.8 / 3.4 | 2.8 |
| 24 | E7_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1915 (1790–2087) | 20 | 90% | +26.0 (22) | 34.4 / 25.4 | 2.4 | 50% / 5% | 5.9 / 3.5 | 3.0 |
| 25 | E8_7 | Death Guard · Tallyband Summoners · disruption | 1915 (1802–1972) | 20 | 90% | +23.1 (20) | 28.2 / 24.5 | 2.5 | 40% / 0% | 5.6 / 3.6 | 3.4 |

## What wins: feature attribution
Model A (army-level choices) uses 3748 games; model B (army choices plus units, leaders, enhancements, wargear) uses 3748 games with unit data. Ridge λ=1. Features with fewer than 20 games or fewer than 3 different armies are left out (157 in A, 1681 in B). The intervals resample games, not armies, so they are optimistic for features carried by few armies; treat the Armies column as part of the confidence.

Controls (model A): side p +2.2 pts (-0.4 to +2.1); p is Attacker +0.3 pts (-1.0 to +1.8); p went first +12.0 pts (+9.7 to +12.7).

### Factions (model A) (25 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Faction | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Death Guard | +30.2 (+26.3 to +32.9) ★ | 676 | 31 | 66% |
| 2 | Space Marines | +16.8 (+12.9 to +20.3) ★ | 356 | 20 | 63% |
| 3 | Chaos Knights | +15.6 (+10.0 to +19.2) ★ | 463 | 16 | 51% |
| 4 | Thousand Sons | +11.9 (+7.5 to +17.7) ★ | 178 | 15 | 53% |
| 5 | Orks | +9.0 (+6.2 to +14.2) ★ | 294 | 19 | 52% |
| 6 | Leagues of Votann | +8.0 (+3.0 to +9.8) ★ | 426 | 23 | 57% |
| 7 | Salamanders | +7.6 (+4.9 to +10.1) ★ | 329 | 20 | 52% |
| 8 | Tyranids | +7.0 (+5.7 to +16.2) ★ | 204 | 16 | 58% |
| 9 | Adeptus Mechanicus | +4.5 (-1.0 to +11.9) | 184 | 14 | 55% |
| 10 | Imperial Agents | +1.3 (-0.7 to +11.7) | 216 | 12 | 67% |
| 11 | Chaos Space Marines | -0.0 (-0.8 to +6.7) | 276 | 12 | 41% |
| 12 | Astra Militarum | -0.9 (-3.0 to +4.8) | 232 | 16 | 51% |
| … | | | | | |
| 14 | Imperial Knights | -2.1 (-11.5 to +1.4) | 368 | 15 | 44% |
| 15 | Adeptus Custodes | -3.9 (-16.8 to +1.3) | 314 | 23 | 50% |
| 16 | Chaos Daemons | -5.7 (-13.3 to -3.9) ★ | 312 | 20 | 37% |
| 17 | Genestealer Cults | -6.6 (-5.4 to +0.8) | 209 | 17 | 47% |
| 18 | Grey Knights | -6.7 (-11.8 to -3.0) ★ | 108 | 12 | 41% |
| 19 | Drukhari | -6.9 (-11.2 to -0.4) ★ | 367 | 27 | 37% |
| 20 | Aeldari | -9.0 (-12.7 to -2.0) ★ | 262 | 19 | 41% |
| 21 | Necrons | -9.7 (-17.3 to -4.2) ★ | 281 | 20 | 47% |
| 22 | Emperor's Children | -12.7 (-19.9 to -7.1) ★ | 240 | 21 | 46% |
| 23 | World Eaters | -14.7 (-16.8 to -9.2) ★ | 238 | 20 | 41% |
| 24 | T'au Empire | -17.7 (-25.0 to -15.0) ★ | 254 | 19 | 31% |
| 25 | Black Templars | -19.0 (-23.7 to -18.0) ★ | 180 | 16 | 34% |

### Detachments (model A) (76 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Detachment | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ordo Xenos Alien Hunters (Imperial Agents) | +26.8 (+16.5 to +34.9) ★ | 126 | 4 | 81% |
| 2 | Might of the Moritoi (Adeptus Custodes) | +21.6 (+10.5 to +31.1) ★ | 46 | 3 | 67% |
| 3 | Cryptek Conclave (Necrons) | +18.4 (+11.5 to +31.3) ★ | 128 | 5 | 51% |
| 4 | Unending Swarm (Tyranids) | +17.5 (+18.6 to +29.0) ★ | 80 | 4 | 74% |
| 5 | Vessels of Wrath (World Eaters) | +17.0 (+10.2 to +22.9) ★ | 56 | 5 | 48% |
| 6 | Mercurial Host (Emperor's Children) | +16.8 (+10.2 to +24.3) ★ | 78 | 6 | 56% |
| 7 | Firestorm Assault Force (Space Marines) | +14.8 (+4.8 to +18.8) ★ | 80 | 3 | 69% |
| 8 | Virulent Vectorium (Death Guard) | +14.5 (+14.7 to +25.3) ★ | 148 | 4 | 85% |
| 9 | Sanctified Orators (Adepta Sororitas) | +13.7 (+10.2 to +23.0) ★ | 74 | 4 | 48% |
| 10 | Peerless Bladesmen (Emperor's Children) | +13.3 (+5.6 to +17.0) ★ | 80 | 4 | 41% |
| 11 | Sacred Champions (Adepta Sororitas) | +13.3 (+9.1 to +29.2) ★ | 62 | 6 | 55% |
| 12 | Shamblerot Vectorium (Death Guard) | +11.8 (+3.9 to +20.4) ★ | 60 | 3 | 82% |
| … | | | | | |
| 65 | Flyboyz (Orks) | -13.1 (-21.9 to +3.9) | 48 | 3 | 27% |
| 66 | Tallyband Summoners (Death Guard) | -14.0 (-22.6 to -4.6) ★ | 60 | 3 | 60% |
| 67 | Dread Mob (Orks) | -17.4 (-24.7 to -10.8) ★ | 26 | 3 | 42% |
| 68 | Retaliation Cadre (T'au Empire) | -17.9 (-30.9 to -13.4) ★ | 50 | 4 | 26% |
| 69 | Warpmeld Pact (Thousand Sons) | -18.3 (-28.1 to -13.0) ★ | 54 | 3 | 44% |
| 70 | Shadow Legion (Chaos Daemons) | -19.0 (-29.0 to -13.0) ★ | 46 | 3 | 37% |
| 71 | Flyblown Host (Death Guard) | -19.8 (-29.6 to -16.0) ★ | 60 | 3 | 56% |
| 72 | Cavalcade of Chaos (Chaos Daemons) | -20.2 (-25.5 to -14.3) ★ | 80 | 3 | 30% |
| 73 | Kroot Hunting Pack (T'au Empire) | -20.2 (-27.4 to -11.0) ★ | 50 | 3 | 20% |
| 74 | Paragons of Putrescence (Death Guard) | -20.6 (-25.1 to -16.8) ★ | 144 | 4 | 40% |
| 75 | Chorus of Condemnation (Adepta Sororitas) | -20.6 (-28.5 to -17.0) ★ | 62 | 3 | 39% |
| 76 | Synaptic Nexus (Tyranids) | -23.6 (-34.4 to -2.1) ★ | 38 | 3 | 26% |

### Force Dispositions (model A) (5 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Disposition | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | purge the foe | +8.0 (+6.7 to +9.2) ★ | 1305 | 69 | 56% |
| 2 | take and hold | +2.4 (-0.4 to +3.0) | 1373 | 106 | 55% |
| 3 | reconnaissance | -0.1 (-0.2 to +2.3) | 1469 | 102 | 47% |
| 4 | disruption | -1.9 (-4.7 to -1.5) ★ | 1038 | 77 | 46% |
| 5 | priority assets | -9.7 (-11.4 to -6.3) ★ | 1553 | 108 | 45% |

### Datasheets (model B, effect per copy) (523 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Unit | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Desolation Squad (Space Marines) | +38.2 (+35.7 to +40.9) ★ | 68 | 3 | 78% |
| 2 | Aggressor Squad (Space Marines) | +29.2 (+11.3 to +30.8) ★ | 40 | 3 | 76% |
| 3 | Lieutenant (Salamanders) | +24.7 (+20.1 to +32.4) ★ | 66 | 4 | 54% |
| 4 | Mawloc (Tyranids) | +24.3 (+19.1 to +28.9) ★ | 26 | 3 | 81% |
| 5 | Allarus Custodians (Adeptus Custodes) | +24.2 (+23.8 to +32.8) ★ | 70 | 4 | 52% |
| 6 | Wolf Scouts (Space Marines) | +23.6 (+13.3 to +29.8) ★ | 68 | 4 | 70% |
| 7 | Thulia Ghuld (Adeptus Mechanicus) | +22.7 (+20.6 to +27.4) ★ | 36 | 3 | 81% |
| 8 | Lictor (Tyranids) | +22.5 (+16.4 to +28.5) ★ | 48 | 3 | 77% |
| 9 | Kataphron Breachers (Adeptus Mechanicus) | +22.4 (+20.1 to +30.1) ★ | 26 | 3 | 90% |
| 10 | Venatari with Kinetic Destroyers (Adeptus Custodes) | +21.3 (+10.2 to +20.9) ★ | 42 | 4 | 52% |
| 11 | Invader ATV (Salamanders) | +20.0 (+8.8 to +23.9) ★ | 40 | 4 | 65% |
| 12 | Kroot Farstalkers (T'au Empire) | +19.5 (+12.3 to +26.8) ★ | 82 | 6 | 38% |
| 13 | Chaos Rhino (Chaos Space Marines) | +18.3 (+10.7 to +29.4) ★ | 62 | 3 | 56% |
| 14 | Gargoyles (Tyranids) | +18.3 (+12.9 to +24.0) ★ | 26 | 3 | 67% |
| 15 | Onager Dunecrawler (Adeptus Mechanicus) | +17.9 (+16.3 to +22.8) ★ | 56 | 4 | 71% |
| … | | | | | |
| 509 | Coronus Grav-Carrier (Adeptus Custodes) | -16.7 (-25.2 to -14.2) ★ | 58 | 5 | 50% |
| 510 | Dreadnought (Salamanders) | -17.8 (-28.1 to -6.4) ★ | 41 | 3 | 34% |
| 511 | Suppressor Squad (Salamanders) | -17.9 (-24.6 to -5.5) ★ | 46 | 3 | 41% |
| 512 | Big'ed Bossbunka (Orks) | -18.2 (-33.3 to -10.0) ★ | 24 | 5 | 31% |
| 513 | Shield-Captain in Allarus Terminator Armour (Adeptus Custodes) | -18.7 (-21.0 to -5.6) ★ | 132 | 6 | 52% |
| 514 | Sporocyst (Tyranids) | -19.2 (-20.2 to -9.5) ★ | 66 | 5 | 36% |
| 515 | Starweaver (Aeldari) | -20.4 (-25.2 to -14.6) ★ | 58 | 6 | 36% |
| 516 | Drop Pod (Space Marines) | -20.4 (-29.6 to -8.8) ★ | 26 | 3 | 65% |
| 517 | Daemonettes (Chaos Daemons) | -20.5 (-23.5 to -6.0) ★ | 20 | 4 | 30% |
| 518 | Crusader Squad (Black Templars) | -22.3 (-34.8 to -23.3) ★ | 52 | 5 | 40% |
| 519 | Trygon (Tyranids) | -22.3 (-21.3 to -10.1) ★ | 64 | 3 | 41% |
| 520 | Fenrisian Wolves (Space Marines) | -23.2 (-30.9 to -17.0) ★ | 136 | 7 | 63% |
| 521 | Stormraven Gunship (Grey Knights) | -23.4 (-29.8 to -19.4) ★ | 38 | 3 | 33% |
| 522 | AX-1-0 Tiger Shark (T'au Empire) | -28.4 (-34.4 to -26.6) ★ | 130 | 7 | 24% |
| 523 | Terminator Assault Squad (Black Templars) | -30.0 (-34.2 to -20.8) ★ | 96 | 7 | 25% |

### Leader pairings (model B) (26 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Leader | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ministorum Priest → Sanctifiers | +12.4 (+5.8 to +15.8) ★ | 144 | 3 | 73% |
| 2 | Tech-priest Dominus → Skitarii Rangers | +11.9 (-0.1 to +22.3) | 260 | 6 | 46% |
| 3 | Lord of Poxes → Plague Marines | +9.5 (+4.4 to +13.3) ★ | 148 | 4 | 90% |
| 4 | Chaplain in Terminator Armour → Terminator Assault Squad | +7.7 (-1.2 to +16.1) | 34 | 3 | 26% |
| 5 | Berehk Stornbröw → Cthonian Beserks | +6.5 (+1.3 to +11.8) ★ | 44 | 4 | 66% |
| 6 | Technomancer → Canoptek Wraiths | +6.1 (+6.3 to +11.9) ★ | 41 | 3 | 43% |
| 7 | Commissar Yarrick → Cadian Shock Troops | +6.1 (+4.4 to +9.7) ★ | 60 | 3 | 57% |
| 8 | Lokhust Lord → Lokhust Destroyers | +2.8 (-5.3 to +2.3) | 36 | 3 | 50% |
| 9 | Cultist Firebrand → Accursed Cultists | +2.3 (-8.3 to +4.5) | 65 | 4 | 29% |
| 10 | Sorcerer → Tormentors | +2.2 (-2.4 to +4.9) | 34 | 3 | 43% |
| … | | | | | |
| 17 | Lucius the Eternal → Flawless Blades | -2.3 (-5.1 to +4.1) | 26 | 3 | 58% |
| 18 | Canoness with Jump Pack → Seraphim Squad | -2.7 (-1.1 to +2.8) | 40 | 3 | 40% |
| 19 | Skitarii Marshal → Skitarii Vanguard | -2.9 (-7.1 to +6.3) | 28 | 4 | 50% |
| 20 | Tech-priest Dominus → Skitarii Vanguard | -3.3 (-10.3 to +2.1) | 222 | 7 | 43% |
| 21 | Haemonculus → Wracks | -3.4 (-9.1 to +2.8) | 32 | 3 | 38% |
| 22 | Brôkhyr Iron-master → Brôkhyr Thunderkyn | -3.8 (-13.1 to -3.5) ★ | 44 | 3 | 58% |
| 23 | Memnyr Strategist → Ironkin Steeljacks with Heavy Volkanite Disintegrators | -4.1 (-6.3 to -1.7) ★ | 68 | 4 | 61% |
| 24 | Chaplain with Jump Pack → Assault Intercessors with Jump Packs | -5.0 (-13.3 to +0.0) | 36 | 3 | 38% |
| 25 | Traitor Enforcer → Traitor Guardsmen Squad | -7.4 (-9.3 to -3.2) ★ | 131 | 8 | 32% |
| 26 | Troupe Master → Troupe | -8.2 (-13.8 to -4.2) ★ | 30 | 3 | 33% |

### Enhancements (model B) (9 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Enhancement | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Venator Omni-auspex (Salamanders) | +7.5 (+1.3 to +15.5) ★ | 38 | 3 | 50% |
| 2 | Precursive Judgement (Leagues of Votann) | +5.5 (+2.8 to +9.8) ★ | 128 | 3 | 66% |
| 3 | Chosen of the Blood God (World Eaters) | +2.0 (-6.6 to +5.1) | 58 | 3 | 48% |
| 4 | Loathsome Dexterity (Emperor's Children) | +1.7 (+0.6 to +10.6) ★ | 60 | 4 | 62% |
| 5 | Tales of Heroism (Imperial Knights) | +1.6 (-3.8 to +9.2) | 22 | 3 | 45% |
| 6 | Perfervid Haste (Adepta Sororitas) | -0.2 (-2.4 to +9.6) | 48 | 4 | 54% |
| 7 | Leechbite Plate (Drukhari) | -0.5 (-7.3 to +1.6) | 32 | 3 | 38% |
| 8 | Rejuvenating Swarm (Death Guard) | -1.9 (-1.7 to +1.0) | 126 | 3 | 38% |
| 9 | Blessed Plate (Imperial Knights) | -7.7 (-11.8 to +1.4) | 58 | 3 | 41% |

### Wargear options (model B) (230 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Wargear | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Tyrannofex: 1 rupture cannon | +25.8 (+17.9 to +27.7) ★ | 56 | 4 | 76% |
| 2 | Blood Claws: 1 Plasma Pistol | +20.6 (+16.3 to +24.8) ★ | 78 | 3 | 60% |
| 3 | Plague Marines: 1 meltagun | +13.2 (+5.5 to +17.4) ★ | 52 | 3 | 79% |
| 4 | Hydra: 1 heavy flamer | +12.8 (+7.3 to +19.0) ★ | 36 | 3 | 64% |
| 5 | Land Raider Crusader: 1 hunter-killer missile | +12.4 (+5.9 to +20.9) ★ | 40 | 3 | 38% |
| 6 | Traitor Guardsmen Squad: 2x 1 Cultist sniper rifle | +12.0 (+9.8 to +18.3) ★ | 120 | 4 | 37% |
| 7 | Battle Sisters Squad: 1 Ministorum flamer | +11.4 (+0.8 to +7.6) ★ | 155 | 5 | 55% |
| 8 | Sisters of Battle Squad: 1 artificer-crafted storm bolter | +11.0 (+6.6 to +22.2) ★ | 36 | 4 | 58% |
| 9 | Deathwatch Kill Team: 1 Combi-weapon | +10.8 (+8.1 to +12.1) ★ | 26 | 3 | 65% |
| 10 | War Dog Executioner: 1 daemonbreath meltagun | +10.6 (+2.9 to +9.5) ★ | 114 | 6 | 57% |
| … | | | | | |
| 221 | Carnifexes: 1 spine banks | -11.3 (-22.4 to -8.4) ★ | 38 | 4 | 39% |
| 222 | Seraphim Squad: 2 Ministorum hand flamers | -11.3 (-8.7 to +2.1) | 36 | 3 | 47% |
| 223 | Kabalite Warriors: 1 dark lance | -11.4 (-20.9 to -7.4) ★ | 44 | 4 | 39% |
| 224 | Chaos Terminators: 1 paired accursed weapons | -11.7 (-17.7 to -6.4) ★ | 40 | 3 | 20% |
| 225 | Skitarii Rangers: 1 transuranic arquebus | -12.2 (-18.7 to -10.2) ★ | 236 | 9 | 42% |
| 226 | Venerable Dreadnought: 1 heavy flamer | -12.5 (-18.1 to -9.6) ★ | 28 | 3 | 39% |
| 227 | Krootox Riders: 1 tanglecannon | -13.0 (-19.5 to -13.4) ★ | 32 | 3 | 23% |
| 228 | Heldrake: 1 baleflamer | -15.7 (-20.6 to -8.6) ★ | 62 | 6 | 31% |
| 229 | Plague Marines: 1 blight launcher | -15.7 (-21.8 to -9.6) ★ | 104 | 5 | 71% |
| 230 | Nemesis Dreadknight: 1 heavy incinerator | -17.1 (-22.0 to -12.1) ★ | 26 | 3 | 38% |

## Unit performance (units incl. attached leaders, 10+ appearances)
Damage = wounds removed by the unit's attacks (mortal wounds from abilities outside an attack are not credited). Survived = still on the table at the end.

### Most damage per 100 pts
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Servitor Battleclade (Adeptus Mechanicus) | 26 | 75 | 24.9 | 15.4 | 1.35 | 54% | 3.9 | 50% |
| Corsair Voidscarred (Drukhari) | 86 | 85 | 21.4 | 3.9 | 1.44 | 43% | 3.4 | 49% |
| Aquila Kill Team (Imperial Agents) | 1726 | 116 | 18.5 | 6.7 | 1.72 | 71% | 3.5 | 83% |
| Ogryn Bodyguard (Astra Militarum) | 12 | 40 | 17.3 | 10.6 | 0.67 | 58% | 3.6 | 58% |
| Gaunt's Ghosts (Astra Militarum) | 14 | 176 | 15.5 | 8.7 | 3.00 | 43% | 2.8 | 64% |
| Brutalis Dreadnought (Space Marines) | 20 | 160 | 15.5 | 3.3 | 1.90 | 75% | 2.8 | 45% |
| Commander Farsight (T'au Empire) | 20 | 70 | 15.2 | 7.4 | 1.15 | 45% | 3.5 | 50% |
| Mutalith Vortex Beast (Thousand Sons) | 26 | 170 | 14.8 | 2.6 | 2.27 | 81% | 4.2 | 54% |
| Taurox Prime (Astra Militarum) | 16 | 75 | 14.3 | 2.9 | 0.38 | 88% | 4.0 | 75% |
| Overlord (Necrons) | 12 | 90 | 14.1 | 6.9 | 1.08 | 25% | 4.1 | 50% |
| Commissar Graves (Astra Militarum) | 12 | 125 | 14.1 | 3.7 | 2.00 | 83% | 4.0 | 58% |
| Defiler (World Eaters) | 14 | 270 | 14.0 | 3.5 | 2.79 | 57% | 3.0 | 57% |
| Deathwatch Veterans (Space Marines) | 54 | 115 | 13.9 | 3.0 | 2.44 | 81% | 3.8 | 80% |
| Thulia Ghuld (Adeptus Mechanicus) | 36 | 180 | 13.5 | 2.6 | 1.36 | 64% | 3.5 | 81% |
| Lokhust Heavy Destroyers (Necrons) | 48 | 50 | 13.5 | 6.8 | 0.33 | 17% | 2.3 | 43% |

### Toughest (least damage taken per 100 pts, most often alive at the end)
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| C'tan Shard of the Void Dragon (Necrons) | 12 | 345 | 5.0 | 0.3 | 1.83 | 100% | - | 50% |
| Wolf Guard Terminators (Space Marines) | 20 | 360 | 7.9 | 1.4 | 2.50 | 100% | - | 85% |
| Scarab Occult Terminators (Thousand Sons) | 12 | 200 | 7.1 | 1.5 | 2.00 | 100% | - | 67% |
| Deathshroud Terminators + Lord of Contagion (Death Guard) | 20 | 410 | 8.2 | 2.4 | 3.05 | 100% | - | 33% |
| Sisters Novitiate Squad + Junith Eruita (Adepta Sororitas) | 12 | 195 | 1.8 | 2.5 | 0.50 | 100% | - | 42% |
| Terminator Assault Squad + Chaplain in Terminator Armour (Black Templars) | 34 | 462 | 3.8 | 2.6 | 1.74 | 100% | - | 26% |
| Deathwatch Terminator Squad (Space Marines) | 74 | 241 | 7.4 | 2.2 | 1.64 | 99% | 5.0 | 69% |
| Terminator Assault Squad (Black Templars) | 62 | 360 | 3.8 | 2.3 | 1.32 | 98% | 5.0 | 24% |
| Custodian Guard Sodality + Shield-Captain (Adeptus Custodes) | 24 | 420 | 5.0 | 2.4 | 1.75 | 96% | 5.0 | 38% |
| Decimus Kill Team + Techmarine (Space Marines) | 24 | 165 | 10.1 | 3.0 | 1.42 | 96% | 5.0 | 75% |
| Leman Russ Executioner (Astra Militarum) | 20 | 145 | 7.4 | 0.3 | 0.90 | 95% | 3.0 | 60% |
| Blightlord Terminators + Typhus (Death Guard) | 20 | 205 | 7.3 | 1.3 | 1.50 | 95% | 5.0 | 90% |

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
| Fellhammer Siege-host (Chaos Space Marines) | 160 | 5.5 / 3.7 | reroll 2.9, explosives 1.5, bravery 0.9, crush 0.2 | Rule: Iron Fortitude; Strat: Pitiless Cannonade; Strat: Point-Blank Destruction; Strat: Persistent Assailants; Strat: Brutal Attrition; Strat: Steadfast Determination; +1 more |
| Exhibition of Slaughter (Drukhari) | 158 | 4.9 / 4.1 | reroll 3.0, explosives 0.9, bravery 0.8, crush 0.2 | Rule: Exacting Cruelty; Strat: Acrobatic Display; Strat: Planned Strikes; Strat: Sculpting the Stage; Enh: Periapt of Torments |
| Contagion Engines + Paragons of Putrescence (Death Guard) | 156 | 8.5 / 2.6 | bloodrust-deluge 2.8, territorial-infection 2.2, reroll 2.1, bravery 0.9 | Rule: Warped and Rusted Animus / Hypervirulent Strains; Strat: Soulrot Flux; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Daemonic Incursion (Chaos Daemons) | 156 | 6.3 / 3.3 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.4 | Rule: Warp Rifts; Strat: Daemonic Invulnerability; Strat: The Realm of Chaos; Strat: Draught of Terror; Strat: Denizens of the Warp; Strat: Warp Surge; +1 more |
| Brandfast Oathband (Leagues of Votann) | 134 | 6.1 / 3.8 | reroll 5.1, bravery 0.8, explosives 0.1, crush 0.1 | Rule: Mobile Sensor Relays; Strat: Bastion Running; Strat: Inexorable Efficiency; Strat: Vengeance Flare; Strat: Opportunistic Escalation; Strat: Secure Positions; +3 more |
| Penitent Host (Adepta Sororitas) | 130 | 7.2 / 2.7 | reroll 4.0, explosives 2.0, bravery 0.9, crush 0.4 | Rule: Desperate for Redemption; Strat: Passion of the Penitent; Strat: Purity of Suffering; Strat: Lash of Guilt; Strat: Final Redemption; Strat: Boundless Zeal; +2 more |
| Cryptek Conclave (Necrons) | 128 | 6.8 / 3.8 | reroll 5.7, bravery 0.8, crush 0.4, challenge 0.0 | Strat: Molecular Targeting; Strat: Untapped Power; Strat: Synergistic Empowerment; Strat: Potentiality Syphon; Strat: Microscarab Swarm; Strat: Animus Curse; +2 more |
| Brute Bosses (Orks) | 110 | 6.3 / 3.5 | reroll 5.0, bravery 0.9, crush 0.3, challenge 0.0 | - |
| Cult of Blood (World Eaters) | 94 | 6.5 / 3.4 | reroll 4.6, bravery 0.9, crush 0.6, explosives 0.4 | Rule: Idols of Khorne; Strat: Bloodthirsty Horde; Strat: Brazen Idol; Strat: Bloody Vengeance; Strat: Drawn to the Slaughter; Strat: In the Shadow of Brass Idols; +4 more |
| Dominus Foebreakers (Imperial Knights) | 92 | 6.3 / 3.5 | reroll 5.2, bravery 0.8, crush 0.6, challenge 0.0 | Rule: Rain of Devastation; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; Strat: Fire Shocked; Enh: Blessed Plate; Enh: Archeotech Autoloaders |
| Kauyon (T'au Empire) | 88 | 6.6 / 3.3 | reroll 5.2, bravery 0.9, explosives 0.5, crush 0.2 | Rule: Patient Hunter; Strat: Point-Blank Ambush; Strat: A Tempting Trap; Strat: Wall of Mirrors; Strat: Coordinate to Engage; Strat: Combat Embarkation; +1 more |
| Unending Swarm (Tyranids) | 82 | 7.0 / 4.4 | reroll 5.5, bravery 0.8, crush 0.7, challenge 0.0 | Rule: Insurmountable Odds; Strat: Teeming Masses; Strat: Swarming Masses; Strat: Bounding Advance; Strat: Synaptic Goading; Strat: Preservation Imperative; +3 more |
| Peerless Bladesmen (Emperor's Children) | 80 | 6.9 / 3.1 | reroll 4.7, crush 0.8, bravery 0.8, explosives 0.5 | Rule: Exquisite Swordsmanship; Strat: Incessant Violence; Strat: Cruel Bladesman; Strat: Deft Parry; Strat: Death Ecstasy; Strat: Terrifying Spectacle; +1 more |
| Chaos Cult (Chaos Space Marines) | 80 | 5.6 / 4.1 | reroll 3.7, explosives 0.9, bravery 0.8, crush 0.1 | Rule: Desperate Devotion / KEYWORDS; Strat: Chosen for Glory; Strat: Infernal Sacrifice; Strat: Crazed Focus; Strat: Selfless Demise; Strat: Reckless Haste; +1 more |
| Mercurial Host (Emperor's Children) | 80 | 6.8 / 3.5 | reroll 4.6, explosives 1.1, bravery 0.8, crush 0.2 | Rule: Quicksilver Grace; Strat: Capricious Reactions; Strat: Honour the Prince; Strat: Combat Stimms; Strat: Violent Excess; Strat: Dark Vigour; +3 more |
| Firestorm Assault Force (Space Marines) | 80 | 7.0 / 2.7 | reroll 6.1, bravery 0.8 | Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; Strat: Burning Vengeance; +1 more |
| Tallyband Summoners (Death Guard) | 80 | 6.6 / 3.0 | reroll 4.5, avatars-of-decay 1.1, bravery 0.9, crush 0.5 | Rule: Reverberant Rancidity; Strat: Mireslick; Strat: Fleshy Avalanche; Strat: Persistent Pests; Enh: Entropic Knell |
| Bastions of Tyranny + Iconoclast Fiefdom (Chaos Knights) | 78 | 6.4 / 3.1 | reroll 4.0, explosives 1.0, bravery 0.8, crush 0.4 | Rule: Annihilate the Unworthy / Wretched Thralls; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Lions of the Emperor (Adeptus Custodes) | 74 | 6.2 / 3.3 | reroll 4.9, bravery 0.8, crush 0.4 | Rule: On Gilded Wings; Strat: Fury of the Emperor; Strat: Unleash the Lions; Strat: Vigil Unending |
| Advanced Acquisition Cadre (T'au Empire) | 72 | 6.5 / 4.0 | reroll 5.1, bravery 0.8, explosives 0.7, crush 0.2 | Rule: Expert Fieldcraft; Strat: Microdrone Support; Strat: Autoreactive Camouflage; Strat: Marker Beacon |
| Contagion Engines (Death Guard) | 72 | 6.6 / 3.0 | reroll 3.3, bloodrust-deluge 1.5, bravery 0.9, explosives 0.5 | Rule: Warped and Rusted Animus; Strat: Soulrot Flux |
| Changehost of Deceit (Thousand Sons) | 68 | 6.6 / 3.3 | reroll 5.3, bravery 0.8, crush 0.2, explosives 0.2 | Rule: Infernal Pacts; Strat: Sulphurous Veil; Strat: Deceptive Glamour; Strat: Chronosorcerous Bleed; Strat: Ethereal Phantasm; Strat: Fractal Disjunction; +5 more |
| Houndpack Lance (Chaos Knights) | 64 | 6.1 / 3.4 | reroll 4.0, explosives 0.9, bravery 0.9, crush 0.3 | Rule: Marked Prey; Strat: Hungry for Combat; Strat: Vox-Howl; Strat: Animalistic Rage; Strat: Encircling Pack; Strat: Harrying Hounds; +3 more |
| Realspace Raiders (Drukhari) | 62 | 6.3 / 3.5 | reroll 3.6, explosives 1.6, bravery 0.8, crush 0.2 | Rule: Alliance of Agony; Strat: Insensible to Pain; Strat: Instinctive Spite; Strat: Eager for the Kill; Strat: Fighting Shadows; Strat: Dark Harvest; +4 more |
| Warpmeld Pact (Thousand Sons) | 62 | 6.1 / 3.7 | reroll 4.8, bravery 0.8, crush 0.4, explosives 0.1 | Rule: Warpmeld Sacrifice; Strat: Gift of Change; Strat: Deranged Ferocity; Strat: Blessed Transmutations; Strat: Touched by Tzeentch; Strat: Twisted Mirage; +2 more |
| Mortarion's Hammer (Death Guard) | 62 | 7.9 / 1.5 | blighted-land 3.0, drawn-to-despair 1.3, bravery 0.8, font-of-filth 0.3 | Strat: Relentless Grind; Strat: Stinking Mire; Strat: Eyestinger Storm; Enh: Bilemaw Blight; Enh: Shriekworm Familiar |
| Rad-Zone Corps (Adeptus Mechanicus) | 60 | 6.1 / 3.4 | reroll 5.1, bravery 0.8, crush 0.5, explosives 0.1 | Rule: Rad-bombardment; Strat: Aggressor Imperative; Strat: Baleful Halo; Strat: Pre-Calibrated Purge Solution; Strat: Bulwark Imperative; Strat: Extinction Order; +4 more |
| Vanguard Onslaught (Tyranids) | 60 | 7.0 / 4.8 | reroll 6.0, crush 1.1, bravery 0.8, counter 0.0 | Rule: Questing Tendrils; Strat: Assassin Beasts; Strat: Surprise Assault; Strat: Unseen Lurkers; Strat: Invisible Hunter; Strat: Seeded Broods; +1 more |
| Champions of Contagion (Death Guard) | 60 | 6.5 / 3.2 | reroll 3.7, blessings-of-filth 1.0, bravery 0.8, explosives 0.6 | Rule: Manifold Maladies; Strat: Malignance Magnified; Strat: Grotesque Fortitude; Strat: Mobile Vector; Strat: Rabid Infusion |
| Death Lord's Chosen (Death Guard) | 60 | 7.2 / 2.6 | reroll 2.5, mortarions-teachings 1.3, signal-pox 1.1, blooming-pestilence 0.8 | Strat: Sickening Impact; Enh: Vile Vigour |
| Flyblown Host (Death Guard) | 60 | 6.4 / 3.9 | reroll 5.2, eye-of-the-swarm 1.0, bravery 0.8, crush 0.4 | Rule: Verminous Haze; Strat: Droning Horror |
| Paragons of Putrescence (Death Guard) | 60 | 7.3 / 2.6 | reroll 3.5, territorial-infection 2.5, bravery 0.7, crush 0.4 | Rule: Hypervirulent Strains; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Shamblerot Vectorium (Death Guard) | 60 | 6.7 / 2.5 | reroll 3.7, gnawing-hunger 1.8, shock-and-horror 1.0, bravery 0.8 | Strat: Shambling Wall; Strat: Hidden Amongst the Dead; Strat: Grip of the Walking Pox; Enh: Sorrowsyphon; Enh: Witherbone Pipes |
| Kroot Hunting Pack (T'au Empire) | 58 | 5.3 / 4.5 | reroll 3.9, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Hunter's Instincts / Skirmish Fighters / KEYWORDS; Strat: Join the Hunt; Strat: A Trap Well Laid; Strat: Hidden Hunters; Strat: The Grisly Feast; Strat: Guerrilla Warriors; +3 more |
| Solar Watch (Adeptus Custodes) | 58 | 5.7 / 4.2 | reroll 4.9, bravery 0.7, challenge 0.1, crush 0.1 | Rule: Talon Sortie; Strat: At Spear's Length; Strat: Gravimetric Grenade; Strat: Inexorable; Enh: Sally Forth |
| Vessels of Wrath (World Eaters) | 56 | 6.5 / 3.4 | reroll 4.2, bravery 0.8, explosives 0.7, crush 0.6 | Rule: Wrath of Khorne; Strat: Scorn the Witch; Strat: Aspire to Infamy; Strat: Punish the Craven; Enh: Archslaughterer; Enh: Gateways to Glory |
| Corsair Coterie (Aeldari) | 56 | 6.7 / 3.3 | reroll 4.1, explosives 1.0, bravery 0.9, crush 0.7 | Rule: Relentless Raiders / Veterans of the Void; Strat: Pirates' Due; Strat: Vengeful Sorrow; Strat: Lethal Ruse; Strat: Cloak and Shadow; Strat: Into the Breach; +1 more |
| Imperialis Fleet (Imperial Agents) | 54 | 7.1 / 2.7 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.3 | Rule: At all Costs; Strat: Close-Quarters Barrage; Strat: Masters of the Void; Strat: Selfless Bodyguard; Strat: Violent Acquisition; Strat: Emperor's Will; +2 more |
| Siege Regiment (Astra Militarum) | 52 | 6.9 / 3.0 | reroll 5.0, explosives 1.0, bravery 0.8, crush 0.3 | Rule: Artillery Support; Strat: Trench Fighters; Strat: Callous Sacrifice; Strat: Over the Top; Strat: Furious Fusillade; Strat: Flare Burst; +1 more |
| Anvil Siege Force (Space Marines) | 52 | 6.3 / 3.6 | reroll 5.3, bravery 0.8, explosives 0.2, crush 0.1 | Strat: Armour of Contempt; Strat: Rigid Discipline; Strat: Not One Backwards Step; Strat: No Threat Too Great; Strat: Battle Drill Recall; Strat: Hail of Vengeance; +1 more |
| Retaliation Cadre (T'au Empire) | 50 | 5.7 / 4.2 | reroll 3.8, explosives 0.8, bravery 0.7, crush 0.3 | Rule: Bonded Heroes; Strat: The Arro'kon Protocol; Strat: Fail-Safe Detonator; Strat: The Torchstar Gambit; Strat: The Shortened Blade; Strat: Grav-Inhibitor Field; +2 more |
| Xenocult Masses (Genestealer Cults) | 48 | 7.1 / 2.8 | reroll 4.3, explosives 1.7, bravery 0.8, crush 0.4 | Rule: Hordes of the Faithful; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail |
| Veiled Blade Elimination Force (Imperial Agents) | 48 | 6.8 / 3.0 | reroll 4.8, bravery 0.9, explosives 0.9, crush 0.2 | Rule: Extremis Sanction; Strat: Prime Target; Strat: Hyperstimms; Strat: Ensnaring Trap; Strat: Will‑sapping Salvo; Strat: Orbital Oversight; +2 more |
| Ordo Malleus Daemon Hunters (Imperial Agents) | 48 | 6.6 / 3.2 | reroll 4.5, explosives 1.0, bravery 0.9, crush 0.2 | Rule: Destroy the Daemonic; Strat: Ritual of Warding; Strat: Rites of Exorcism; Strat: Steel Heart; Strat: Psybolt Ammunition; Strat: Truesilver Armour; +2 more |
| Sanctified Orators + Chorus of Condemnation (Adepta Sororitas) | 46 | 6.8 / 3.1 | reroll 4.6, explosives 1.8, bravery 0.8, crush 0.3 | Rule: Hymns of Battle / Angelic Judgement; Strat: Devastating Reprise; Strat: Harmonised Exorcism; Strat: Inspirational Battle Canticles; Enh: Clarion of Urgency |
| Tools of Torment (Drukhari) | 46 | 6.8 / 2.9 | reroll 4.0, explosives 1.8, bravery 0.8, crush 0.3 | Rule: Darkest Artifice; Strat: Urgent Metamorphosis; Strat: Salting the Wound; Strat: Dividends of Agony |
| Shadow Legion (Chaos Daemons) | 46 | 6.5 / 3.3 | reroll 5.1, explosives 1.1, bravery 0.9, crush 0.1 | Rule: Thralls of the First Prince / First Prince of Chaos; Strat: Encroaching Darkness; Strat: Death Denied; Strat: Shade Path; Strat: Spiteful Demise; Strat: Channelled Wrath; +2 more |
| Sacred Champions (Adepta Sororitas) | 46 | 7.7 / 3.0 | reroll 4.8, explosives 1.8, bravery 0.9, crush 0.3 | Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Enh: Perfervid Haste |
| Champions of Faith (Adepta Sororitas) | 44 | 7.4 / 3.7 | reroll 4.5, explosives 2.0, bravery 0.8, crush 0.3 | Strat: Path of the Righteous; Strat: Bastion of Faith; Strat: To the Heart of Heresy; Strat: Shield of Denial; Strat: Indefatigable Dedication; Strat: Suffer Not the Unfaithful |
| Headhunter Task Force (Space Marines) | 44 | 6.0 / 3.6 | reroll 5.1, bravery 1.0, crush 0.0 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Kabalite Cartel (Drukhari) | 44 | 6.3 / 3.5 | reroll 4.3, explosives 1.0, bravery 0.8, crush 0.2 | Rule: Murderous Agenda; Strat: Taken Alive; Strat: Making a Point; Strat: Tailored Toxins; Strat: Enemies Without Number; Strat: Double-Cross; +3 more |
| Kabalite Agonysts + Exhibition of Slaughter (Drukhari) | 42 | 6.5 / 3.1 | reroll 4.2, explosives 1.0, bravery 1.0, crush 0.3 | Rule: Contracted Harvest / Exacting Cruelty; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Strat: Acrobatic Display; Strat: Planned Strikes; +1 more |
| Fulguris Task Force (Space Marines) | 40 | 6.3 / 3.3 | reroll 5.3, bravery 0.8, explosives 0.1, crush 0.1 | Rule: Skystrike; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge |
| Persecution Prospect (Leagues of Votann) | 40 | 6.2 / 3.6 | reroll 5.0, bravery 0.8, explosives 0.2, crush 0.1 | Rule: Assailed From Every Angle; Strat: Frontier Momentum; Strat: Exposed Flaws; Strat: Ranger Tactics; Strat: Dispersed Formation; Strat: Claimstaker Reflex; +3 more |
| Phobos Shadow Force (Salamanders) | 40 | 7.0 / 2.9 | reroll 4.0, explosives 2.1, bravery 0.8, crush 0.0 | Rule: Shadow Masters; Strat: Tactical Withdrawal; Strat: Mortis Snares; Strat: Strike from the Shadows; Enh: Execute and Redeploy; Enh: Venator Omni-auspex |
| Eldritch Raiders (Aeldari) | 38 | 6.0 / 3.8 | reroll 4.9, bravery 1.0, crush 0.4, explosives 0.0 | Rule: Yriel's Own / Veterans of the Void; Strat: No Prey Too Big; Strat: Yriel's Example; Strat: Withdraw and Reinforce; Strat: Raiders' Spoils; Strat: Ruthless Killers; +1 more |
| Synaptic Nexus (Tyranids) | 38 | 8.0 / 4.9 | reroll 6.6, crush 1.1, bravery 0.9 | Rule: Synaptic Imperatives; Strat: Irresistible Will; Strat: Synaptic Channelling; Strat: Reinforced Hive Node; Strat: Imperative Dominance; Strat: Override Instincts; +1 more |
| Court of the Phoenician (Emperor's Children) | 38 | 6.7 / 3.2 | reroll 4.5, bravery 0.8, explosives 0.7, crush 0.5 | Rule: Sensational Performance / Master of the Pageant; Strat: Close-Quarters Excruciation; Strat: Sinuous Breach; Strat: Prideful Superiority; Strat: Contemptuous Disregard; Strat: Catalytic Stimulus; +2 more |
| Immaterial Interdiction (Grey Knights) | 38 | 6.4 / 3.4 | reroll 4.6, bravery 0.9, explosives 0.6, crush 0.4 | Rule: Echojump; Strat: Blades from the Beyond; Strat: Responsive Displacement; Strat: By Thought Alone |
| Cursed Legion (Necrons) | 38 | 6.4 / 3.5 | reroll 5.5, bravery 0.9, crush 0.4, challenge 0.0 | Strat: Spreading Madness; Strat: Methodical Murder; Strat: Image of Death; Strat: Unnatural Aggression; Strat: Driven to Butchery; Strat: Mortis Protocols |
| Iconoclast Fiefdom (Chaos Knights) | 36 | 6.4 / 3.4 | reroll 4.5, bravery 0.8, crush 0.6, explosives 0.5 | Rule: Wretched Thralls; Strat: Avenge the Masters!; Strat: Dark Sacrifice; Strat: Coursing Thralls |
| Heroes of the Uprising (Genestealer Cults) | 36 | 7.4 / 2.6 | reroll 5.0, explosives 1.6, bravery 0.8, crush 0.3 | Rule: Killer Reputation; Strat: Living Up to Legend; Strat: Surging Broodworship; Strat: Loyal to the End |
| Cavalcade of Chaos + Warptide (Chaos Daemons) | 36 | 8.5 / 4.6 | reroll 7.5, bravery 0.8, crush 0.2, counter 0.0 | Rule: Unholy Avalanche / Shudderblink; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Incorporeal Entities; Strat: Daemonic Infestation; +1 more |
| Madcap Meks + Da Big Hunt (Orks) | 36 | 6.8 / 3.2 | reroll 5.7, bravery 0.8, crush 0.1, challenge 0.1 | Rule: Unpredictable Genius / Da Hunt is On; Strat: Vindictive Artillerists; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters |
| Sanctified Orators (Adepta Sororitas) | 36 | 6.6 / 2.9 | reroll 3.9, explosives 2.1, bravery 1.0, crush 0.3 | Rule: Hymns of Battle |
| Army of Faith (Adepta Sororitas) | 36 | 9.2 / 4.0 | reroll 5.8, explosives 2.2, bravery 0.8, crush 0.4 | Rule: Sacred Rites; Strat: Shield of Faith; Strat: Light of the Emperor; Strat: Divine Guidance; Strat: Faith and Fury; Strat: Angelic Descent; +1 more |
| Brazen Engines (World Eaters) | 36 | 6.3 / 3.0 | reroll 3.9, explosives 0.9, bravery 0.8, crush 0.6 | Rule: Rampaging Terrors; Strat: Apoplectic Clarity; Strat: Goaded to Fury; Strat: Trail of Destruction |
| Explorator Maniple (Adeptus Mechanicus) | 36 | 6.3 / 3.7 | reroll 5.3, bravery 0.7, explosives 0.3, crush 0.2 | Rule: Acquisition At Any Cost; Strat: Priority Reclamation; Strat: Auto-Oracular Retrieval; Strat: Cached Acquisition; Strat: Reactive Safeguard; Strat: Incense Exhausts; +1 more |
| Cohort Acquisitus + Cohort Cybernetica (Adeptus Mechanicus) | 36 | 6.4 / 3.6 | reroll 5.5, bravery 0.9, crush 0.6, explosives 0.1 | Rule: Noospheric Recon / Cyber-Psalm Programming; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition; Strat: Motive Imperative; Strat: Auto-Divinatory Targeting; +5 more |
| Combined Arms (Astra Militarum) | 36 | 6.4 / 3.4 | reroll 4.7, explosives 1.5, bravery 0.9, crush 0.2 | Rule: Born Soldiers; Strat: Stalwart Protector; Strat: Coordinated Action; Strat: Fields of Fire; Strat: Inspired Command; Strat: Flexible Command; +3 more |
| Renegade Warband (Chaos Space Marines) | 34 | 6.8 / 2.9 | reroll 3.3, explosives 2.6, bravery 0.8, crush 0.1 | Rule: Slaves to None / Vendetta / Twisted Doctrine; Strat: Corrupted Munitions; Strat: Vengeful Destruction; Strat: Never Outgunned; Strat: Renegade Claim; Strat: Reavers' Reaction; +2 more |
| Firestorm Assault Force (Black Templars) | 34 | 6.3 / 3.6 | reroll 4.1, explosives 1.4, bravery 0.6, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Might of the Moritoi (Adeptus Custodes) | 34 | 6.1 / 3.6 | reroll 5.2, bravery 0.9 | Rule: Moritoi Ancients; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught |
| Guardians of the Throne (Adeptus Custodes) | 34 | 5.5 / 4.4 | reroll 4.4, bravery 0.9, challenge 0.2, crush 0.1 | Rule: Martial Mastery; Strat: Superhuman Focus; Strat: Shield of Honour; Strat: Unlimited Endurance; Strat: Swift As the Eagle; Strat: In Auramite Clad; +2 more |
| Needgaârd Oathband (Leagues of Votann) | 34 | 6.7 / 3.1 | reroll 5.5, bravery 0.9, crush 0.3, explosives 0.1 | Rule: Martial Leverage; Strat: Huntr's Mark; Strat: Ancestral Sentence; Strat: Honour of the Hold; Strat: Ordered Retreat; Strat: Reactive Reprisal; +2 more |
| Steel Hammer (Astra Militarum) | 32 | 6.4 / 3.4 | reroll 4.9, explosives 0.9, bravery 0.7, crush 0.2 | Rule: Ceaseless Cannonade; Strat: Accuracy Under Pressure; Strat: Engine of Wrath; Strat: Adamantine Behemoth; Strat: Imposing Arrival; Strat: Withering Firepower; +1 more |
| Spectacle of Spite (Drukhari) | 31 | 5.9 / 3.0 | reroll 3.8, explosives 1.2, bravery 0.6, crush 0.4 | Rule: Combat Drugs; Strat: A Challenge Met; Strat: Acrobatic Display; Strat: Deadly Debut; Strat: Preternatural Agility; Strat: Feigned Weakness; +1 more |
| Final Day (Genestealer Cults) | 31 | 6.9 / 3.2 | reroll 5.5, bravery 0.6, crush 0.5, explosives 0.1 | Rule: Psionic Parasitism; Strat: Divine Imperative; Strat: Avenge the Star Children; Strat: Hyperferocity; Strat: Psi Surge; Strat: Darting Attacks; +1 more |
| Tactical Brethren (Space Marines) | 30 | 6.1 / 3.7 | reroll 4.7, bravery 0.8, explosives 0.5, challenge 0.0 | Rule: Tactical Mastery; Strat: Armour of Contempt; Strat: Domination Fire; Strat: Masterful Tactics |
| Honoured Companions (Adeptus Custodes) | 28 | 6.0 / 4.0 | reroll 5.4, bravery 0.5, challenge 0.0 | Rule: Companion's Watch; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle |
| Terminator Storm Force (Salamanders) | 28 | 7.1 / 2.9 | reroll 3.7, explosives 2.2, bravery 0.8, crush 0.3 | Rule: Death Blow; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction |
| Stormlance Task Force (Salamanders) | 28 | 6.3 / 3.6 | reroll 4.0, explosives 1.5, bravery 0.8, crush 0.2 | Rule: Lightning-fast Strike; Strat: Wind-Swift Evasion; Strat: Sudden Onslaught; Strat: Hurtling Targets |
| Cabal of Chaos (Chaos Space Marines) | 26 | 6.2 / 3.8 | reroll 4.5, explosives 1.1, bravery 0.8, crush 0.5 | Rule: Empyric Wellspring; Strat: Infernal Vigour; Strat: Fleshy Curse; Strat: Wreathed in Warpflame |
| Hearthfyre Arsenal (Leagues of Votann) | 26 | 7.0 / 2.9 | reroll 6.1, bravery 0.7, explosives 0.2, challenge 0.1 | Rule: Optimal Application; Strat: Wall of Steel; Strat: Unwavering Accuracy; Strat: Cogitated Need; Strat: First Concern; Strat: Preventative Purge; +2 more |
| Hexwarp Thrallband (Thousand Sons) | 26 | 7.2 / 2.6 | reroll 5.1, bravery 0.8, crush 0.8, explosives 0.5 | Rule: Flow of Magic; Strat: Kaleidoscopic Tempest; Strat: Warding Hex; Strat: Through the Veil; Strat: Strands of Time; Strat: Wrath of the Doomed; +2 more |
| Legion of Excess (Chaos Daemons) | 26 | 6.7 / 3.3 | reroll 5.0, bravery 0.8, explosives 0.7, crush 0.1 | Rule: Beguiling Aura / Seductive Gambit; Strat: Archagonists; Strat: Overwhelming Excess; Strat: Cavalcade of Blades; Strat: Rapturous Agony; Strat: Phantasmal Longing; +2 more |
| Farseekers + Armoured Trailblazers (Leagues of Votann) | 24 | 6.3 / 3.6 | reroll 5.4, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Eye of the Hunt / Sagitaur Spearhead; Strat: No Shot Wasted; Strat: Economy of Motion; Strat: Scornful Analysis; Strat: Built to Last; Strat: Coordinated Crossfire; +1 more |
| Wreckas (Orks) | 24 | 5.9 / 4.1 | reroll 4.7, bravery 0.8, crush 0.4 | Rule: Wreckin' and Lootin'; Strat: Gun-Crazy Show-Offs; Strat: Grab It; Strat: Drive-by Bustin' |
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
| Flyboyz + Blitz Brigade (Orks) | 24 | 5.8 / 3.8 | reroll 4.3, bravery 1.0, crush 0.5 | Rule: Skyborne Loons / Unstoppable Momentum; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion; Strat: Impending Krunch; Strat: Keep It Runnin'; +1 more |
| Brotherhood Strike (Grey Knights) | 24 | 5.8 / 4.2 | reroll 4.1, bravery 0.9, explosives 0.9, crush 0.2 | Rule: Fury of Titan; Strat: Purgation Pattern; Strat: Shining Veil; Strat: Combat Manifestation; Strat: Duty Unending; Strat: Expeditious Exit; +3 more |
| Cavalcade of Chaos + Lords of the Warp (Chaos Daemons) | 24 | 6.7 / 3.2 | reroll 5.2, bravery 0.9, explosives 0.6 | Rule: Unholy Avalanche / Loci of Power; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Carnival of Excess; Strat: Call to Murder; +2 more |
| Gladius Task Force (Black Templars) | 24 | 6.7 / 3.2 | reroll 4.4, explosives 1.3, bravery 0.8, crush 0.1 | Rule: Codex Discipline; Strat: Storm of Devastation; Strat: Responsive Tactics; Strat: A Worthy Death; Strat: Armour of Contempt; Strat: Might of Angels; +2 more |
| Blood Legion (Chaos Daemons) | 24 | 6.9 / 2.8 | reroll 4.8, bravery 1.0, explosives 0.9 | Rule: Murdercall / Blood Tainted; Strat: Sheathed in Brass; Strat: Fools' Flight; Strat: Blood Begets Skulls; Strat: Skulls Beget Blood; Strat: Gore‑hungry Onslaught; +1 more |
| Seer Council (Aeldari) | 24 | 6.3 / 3.5 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.3 | Rule: Strands of Fate; Strat: Fate Inescapable; Strat: Isha's Fury; Strat: Forewarned; Strat: Presentiment of Dread; Strat: Psychic Shield; +2 more |
| Xenocreed Congregation (Genestealer Cults) | 24 | 6.6 / 3.3 | reroll 4.9, bravery 0.7, explosives 0.7, crush 0.3 | Rule: Unquestioning Fanaticism; Strat: Frenzied Devotion; Strat: Vengeance for the Martyr!; Strat: Tireless Fervour; Strat: The Downtrodden Rise; Strat: The Path of Anguish; +3 more |
| Scintillating Legion (Chaos Daemons) | 24 | 6.2 / 3.6 | reroll 5.5, bravery 0.9, explosives 0.8 | Rule: Fates in Flux; Strat: Pyrogenesis; Strat: Fateborne Nightmares; Strat: Impossible Eclipse; Strat: Flickering Reality; Strat: Ficklefire; +1 more |
| Questoris Companions (Imperial Knights) | 24 | 6.8 / 3.2 | reroll 6.1, bravery 0.8, crush 0.4, challenge 0.0 | Rule: Heroes of Legend / Valour's Reward; Strat: Unstoppable Warrior; Strat: Driven by the Past; Strat: Courageous Stand; Strat: Titanic Duel; Strat: Moment of Glory; +3 more |
| Devoted of Ynnead (Aeldari) | 24 | 6.3 / 3.5 | reroll 5.0, bravery 0.8, crush 0.5, explosives 0.0 | Rule: Strength from Death; Strat: Emissaries of Ynnead; Strat: Macabre Resilience; Strat: Soulsight; Strat: Parting the Veil; Strat: Death Answers Death; +2 more |
| Recon Element (Astra Militarum) | 24 | 6.8 / 3.2 | reroll 5.1, explosives 1.0, bravery 0.8, crush 0.1 | Rule: Masters of Camouflage; Strat: Scouting Outriders; Strat: Crack Shots; Strat: Draw Them Out; Strat: Courageous Diversion; Strat: Scramble Field; +2 more |
| Honoured Companions + Solar Watch (Adeptus Custodes) | 24 | 6.3 / 3.8 | reroll 5.0, bravery 1.0, crush 0.2, challenge 0.1 | Rule: Companion's Watch / Talon Sortie; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle; Strat: At Spear's Length; Strat: Gravimetric Grenade; +1 more |
| Aspect Host (Aeldari) | 24 | 6.2 / 3.4 | reroll 3.8, explosives 1.2, bravery 1.0, crush 0.2 | Rule: Path of the Warrior; Strat: Preternatural Precision; Strat: Warrior Focus; Strat: Doom Inescapable; Strat: To Their Final Breath; Strat: Khaine's Vengeance; +1 more |
| Frenzied Host (Emperor's Children) | 24 | 6.8 / 3.1 | reroll 4.0, explosives 1.3, bravery 0.8, crush 0.8 | Rule: Frantic Focus; Strat: Absolute Sensory Overload; Strat: Agonised Cacophony; Strat: Possessive Mania; Enh: Euphoric Crown |
| Emperor's Chosen (Adeptus Custodes) | 24 | 5.9 / 3.8 | reroll 4.7, bravery 0.8, challenge 0.3, crush 0.2 | Rule: Magna Imperator; Strat: Impenetrable Bastion; Strat: In Auramite Clad; Strat: Superhuman Focus; Enh: Radiant Mantle |
| Cohort Acquisitus (Adeptus Mechanicus) | 22 | 6.7 / 3.3 | reroll 5.5, bravery 1.0, crush 0.5, challenge 0.1 | Rule: Noospheric Recon; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition |
| Kult of Speed (Orks) | 22 | 6.2 / 3.7 | reroll 5.2, bravery 0.6, crush 0.4 | Rule: Adrenaline Junkies; Strat: Speediest Freeks; Strat: Delicious Eating Squigs; Strat: Dakkastorm |
| Cavalcade of Chaos (Chaos Daemons) | 22 | 7.0 / 2.9 | reroll 6.3, bravery 0.6 | Rule: Unholy Avalanche; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil |
| Spearhead-At-Arms (Imperial Knights) | 22 | 6.5 / 3.5 | reroll 5.7, bravery 0.9, crush 0.4 | Rule: Knightly Teachings; Strat: Exemplar's Wisdom; Strat: Thin Their Ranks; Strat: Virtue of Courage; Strat: Let Duty Be Your Shield; Strat: Mantle of the Mentor; +4 more |
| Auric Champions (Adeptus Custodes) | 20 | 5.5 / 4.5 | reroll 4.6, bravery 0.9, crush 0.1 | Rule: Assemblage of Might; Strat: Duty Unto Death; Strat: Gilded Champion; Enh: Shroud of the Hidden Blade |
| Hand of the Dynasty + The Phaeron's Armoury (Necrons) | 20 | 6.5 / 3.5 | reroll 5.5, bravery 0.8, challenge 0.1, crush 0.1 | Rule: Hypermotility Protocols / Empowered Engines; Strat: Dominance Protocols; Strat: Will of the Conqueror; Strat: Nanosaturation; Strat: Particle Pulse; Strat: Cosmic Storm; +1 more |
| Spirit Conclave (Aeldari) | 20 | 6.0 / 3.8 | reroll 4.5, bravery 0.7, explosives 0.6, crush 0.3 | Rule: Shepherds of the Dead; Strat: Seer's Eye; Strat: Crushing Strides; Strat: Wraithbone Armour; Strat: Blades from Beyond; Strat: Soul Bridge; +1 more |
| Covenite Coterie (Drukhari) | 20 | 6.5 / 3.3 | reroll 4.1, explosives 1.4, bravery 1.0, crush 0.1 | Rule: Stitchflesh Abominations; Strat: Connoisseurs of Pain; Strat: Poisoner's Art; Strat: Symphony of Suffering; Strat: Postmortality; Strat: Enfolding Nightmare; +2 more |
| The Phaeron's Armoury (Necrons) | 20 | 6.4 / 3.6 | reroll 5.4, bravery 0.7, crush 0.2, challenge 0.1 | Rule: Empowered Engines; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave |
| Dêlve Assault Shift (Leagues of Votann) | 20 | 6.5 / 3.5 | reroll 5.0, bravery 1.0, explosives 0.5, crush 0.1 | Rule: Fury From The Dêlve; Strat: Cyberstimm Infusion; Strat: Weavewërke Buttress; Strat: Tectonic Fracture; Strat: Hidden Accessways; Strat: Augmented Assault; +2 more |
| Mechanised Assault (Astra Militarum) | 20 | 6.0 / 4.0 | reroll 4.8, explosives 1.3, bravery 0.6, crush 0.3 | Rule: Armoured Fist; Strat: Clear and Secure; Strat: Swift Interception; Strat: Hasty Extraction; Strat: Rapid Dispersal; Strat: Move Out; +1 more |
| Taktikal Brigade (Orks) | 20 | 5.7 / 4.3 | reroll 4.7, bravery 0.7, crush 0.3, challenge 0.1 | Rule: Suspiciously Well Organised; Strat: While Their Backs Are Turned; Strat: Mind Mostly on the Mission; Strat: Dubious Restraint; Enh: Kill Kommanda |
| Goretrack Onslaught (World Eaters) | 20 | 5.9 / 3.6 | reroll 4.3, explosives 0.9, crush 0.8, bravery 0.8 | Rule: Rush to the Fray; Strat: Smash Through; Strat: Full-Throttle Assault; Strat: Unrelenting Advance; Strat: Aggressive Disembarkation; Strat: Endless Pursuit of Violence; +1 more |
| Hallowed Conclave (Grey Knights) | 20 | 6.7 / 3.2 | reroll 4.2, explosives 1.4, bravery 0.8, crush 0.3 | Rule: Duty Before All; Strat: Giants of the Battlefield; Strat: Point-Blank Purgation; Strat: Unending Fidelity; Strat: Grind Them Underfoot; Strat: Precognitive Strategies; +1 more |
| Assault Brethren (Black Templars) | 20 | 6.2 / 3.8 | reroll 4.2, explosives 1.4, bravery 0.6, challenge 0.1 | Rule: Assault Mastery; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Enh: Imperium's Sword |
| Windrider Host (Aeldari) | 20 | 6.1 / 3.8 | reroll 4.7, explosives 1.1, bravery 0.7, crush 0.4 | Rule: Ride the Wind; Strat: Death from on High; Strat: Spiralling Evasion; Strat: Focused Firepower; Strat: Overflight; Strat: Wind of Blades; +1 more |
| Ordo Hereticus Purgation Force (Imperial Agents) | 20 | 6.4 / 3.5 | reroll 4.3, explosives 1.4, bravery 0.7 | Rule: Root out Heresy; Strat: Dispense Justice; Strat: Execution Order; Strat: Line of Fire; Strat: Exact Punishment; Strat: Inviolate Jurisdiction; +1 more |
| Lords of Dread (Chaos Knights) | 19 | 7.1 / 2.8 | reroll 4.0, explosives 1.9, bravery 0.8, crush 0.3 | Rule: Tyrannical Court; Strat: Crushed Like Vermin; Strat: Trophy Hunter; Strat: Titanic Duel; Strat: Runes of Disdain; Strat: Spiteful Demise; +2 more |
| Sekhetar Cohort + Ritual of Regeneration (Thousand Sons) | 18 | 6.4 / 3.4 | reroll 4.3, bravery 0.9, explosives 0.8, crush 0.3 | Rule: Ensorcelled Animus / Sorcerous Invigoration; Strat: Ectoplasmic Extrusion; Strat: Arcane Venting; Strat: Warp Fields; Strat: Multitudinous Limbs; Strat: Relentless Rebirth; +1 more |
| Hammer of the Emperor (Astra Militarum) | 18 | 6.1 / 3.6 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.1 | Rule: Iron Tread; Strat: Blazing Advance; Strat: Furious Cannonade; Strat: Final Hour; Strat: Tactical Withdrawal; Strat: Crash Through; +1 more |
| Kabalite Agonysts (Drukhari) | 18 | 6.7 / 3.0 | reroll 4.6, explosives 1.1, bravery 0.9, crush 0.2 | Rule: Contracted Harvest; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Enh: Towering Arrogance |
| Berzerker Warband (World Eaters) | 16 | 5.7 / 4.1 | reroll 4.2, bravery 0.9, crush 0.4, explosives 0.3 | Rule: Relentless Rage; Strat: Frenzied Resilience; Strat: Hack and Slash; Strat: Blood Offering; Strat: Skulls for the Skull Throne!; Strat: Apoplectic Frenzy; +2 more |
| Fulguris Task Force + Gauntlet Task Force (Space Marines) | 16 | 5.3 / 4.7 | reroll 4.4, bravery 0.8, crush 0.1 | Rule: Skystrike / Combined Deployment; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge; Strat: Duty Is Never Done; Strat: Storm and Secure; +1 more |
| Sanctic Spearhead (Grey Knights) | 16 | 6.3 / 3.8 | reroll 5.1, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Mailed Fist; Strat: Abominus-Class Targets; Strat: Truesilver Will; Strat: Redoubled Assault; Strat: Argent Wrath; Strat: Force Wave; +2 more |
| Host of Ascension (Genestealer Cults) | 16 | 6.7 / 2.8 | reroll 5.3, bravery 0.8, explosives 0.5, crush 0.4 | Rule: A Perfect Ambush; Strat: Primed and Readied; Strat: Coordinated Trap; Strat: Return to the Shadows; Strat: Lying in Wait; Strat: A Deadly Snare; +3 more |
| Warptide (Chaos Daemons) | 16 | 6.1 / 3.4 | reroll 4.1, explosives 1.2, bravery 0.8, challenge 0.1 | Rule: Shudderblink; Strat: Incorporeal Entities; Strat: Daemonic Infestation; Strat: Soulseeing |
| Gauntlet Task Force (Salamanders) | 14 | 6.4 / 3.3 | reroll 3.6, explosives 1.8, bravery 0.7, crush 0.2 | Rule: Combined Deployment; Strat: Duty Is Never Done; Strat: Storm and Secure; Strat: Aggressive Disembarkation; Enh: Damocles-class Uplink |
| Plague Legion (Chaos Daemons) | 14 | 6.4 / 3.6 | reroll 4.6, explosives 1.2, bravery 0.9 | Rule: Melancholic Miasma; Strat: Seeping Virulence; Strat: Fever Visions; Strat: Murkshadows; Strat: Plague of Woes; Strat: Rot and Renewal; +1 more |
| Grav-Assault Force (Adeptus Custodes) | 14 | 5.8 / 4.1 | reroll 4.6, bravery 0.7, crush 0.2 | Rule: Flare Shields; Strat: Advanced Stabilisers; Strat: Victory Before Death; Strat: Inevitable Annihilation |
| Purestrain Broodswarm (Genestealer Cults) | 14 | 6.1 / 3.7 | reroll 4.9, bravery 0.8, explosives 0.5, crush 0.2 | Rule: Enemy Within; Strat: Lurk and Strike; Strat: Inhuman Reactions; Strat: Crawling Horror |
| Reaper's Wager (Drukhari) | 14 | 6.6 / 3.3 | reroll 3.1, explosives 2.4, bravery 0.9, crush 0.3 | Rule: Callous Competition; Strat: Murderer's Circus; Strat: Malicious Frenzy; Strat: Shorten the Odds; Strat: Dance Macabre; Strat: Scintillating Tempo; +1 more |
| Dread Mob (Orks) | 14 | 5.9 / 4.0 | reroll 4.8, bravery 0.9, crush 0.3 | Strat: Dread Power; Strat: Crazed Rampage; Strat: Stomping Juggernaut |
| Blitz Brigade (Orks) | 14 | 7.0 / 2.8 | reroll 5.5, bravery 0.9, crush 0.3 | Strat: Impending Krunch; Strat: Keep It Runnin'; Strat: Readied Brawlers |
| Rapid Evisceration (Emperor's Children) | 14 | 7.8 / 2.8 | reroll 5.9, crush 0.9, bravery 0.9, explosives 0.1 | Rule: Mechanised Murder; Strat: Dynamic Breakthrough; Strat: Outflanking Strike; Strat: Reactive Disembarkation; Strat: Onto the Next; Strat: Ceaseless Onslaught; +3 more |
| Fateful Performance (Aeldari) | 12 | 6.2 / 3.3 | reroll 4.3, bravery 1.0, crush 0.6, explosives 0.3 | Rule: Acrobatic Onslaught; Strat: Exit the Stage; Strat: Deceptive Feint; Strat: Heroes' Fall |
| Renegade Raiders (Chaos Space Marines) | 12 | 7.8 / 2.2 | reroll 4.7, explosives 2.3, bravery 0.8, crush 0.1 | Rule: Raiders and Reavers; Strat: Scour and Seize; Strat: Unfailingly Obdurate; Strat: Ruinous Raid; Strat: Reavers' Haste; Strat: Opportunistic Raiders; +1 more |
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
| Might of the Moritoi + Honoured Companions (Adeptus Custodes) | 12 | 5.2 / 4.8 | reroll 4.2, bravery 0.6, crush 0.3, counter 0.1 | Rule: Moritoi Ancients / Companion's Watch; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught; Strat: Avenge the Fallen; Strat: Emperor's Domain; +1 more |
| Emissaries Imperatus + Lions of the Emperor (Adeptus Custodes) | 12 | 5.3 / 4.6 | reroll 4.2, bravery 0.8, challenge 0.1, counter 0.1 | Rule: Heralds of the Throne / On Gilded Wings; Strat: Bearers of His Light; Strat: Slayers of Nightmares; Strat: Selfless Service; Strat: Fury of the Emperor; Strat: Unleash the Lions; +1 more |
| Ironclad Champions + Tactical Brethren (Salamanders) | 12 | 6.6 / 3.2 | reroll 3.6, explosives 1.8, bravery 1.0, crush 0.7 | Rule: Enduring Vengeance / Tactical Mastery; Strat: Adamantine Terror; Strat: Upstoppable Advance; Strat: Mercy Is Weakness; Strat: Armour of Contempt; Strat: Domination Fire; +1 more |
| Brood Brother Auxilia (Genestealer Cults) | 12 | 6.5 / 3.9 | reroll 5.2, bravery 0.8, explosives 0.3, crush 0.3 | Rule: Integrated Tactics / BROOD BROTHERS; Strat: Symbiotic Destruction; Strat: A Dark Network; Strat: In the Shadow of Iron; Strat: Suppress and Overwhelm; Strat: Acceptable Losses; +1 more |
| Assault Brethren + Darkflight Pursuit (Space Marines) | 12 | 5.9 / 3.8 | reroll 5.3, bravery 0.7 | Rule: Assault Mastery / Black-winged Vigilance; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Strat: Wings of Shadow; Strat: Skyborne Surveillance; +1 more |
| Hunting Warpack + Iconoclast Fiefdom (Chaos Knights) | 12 | 6.8 / 3.2 | reroll 4.8, bravery 0.9, crush 0.7, explosives 0.4 | Rule: Scenting Fear / Wretched Thralls; Strat: Stalking Focus; Strat: Insensate Bloodthirst; Strat: Leash of the Masters; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Awakened Dynasty (Necrons) | 12 | 7.5 / 2.5 | reroll 3.3, protocol-of-the-sudden-storm 3.1, bravery 0.5, protocol-of-the-conquering-tyrant 0.4 | Rule: Command Protocols; Strat: Protocol of the Eternal Revenant; Strat: Protocol of the Vengeful Stars; Strat: Protocol of the Undying Legions |
| The Phaeron's Armoury + Hand of the Dynasty (Necrons) | 12 | 6.4 / 3.6 | reroll 5.3, bravery 0.8, challenge 0.2, crush 0.1 | Rule: Empowered Engines / Hypermotility Protocols; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave; Strat: Dominance Protocols; Strat: Will of the Conqueror; +1 more |
| Helhunt Lance (Chaos Knights) | 12 | 7.2 / 2.5 | reroll 5.0, explosives 0.8, bravery 0.7, crush 0.5 | Rule: Masters of the Pack; Strat: Flush the Quarry; Strat: Merciless Fusillade; Strat: Beasthide Manifestation; Strat: Contemptuous Volleys; Strat: Feral Arrogance; +2 more |
| Crusher Stampede (Tyranids) | 12 | 7.0 / 3.0 | reroll 5.8, bravery 0.9, crush 0.7, challenge 0.1 | Strat: Rampaging Monstrosities; Strat: Savage Roar; Strat: Swarm-Guided Salvoes; Strat: Massive Impact; Strat: Corrosive Viscera; Strat: Untrammelled Ferocity |
| Butchers of Khorne + Brazen Engines (World Eaters) | 12 | 7.2 / 2.8 | reroll 4.9, crush 1.1, bravery 0.8, explosives 0.3 | Rule: Adamantine Avalanche / Rampaging Terrors; Strat: Wrath Beyond Reason; Strat: A Trophy for the Throne; Strat: Focused Ferocity; Strat: Apoplectic Clarity; Strat: Goaded to Fury; +1 more |
| Grizzled Company (Astra Militarum) | 12 | 7.7 / 2.2 | reroll 5.8, bravery 0.9, explosives 0.9, crush 0.4 | Rule: Ruthless Discipline; Strat: Additional Armour; Strat: Veteran Sharpshooters; Strat: No Retreat!; Strat: Snap to It; Strat: Purging Fire; +1 more |
| Elegant Brutes + Spectacle of Slaughter (Emperor's Children) | 12 | 8.5 / 2.8 | reroll 4.4, explosives 3.2, bravery 0.9 | Rule: Eager to Kill / Entitled to Victory; Strat: Warp Plunge; Strat: Delight in Agony; Strat: Psychedelic Soulflame; Strat: Honour Is for Fools; Strat: Single-Minded Strike; +2 more |
| Pactbound Zealots (Chaos Space Marines) | 12 | 6.7 / 3.3 | reroll 4.1, explosives 1.4, bravery 0.8, crush 0.3 | Rule: Marks of Chaos; Strat: Profane Zeal; Strat: Skinshift; Strat: Eye of the Gods; Strat: Torpefying Refrain; Strat: Festering Miasma; +1 more |
| Xenocult Masses + Heroes of the Uprising (Genestealer Cults) | 12 | 6.9 / 2.8 | reroll 5.2, bravery 0.8, crush 0.6, explosives 0.4 | Rule: Hordes of the Faithful / Killer Reputation; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail; Strat: Living Up to Legend; Strat: Surging Broodworship; +1 more |
| Phobos Shadow Force + Librarius Conclave (Space Marines) | 12 | 6.3 / 3.8 | reroll 5.3, bravery 0.9, crush 0.1 | Rule: Shadow Masters / Psychic Disciplines; Strat: Tactical Withdrawal; Strat: Mortis Snares; Strat: Strike from the Shadows |
| Farseekers (Leagues of Votann) | 12 | 7.0 / 3.0 | reroll 5.9, bravery 0.8, explosives 0.2, challenge 0.1 | Rule: Eye of the Hunt; Strat: No Shot Wasted; Strat: Economy of Motion; Strat: Scornful Analysis |
| Devastator Brethren (Salamanders) | 12 | 5.7 / 4.3 | reroll 3.9, bravery 0.9, explosives 0.8, crush 0.1 | Rule: Devastator Mastery; Strat: Armour of Contempt; Strat: Hail of Vengeance; Strat: Storm of Fire |
| Eradication Cohort (Adeptus Mechanicus) | 12 | 6.9 / 3.1 | reroll 6.8, bravery 0.8, crush 0.4 | Rule: Murderous Imperative; Strat: Precision Onslaught; Strat: Analytic Reprisals; Strat: Unrelenting Aggression; Strat: Servo‑driven Charge; Strat: Unshackled Wrath; +1 more |
| Designation Force + Abhuman Auxiliaries (Astra Militarum) | 12 | 7.0 / 3.0 | reroll 4.5, explosives 1.7, bravery 0.9, crush 0.3 | Rule: Designated Targets / Absolutist Principles; Strat: Triggered Alerts; Strat: Close-Range Detection; Strat: Sump-Smog Screen; Strat: Stirred to Action; Strat: Low Profile; +1 more |
| Pantheon of Woe (Necrons) | 12 | 6.0 / 3.8 | reroll 6.2, bravery 0.8, crush 0.2, challenge 0.2 | Rule: Cosmic Distortion; Strat: Chronodistortion; Strat: Entrophasic Aura Targeting; Strat: Mass Transmogrification; Strat: Disharmonisation Cascade; Strat: Molecular Erosion; +1 more |
| Outlander Claw (Genestealer Cults) | 12 | 7.8 / 2.2 | reroll 5.8, explosives 1.5, bravery 0.8, crush 0.6 | Rule: Rapid Takeover; Strat: Deft Manoeuvring; Strat: Close-Range Shoot-Out; Strat: Devoted Crew; Strat: Rapid Feint; Strat: Along Shadowed Trails; +2 more |
| Deceptors (Chaos Space Marines) | 12 | 5.8 / 4.1 | reroll 6.2, explosives 0.9, bravery 0.8, crush 0.1 | Rule: Masters of Misdirection; Strat: Pick Them Off; Strat: From All Sides; Strat: Coils of Deception; Strat: Relentless Pursuit; Strat: Scrambled Coordinates; +2 more |
| Freeblade Company (Imperial Knights) | 12 | 6.3 / 3.5 | reroll 5.3, bravery 0.9, crush 0.5, challenge 0.1 | Rule: Knights of Legend; Strat: Strength from Exile; Strat: Noble Sacrifice; Strat: Survivor of Strife; Strat: Point‑blank Barrage; Strat: Flanking Manoeuvres; +2 more |
| Path of the Outcast (Aeldari) | 12 | 9.2 / 8.1 | reroll 7.8, bravery 0.8, explosives 0.3, crush 0.2 | Rule: Far-Reaching Doom; Strat: Nomads of the Hidden Way; Strat: Casting Back the Veil; Strat: Eldritch Suppression |
| Nightmare Hunt (Chaos Space Marines) | 12 | 6.2 / 3.7 | reroll 4.4, bravery 1.0, explosives 0.6, crush 0.2 | Rule: Terror Made Manifest; Strat: Prey on the Weak; Strat: Sadistic Display; Strat: Malicious Surge; Strat: Horrific Incursion; Strat: Relentless Terror; +2 more |
| Gravis Linebreaker Force (Salamanders) | 12 | 6.8 / 2.9 | reroll 4.6, explosives 2.5, bravery 0.8 | Rule: Walking Fortress; Strat: Armoured Impact; Strat: Annihilating Force; Strat: Purgation Push; Enh: Relentless Advance |
| Talons of the Norn Queen + Warrior Bioform Onslaught (Tyranids) | 12 | 6.8 / 3.3 | reroll 5.2, bravery 1.0, crush 0.6 | Rule: Higher Imperatives / Leader-beasts; Strat: Tanglestrike Rounds; Strat: Catalytic Biofortification; Strat: Lesser Prey; Strat: Parasitic Payload; Strat: Synaptic Micronodes; +1 more |
| Biosanctic Broodsurge (Genestealer Cults) | 12 | 7.2 / 3.4 | reroll 5.3, bravery 1.0, explosives 0.5, crush 0.3 | Rule: Hypermorphic Fury; Strat: Stimulated Bio-Surge; Strat: Hyper-Metabolic Vigour; Strat: Gene-Twisted Muscle; Strat: Saintly Paroxysm; Strat: Bio-Horror Revelation; +1 more |
| Medusa's Wrath (Space Marines) | 12 | 6.4 / 3.4 | reroll 5.3, bravery 0.8, crush 0.2, challenge 0.1 | Rule: Armoured Wrath; Strat: Vengeful Animus; Strat: Spirits of Iron; Strat: Ancient Fury; Strat: Unbowed Conviction; Strat: Power of the Machine Spirit; +2 more |
| Argent Assault (Grey Knights) | 12 | 6.5 / 3.5 | reroll 5.2, bravery 0.7, crush 0.5, explosives 0.2 | Rule: Dauntless Champions; Strat: Truesilver Aegis; Strat: A Threat Ended; Strat: Aura of Vengeance |
| Companions of Vehemence (Black Templars) | 12 | 5.3 / 4.1 | reroll 2.8, explosives 1.4, crush 0.6, bravery 0.5 | Strat: Devout Push; Strat: Hearts Hardened to Duty; Strat: For the Emperor's Honour!; Strat: Pious Enmity; Strat: Heresy Begets Retribution; Strat: Dread Crusaders |
| Tacticus Attack Force (Salamanders) | 12 | 6.8 / 3.1 | reroll 4.8, explosives 1.2, bravery 0.8, crush 0.1 | Rule: Wrath of the Chapter; Strat: Tactical Focus; Strat: Relentless Assault; Strat: Transhuman Swiftness; Enh: Martial Paragon |
| Wurrband + Dread Mob (Orks) | 12 | 6.6 / 3.4 | reroll 5.5, bravery 1.0, crush 0.1 | Rule: Powers of da Waaagh! / Try Dat Button!; Strat: Dread Power; Strat: Crazed Rampage; Strat: Stomping Juggernaut; Enh: Cybork Boosta |
| Hypercrypt Legion (Necrons) | 10 | 7.3 / 2.7 | reroll 6.1, bravery 1.0, crush 0.2 | Rule: Hyperphasing; Strat: Hyperphasic Recall; Strat: Reanimation Crypts; Strat: Cosmic Precision; Strat: Dimensional Corridor; Strat: Entropic Damping; +2 more |
| Da Big Hunt (Orks) | 10 | 5.5 / 4.1 | reroll 4.8, bravery 0.7 | Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Enh: It Came from da Drops |
| Vanguard Spearhead (Black Templars) | 8 | 6.6 / 3.3 | reroll 5.3, bravery 0.8, explosives 0.4, crush 0.3 | Rule: Shadow Masters; Strat: A Deadly Prize; Strat: Armour of Contempt; Strat: Surgical Strikes; Strat: Strike from the Shadows; Strat: Calculated Feint; +2 more |
| Hallowed Martyrs (Adepta Sororitas) | 8 | 5.9 / 4.1 | reroll 4.1, explosives 1.1, bravery 0.8, crush 0.5 | Strat: Righteous Vengeance; Strat: Divine Intervention; Strat: Sanctified Immolation; Strat: Suffering and Sacrifice; Strat: Praise the Fallen |
| Obeisance Phalanx (Necrons) | 8 | 6.0 / 3.8 | reroll 5.1, bravery 0.8, crush 0.1 | Strat: Nanoassembly Protocols; Strat: Suffer No Rival; Strat: Enslaved Artifice; Strat: Sentinels of Eternity; Strat: Your Time Is Nigh; Strat: Territorial Obsession |
| Terminator Storm Force + Phobos Shock Force (Salamanders) | 8 | 6.0 / 3.9 | reroll 4.3, bravery 1.0, crush 0.4, explosives 0.3 | Rule: Death Blow / Vanguard Ambushers; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction; Strat: Strike from the Shadows; Strat: Transhuman Reactions; +3 more |
| Starshatter Arsenal (Necrons) | 8 | 6.9 / 3.8 | reroll 6.0, bravery 0.9 | Strat: Unyielding Forms; Strat: Merciless Reclamation; Strat: Dimensional Tunnel; Strat: Chronoshift; Strat: Reactive Reposition; Strat: Endless Servitude; +2 more |
| Da Big Hunt + Wreckas (Orks) | 8 | 6.9 / 3.1 | reroll 5.1, bravery 0.9, crush 0.9 | Rule: Da Hunt is On / Wreckin' and Lootin'; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Strat: Gun-Crazy Show-Offs; Strat: Grab It; +1 more |
| Data-Psalm Conclave (Adeptus Mechanicus) | 8 | 6.1 / 3.9 | reroll 5.8, bravery 0.9 | Rule: Benedictions Of The Omnissiah; Strat: Chant of the Remorseless Fist; Strat: Luminescent Blessing; Strat: Incantation of the Iron Soul; Strat: Verse of Vengeance; Strat: Tribute of Emphatic Veneration; +2 more |
| Auxiliary Cadre (T'au Empire) | 6 | 6.3 / 3.7 | reroll 4.8, bravery 0.8, explosives 0.7, crush 0.2 | Rule: Integrated Command Structure |

## Matchups by faction (row's win rate vs column; cells with fewer than 4 games show ·)
| | IA | DG | CK | IK | LoV | D | S | SM | CSM | CD | AS | AC |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Imperial Agents** |  | 72% | 73% | 90% | 69% | 95% | 70% | 43% | 85% | 90% | 75% | 67% |
| **Death Guard** | 28% |  | 66% | 72% | 55% | 83% | 66% | 100% | 80% | 77% | 90% | 100% |
| **Chaos Knights** | 27% | 34% |  | 67% | 57% | 61% | 29% | 62% | 50% | 80% | 50% | 33% |
| **Imperial Knights** | 10% | 28% | 33% |  | 42% | 58% | 25% | 35% | 38% | 100% | 54% | 44% |
| **Leagues of Votann** | 31% | 45% | 43% | 58% |  | 73% | 38% | 55% | 83% | 64% | 38% | 63% |
| **Drukhari** | 5% | 17% | 39% | 42% | 27% |  | 50% | 20% | 70% | 57% | 0% | 50% |
| **Salamanders** | 30% | 34% | 71% | 75% | 63% | 50% |  | 34% | 50% | 50% | 52% | 50% |
| **Space Marines** | 57% | 0% | 38% | 65% | 45% | 80% | 66% |  | 61% | 100% | 89% | 63% |
| **Chaos Space Marines** | 15% | 20% | 50% | 63% | 17% | 30% | 50% | 39% |  | 90% | 44% | 50% |
| **Chaos Daemons** | 10% | 23% | 20% | 0% | 36% | 43% | 50% | 0% | 10% |  | 35% | 28% |
| **Adepta Sororitas** | 25% | 10% | 50% | 46% | 63% | 100% | 48% | 11% | 56% | 65% |  | 38% |
| **Adeptus Custodes** | 33% | 0% | 67% | 56% | 38% | 50% | 50% | 38% | 50% | 72% | 63% |  |

Key: IA = Imperial Agents, DG = Death Guard, CK = Chaos Knights, IK = Imperial Knights, LoV = Leagues of Votann, D = Drukhari, S = Salamanders, SM = Space Marines, CSM = Chaos Space Marines, CD = Chaos Daemons, AS = Adepta Sororitas, AC = Adeptus Custodes.

## Results by situation (first army's win rate; 50% means no bias)
- First army as: defender 46% (2403), attacker 47% (2321)
- First army went first: no 42% (3534), yes 61% (1190)
- Layout: layout-B 45% (1625), layout-C 48% (1555), layout-A 46% (1544)
- Win rate by the army's own Primary Mission: Consecrate 83% (548), Purge and Secure 71% (342), Search and Scour 70% (441), Determined Acquisition 62% (234), Unstoppable Force 62% (543), Surveil the Foe 57% (270), Punishment 56% (314), Inescapable Dominion 55% (358), Destroyer's Wrath 53% (402), Locate and Deny 52% (288), Battlefield Dominance 50% (364), Gather Intel 50% (304), Sabotage 50% (512), Meatgrinder 50% (628), Outmanoeuvre 50% (160), Extract Relic 48% (288), Vital Link 47% (402), Secure Asset 45% (358), Delaying Action 44% (314), Smoke and Mirrors 43% (270), Immovable Object 38% (543), Death Trap 38% (234), Vanguard Operation 30% (441), Reconnaissance Sweep 29% (342), Triangulation 17% (548)

## Health checks
- Errors / timeouts: 18 of 5622 games (0%), 18 of them finished when re-played after a harness fix: async: TypeError: Cannot read properties of null (reading 'flat') / async: ReferenceError: d3 is not defined.
- Games where a side scored 0 VP: 30 (1%).
- Armies at 0% or 100% over 10+ games: V0 0% of 24 (World Eaters, Butchers of Khorne); B4_32 0% of 12 (T'au Empire, Retaliation Cadre).
- Tabling: 20% of games ended with a side wiped out.
