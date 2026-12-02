# Incursion self-play ranking

Source: `run2`, tags league, batch, probe, gauntlet, validate. 3107 games between different armies, 3096 finished (11 errors or timeouts, 0%). 230 armies (45 flagged lists and their games left out). Bootstrap: 60 resamples, intervals are 90%.

## Army ratings (Bradley-Terry, Elo scale)
| # | Army | Faction · Detachment · Disposition | Elo (90% CI) | Games | Win | VP margin (SD) | Pri / Sec VP | Obj held / turn | Tabled them / us | CP spent / left | Decided by round |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | L15 | Death Guard · Virulent Vectorium · take and hold | 2061 (2048–2216) | 110 | 92% | +29.0 (22) | 36.8 / 22.3 | 2.4 | 46% / 2% | 7.5 / 1.7 | 2.8 |
| 2 | E5_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2005 (1888–2107) | 60 | 94% | +31.5 (22) | 38.1 / 25.6 | 2.5 | 27% / 3% | 6.4 / 3.2 | 2.8 |
| 3 | E7_7 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2005 (1906–2140) | 60 | 94% | +29.9 (20) | 35.8 / 24.5 | 2.6 | 33% / 2% | 6.1 / 3.3 | 2.7 |
| 4 | E5_3 | Death Guard · Virulent Vectorium · take and hold | 1991 (1887–2184) | 20 | 95% | +30.9 (17) | 34.4 / 18.9 | 2.5 | 75% / 0% | 7.3 / 1.4 | 2.1 |
| 5 | E7_2 | Death Guard · Virulent Vectorium · take and hold | 1991 (1944–2202) | 20 | 95% | +32.5 (17) | 33.9 / 20.1 | 2.5 | 65% / 0% | 7.0 / 1.5 | 2.5 |
| 6 | V11 | Space Marines (Deathwatch) · Deathwatch Support + Ironstorm Spearhead · disruption | 1988 (1909–2081) | 24 | 73% | +14.3 (27) | 25.8 / 21.3 | 2.0 | 33% / 0% | 6.1 / 3.2 | 2.6 |
| 7 | E1_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1976 (1786–2033) | 72 | 92% | +30.5 (22) | 36.4 / 23.6 | 2.5 | 40% / 3% | 5.9 / 3.3 | 2.4 |
| 8 | E8_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1938 (1878–1983) | 60 | 92% | +30.9 (21) | 36.4 / 22.9 | 2.4 | 47% / 2% | 6.2 / 3.1 | 2.9 |
| 9 | E6_4 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1935 (1799–2169) | 20 | 93% | +31.8 (23) | 36.4 / 24.2 | 2.7 | 55% / 0% | 6.3 / 2.9 | 2.9 |
| 10 | E2_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1915 (1890–2140) | 32 | 88% | +25.7 (20) | 36.0 / 24.4 | 2.5 | 41% / 0% | 6.4 / 2.9 | 2.9 |
| 11 | E6_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1890 (1731–2190) | 20 | 90% | +29.9 (20) | 36.5 / 22.4 | 2.4 | 30% / 0% | 5.8 / 3.4 | 2.8 |
| 12 | DG0_0 | Death Guard · Champions of Contagion · take and hold | 1890 (1835–2172) | 20 | 90% | +26.6 (17) | 34.1 / 22.1 | 2.2 | 35% / 5% | 6.2 / 3.0 | 3.0 |
| 13 | DG6_2 | Death Guard · Shamblerot Vectorium · disruption | 1890 (1874–2240) | 20 | 90% | +20.6 (19) | 27.5 / 20.4 | 2.4 | 50% / 0% | 7.0 / 2.2 | 2.5 |
| 14 | E7_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1890 (1767–2091) | 20 | 90% | +26.0 (22) | 34.4 / 25.4 | 2.4 | 50% / 5% | 5.9 / 3.5 | 3.0 |
| 15 | E8_7 | Death Guard · Tallyband Summoners · disruption | 1890 (1675–1991) | 20 | 90% | +23.1 (20) | 28.2 / 24.5 | 2.5 | 40% / 0% | 5.6 / 3.6 | 3.4 |
| 16 | DG4_0 | Death Guard · Mortarion's Hammer · purge the foe | 1890 (1681–1884) | 20 | 90% | +24.6 (21) | 34.6 / 20.8 | 2.5 | 45% / 0% | 7.5 / 1.4 | 3.0 |
| 17 | E3_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1889 (1740–1917) | 32 | 86% | +19.8 (20) | 34.3 / 22.0 | 2.4 | 31% / 6% | 6.0 / 3.6 | 3.4 |
| 18 | E2_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1883 (1857–2168) | 16 | 81% | +16.4 (26) | 34.6 / 20.6 | 2.2 | 25% / 6% | 6.3 / 3.2 | 2.5 |
| 19 | L60 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1846 (1760–1946) | 88 | 86% | +24.3 (22) | 34.9 / 21.1 | 2.3 | 42% / 1% | 6.1 / 3.1 | 2.8 |
| 20 | E1_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1820 (1745–1951) | 32 | 81% | +26.7 (23) | 35.2 / 21.1 | 2.4 | 44% / 0% | 5.6 / 3.3 | 2.4 |
| 21 | E8_2 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1819 (1660–1924) | 20 | 85% | +22.8 (21) | 34.5 / 22.1 | 2.6 | 55% / 0% | 6.0 / 3.4 | 3.3 |
| 22 | E8_3 | Death Guard · Virulent Vectorium · take and hold | 1819 (1770–2112) | 20 | 85% | +28.1 (23) | 36.4 / 18.5 | 2.3 | 55% / 0% | 7.2 / 1.6 | 2.1 |
| 23 | E8_6 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1819 (1592–2156) | 20 | 85% | +22.3 (26) | 36.3 / 24.1 | 2.4 | 20% / 0% | 7.0 / 2.5 | 3.1 |
| 24 | DG1_2 | Death Guard · Contagion Engines · reconnaissance | 1819 (1667–1836) | 20 | 85% | +21.2 (23) | 31.3 / 20.1 | 2.5 | 45% / 0% | 6.1 / 2.7 | 3.1 |
| 25 | DG2_0 | Death Guard · Death Lord's Chosen · priority assets | 1819 (1851–1994) | 20 | 85% | +17.5 (19) | 26.6 / 20.3 | 2.3 | 45% / 0% | 7.5 / 1.6 | 3.0 |

## What wins: feature attribution
Model A (army-level choices) uses 2120 games; model B (army choices plus units, leaders, enhancements, wargear) uses 2120 games with unit data. Ridge λ=1. Features with fewer than 20 games or fewer than 3 different armies are left out (116 in A, 1233 in B). The intervals resample games, not armies, so they are optimistic for features carried by few armies; treat the Armies column as part of the confidence.

Controls (model A): side p +0.6 pts (-2.8 to +1.4); p is Attacker +0.9 pts (-0.8 to +2.2); p went first +12.7 pts (+9.9 to +13.5).

### Factions (model A) (23 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Faction | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Death Guard | +30.6 (+27.9 to +35.2) ★ | 660 | 29 | 66% |
| 2 | Imperial Agents | +25.4 (+16.9 to +28.3) ★ | 126 | 4 | 75% |
| 3 | Space Marines | +18.1 (+12.9 to +22.3) ★ | 152 | 9 | 58% |
| 4 | Chaos Knights | +16.9 (+7.7 to +23.7) ★ | 360 | 11 | 49% |
| 5 | Orks | +16.6 (+10.1 to +17.5) ★ | 206 | 10 | 54% |
| 6 | Leagues of Votann | +14.5 (+4.5 to +18.2) ★ | 278 | 10 | 55% |
| 7 | Salamanders | +12.2 (+0.3 to +12.3) ★ | 184 | 7 | 53% |
| 8 | Thousand Sons | +11.4 (+2.1 to +16.2) ★ | 108 | 7 | 54% |
| 9 | Emperor's Children | +8.4 (-6.8 to +9.5) | 102 | 6 | 46% |
| 10 | Tyranids | +5.5 (-6.1 to +12.6) | 86 | 4 | 52% |
| 11 | Adeptus Custodes | +5.2 (-3.0 to +10.3) | 124 | 6 | 52% |
| 12 | Astra Militarum | +1.9 (-7.9 to +12.9) | 72 | 5 | 50% |
| 13 | Adepta Sororitas | +1.7 (-4.6 to +6.7) | 178 | 8 | 50% |
| 14 | Necrons | +1.1 (-7.1 to +5.4) | 142 | 10 | 44% |
| 15 | Imperial Knights | -1.0 (-9.1 to +4.6) | 282 | 6 | 44% |
| 16 | Chaos Space Marines | -1.5 (-5.6 to +5.9) | 184 | 6 | 36% |
| 17 | Aeldari | -2.9 (-10.4 to -2.5) ★ | 98 | 6 | 47% |
| 18 | World Eaters | -5.6 (-6.4 to +3.0) | 104 | 8 | 36% |
| 19 | Drukhari | -8.9 (-13.2 to -3.4) ★ | 178 | 10 | 33% |
| 20 | Adeptus Mechanicus | -9.0 (-17.3 to +4.5) | 32 | 3 | 38% |
| 21 | Chaos Daemons | -11.4 (-20.4 to -7.6) ★ | 154 | 6 | 34% |
| 22 | T'au Empire | -26.4 (-33.2 to -16.2) ★ | 150 | 11 | 31% |
| 23 | Black Templars | -28.2 (-29.2 to -21.8) ★ | 84 | 5 | 24% |

### Detachments (model A) (21 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Detachment | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Advanced Acquisition Cadre (T'au Empire) | +16.6 (-0.2 to +30.2) | 54 | 4 | 43% |
| 2 | Virulent Vectorium (Death Guard) | +15.6 (+2.3 to +18.4) ★ | 148 | 4 | 85% |
| 3 | Shamblerot Vectorium (Death Guard) | +12.8 (+8.3 to +27.3) ★ | 60 | 3 | 82% |
| 4 | Dominus Foebreakers (Imperial Knights) | +11.8 (+5.4 to +19.4) ★ | 148 | 4 | 46% |
| 5 | Cryptek Conclave (Necrons) | +8.8 (-0.7 to +20.5) | 80 | 5 | 46% |
| 6 | Mercenary Oathband (Leagues of Votann) | +3.1 (-2.9 to +13.3) | 118 | 3 | 49% |
| 7 | Champions of Contagion (Death Guard) | -0.4 (-14.2 to +8.3) | 60 | 3 | 73% |
| 8 | Bastions of Tyranny (Chaos Knights) | -1.2 (-8.6 to +8.8) | 170 | 3 | 45% |
| 9 | Mortarion's Hammer (Death Guard) | -1.8 (-8.5 to +9.2) | 60 | 3 | 78% |
| 10 | Kauyon (T'au Empire) | -4.4 (-16.0 to +13.6) | 52 | 3 | 22% |
| 11 | Peerless Bladesmen (Emperor's Children) | -4.8 (-10.2 to +10.6) | 54 | 3 | 41% |
| 12 | Realspace Raiders (Drukhari) | -5.0 (-23.8 to +10.0) | 34 | 3 | 29% |
| 13 | Da Big Hunt (Orks) | -5.9 (-11.0 to +9.5) | 40 | 3 | 55% |
| 14 | Houndpack Lance (Chaos Knights) | -6.0 (-24.9 to +4.9) | 44 | 3 | 45% |
| 15 | Death Lord's Chosen (Death Guard) | -7.0 (-16.1 to -0.8) ★ | 60 | 3 | 58% |
| 16 | Contagion Engines (Death Guard) | -7.9 (-16.0 to +2.9) | 142 | 4 | 48% |
| 17 | Warpmeld Pact (Thousand Sons) | -9.7 (-19.7 to -3.1) ★ | 42 | 3 | 48% |
| 18 | Tallyband Summoners (Death Guard) | -13.3 (-21.6 to -9.1) ★ | 60 | 3 | 60% |
| 19 | Flyboyz (Orks) | -17.3 (-21.8 to -9.5) ★ | 48 | 3 | 27% |
| 20 | Flyblown Host (Death Guard) | -18.1 (-25.3 to -9.0) ★ | 60 | 3 | 56% |
| 21 | Paragons of Putrescence (Death Guard) | -20.5 (-29.7 to -16.5) ★ | 142 | 4 | 40% |

### Force Dispositions (model A) (5 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Disposition | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | purge the foe | +9.2 (+8.4 to +12.4) ★ | 826 | 27 | 59% |
| 2 | take and hold | +2.7 (-1.0 to +5.2) | 768 | 37 | 53% |
| 3 | reconnaissance | -1.6 (-2.9 to +1.7) | 826 | 47 | 44% |
| 4 | disruption | -1.7 (-6.6 to +1.8) | 592 | 34 | 49% |
| 5 | priority assets | -9.0 (-11.9 to -7.9) ★ | 804 | 46 | 45% |

### Datasheets (model B, effect per copy) (166 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Unit | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Inceptor Squad (Salamanders) | +18.8 (+2.7 to +22.4) ★ | 140 | 3 | 56% |
| 2 | Forgefiend (World Eaters) | +18.3 (+9.3 to +23.6) ★ | 62 | 4 | 48% |
| 3 | Sanctifiers (Imperial Agents) | +16.2 (+10.3 to +28.3) ★ | 104 | 3 | 82% |
| 4 | Defiler (Death Guard) | +15.9 (+12.6 to +22.9) ★ | 140 | 7 | 81% |
| 5 | Kroot Carnivores (T'au Empire) | +15.4 (-3.0 to +23.0) | 52 | 4 | 34% |
| 6 | Legionaries (Chaos Space Marines) | +15.4 (+8.9 to +28.2) ★ | 82 | 3 | 52% |
| 7 | Plague Marines (Death Guard) | +14.1 (+12.2 to +20.9) ★ | 268 | 10 | 84% |
| 8 | Assault Intercessors with Jump Packs (Black Templars) | +14.0 (+2.6 to +20.7) ★ | 68 | 3 | 24% |
| 9 | Voidweaver (Drukhari) | +12.9 (+10.4 to +20.2) ★ | 22 | 3 | 50% |
| 10 | Malignant Plaguecaster (Death Guard) | +12.6 (+10.5 to +23.6) ★ | 100 | 5 | 76% |
| 11 | Blightlord Terminators (Death Guard) | +11.9 (+9.3 to +17.9) ★ | 268 | 11 | 56% |
| 12 | Ironkin Steeljacks with Heavy Volkanite Disintegrators (Leagues of Votann) | +11.8 (+3.7 to +18.5) ★ | 78 | 4 | 57% |
| 13 | Gretchin (Orks) | +11.6 (+5.9 to +20.7) ★ | 72 | 5 | 44% |
| 14 | Foetid Bloat-drone with Heavy Blight Launcher (Death Guard) | +11.3 (+6.0 to +18.8) ★ | 282 | 8 | 67% |
| 15 | Wartrakks (Orks) | +11.3 (+10.5 to +17.4) ★ | 110 | 3 | 65% |
| … | | | | | |
| 152 | Wracks (Drukhari) | -11.8 (-19.4 to -7.1) ★ | 134 | 5 | 29% |
| 153 | Vespid Stingwings (T'au Empire) | -11.9 (-26.4 to -2.3) ★ | 52 | 3 | 23% |
| 154 | AX-1-0 Tiger Shark (T'au Empire) | -12.0 (-22.7 to -2.6) ★ | 94 | 5 | 27% |
| 155 | Sanctifiers (Adepta Sororitas) | -12.6 (-22.0 to -6.2) ★ | 42 | 3 | 29% |
| 156 | Firestrike Servo-Turrets (Black Templars) | -13.4 (-31.0 to -7.4) ★ | 60 | 4 | 20% |
| 157 | Firesight Team (T'au Empire) | -13.5 (-22.4 to -2.8) ★ | 34 | 3 | 28% |
| 158 | Sanguinary Guard (Space Marines) | -14.6 (-23.8 to -0.9) ★ | 94 | 4 | 59% |
| 159 | Flamers (Chaos Daemons) | -15.5 (-24.6 to +0.8) | 128 | 4 | 32% |
| 160 | Heldrake (World Eaters) | -15.7 (-21.3 to -12.2) ★ | 46 | 3 | 33% |
| 161 | Ophydian Destroyers (Necrons) | -16.2 (-28.6 to -8.8) ★ | 54 | 4 | 40% |
| 162 | Eightbound (World Eaters) | -16.8 (-22.1 to -8.3) ★ | 40 | 3 | 18% |
| 163 | Seekers (Chaos Daemons) | -17.3 (-26.8 to -15.0) ★ | 50 | 3 | 35% |
| 164 | Aleya (Adeptus Custodes) | -23.3 (-32.2 to -15.9) ★ | 52 | 3 | 41% |
| 165 | Terminator Assault Squad (Black Templars) | -28.0 (-32.8 to -7.9) ★ | 76 | 4 | 22% |
| 166 | Imperial Navy Breachers (Imperial Agents) | -33.8 (-40.0 to -26.2) ★ | 38 | 3 | 50% |

### Leader pairings (model B) (7 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Leader | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Lord of Poxes → Plague Marines | +8.3 (-5.6 to +18.7) | 148 | 4 | 90% |
| 2 | Cultist Firebrand → Accursed Cultists | +4.3 (-0.1 to +13.4) | 52 | 3 | 25% |
| 3 | Tech-priest Dominus → Skitarii Rangers | +2.8 (+0.5 to +3.5) ★ | 238 | 3 | 45% |
| 4 | Tech-priest Dominus → Skitarii Vanguard | +2.1 (-1.4 to +7.5) | 172 | 4 | 41% |
| 5 | Cultist Firebrand → Cultist Mob | -2.3 (-8.5 to +1.3) | 108 | 3 | 33% |
| 6 | Dark Commune → Cultist Mob | -2.7 (-6.4 to +0.3) | 54 | 3 | 63% |
| 7 | Traitor Enforcer → Traitor Guardsmen Squad | -17.2 (-29.5 to -10.4) ★ | 68 | 5 | 25% |

### Enhancements (model B) (1 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Enhancement | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Rejuvenating Swarm (Death Guard) | -0.3 (-5.1 to +2.4) | 124 | 3 | 38% |

### Wargear options (model B) (74 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Wargear | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ministorum Priest: 1 holy pistol and 1 power weapon | +15.7 (+6.4 to +23.7) ★ | 130 | 3 | 73% |
| 2 | Traitor Guardsmen Squad: 1 boltgun | +12.4 (+4.2 to +21.2) ★ | 136 | 4 | 38% |
| 3 | Chaos Rhino: 1 havoc launcher or can replace 1 combi-bolter with 1 havoc launcher | +10.5 (+5.8 to +16.7) ★ | 212 | 11 | 63% |
| 4 | War Dog Executioner: 1 daemonbreath meltagun | +10.4 (+4.1 to +14.6) ★ | 54 | 4 | 56% |
| 5 | Plague Marines: 2x 1 blight launcher | +9.5 (+1.8 to +18.4) ★ | 60 | 3 | 80% |
| 6 | War Dog Stalker: 1 havoc multi-launcher | +9.2 (-1.3 to +16.4) | 248 | 3 | 52% |
| 7 | Tech-priest Manipulus: 1 transonic cannon | +9.2 (+7.4 to +14.8) ★ | 122 | 4 | 46% |
| 8 | Chaos Rhino: 1 combi-weapon | +9.2 (+4.0 to +21.0) ★ | 140 | 7 | 64% |
| 9 | Einhyr Champion: 1 darkstar axe | +8.8 (-3.0 to +19.8) | 116 | 3 | 50% |
| 10 | Defiler: 1 ectoplasma destructor | +8.5 (+1.0 to +12.4) ★ | 66 | 4 | 74% |
| … | | | | | |
| 65 | Hekaton Land Fortress: 2 twin ion beamers | -5.9 (-14.6 to +7.6) | 30 | 3 | 42% |
| 66 | Khorne Berzerkers: 1 plasma pistol | -6.0 (-18.3 to -2.6) ★ | 66 | 4 | 42% |
| 67 | Chaos Land Raider: 1 havoc launcher | -8.0 (-16.6 to +2.5) | 134 | 7 | 56% |
| 68 | Chaos Land Raider: 1 combi-bolter | -8.3 (-13.3 to +12.1) | 138 | 4 | 78% |
| 69 | Traitor Guardsmen Squad: 3x 1 Cultist sniper rifle | -8.6 (-19.3 to +0.2) | 30 | 3 | 37% |
| 70 | AX-1-0 Tiger Shark: 2 cyclic ion blasters | -8.8 (-15.9 to -5.6) ★ | 54 | 3 | 30% |
| 71 | Plague Marines: 1 blight launcher | -8.9 (-17.2 to -1.3) ★ | 104 | 5 | 71% |
| 72 | Forgefiend: 2 ectoplasma cannons | -9.5 (-20.8 to +2.1) | 86 | 5 | 37% |
| 73 | Skitarii Rangers: 1 transuranic arquebus | -9.6 (-13.9 to -6.1) ★ | 192 | 5 | 41% |
| 74 | Skitarii Vanguard: 1 transuranic arquebus | -14.4 (-20.0 to -3.9) ★ | 54 | 4 | 37% |

## Unit performance (units incl. attached leaders, 10+ appearances)
Damage = wounds removed by the unit's attacks (mortal wounds from abilities outside an attack are not credited). Survived = still on the table at the end.

### Most damage per 100 pts
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Corsair Voidscarred (Drukhari) | 24 | 88 | 20.6 | 4.3 | 1.38 | 38% | 3.5 | 54% |
| Aquila Kill Team (Imperial Agents) | 1676 | 115 | 18.8 | 6.7 | 1.73 | 71% | 3.5 | 84% |
| Lokhust Heavy Destroyers (Necrons) | 22 | 50 | 15.7 | 7.2 | 0.36 | 14% | 2.8 | 41% |
| Brutalis Dreadnought (Space Marines) | 20 | 160 | 15.5 | 3.3 | 1.90 | 75% | 2.8 | 45% |
| Havocs (Chaos Space Marines) | 58 | 135 | 14.2 | 7.4 | 1.36 | 26% | 3.1 | 38% |
| Sekhetar Robots (Thousand Sons) | 26 | 150 | 13.8 | 5.4 | 1.65 | 58% | 3.2 | 62% |
| Annihilation Barge (Necrons) | 20 | 100 | 13.6 | 5.3 | 0.85 | 40% | 3.4 | 55% |
| Buri Aegnirssen (Leagues of Votann) | 60 | 85 | 13.5 | 5.5 | 1.28 | 35% | 2.9 | 63% |
| Wazbom Blastajet (Orks) | 16 | 215 | 12.8 | 0.7 | 1.81 | 100% | - | 56% |
| Adrax Agatone (Space Marines) | 42 | 90 | 12.6 | 2.9 | 1.00 | 55% | 2.9 | 67% |
| Sanguinary Guard (Space Marines) | 94 | 135 | 12.6 | 2.9 | 1.37 | 71% | 4.2 | 59% |
| Meganobz (Orks) | 72 | 70 | 12.6 | 4.4 | 0.71 | 46% | 3.1 | 42% |
| Brôkhyr Thunderkyn (Leagues of Votann) | 28 | 160 | 12.3 | 3.8 | 1.32 | 64% | 3.3 | 64% |
| The Twin Lance (T'au Empire) | 24 | 240 | 11.9 | 4.6 | 1.88 | 25% | 2.8 | 13% |
| Plague Marines (Death Guard) | 290 | 168 | 11.7 | 6.3 | 1.50 | 64% | 2.8 | 88% |

### Toughest (least damage taken per 100 pts, most often alive at the end)
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Wazbom Blastajet (Orks) | 16 | 215 | 12.8 | 0.7 | 1.81 | 100% | - | 56% |
| Terminator Assault Squad (Black Templars) | 44 | 360 | 3.7 | 2.1 | 1.39 | 100% | - | 18% |
| Deathshroud Terminators + Lord of Contagion (Death Guard) | 20 | 410 | 8.2 | 2.4 | 3.05 | 100% | - | 33% |
| Terminator Assault Squad + Chaplain in Terminator Armour (Black Templars) | 32 | 440 | 3.8 | 2.6 | 1.72 | 100% | - | 28% |
| Blightlord Terminators + Typhus (Death Guard) | 20 | 205 | 7.3 | 1.3 | 1.50 | 95% | 5.0 | 90% |
| Pink Horrors + Daemonic Herald (Thousand Sons) | 20 | 310 | 4.6 | 2.4 | 1.50 | 95% | 5.0 | 45% |
| Mortarion (Death Guard) | 40 | 375 | 5.4 | 1.0 | 1.60 | 93% | 4.7 | 45% |
| Burna-bommer (Orks) | 24 | 125 | 6.7 | 1.9 | 0.75 | 92% | 4.5 | 50% |
| Rotigus (Death Guard) | 20 | 280 | 5.5 | 1.5 | 1.40 | 90% | 4.5 | 55% |
| Wraithblades (Aeldari) | 20 | 280 | 5.2 | 3.9 | 1.35 | 90% | 5.0 | 40% |
| Chaos Land Raider (Death Guard) | 330 | 220 | 9.6 | 1.5 | 1.51 | 89% | 3.7 | 80% |
| Immortals + Overlord (Necrons) | 26 | 220 | 6.3 | 3.3 | 0.88 | 88% | 4.0 | 50% |

## Detachments: CP, Stratagems and rules that never show up
Stratagem keys are the engine's internal names. "Never seen" = the rule, Stratagem or enhancement name never appears in the game log in any game with that detachment (a strong hint it is not simulated or the AI never uses it).
| Detachment | Armies x games | CP spent / left per game | Stratagems used (per game) | Never seen in the log |
|---|---|---|---|---|
| Ordo Xenos Alien Hunters (Imperial Agents) | 840 | 6.3 / 3.2 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.1 | Rule: Deathwatch Mission Tactics; Strat: Armour of Contempt; Strat: Adaptive Tactics; Strat: Rapid Tactical Relocation; Strat: Dragonfire Rounds; Strat: Hellfire Rounds; +1 more |
| Bastions of Tyranny (Chaos Knights) | 266 | 6.4 / 3.4 | reroll 4.3, bravery 0.8, explosives 0.6, crush 0.6 | Rule: Annihilate the Unworthy; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder |
| Virulent Vectorium (Death Guard) | 230 | 7.3 / 1.9 | plaguesurge 1.2, overwhelming-generosity 1.0, creeping-blight 1.0, reroll 1.0 | - |
| Mercenary Oathband (Leagues of Votann) | 204 | 5.9 / 3.9 | reroll 4.7, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Ruthless Reinvestment; Strat: Grand Artifice; Strat: Auxiliary Contract; Strat: New Horizons; Strat: Mobile Exploitation; Strat: Optimal Expenditure; +3 more |
| 1st Company Task Force (Salamanders) | 194 | 6.2 / 3.5 | reroll 3.7, explosives 1.6, bravery 0.9, crush 0.0 | Rule: Extremis-level Threat; Strat: Armour of Contempt; Strat: Heroes of the Chapter; Strat: Terrifying Proficiency; Strat: Duty and Honour; Strat: Orbital Teleportarium; +1 more |
| Valourstrike Lance (Imperial Knights) | 194 | 6.1 / 3.6 | reroll 4.9, bravery 0.9, crush 0.5, challenge 0.0 | Rule: Bold Gallantry; Strat: Thunderstomp; Strat: Full Tilt; Strat: Tactical Foil; Strat: Vow of Retribution; Strat: Run Them Through!; +1 more |
| Traitoris Lance (Chaos Knights) | 184 | 6.5 / 3.2 | reroll 4.1, explosives 0.9, bravery 0.9, crush 0.6 | Rule: Paragons of Terror; Strat: Conquerors Without Mercy; Strat: Imperious Advance; Strat: A Long Leash; Strat: Disdain for the Weak; Strat: Storm of Darkness; +2 more |
| Throne-Bonded Outriders + Dominus Foebreakers (Imperial Knights) | 162 | 5.9 / 3.6 | reroll 4.7, bravery 0.9, crush 0.6, challenge 0.1 | Rule: Driven from Their Lairs / Rain of Devastation; Strat: Honoured to Serve; Strat: Neural Lash; Strat: Helm Conditioning; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; +2 more |
| Daemonic Incursion (Chaos Daemons) | 156 | 6.3 / 3.3 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.4 | Rule: Warp Rifts; Strat: Daemonic Invulnerability; Strat: The Realm of Chaos; Strat: Draught of Terror; Strat: Denizens of the Warp; Strat: Warp Surge; +1 more |
| Contagion Engines + Paragons of Putrescence (Death Guard) | 154 | 8.5 / 2.6 | bloodrust-deluge 2.8, territorial-infection 2.2, reroll 2.1, bravery 0.9 | Rule: Warped and Rusted Animus / Hypervirulent Strains; Strat: Soulrot Flux; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Fellhammer Siege-host (Chaos Space Marines) | 144 | 5.3 / 3.7 | reroll 2.7, explosives 1.5, bravery 0.9, crush 0.2 | Rule: Iron Fortitude; Strat: Pitiless Cannonade; Strat: Point-Blank Destruction; Strat: Persistent Assailants; Strat: Brutal Attrition; Strat: Steadfast Determination; +1 more |
| Exhibition of Slaughter (Drukhari) | 144 | 4.8 / 4.2 | reroll 3.0, explosives 0.8, bravery 0.8, crush 0.2 | Rule: Exacting Cruelty; Strat: Acrobatic Display; Strat: Planned Strikes; Strat: Sculpting the Stage; Enh: Periapt of Torments |
| Brute Bosses (Orks) | 110 | 6.3 / 3.5 | reroll 5.0, bravery 0.9, crush 0.3, challenge 0.0 | - |
| Cryptek Conclave (Necrons) | 80 | 7.0 / 4.0 | reroll 6.0, bravery 0.8, crush 0.3, challenge 0.0 | Strat: Molecular Targeting; Strat: Untapped Power; Strat: Synergistic Empowerment; Strat: Potentiality Syphon; Strat: Microscarab Swarm; Strat: Animus Curse; +2 more |
| Penitent Host (Adepta Sororitas) | 80 | 7.2 / 2.6 | reroll 3.8, explosives 2.2, bravery 0.9, crush 0.3 | Rule: Desperate for Redemption; Strat: Passion of the Penitent; Strat: Purity of Suffering; Strat: Lash of Guilt; Strat: Final Redemption; Strat: Boundless Zeal; +1 more |
| Tallyband Summoners (Death Guard) | 80 | 6.6 / 3.0 | reroll 4.5, avatars-of-decay 1.1, bravery 0.9, crush 0.5 | Rule: Reverberant Rancidity; Strat: Mireslick; Strat: Fleshy Avalanche; Strat: Persistent Pests; Enh: Entropic Knell |
| Brandfast Oathband (Leagues of Votann) | 78 | 5.9 / 3.9 | reroll 5.2, bravery 0.7, crush 0.0 | Rule: Mobile Sensor Relays; Strat: Bastion Running; Strat: Inexorable Efficiency; Strat: Vengeance Flare; Strat: Opportunistic Escalation; Strat: Secure Positions; +2 more |
| Dominus Foebreakers (Imperial Knights) | 74 | 6.3 / 3.5 | reroll 5.0, bravery 0.9, crush 0.7, challenge 0.0 | Rule: Rain of Devastation; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; Strat: Fire Shocked; Enh: Blessed Plate; Enh: Archeotech Autoloaders |
| Chaos Cult (Chaos Space Marines) | 66 | 5.6 / 4.1 | reroll 3.6, explosives 1.0, bravery 0.8, crush 0.2 | Rule: Desperate Devotion / KEYWORDS; Strat: Chosen for Glory; Strat: Infernal Sacrifice; Strat: Crazed Focus; Strat: Selfless Demise; Strat: Reckless Haste; +1 more |
| Champions of Contagion (Death Guard) | 60 | 6.5 / 3.2 | reroll 3.7, blessings-of-filth 1.0, bravery 0.8, explosives 0.6 | Rule: Manifold Maladies; Strat: Malignance Magnified; Strat: Grotesque Fortitude; Strat: Mobile Vector; Strat: Rabid Infusion |
| Contagion Engines (Death Guard) | 60 | 6.7 / 2.8 | reroll 3.0, bloodrust-deluge 1.9, bravery 0.9, explosives 0.5 | Rule: Warped and Rusted Animus; Strat: Soulrot Flux |
| Death Lord's Chosen (Death Guard) | 60 | 7.2 / 2.6 | reroll 2.5, mortarions-teachings 1.3, signal-pox 1.1, blooming-pestilence 0.8 | Strat: Sickening Impact; Enh: Vile Vigour |
| Flyblown Host (Death Guard) | 60 | 6.4 / 3.9 | reroll 5.2, eye-of-the-swarm 1.0, bravery 0.8, crush 0.4 | Rule: Verminous Haze; Strat: Droning Horror |
| Mortarion's Hammer (Death Guard) | 60 | 7.9 / 1.6 | blighted-land 3.0, drawn-to-despair 1.3, bravery 0.8, font-of-filth 0.3 | Strat: Relentless Grind; Strat: Stinking Mire; Strat: Eyestinger Storm; Enh: Bilemaw Blight; Enh: Shriekworm Familiar |
| Paragons of Putrescence (Death Guard) | 60 | 7.3 / 2.6 | reroll 3.5, territorial-infection 2.5, bravery 0.7, crush 0.4 | Rule: Hypervirulent Strains; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Shamblerot Vectorium (Death Guard) | 60 | 6.7 / 2.5 | reroll 3.7, gnawing-hunger 1.8, shock-and-horror 1.0, bravery 0.8 | Strat: Shambling Wall; Strat: Hidden Amongst the Dead; Strat: Grip of the Walking Pox; Enh: Sorrowsyphon; Enh: Witherbone Pipes |
| Advanced Acquisition Cadre (T'au Empire) | 58 | 6.3 / 4.0 | reroll 5.1, bravery 0.8, explosives 0.6, crush 0.2 | Rule: Expert Fieldcraft; Strat: Microdrone Support; Strat: Autoreactive Camouflage; Strat: Marker Beacon |
| Lions of the Emperor (Adeptus Custodes) | 56 | 6.2 / 3.3 | reroll 4.9, bravery 0.9, crush 0.5 | Rule: On Gilded Wings; Strat: Fury of the Emperor; Strat: Unleash the Lions; Strat: Vigil Unending |
| Peerless Bladesmen (Emperor's Children) | 54 | 6.9 / 3.1 | reroll 4.8, crush 0.8, bravery 0.8, explosives 0.5 | Rule: Exquisite Swordsmanship; Strat: Incessant Violence; Strat: Cruel Bladesman; Strat: Deft Parry; Strat: Death Ecstasy; Strat: Terrifying Spectacle; +1 more |
| Houndpack Lance (Chaos Knights) | 52 | 6.1 / 3.3 | reroll 3.9, bravery 0.9, explosives 0.9, crush 0.4 | Rule: Marked Prey; Strat: Hungry for Combat; Strat: Vox-Howl; Strat: Animalistic Rage; Strat: Encircling Pack; Strat: Harrying Hounds; +3 more |
| Kauyon (T'au Empire) | 52 | 6.4 / 3.5 | reroll 4.9, bravery 0.9, explosives 0.5, crush 0.2 | Rule: Patient Hunter; Strat: Point-Blank Ambush; Strat: A Tempting Trap; Strat: Wall of Mirrors; Strat: Coordinate to Engage; Strat: Combat Embarkation; +1 more |
| Warpmeld Pact (Thousand Sons) | 50 | 6.2 / 3.6 | reroll 4.9, bravery 0.8, crush 0.4, explosives 0.1 | Rule: Warpmeld Sacrifice; Strat: Gift of Change; Strat: Deranged Ferocity; Strat: Blessed Transmutations; Strat: Touched by Tzeentch; Strat: Twisted Mirage; +2 more |
| Kroot Hunting Pack (T'au Empire) | 46 | 5.0 / 4.8 | reroll 3.8, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Hunter's Instincts / Skirmish Fighters / KEYWORDS; Strat: Join the Hunt; Strat: A Trap Well Laid; Strat: Hidden Hunters; Strat: The Grisly Feast; Strat: Guerrilla Warriors; +3 more |
| Unending Swarm (Tyranids) | 46 | 6.6 / 3.4 | reroll 5.0, bravery 0.9, crush 0.7, challenge 0.0 | Rule: Insurmountable Odds; Strat: Teeming Masses; Strat: Swarming Masses; Strat: Bounding Advance; Strat: Synaptic Goading; Strat: Preservation Imperative; +2 more |
| Changehost of Deceit (Thousand Sons) | 44 | 6.9 / 3.0 | reroll 5.6, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Infernal Pacts; Strat: Sulphurous Veil; Strat: Deceptive Glamour; Strat: Chronosorcerous Bleed; Strat: Ethereal Phantasm; Strat: Fractal Disjunction; +4 more |
| Imperialis Fleet (Imperial Agents) | 42 | 7.0 / 2.8 | reroll 4.8, explosives 1.0, bravery 0.8, crush 0.4 | Rule: At all Costs; Strat: Close-Quarters Barrage; Strat: Masters of the Void; Strat: Selfless Bodyguard; Strat: Violent Acquisition; Strat: Emperor's Will; +1 more |
| Headhunter Task Force (Space Marines) | 42 | 6.1 / 3.5 | reroll 5.2, bravery 1.0 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Bastions of Tyranny + Iconoclast Fiefdom (Chaos Knights) | 42 | 5.8 / 3.3 | reroll 4.0, bravery 0.8, explosives 0.6, crush 0.4 | Rule: Annihilate the Unworthy / Wretched Thralls; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Veiled Blade Elimination Force (Imperial Agents) | 36 | 6.8 / 2.9 | reroll 4.9, bravery 0.9, explosives 0.9, crush 0.1 | Rule: Extremis Sanction; Strat: Prime Target; Strat: Hyperstimms; Strat: Ensnaring Trap; Strat: Will‑sapping Salvo; Strat: Orbital Oversight; +2 more |
| Realspace Raiders (Drukhari) | 34 | 6.6 / 3.3 | reroll 3.6, explosives 1.8, bravery 0.8, crush 0.4 | Rule: Alliance of Agony; Strat: Insensible to Pain; Strat: Instinctive Spite; Strat: Eager for the Kill; Strat: Fighting Shadows; Strat: Dark Harvest; +4 more |
| Mercurial Host (Emperor's Children) | 32 | 6.1 / 3.8 | reroll 4.6, bravery 0.7, explosives 0.7, crush 0.1 | Rule: Quicksilver Grace; Strat: Capricious Reactions; Strat: Honour the Prince; Strat: Combat Stimms; Strat: Violent Excess; Strat: Dark Vigour; +2 more |
| Tools of Torment (Drukhari) | 32 | 6.9 / 2.8 | reroll 4.2, explosives 1.7, bravery 0.8, crush 0.2 | Rule: Darkest Artifice; Strat: Urgent Metamorphosis; Strat: Salting the Wound; Strat: Dividends of Agony |
| Cult of Blood (World Eaters) | 30 | 6.6 / 3.3 | reroll 4.7, bravery 0.9, crush 0.8, explosives 0.2 | Rule: Idols of Khorne; Strat: Bloodthirsty Horde; Strat: Brazen Idol; Strat: Bloody Vengeance; Strat: Drawn to the Slaughter; Strat: In the Shadow of Brass Idols; +3 more |
| Fulguris Task Force (Space Marines) | 28 | 6.4 / 3.1 | reroll 5.4, bravery 0.9, explosives 0.2, crush 0.1 | Rule: Skystrike; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge |
| Siege Regiment (Astra Militarum) | 28 | 6.9 / 3.0 | reroll 5.0, explosives 1.0, bravery 0.8, crush 0.4 | Rule: Artillery Support; Strat: Trench Fighters; Strat: Callous Sacrifice; Strat: Over the Top; Strat: Furious Fusillade; Strat: Flare Burst; +1 more |
| Anvil Siege Force (Space Marines) | 28 | 6.5 / 3.3 | reroll 5.5, bravery 0.8, explosives 0.2 | Strat: Armour of Contempt; Strat: Rigid Discipline; Strat: Not One Backwards Step; Strat: No Threat Too Great; Strat: Battle Drill Recall; Strat: Hail of Vengeance; +1 more |
| Persecution Prospect (Leagues of Votann) | 28 | 6.3 / 3.6 | reroll 5.4, bravery 0.9 | Rule: Assailed From Every Angle; Strat: Frontier Momentum; Strat: Exposed Flaws; Strat: Ranger Tactics; Strat: Dispersed Formation; Strat: Claimstaker Reflex; +1 more |
| Hearthfyre Arsenal (Leagues of Votann) | 26 | 7.0 / 2.9 | reroll 6.1, bravery 0.7, explosives 0.2, challenge 0.1 | Rule: Optimal Application; Strat: Wall of Steel; Strat: Unwavering Accuracy; Strat: Cogitated Need; Strat: First Concern; Strat: Preventative Purge; +2 more |
| Iconoclast Fiefdom (Chaos Knights) | 24 | 6.4 / 3.4 | reroll 4.8, bravery 0.8, explosives 0.5, crush 0.3 | Rule: Wretched Thralls; Strat: Avenge the Masters!; Strat: Dark Sacrifice; Strat: Coursing Thralls |
| Farseekers + Armoured Trailblazers (Leagues of Votann) | 24 | 6.3 / 3.6 | reroll 5.4, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Eye of the Hunt / Sagitaur Spearhead; Strat: No Shot Wasted; Strat: Economy of Motion; Strat: Scornful Analysis; Strat: Built to Last; Strat: Coordinated Crossfire; +1 more |
| Cabal of Chaos (Chaos Space Marines) | 24 | 6.3 / 3.7 | reroll 4.6, explosives 1.1, bravery 0.8, crush 0.5 | Rule: Empyric Wellspring; Strat: Infernal Vigour; Strat: Fleshy Curse; Strat: Wreathed in Warpflame |
| Wreckas (Orks) | 24 | 5.9 / 4.1 | reroll 4.7, bravery 0.8, crush 0.4 | Rule: Wreckin' and Lootin'; Strat: Gun-Crazy Show-Offs; Strat: Grab It; Strat: Drive-by Bustin' |
| Heroes of the Uprising (Genestealer Cults) | 24 | 7.3 / 2.7 | reroll 4.8, explosives 1.8, bravery 0.9, crush 0.3 | Rule: Killer Reputation; Strat: Living Up to Legend; Strat: Surging Broodworship; Strat: Loyal to the End |
| Honoured Companions (Adeptus Custodes) | 24 | 6.3 / 3.7 | reroll 5.7, bravery 0.6, challenge 0.0 | Rule: Companion's Watch; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle |
| Ironclad Champions + Gravis Linebreaker Force (Black Templars) | 24 | 6.2 / 3.8 | reroll 4.5, explosives 1.2, bravery 0.5, crush 0.0 | Rule: Enduring Vengeance / Walking Fortress; Strat: Adamantine Terror; Strat: Upstoppable Advance; Strat: Mercy Is Weakness; Strat: Armoured Impact; Strat: Annihilating Force; +1 more |
| Cavalcade of Chaos + Warptide (Chaos Daemons) | 24 | 8.2 / 4.9 | reroll 7.3, bravery 0.8, crush 0.1, counter 0.0 | Rule: Unholy Avalanche / Shudderblink; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Incorporeal Entities; Strat: Daemonic Infestation; +1 more |
| Vessels of Wrath (World Eaters) | 24 | 6.1 / 3.7 | reroll 4.0, explosives 1.0, bravery 0.9, crush 0.3 | Rule: Wrath of Khorne; Strat: Scorn the Witch; Strat: Aspire to Infamy; Strat: Punish the Craven; Enh: Archslaughterer |
| Eldritch Raiders (Aeldari) | 24 | 6.2 / 3.6 | reroll 5.3, bravery 1.0, crush 0.2, explosives 0.0 | Rule: Yriel's Own / Veterans of the Void; Strat: No Prey Too Big; Strat: Yriel's Example; Strat: Withdraw and Reinforce; Strat: Raiders' Spoils; Strat: Ruthless Killers; +1 more |
| Armoured Warhost (Aeldari) | 24 | 6.6 / 3.1 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.5 | Rule: Skilled Crews; Strat: Layered Wards; Strat: Vectored Engines; Strat: Soulsight |
| Madcap Meks + Da Big Hunt (Orks) | 24 | 6.7 / 3.3 | reroll 5.8, bravery 0.8, challenge 0.0 | Rule: Unpredictable Genius / Da Hunt is On; Strat: Vindictive Artillerists; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters |
| Firestorm Assault Force (Space Marines) | 24 | 6.5 / 3.4 | reroll 5.7, bravery 0.8 | Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; Strat: Burning Vengeance; +1 more |
| Synaptic Nexus (Tyranids) | 24 | 7.3 / 2.7 | reroll 5.4, crush 1.0, bravery 0.9 | Rule: Synaptic Imperatives; Strat: Irresistible Will; Strat: Synaptic Channelling; Strat: Reinforced Hive Node; Strat: Imperative Dominance; Strat: Override Instincts; +1 more |
| Fist of the God-Emperor (Black Templars) | 24 | 7.0 / 2.9 | reroll 4.7, explosives 1.5, bravery 0.7, challenge 0.1 | Rule: Purge and Sanctify; Strat: Doctrinal Flexibility; Strat: Avowed Destruction; Strat: Angels Defiant |
| Butchers of Khorne (World Eaters) | 24 | 6.1 / 3.4 | reroll 4.6, bravery 0.9, crush 0.6 | Rule: Adamantine Avalanche; Strat: Wrath Beyond Reason; Strat: A Trophy for the Throne; Strat: Focused Ferocity |
| Sacred Champions + Chorus of Condemnation (Adepta Sororitas) | 24 | 5.8 / 3.5 | reroll 2.7, explosives 2.0, bravery 0.8, crush 0.3 | Rule: Holy Quest / Angelic Judgement; Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Strat: Devastating Reprise; Strat: Harmonised Exorcism; +2 more |
| Veterans of the Long War (Chaos Space Marines) | 24 | 6.0 / 3.0 | reroll 3.5, explosives 1.7, bravery 0.8, crush 0.1 | Rule: Focus of Hatred; Strat: Let the Galaxy Burn; Strat: Contemptuous Disregard; Strat: Bringers of Despair; Strat: Endless Ire; Strat: Millennia of Experience; +1 more |
| Hunting Warpack (Chaos Knights) | 24 | 6.3 / 3.1 | reroll 3.5, explosives 1.4, bravery 1.0, crush 0.5 | Rule: Scenting Fear; Strat: Stalking Focus; Strat: Insensate Bloodthirst; Strat: Leash of the Masters |
| Flyboyz (Orks) | 24 | 6.0 / 3.4 | reroll 4.6, bravery 1.0, crush 0.3, counter 0.0 | Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Sanctified Orators (Adepta Sororitas) | 24 | 6.1 / 3.3 | reroll 3.9, explosives 2.0, bravery 1.0, crush 0.1 | Rule: Hymns of Battle |
| Firestorm Assault Force (Salamanders) | 24 | 6.4 / 3.5 | reroll 3.9, explosives 1.4, bravery 0.9, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Wurrband + Flyboyz (Orks) | 24 | 6.3 / 3.5 | reroll 4.9, bravery 1.0, crush 0.4 | Rule: Powers of da Waaagh! / Skyborne Loons; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Deathwatch Support + Ironstorm Spearhead (Space Marines) | 24 | 6.1 / 3.2 | reroll 5.1, bravery 1.0, challenge 0.0 | Rule: Mission Tactics / Ironstorm Auto-targeters; Strat: Hellfire Rounds; Strat: Kraken Rounds; Strat: Dragonfire Rounds; Strat: Blackstar Extraction; Strat: Might of the Machine Spirit; +2 more |
| Court of the Phoenician (Emperor's Children) | 24 | 6.3 / 3.4 | reroll 4.6, crush 0.8, bravery 0.8, counter 0.0 | Rule: Sensational Performance / Master of the Pageant; Strat: Close-Quarters Excruciation; Strat: Sinuous Breach; Strat: Prideful Superiority; Strat: Contemptuous Disregard; Strat: Catalytic Stimulus; +2 more |
| Immaterial Interdiction (Grey Knights) | 24 | 6.2 / 3.6 | reroll 4.5, bravery 0.8, explosives 0.6, crush 0.2 | Rule: Echojump; Strat: Blades from the Beyond; Strat: Responsive Displacement; Strat: By Thought Alone |
| Army of Faith (Adepta Sororitas) | 24 | 8.9 / 4.5 | reroll 5.8, explosives 1.7, bravery 0.8, crush 0.6 | Rule: Sacred Rites; Strat: Shield of Faith; Strat: Light of the Emperor; Strat: Divine Guidance; Strat: Faith and Fury; Strat: Angelic Descent; +1 more |
| Rad-Zone Corps (Adeptus Mechanicus) | 24 | 5.3 / 3.8 | reroll 4.5, bravery 0.9, crush 0.5 | Rule: Rad-bombardment; Strat: Aggressor Imperative; Strat: Baleful Halo; Strat: Pre-Calibrated Purge Solution; Strat: Bulwark Imperative; Strat: Extinction Order; +2 more |
| Brazen Engines (World Eaters) | 24 | 6.0 / 3.2 | reroll 3.8, explosives 1.0, bravery 0.7, crush 0.5 | Rule: Rampaging Terrors; Strat: Apoplectic Clarity; Strat: Goaded to Fury; Strat: Trail of Destruction |
| Vanguard Onslaught (Tyranids) | 24 | 6.4 / 3.6 | reroll 5.2, crush 0.6, bravery 0.6 | Rule: Questing Tendrils; Strat: Assassin Beasts; Strat: Surprise Assault; Strat: Unseen Lurkers; Strat: Invisible Hunter; Strat: Seeded Broods; +1 more |
| Flyboyz + Blitz Brigade (Orks) | 24 | 5.8 / 3.8 | reroll 4.3, bravery 1.0, crush 0.5 | Rule: Skyborne Loons / Unstoppable Momentum; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion; Strat: Impending Krunch; Strat: Keep It Runnin'; +1 more |
| Renegade Warband (Chaos Space Marines) | 22 | 6.8 / 2.9 | reroll 3.4, explosives 2.5, bravery 0.8, challenge 0.0 | Rule: Slaves to None / Vendetta / Twisted Doctrine; Strat: Corrupted Munitions; Strat: Vengeful Destruction; Strat: Never Outgunned; Strat: Renegade Claim; Strat: Reavers' Reaction; +2 more |
| Xenocult Masses (Genestealer Cults) | 22 | 7.1 / 2.8 | reroll 4.2, explosives 1.7, bravery 0.9, crush 0.5 | Rule: Hordes of the Faithful; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail |
| Sanctified Orators + Chorus of Condemnation (Adepta Sororitas) | 22 | 6.9 / 3.0 | reroll 4.8, explosives 2.5, bravery 0.8, challenge 0.1 | Rule: Hymns of Battle / Angelic Judgement; Strat: Devastating Reprise; Strat: Harmonised Exorcism; Strat: Inspirational Battle Canticles; Enh: Clarion of Urgency |
| Shadow Legion (Chaos Daemons) | 22 | 7.5 / 2.3 | reroll 4.9, explosives 1.6, bravery 1.0 | Rule: Thralls of the First Prince / First Prince of Chaos; Strat: Encroaching Darkness; Strat: Death Denied; Strat: Shade Path; Strat: Spiteful Demise; Strat: Channelled Wrath; +1 more |
| Might of the Moritoi (Adeptus Custodes) | 22 | 6.2 / 3.5 | reroll 5.3, bravery 0.9 | Rule: Moritoi Ancients; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught |
| Auric Champions (Adeptus Custodes) | 20 | 5.5 / 4.5 | reroll 4.6, bravery 0.9, crush 0.1 | Rule: Assemblage of Might; Strat: Duty Unto Death; Strat: Gilded Champion; Enh: Shroud of the Hidden Blade |
| Hand of the Dynasty + The Phaeron's Armoury (Necrons) | 20 | 6.5 / 3.5 | reroll 5.5, bravery 0.8, challenge 0.1, crush 0.1 | Rule: Hypermotility Protocols / Empowered Engines; Strat: Dominance Protocols; Strat: Will of the Conqueror; Strat: Nanosaturation; Strat: Particle Pulse; Strat: Cosmic Storm; +1 more |
| Firestorm Assault Force (Black Templars) | 20 | 6.8 / 3.2 | reroll 4.6, explosives 1.5, bravery 0.6, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Champions of Faith (Adepta Sororitas) | 20 | 6.4 / 3.4 | reroll 3.9, explosives 2.1, bravery 0.7, crush 0.2 | Strat: Path of the Righteous; Strat: Bastion of Faith; Strat: To the Heart of Heresy; Strat: Shield of Denial; Strat: Indefatigable Dedication; Strat: Suffer Not the Unfaithful |
| The Phaeron's Armoury (Necrons) | 20 | 6.4 / 3.6 | reroll 5.4, bravery 0.7, crush 0.2, challenge 0.1 | Rule: Empowered Engines; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave |
| Steel Hammer (Astra Militarum) | 20 | 6.5 / 3.3 | reroll 4.8, explosives 1.2, bravery 0.8, crush 0.2 | Rule: Ceaseless Cannonade; Strat: Accuracy Under Pressure; Strat: Engine of Wrath; Strat: Adamantine Behemoth; Strat: Imposing Arrival; Strat: Withering Firepower; +1 more |
| Corsair Coterie (Aeldari) | 20 | 6.2 / 3.9 | reroll 4.0, bravery 0.8, explosives 0.8, crush 0.7 | Rule: Relentless Raiders / Veterans of the Void; Strat: Pirates' Due; Strat: Vengeful Sorrow; Strat: Lethal Ruse; Strat: Cloak and Shadow; Strat: Into the Breach; +1 more |
| Ordo Hereticus Purgation Force (Imperial Agents) | 20 | 6.4 / 3.5 | reroll 4.3, explosives 1.4, bravery 0.7 | Rule: Root out Heresy; Strat: Dispense Justice; Strat: Execution Order; Strat: Line of Fire; Strat: Exact Punishment; Strat: Inviolate Jurisdiction; +1 more |
| Ordo Malleus Daemon Hunters (Imperial Agents) | 20 | 6.0 / 3.8 | reroll 4.3, bravery 0.9, explosives 0.7, crush 0.1 | Rule: Destroy the Daemonic; Strat: Ritual of Warding; Strat: Rites of Exorcism; Strat: Steel Heart; Strat: Psybolt Ammunition; Strat: Truesilver Armour; +1 more |
| Spirit Conclave (Aeldari) | 18 | 5.7 / 3.9 | reroll 4.3, bravery 0.7, explosives 0.6, crush 0.2 | Rule: Shepherds of the Dead; Strat: Seer's Eye; Strat: Crushing Strides; Strat: Wraithbone Armour; Strat: Blades from Beyond; Strat: Soul Bridge; +1 more |
| Covenite Coterie (Drukhari) | 18 | 6.6 / 3.2 | reroll 4.0, explosives 1.4, bravery 1.0, crush 0.1 | Rule: Stitchflesh Abominations; Strat: Connoisseurs of Pain; Strat: Poisoner's Art; Strat: Symphony of Suffering; Strat: Postmortality; Strat: Enfolding Nightmare; +2 more |
| Solar Watch (Adeptus Custodes) | 18 | 5.6 / 4.4 | reroll 4.5, bravery 0.9, crush 0.1, challenge 0.1 | Rule: Talon Sortie; Strat: At Spear's Length; Strat: Gravimetric Grenade; Strat: Inexorable; Enh: Sally Forth |
| Sekhetar Cohort + Ritual of Regeneration (Thousand Sons) | 16 | 6.4 / 3.4 | reroll 4.4, bravery 0.9, explosives 0.8, crush 0.3 | Rule: Ensorcelled Animus / Sorcerous Invigoration; Strat: Ectoplasmic Extrusion; Strat: Arcane Venting; Strat: Warp Fields; Strat: Multitudinous Limbs; Strat: Relentless Rebirth; +1 more |
| Hammer of the Emperor (Astra Militarum) | 16 | 5.9 / 3.8 | reroll 4.6, explosives 0.9, bravery 0.8, crush 0.1 | Rule: Iron Tread; Strat: Blazing Advance; Strat: Furious Cannonade; Strat: Final Hour; Strat: Tactical Withdrawal; Strat: Crash Through; +1 more |
| Terminator Storm Force (Salamanders) | 16 | 7.3 / 2.8 | reroll 4.1, explosives 2.1, bravery 0.8, crush 0.3 | Rule: Death Blow; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction |
| Fulguris Task Force + Gauntlet Task Force (Space Marines) | 16 | 5.3 / 4.7 | reroll 4.4, bravery 0.8, crush 0.1 | Rule: Skystrike / Combined Deployment; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge; Strat: Duty Is Never Done; Strat: Storm and Secure; +1 more |
| Retaliation Cadre (T'au Empire) | 14 | 6.7 / 3.2 | reroll 4.4, explosives 1.1, bravery 1.0, crush 0.3 | Rule: Bonded Heroes; Strat: The Arro'kon Protocol; Strat: Fail-Safe Detonator; Strat: The Torchstar Gambit; Strat: The Shortened Blade; Strat: Grav-Inhibitor Field; +2 more |
| Gauntlet Task Force (Salamanders) | 14 | 6.4 / 3.3 | reroll 3.6, explosives 1.8, bravery 0.7, crush 0.2 | Rule: Combined Deployment; Strat: Duty Is Never Done; Strat: Storm and Secure; Strat: Aggressive Disembarkation; Enh: Damocles-class Uplink |
| Berzerker Warband (World Eaters) | 14 | 5.6 / 4.1 | reroll 4.1, bravery 0.9, crush 0.4, explosives 0.3 | Rule: Relentless Rage; Strat: Frenzied Resilience; Strat: Hack and Slash; Strat: Blood Offering; Strat: Skulls for the Skull Throne!; Strat: Apoplectic Frenzy; +2 more |
| Vanguard Spearhead (Black Templars) | 8 | 6.6 / 3.3 | reroll 5.3, bravery 0.8, explosives 0.4, crush 0.3 | Rule: Shadow Masters; Strat: A Deadly Prize; Strat: Armour of Contempt; Strat: Surgical Strikes; Strat: Strike from the Shadows; Strat: Calculated Feint; +2 more |
| Hallowed Martyrs (Adepta Sororitas) | 8 | 5.9 / 4.1 | reroll 4.1, explosives 1.1, bravery 0.8, crush 0.5 | Strat: Righteous Vengeance; Strat: Divine Intervention; Strat: Sanctified Immolation; Strat: Suffering and Sacrifice; Strat: Praise the Fallen |
| Hexwarp Thrallband (Thousand Sons) | 8 | 7.4 / 2.5 | reroll 4.6, crush 1.0, bravery 0.9, explosives 0.9 | Rule: Flow of Magic; Strat: Kaleidoscopic Tempest; Strat: Warding Hex; Strat: Through the Veil; Strat: Strands of Time; Strat: Wrath of the Doomed; +1 more |
| Cohort Acquisitus (Adeptus Mechanicus) | 8 | 6.6 / 3.4 | reroll 5.1, bravery 1.0, crush 0.6, challenge 0.4 | Rule: Noospheric Recon; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition |
| Obeisance Phalanx (Necrons) | 8 | 6.0 / 3.8 | reroll 5.1, bravery 0.8, crush 0.1 | Strat: Nanoassembly Protocols; Strat: Suffer No Rival; Strat: Enslaved Artifice; Strat: Sentinels of Eternity; Strat: Your Time Is Nigh; Strat: Territorial Obsession |
| Mechanised Assault (Astra Militarum) | 8 | 5.9 / 4.1 | reroll 4.6, explosives 1.3, bravery 0.8 | Rule: Armoured Fist; Strat: Clear and Secure; Strat: Swift Interception; Strat: Hasty Extraction; Strat: Rapid Dispersal; Strat: Move Out; +1 more |
| Terminator Storm Force + Phobos Shock Force (Salamanders) | 8 | 6.0 / 3.9 | reroll 4.3, bravery 1.0, crush 0.4, explosives 0.3 | Rule: Death Blow / Vanguard Ambushers; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction; Strat: Strike from the Shadows; Strat: Transhuman Reactions; +3 more |
| Hypercrypt Legion (Necrons) | 8 | 7.3 / 2.8 | reroll 6.0, bravery 1.0, crush 0.3 | Rule: Hyperphasing; Strat: Hyperphasic Recall; Strat: Reanimation Crypts; Strat: Cosmic Precision; Strat: Dimensional Corridor; Strat: Entropic Damping; +2 more |
| Kabalite Cartel (Drukhari) | 8 | 6.4 / 3.6 | reroll 3.5, explosives 1.9, bravery 1.0 | Rule: Murderous Agenda; Strat: Taken Alive; Strat: Making a Point; Strat: Tailored Toxins; Strat: Enemies Without Number; Strat: Double-Cross; +3 more |
| Taktikal Brigade (Orks) | 8 | 5.0 / 4.9 | reroll 3.8, bravery 0.8, crush 0.5 | Rule: Suspiciously Well Organised; Strat: While Their Backs Are Turned; Strat: Mind Mostly on the Mission; Strat: Dubious Restraint; Enh: Kill Kommanda |
| Guardians of the Throne (Adeptus Custodes) | 8 | 6.4 / 3.4 | reroll 5.1, bravery 1.0, challenge 0.1, crush 0.1 | Rule: Martial Mastery; Strat: Superhuman Focus; Strat: Shield of Honour; Strat: Unlimited Endurance; Strat: Swift As the Eagle; Strat: In Auramite Clad; +2 more |
| Da Big Hunt + Wreckas (Orks) | 8 | 6.9 / 3.1 | reroll 5.1, bravery 0.9, crush 0.9 | Rule: Da Hunt is On / Wreckin' and Lootin'; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Strat: Gun-Crazy Show-Offs; Strat: Grab It; +1 more |
| Fateful Performance (Aeldari) | 8 | 6.3 / 3.3 | reroll 4.4, bravery 1.0, crush 0.8, explosives 0.1 | Rule: Acrobatic Onslaught; Strat: Exit the Stage; Strat: Deceptive Feint; Strat: Heroes' Fall |
| Assault Brethren + Terminator Storm Force (Space Marines) | 8 | 5.5 / 4.5 | reroll 4.6, bravery 0.6, crush 0.3 | Rule: Assault Mastery / Death Blow; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; +1 more |
| Kult of Speed (Orks) | 8 | 6.6 / 3.4 | reroll 5.6, bravery 0.6, crush 0.4 | Rule: Adrenaline Junkies; Strat: Speediest Freeks; Strat: Delicious Eating Squigs; Strat: Dakkastorm |
| Cavalcade of Chaos (Chaos Daemons) | 8 | 7.4 / 2.5 | reroll 6.6, bravery 0.8 | Rule: Unholy Avalanche; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil |
| Hallowed Conclave (Grey Knights) | 8 | 6.5 / 3.5 | reroll 3.8, explosives 1.8, bravery 0.9, crush 0.1 | Rule: Duty Before All; Strat: Giants of the Battlefield; Strat: Point-Blank Purgation; Strat: Unending Fidelity; Strat: Grind Them Underfoot; Strat: Precognitive Strategies; +1 more |
| Legion of Excess (Chaos Daemons) | 8 | 6.6 / 3.4 | reroll 5.5, bravery 0.9, explosives 0.3 | Rule: Beguiling Aura / Seductive Gambit; Strat: Archagonists; Strat: Overwhelming Excess; Strat: Cavalcade of Blades; Strat: Rapturous Agony; Strat: Phantasmal Longing; +1 more |
| Needgaârd Oathband (Leagues of Votann) | 8 | 7.1 / 2.9 | reroll 5.5, bravery 1.0, crush 0.5, explosives 0.1 | Rule: Martial Leverage; Strat: Huntr's Mark; Strat: Ancestral Sentence; Strat: Honour of the Hold; Strat: Ordered Retreat; Strat: Reactive Reprisal; +2 more |
| Spearhead-At-Arms (Imperial Knights) | 8 | 6.8 / 3.3 | reroll 5.5, bravery 0.9, crush 0.6 | Rule: Knightly Teachings; Strat: Exemplar's Wisdom; Strat: Thin Their Ranks; Strat: Virtue of Courage; Strat: Let Duty Be Your Shield; Strat: Mantle of the Mentor; +3 more |
| Assault Brethren (Black Templars) | 8 | 6.3 / 3.8 | reroll 4.6, explosives 0.9, bravery 0.6, challenge 0.1 | Rule: Assault Mastery; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Enh: Imperium's Sword |
| Windrider Host (Aeldari) | 8 | 6.0 / 3.9 | reroll 4.6, explosives 1.5, bravery 0.5, crush 0.4 | Rule: Ride the Wind; Strat: Death from on High; Strat: Spiralling Evasion; Strat: Focused Firepower; Strat: Overflight; Strat: Wind of Blades; +1 more |
| Da Big Hunt (Orks) | 8 | 5.3 / 4.3 | reroll 4.5, bravery 0.8 | Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Enh: It Came from da Drops |
| Data-Psalm Conclave (Adeptus Mechanicus) | 8 | 6.1 / 3.9 | reroll 5.8, bravery 0.9 | Rule: Benedictions Of The Omnissiah; Strat: Chant of the Remorseless Fist; Strat: Luminescent Blessing; Strat: Incantation of the Iron Soul; Strat: Verse of Vengeance; Strat: Tribute of Emphatic Veneration; +2 more |
| Plague Legion (Chaos Daemons) | 8 | 6.0 / 4.0 | reroll 4.5, explosives 1.0, bravery 0.9 | Rule: Melancholic Miasma; Strat: Seeping Virulence; Strat: Fever Visions; Strat: Murkshadows; Strat: Plague of Woes; Strat: Rot and Renewal; +1 more |
| Dêlve Assault Shift (Leagues of Votann) | 6 | 7.3 / 2.7 | reroll 6.0, bravery 1.0, crush 0.2, challenge 0.2 | Rule: Fury From The Dêlve; Strat: Cyberstimm Infusion; Strat: Weavewërke Buttress; Strat: Tectonic Fracture; Strat: Unstoppable Force; Strat: Hidden Accessways; +2 more |
| Kabalite Agonysts (Drukhari) | 6 | 7.0 / 2.5 | reroll 4.3, explosives 1.7, bravery 1.0, crush 0.3 | Rule: Contracted Harvest; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Enh: Towering Arrogance |
| Kabalite Agonysts + Exhibition of Slaughter (Drukhari) | 6 | 7.0 / 3.0 | reroll 4.7, bravery 1.0, explosives 0.8, crush 0.5 | Rule: Contracted Harvest / Exacting Cruelty; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Strat: Acrobatic Display; Strat: Planned Strikes; +1 more |
| Sacred Champions (Adepta Sororitas) | 6 | 7.5 / 2.5 | reroll 4.7, explosives 2.0, bravery 0.7, challenge 0.2 | Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Enh: Perfervid Haste |
| Tactical Brethren (Space Marines) | 6 | 5.8 / 4.0 | reroll 4.8, bravery 1.0 | Rule: Tactical Mastery; Strat: Armour of Contempt; Strat: Domination Fire; Strat: Masterful Tactics |
| Starshatter Arsenal (Necrons) | 6 | 6.7 / 3.3 | reroll 5.7, bravery 1.0 | Strat: Unyielding Forms; Strat: Merciless Reclamation; Strat: Dimensional Tunnel; Strat: Chronoshift; Strat: Reactive Reposition; Strat: Endless Servitude; +2 more |
| Goretrack Onslaught (World Eaters) | 6 | 6.3 / 3.7 | reroll 4.2, explosives 1.3, bravery 0.8 | Rule: Rush to the Fray; Strat: Smash Through; Strat: Full-Throttle Assault; Strat: Unrelenting Advance; Strat: Aggressive Disembarkation; Strat: Endless Pursuit of Violence; +1 more |
| Lords of Dread (Chaos Knights) | 6 | 7.0 / 3.0 | reroll 4.0, explosives 1.7, bravery 1.0, crush 0.3 | Rule: Tyrannical Court; Strat: Crushed Like Vermin; Strat: Trophy Hunter; Strat: Titanic Duel; Strat: Runes of Disdain; Strat: Spiteful Demise; +2 more |

## Matchups by faction (row's win rate vs column; cells with fewer than 4 games show ·)
| | IA | DG | CK | IK | LoV | CSM | S | O | D | CD | AS | SM |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Imperial Agents** |  | 72% | 73% | 90% | 68% | 88% | 71% | 83% | 96% | 93% | 88% | 54% |
| **Death Guard** | 28% |  | 66% | 71% | 56% | 80% | 66% | 75% | 82% | 77% | 90% | 100% |
| **Chaos Knights** | 27% | 34% |  | 64% | 58% | 61% | 21% | 47% | 70% | 75% | 50% | 60% |
| **Imperial Knights** | 10% | 29% | 36% |  | 34% | 50% | 33% | 53% | 50% | · | 54% | 28% |
| **Leagues of Votann** | 32% | 44% | 42% | 66% |  | 90% | 55% | 35% | 69% | 50% | 30% | 57% |
| **Chaos Space Marines** | 12% | 20% | 39% | 50% | 10% |  | 25% | 25% | 75% | 75% | 50% | 60% |
| **Salamanders** | 29% | 34% | 79% | 67% | 45% | 75% |  | 79% | · | · | 71% | 33% |
| **Orks** | 17% | 25% | 53% | 47% | 65% | 75% | 21% |  | · | 100% | 50% | 13% |
| **Drukhari** | 4% | 18% | 30% | 50% | 31% | 25% | · | · |  | 67% | 0% | 0% |
| **Chaos Daemons** | 7% | 23% | 25% | · | 50% | 25% | · | 0% | 33% |  | 40% | 0% |
| **Adepta Sororitas** | 13% | 10% | 50% | 46% | 70% | 50% | 29% | 50% | 100% | 60% |  | 0% |
| **Space Marines** | 46% | 0% | 40% | 72% | 43% | 40% | 67% | 88% | 100% | 100% | 100% |  |

Key: IA = Imperial Agents, DG = Death Guard, CK = Chaos Knights, IK = Imperial Knights, LoV = Leagues of Votann, CSM = Chaos Space Marines, S = Salamanders, O = Orks, D = Drukhari, CD = Chaos Daemons, AS = Adepta Sororitas, SM = Space Marines.

## Results by situation (first army's win rate; 50% means no bias)
- First army as: defender 45% (1606), attacker 46% (1490)
- First army went first: no 41% (2303), yes 59% (793)
- Layout: layout-B 44% (1077), layout-C 47% (1013), layout-A 44% (1006)
- Win rate by the army's own Primary Mission: Consecrate 87% (422), Purge and Secure 73% (192), Unstoppable Force 65% (410), Search and Scour 64% (226), Destroyer's Wrath 61% (288), Determined Acquisition 59% (138), Locate and Deny 58% (130), Punishment 57% (244), Inescapable Dominion 54% (212), Surveil the Foe 53% (184), Battlefield Dominance 50% (204), Gather Intel 50% (172), Sabotage 50% (280), Meatgrinder 50% (556), Outmanoeuvre 50% (88), Smoke and Mirrors 47% (184), Secure Asset 46% (212), Delaying Action 43% (244), Extract Relic 42% (130), Death Trap 41% (138), Vital Link 39% (288), Vanguard Operation 36% (226), Immovable Object 35% (410), Reconnaissance Sweep 27% (192), Triangulation 13% (422)

## Health checks
- Errors / timeouts: 12 of 4036 games (0%), 12 of them finished when re-played after a harness fix: async: TypeError: Cannot read properties of null (reading 'flat').
- Games where a side scored 0 VP: 22 (1%).
- Armies at 0% or 100% over 10+ games: V0 0% of 24 (World Eaters, Butchers of Khorne).
- Tabling: 24% of games ended with a side wiped out.
