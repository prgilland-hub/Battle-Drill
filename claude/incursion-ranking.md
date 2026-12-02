# Incursion self-play ranking

Source: `run2`, tags league, batch, probe, gauntlet, validate. 3733 games between different armies, 3716 finished (17 errors or timeouts, 0%). 381 armies (45 flagged lists and their games left out). Bootstrap: 60 resamples, intervals are 90%.

## Army ratings (Bradley-Terry, Elo scale)
| # | Army | Faction · Detachment · Disposition | Elo (90% CI) | Games | Win | VP margin (SD) | Pri / Sec VP | Obj held / turn | Tabled them / us | CP spent / left | Decided by round |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | B2_52 | Adeptus Mechanicus · Rad-Zone Corps · take and hold | 2145 (2063–2444) | 12 | 92% | +33.2 (22) | 35.3 / 22.9 | 2.2 | 17% / 0% | 6.5 / 3.2 | 2.4 |
| 2 | L15 | Death Guard · Virulent Vectorium · take and hold | 2079 (2056–2254) | 110 | 92% | +29.0 (22) | 36.8 / 22.3 | 2.4 | 46% / 2% | 7.5 / 1.7 | 2.8 |
| 3 | E5_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2026 (1960–2138) | 60 | 94% | +31.5 (22) | 38.1 / 25.6 | 2.5 | 27% / 3% | 6.4 / 3.2 | 2.8 |
| 4 | E7_7 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 2026 (1969–2234) | 60 | 94% | +29.9 (20) | 35.8 / 24.5 | 2.6 | 33% / 2% | 6.1 / 3.3 | 2.7 |
| 5 | E5_3 | Death Guard · Virulent Vectorium · take and hold | 2012 (2053–2198) | 20 | 95% | +30.9 (17) | 34.4 / 18.9 | 2.5 | 75% / 0% | 7.3 / 1.4 | 2.1 |
| 6 | E7_2 | Death Guard · Virulent Vectorium · take and hold | 2012 (2027–2229) | 20 | 95% | +32.5 (17) | 33.9 / 20.1 | 2.5 | 65% / 0% | 7.0 / 1.5 | 2.5 |
| 7 | V11 | Space Marines (Deathwatch) · Deathwatch Support + Ironstorm Spearhead · disruption | 2008 (2049–2207) | 24 | 73% | +14.3 (27) | 25.8 / 21.3 | 2.0 | 33% / 0% | 6.1 / 3.2 | 2.6 |
| 8 | E1_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1996 (1953–2111) | 72 | 92% | +30.5 (22) | 36.4 / 23.6 | 2.5 | 40% / 3% | 5.9 / 3.3 | 2.4 |
| 9 | B2_7 | Tyranids · Vanguard Onslaught · reconnaissance | 1963 (1801–2359) | 12 | 75% | +5.0 (29) | 27.4 / 16.5 | 1.9 | 8% / 8% | 5.4 / 4.4 | 2.1 |
| 10 | E8_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1958 (1883–2038) | 60 | 92% | +30.9 (21) | 36.4 / 22.9 | 2.4 | 47% / 2% | 6.2 / 3.1 | 2.9 |
| 11 | E6_4 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1956 (1845–2232) | 20 | 93% | +31.8 (23) | 36.4 / 24.2 | 2.7 | 55% / 0% | 6.3 / 2.9 | 2.9 |
| 12 | E2_0 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1935 (1845–2051) | 32 | 88% | +25.7 (20) | 36.0 / 24.4 | 2.5 | 41% / 0% | 6.4 / 2.9 | 2.9 |
| 13 | E6_1 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1911 (1893–2242) | 20 | 90% | +29.9 (20) | 36.5 / 22.4 | 2.4 | 30% / 0% | 5.8 / 3.4 | 2.8 |
| 14 | E7_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1911 (1734–1889) | 20 | 90% | +26.0 (22) | 34.4 / 25.4 | 2.4 | 50% / 5% | 5.9 / 3.5 | 3.0 |
| 15 | E8_7 | Death Guard · Tallyband Summoners · disruption | 1911 (1943–2227) | 20 | 90% | +23.1 (20) | 28.2 / 24.5 | 2.5 | 40% / 0% | 5.6 / 3.6 | 3.4 |
| 16 | DG0_0 | Death Guard · Champions of Contagion · take and hold | 1911 (1824–2017) | 20 | 90% | +26.6 (17) | 34.1 / 22.1 | 2.2 | 35% / 5% | 6.2 / 3.0 | 3.0 |
| 17 | DG4_0 | Death Guard · Mortarion's Hammer · purge the foe | 1911 (1780–2041) | 20 | 90% | +24.6 (21) | 34.6 / 20.8 | 2.5 | 45% / 0% | 7.5 / 1.4 | 3.0 |
| 18 | DG6_2 | Death Guard · Shamblerot Vectorium · disruption | 1911 (1781–1979) | 20 | 90% | +20.6 (19) | 27.5 / 20.4 | 2.4 | 50% / 0% | 7.0 / 2.2 | 2.5 |
| 19 | E3_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1908 (1750–1960) | 32 | 86% | +19.8 (20) | 34.3 / 22.0 | 2.4 | 31% / 6% | 6.0 / 3.6 | 3.4 |
| 20 | E2_3 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1900 (1726–2332) | 16 | 81% | +16.4 (26) | 34.6 / 20.6 | 2.2 | 25% / 6% | 6.3 / 3.2 | 2.5 |
| 21 | B2_26 | Adeptus Custodes · Might of the Moritoi · take and hold | 1899 (1786–1918) | 12 | 67% | +12.0 (31) | 30.3 / 21.3 | 1.8 | 17% / 0% | 5.9 / 3.9 | 2.7 |
| 22 | B2_59 | Leagues of Votann · Brandfast Oathband · take and hold | 1894 (1865–2094) | 12 | 67% | +17.5 (42) | 30.8 / 21.3 | 2.0 | 8% / 8% | 6.2 / 3.8 | 2.7 |
| 23 | L60 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1862 (1791–1918) | 88 | 86% | +24.3 (22) | 34.9 / 21.1 | 2.3 | 42% / 1% | 6.1 / 3.1 | 2.8 |
| 24 | E1_5 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1840 (1870–2122) | 32 | 81% | +26.7 (23) | 35.2 / 21.1 | 2.4 | 44% / 0% | 5.6 / 3.3 | 2.4 |
| 25 | E8_2 | Imperial Agents · Ordo Xenos Alien Hunters · purge the foe | 1840 (1798–2198) | 20 | 85% | +22.8 (21) | 34.5 / 22.1 | 2.6 | 55% / 0% | 6.0 / 3.4 | 3.3 |

## What wins: feature attribution
Model A (army-level choices) uses 2740 games; model B (army choices plus units, leaders, enhancements, wargear) uses 2740 games with unit data. Ridge λ=1. Features with fewer than 20 games or fewer than 3 different armies are left out (152 in A, 1595 in B). The intervals resample games, not armies, so they are optimistic for features carried by few armies; treat the Armies column as part of the confidence.

Controls (model A): side p +0.7 pts (-1.1 to +3.2); p is Attacker +0.6 pts (-1.0 to +1.2); p went first +12.6 pts (+11.6 to +14.6).

### Factions (model A) (25 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Faction | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Death Guard | +29.6 (+24.3 to +32.8) ★ | 664 | 30 | 66% |
| 2 | Space Marines | +18.5 (+14.7 to +24.9) ★ | 202 | 15 | 61% |
| 3 | Chaos Knights | +15.5 (+13.8 to +18.9) ★ | 393 | 13 | 50% |
| 4 | Orks | +10.5 (+8.8 to +17.3) ★ | 246 | 15 | 53% |
| 5 | Adeptus Mechanicus | +9.0 (-2.5 to +14.1) | 102 | 9 | 57% |
| 6 | Salamanders | +9.0 (+1.6 to +11.3) ★ | 221 | 14 | 52% |
| 7 | Thousand Sons | +8.5 (-0.4 to +16.2) | 154 | 13 | 52% |
| 8 | Leagues of Votann | +7.5 (-4.8 to +13.0) | 342 | 18 | 56% |
| 9 | Adepta Sororitas | +6.9 (-7.2 to +13.3) | 241 | 14 | 52% |
| 10 | Astra Militarum | +1.3 (-5.9 to +5.7) | 114 | 10 | 53% |
| 11 | Emperor's Children | +0.2 (-6.0 to +3.3) | 128 | 12 | 44% |
| 12 | Adeptus Custodes | +0.0 (-8.2 to +5.6) | 196 | 17 | 54% |
| … | | | | | |
| 14 | Imperial Knights | -0.9 (-9.3 to +6.6) | 320 | 11 | 45% |
| 15 | Chaos Space Marines | -2.7 (-8.0 to +0.6) | 216 | 8 | 38% |
| 16 | Tyranids | -3.6 (-8.2 to +2.3) | 128 | 10 | 57% |
| 17 | Drukhari | -5.9 (-9.6 to +7.8) | 253 | 19 | 36% |
| 18 | Necrons | -6.0 (-13.2 to +0.8) | 197 | 15 | 46% |
| 19 | Chaos Daemons | -6.2 (-11.8 to -3.9) ★ | 264 | 18 | 38% |
| 20 | Genestealer Cults | -8.0 (-7.6 to +1.7) | 101 | 9 | 49% |
| 21 | Aeldari | -9.1 (-12.4 to -3.7) ★ | 166 | 14 | 43% |
| 22 | World Eaters | -15.9 (-17.0 to -5.5) ★ | 144 | 13 | 40% |
| 23 | Grey Knights | -17.3 (-22.7 to -12.9) ★ | 60 | 9 | 30% |
| 24 | T'au Empire | -19.0 (-24.7 to -16.6) ★ | 194 | 16 | 30% |
| 25 | Black Templars | -24.1 (-29.2 to -21.7) ★ | 132 | 12 | 31% |

### Detachments (model A) (49 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Detachment | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Ordo Xenos Alien Hunters (Imperial Agents) | +32.4 (+17.0 to +35.9) ★ | 102 | 3 | 84% |
| 2 | Unending Swarm (Tyranids) | +24.3 (+12.4 to +34.2) ★ | 58 | 3 | 76% |
| 3 | Vessels of Wrath (World Eaters) | +19.7 (+10.1 to +28.6) ★ | 44 | 4 | 50% |
| 4 | Virulent Vectorium (Death Guard) | +15.3 (+13.7 to +24.2) ★ | 148 | 4 | 85% |
| 5 | Cult of Blood (World Eaters) | +14.9 (+7.4 to +29.9) ★ | 46 | 3 | 47% |
| 6 | Shamblerot Vectorium (Death Guard) | +13.6 (+4.7 to +26.5) ★ | 60 | 3 | 82% |
| 7 | Cryptek Conclave (Necrons) | +13.0 (+1.6 to +19.4) ★ | 104 | 5 | 49% |
| 8 | Solar Watch (Adeptus Custodes) | +9.4 (-1.5 to +26.1) | 46 | 3 | 64% |
| 9 | Dominus Foebreakers (Imperial Knights) | +7.9 (-7.2 to +23.2) | 158 | 6 | 45% |
| 10 | Mercenary Oathband (Leagues of Votann) | +7.8 (+1.3 to +18.5) ★ | 120 | 4 | 50% |
| 11 | Brandfast Oathband (Leagues of Votann) | +5.5 (+1.5 to +18.1) ★ | 110 | 4 | 64% |
| 12 | Lions of the Emperor (Adeptus Custodes) | +3.2 (-10.1 to +9.7) | 52 | 4 | 50% |
| … | | | | | |
| 38 | Tallyband Summoners (Death Guard) | -12.3 (-21.5 to -3.1) ★ | 60 | 3 | 60% |
| 39 | Legion of Excess (Chaos Daemons) | -12.5 (-18.1 to +3.2) | 26 | 3 | 29% |
| 40 | Contagion Engines (Death Guard) | -12.7 (-16.2 to -1.7) ★ | 144 | 4 | 48% |
| 41 | Warpmeld Pact (Thousand Sons) | -13.4 (-24.0 to +5.5) | 54 | 3 | 44% |
| 42 | Firestorm Assault Force (Space Marines) | -13.6 (-22.3 to +1.0) | 32 | 3 | 47% |
| 43 | Flyboyz (Orks) | -16.0 (-27.5 to -13.2) ★ | 48 | 3 | 27% |
| 44 | Cavalcade of Chaos (Chaos Daemons) | -18.0 (-24.5 to -13.3) ★ | 68 | 3 | 34% |
| 45 | Paragons of Putrescence (Death Guard) | -19.6 (-23.1 to -16.0) ★ | 144 | 4 | 40% |
| 46 | Kroot Hunting Pack (T'au Empire) | -19.9 (-27.3 to -13.7) ★ | 50 | 3 | 20% |
| 47 | Chorus of Condemnation (Adepta Sororitas) | -20.0 (-26.6 to -10.4) ★ | 50 | 3 | 36% |
| 48 | Kauyon (T'au Empire) | -20.1 (-24.5 to -12.6) ★ | 52 | 3 | 22% |
| 49 | Flyblown Host (Death Guard) | -22.0 (-27.5 to -10.9) ★ | 60 | 3 | 56% |

### Force Dispositions (model A) (5 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model A. ★ = the 90% interval excludes zero.
| # | Disposition | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | purge the foe | +6.7 (+5.5 to +8.9) ★ | 1005 | 49 | 58% |
| 2 | reconnaissance | +3.3 (-1.3 to +4.9) | 1029 | 72 | 46% |
| 3 | take and hold | +3.2 (-0.0 to +6.7) | 993 | 77 | 55% |
| 4 | disruption | -3.2 (-7.3 to -3.3) ★ | 756 | 57 | 47% |
| 5 | priority assets | -10.3 (-10.4 to -6.7) ★ | 1121 | 87 | 44% |

### Datasheets (model B, effect per copy) (372 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Unit | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Fortis Kill Team (Space Marines) | +37.4 (+32.3 to +42.6) ★ | 34 | 3 | 72% |
| 2 | Thulia Ghuld (Adeptus Mechanicus) | +32.6 (+21.2 to +38.5) ★ | 36 | 3 | 81% |
| 3 | Allarus Custodians (Adeptus Custodes) | +27.9 (+21.6 to +30.2) ★ | 58 | 3 | 55% |
| 4 | Skorpius Disintegrator (Adeptus Mechanicus) | +25.7 (+18.2 to +28.7) ★ | 44 | 4 | 74% |
| 5 | Anathema Psykana Rhino (Adeptus Custodes) | +22.5 (+8.1 to +30.8) ★ | 28 | 4 | 70% |
| 6 | Blood Claws (Space Marines) | +21.1 (+6.8 to +21.3) ★ | 78 | 4 | 59% |
| 7 | Eradicator Squad (Salamanders) | +20.8 (+6.6 to +29.8) ★ | 28 | 3 | 43% |
| 8 | Incursor Squad (Salamanders) | +20.3 (+8.6 to +25.3) ★ | 148 | 4 | 57% |
| 9 | Aquila Kill Team (Imperial Agents) | +20.2 (+21.3 to +28.2) ★ | 102 | 3 | 83% |
| 10 | Kroot Farstalkers (T'au Empire) | +18.6 (+6.4 to +23.9) ★ | 70 | 5 | 35% |
| 11 | Chaos Lord In Terminator Armour (Chaos Daemons) | +18.5 (+12.0 to +23.8) ★ | 34 | 3 | 54% |
| 12 | Winged Hive Tyrant (Tyranids) | +18.2 (+14.7 to +29.1) ★ | 26 | 3 | 69% |
| 13 | Subductor Squad (Imperial Agents) | +17.1 (+7.8 to +19.3) ★ | 108 | 3 | 84% |
| 14 | Armoured Sentinels (Genestealer Cults) | +15.2 (+7.3 to +19.0) ★ | 37 | 3 | 59% |
| 15 | Inceptor Squad (Salamanders) | +14.8 (+8.8 to +34.0) ★ | 146 | 5 | 56% |
| … | | | | | |
| 358 | Assault Intercessors With Jump Packs (Space Marines) | -16.2 (-30.1 to -11.2) ★ | 38 | 3 | 50% |
| 359 | Thunderwolf Cavalry (Space Marines) | -16.3 (-27.0 to -5.5) ★ | 48 | 3 | 61% |
| 360 | Cadian Shock Troops (Genestealer Cults) | -16.5 (-25.2 to -10.8) ★ | 38 | 3 | 42% |
| 361 | Warp Talons (Chaos Daemons) | -16.6 (-22.8 to -10.8) ★ | 130 | 6 | 37% |
| 362 | Deathmarks (Necrons) | -17.7 (-27.5 to -13.8) ★ | 30 | 3 | 37% |
| 363 | Heldrake (World Eaters) | -17.8 (-22.4 to -13.6) ★ | 58 | 3 | 31% |
| 364 | AX-1-0 Tiger Shark (T'au Empire) | -19.0 (-22.8 to -13.0) ★ | 106 | 6 | 25% |
| 365 | Sporocyst (Tyranids) | -19.2 (-30.0 to -13.1) ★ | 54 | 4 | 31% |
| 366 | Big'ed Bossbunka (Orks) | -21.1 (-29.5 to -9.2) ★ | 24 | 5 | 31% |
| 367 | Crusader Squad (Black Templars) | -21.7 (-28.7 to -2.7) ★ | 40 | 4 | 35% |
| 368 | Fenrisian Wolves (Space Marines) | -22.0 (-26.2 to -6.7) ★ | 52 | 5 | 52% |
| 369 | Starweaver (Aeldari) | -23.3 (-28.0 to -15.1) ★ | 46 | 5 | 37% |
| 370 | Razorback (Grey Knights) | -23.9 (-32.8 to -19.7) ★ | 20 | 4 | 30% |
| 371 | Infiltrator Squad (Salamanders) | -24.4 (-29.9 to -11.6) ★ | 39 | 3 | 31% |
| 372 | Terminator Assault Squad (Black Templars) | -30.4 (-35.9 to -15.8) ★ | 84 | 6 | 23% |

### Leader pairings (model B) (15 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Leader | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Chaplain in Terminator Armour → Terminator Assault Squad | +7.1 (-6.5 to +12.2) | 34 | 3 | 26% |
| 2 | Tech-priest Dominus → Skitarii Rangers | +6.8 (+1.4 to +7.3) ★ | 260 | 6 | 46% |
| 3 | Technomancer → Canoptek Wraiths | +6.3 (+4.8 to +10.4) ★ | 41 | 3 | 43% |
| 4 | Lord of Poxes → Plague Marines | +6.1 (-1.7 to +12.2) | 148 | 4 | 90% |
| 5 | Berehk Stornbröw → Cthonian Beserks | +5.2 (-3.0 to +11.5) | 32 | 3 | 66% |
| 6 | Cultist Firebrand → Accursed Cultists | +3.4 (-3.7 to +9.9) | 65 | 4 | 29% |
| 7 | Cultist Firebrand → Cultist Mob | +1.8 (-6.2 to +3.5) | 112 | 3 | 35% |
| 8 | Commissar Yarrick → Cadian Shock Troops | +1.3 (-3.0 to +4.5) | 36 | 3 | 53% |
| 9 | Skitarii Marshal → Skitarii Rangers | +0.7 (-5.5 to +7.6) | 26 | 3 | 56% |
| 10 | Chaplain with Jump Pack → Assault Intercessors with Jump Packs | +0.2 (-5.0 to +3.4) | 36 | 3 | 38% |
| 11 | Dark Commune → Cultist Mob | -0.8 (-1.9 to +4.1) | 56 | 3 | 61% |
| 12 | Canoness with Jump Pack → Seraphim Squad | -1.7 (-3.5 to +1.2) | 40 | 3 | 40% |
| 13 | Tech-priest Dominus → Skitarii Vanguard | -2.0 (-6.6 to +0.9) | 198 | 5 | 42% |
| 14 | Memnyr Strategist → Ironkin Steeljacks with Heavy Volkanite Disintegrators | -2.1 (-7.2 to +2.7) | 44 | 3 | 58% |
| 15 | Traitor Enforcer → Traitor Guardsmen Squad | -9.1 (-15.8 to -6.2) ★ | 95 | 7 | 31% |

### Enhancements (model B) (4 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Enhancement | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Chosen of the Blood God (World Eaters) | +1.8 (-1.2 to +11.5) | 46 | 3 | 47% |
| 2 | Rejuvenating Swarm (Death Guard) | +0.6 (-4.9 to +5.7) | 126 | 3 | 38% |
| 3 | Venator Omni-auspex (Salamanders) | -1.6 (-8.9 to +13.5) | 22 | 3 | 50% |
| 4 | Blessed Plate (Imperial Knights) | -3.0 (-9.1 to +1.0) | 58 | 3 | 41% |

### Wargear options (model B) (143 with 20+ games in 3+ armies)
Effect = win-rate points from having it, against an even opponent, after controlling for everything else in model B. ★ = the 90% interval excludes zero.
| # | Wargear | Effect (90% CI) | Games | Armies | Raw win |
|---|---|---|---|---|---|
| 1 | Land Raider: 1 multi-melta | +17.4 (+13.6 to +28.6) ★ | 22 | 3 | 50% |
| 2 | Hydra: 1 heavy flamer | +15.7 (+8.4 to +18.2) ★ | 24 | 3 | 58% |
| 3 | Chaos Rhino: 1 combi-weapon | +14.4 (+8.8 to +22.7) ★ | 146 | 8 | 63% |
| 4 | Armoured Sentinels: 1 hunter-killer missile | +13.7 (+7.4 to +16.9) ★ | 77 | 6 | 58% |
| 5 | Kasrkin: 1 plasma pistol. | +13.5 (+9.8 to +23.1) ★ | 20 | 4 | 60% |
| 6 | Defiler: 1 heavy reaper autocannon | +13.4 (+15.7 to +27.6) ★ | 102 | 9 | 68% |
| 7 | Traitor Guardsmen Squad: 1 boltgun | +11.2 (+3.1 to +12.4) ★ | 173 | 11 | 42% |
| 8 | Chimera: 1 heavy flamer | +10.6 (+5.3 to +12.6) ★ | 34 | 3 | 50% |
| 9 | War Dog Karnivore: 1 havoc multi-launcher | +9.5 (+1.0 to +10.1) ★ | 242 | 3 | 51% |
| 10 | Traitor Guardsmen Squad: 2x 1 Cultist sniper rifle | +9.4 (+8.1 to +14.8) ★ | 108 | 3 | 33% |
| … | | | | | |
| 134 | Voidraven Bomber: 1 Voidraven missiles | -7.9 (-17.7 to -0.3) ★ | 100 | 4 | 26% |
| 135 | Corvus Blackstar: 1 Twin Lascannon | -8.2 (-15.6 to +0.8) | 118 | 5 | 72% |
| 136 | Chaos Land Raider: 1 havoc launcher | -9.0 (-16.8 to -6.9) ★ | 154 | 11 | 54% |
| 137 | Skitarii Vanguard: 1 plasma caliver | -9.5 (-20.9 to -2.8) ★ | 20 | 4 | 43% |
| 138 | Plague Marines: 1 blight launcher | -9.5 (-12.8 to -2.9) ★ | 104 | 5 | 71% |
| 139 | Ripper Swarms: 1 spinemaws | -9.5 (-14.7 to +0.8) | 42 | 3 | 23% |
| 140 | Skitarii Rangers: 1 transuranic arquebus | -14.1 (-18.4 to -4.0) ★ | 212 | 7 | 42% |
| 141 | Skitarii Vanguard: 1 transuranic arquebus | -14.2 (-23.2 to -4.7) ★ | 70 | 6 | 39% |
| 142 | AX-1-0 Tiger Shark: 2 cyclic ion blasters | -15.7 (-22.3 to -15.7) ★ | 66 | 4 | 26% |
| 143 | Heldrake: 1 baleflamer | -18.9 (-24.5 to -18.4) ★ | 38 | 4 | 22% |

## Unit performance (units incl. attached leaders, 10+ appearances)
Damage = wounds removed by the unit's attacks (mortal wounds from abilities outside an attack are not credited). Survived = still on the table at the end.

### Most damage per 100 pts
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Servitor Battleclade (Adeptus Mechanicus) | 14 | 75 | 23.7 | 14.5 | 1.07 | 64% | 3.6 | 57% |
| Corsair Voidscarred (Drukhari) | 50 | 78 | 21.5 | 3.9 | 1.34 | 42% | 3.6 | 48% |
| Aquila Kill Team (Imperial Agents) | 1678 | 115 | 18.8 | 6.7 | 1.73 | 71% | 3.5 | 84% |
| Gaunt's Ghosts (Astra Militarum) | 14 | 176 | 15.5 | 8.7 | 3.00 | 43% | 2.8 | 64% |
| Brutalis Dreadnought (Space Marines) | 20 | 160 | 15.5 | 3.3 | 1.90 | 75% | 2.8 | 45% |
| Taurox Prime (Astra Militarum) | 16 | 75 | 14.3 | 2.9 | 0.38 | 88% | 4.0 | 75% |
| Desolation Squad (Space Marines) | 20 | 140 | 14.3 | 4.7 | 1.25 | 40% | 3.2 | 65% |
| Havocs (Chaos Space Marines) | 60 | 135 | 14.2 | 7.4 | 1.38 | 25% | 3.1 | 37% |
| Defiler (World Eaters) | 14 | 270 | 14.0 | 3.5 | 2.79 | 57% | 3.0 | 57% |
| Thulia Ghuld (Adeptus Mechanicus) | 36 | 180 | 13.5 | 2.6 | 1.36 | 64% | 3.5 | 81% |
| Aquila Kill Team + Watch Captain Artemis (Imperial Agents) | 12 | 185 | 13.3 | 6.6 | 1.50 | 58% | 4.2 | 58% |
| Chaos Vindicator (Chaos Space Marines) | 14 | 180 | 13.0 | 1.7 | 1.71 | 71% | 4.5 | 36% |
| Wazbom Blastajet (Orks) | 18 | 215 | 13.0 | 0.6 | 1.94 | 100% | - | 50% |
| Gladiator Lancer (Space Marines) | 12 | 160 | 12.8 | 4.6 | 1.25 | 58% | 4.0 | 58% |
| Adrax Agatone (Space Marines) | 42 | 90 | 12.6 | 2.9 | 1.00 | 55% | 2.9 | 67% |

### Toughest (least damage taken per 100 pts, most often alive at the end)
| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |
|---|---|---|---|---|---|---|---|---|
| Wazbom Blastajet (Orks) | 18 | 215 | 13.0 | 0.6 | 1.94 | 100% | - | 50% |
| Wolf Guard Terminators (Space Marines) | 20 | 360 | 7.9 | 1.4 | 2.50 | 100% | - | 85% |
| Terminator Assault Squad (Black Templars) | 50 | 360 | 3.6 | 2.3 | 1.34 | 100% | - | 20% |
| Deathshroud Terminators + Lord of Contagion (Death Guard) | 20 | 410 | 8.2 | 2.4 | 3.05 | 100% | - | 33% |
| Sisters Novitiate Squad + Junith Eruita (Adepta Sororitas) | 12 | 195 | 1.8 | 2.5 | 0.50 | 100% | - | 42% |
| Terminator Assault Squad + Chaplain in Terminator Armour (Black Templars) | 34 | 462 | 3.8 | 2.6 | 1.74 | 100% | - | 26% |
| Tyrant Guard + The Swarmlord (Tyranids) | 12 | 290 | 10.5 | 3.5 | 2.42 | 100% | - | 67% |
| Blightlord Terminators + Typhus (Death Guard) | 20 | 205 | 7.3 | 1.3 | 1.50 | 95% | 5.0 | 90% |
| Pink Horrors + Daemonic Herald (Thousand Sons) | 20 | 310 | 4.6 | 2.4 | 1.50 | 95% | 5.0 | 45% |
| Hellhound (Genestealer Cults) | 16 | 115 | 4.6 | 1.5 | 0.44 | 94% | 5.0 | 56% |
| Deathwatch Terminator Squad (Space Marines) | 14 | 299 | 8.0 | 3.1 | 2.00 | 93% | 5.0 | 50% |
| Mortarion (Death Guard) | 40 | 375 | 5.4 | 1.0 | 1.60 | 93% | 4.7 | 45% |

## Detachments: CP, Stratagems and rules that never show up
Stratagem keys are the engine's internal names. "Never seen" = the rule, Stratagem or enhancement name never appears in the game log in any game with that detachment (a strong hint it is not simulated or the AI never uses it).
| Detachment | Armies x games | CP spent / left per game | Stratagems used (per game) | Never seen in the log |
|---|---|---|---|---|
| Ordo Xenos Alien Hunters (Imperial Agents) | 854 | 6.3 / 3.2 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.1 | Rule: Deathwatch Mission Tactics; Strat: Armour of Contempt; Strat: Adaptive Tactics; Strat: Rapid Tactical Relocation; Strat: Dragonfire Rounds; Strat: Hellfire Rounds; +1 more |
| Bastions of Tyranny (Chaos Knights) | 268 | 6.4 / 3.4 | reroll 4.3, bravery 0.9, explosives 0.6, crush 0.6 | Rule: Annihilate the Unworthy; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder |
| Virulent Vectorium (Death Guard) | 230 | 7.3 / 1.9 | plaguesurge 1.2, overwhelming-generosity 1.0, creeping-blight 1.0, reroll 1.0 | - |
| Mercenary Oathband (Leagues of Votann) | 206 | 5.9 / 3.9 | reroll 4.7, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Ruthless Reinvestment; Strat: Grand Artifice; Strat: Auxiliary Contract; Strat: New Horizons; Strat: Mobile Exploitation; Strat: Optimal Expenditure; +3 more |
| Valourstrike Lance (Imperial Knights) | 206 | 6.1 / 3.6 | reroll 5.0, bravery 0.9, crush 0.5, challenge 0.0 | Rule: Bold Gallantry; Strat: Thunderstomp; Strat: Full Tilt; Strat: Tactical Foil; Strat: Vow of Retribution; Strat: Run Them Through!; +1 more |
| 1st Company Task Force (Salamanders) | 195 | 6.2 / 3.5 | reroll 3.7, explosives 1.6, bravery 0.8, crush 0.0 | Rule: Extremis-level Threat; Strat: Armour of Contempt; Strat: Heroes of the Chapter; Strat: Terrifying Proficiency; Strat: Duty and Honour; Strat: Orbital Teleportarium; +1 more |
| Traitoris Lance (Chaos Knights) | 190 | 6.5 / 3.2 | reroll 4.0, explosives 1.0, bravery 0.9, crush 0.6 | Rule: Paragons of Terror; Strat: Conquerors Without Mercy; Strat: Imperious Advance; Strat: A Long Leash; Strat: Disdain for the Weak; Strat: Storm of Darkness; +2 more |
| Throne-Bonded Outriders + Dominus Foebreakers (Imperial Knights) | 162 | 5.9 / 3.6 | reroll 4.7, bravery 0.9, crush 0.6, challenge 0.1 | Rule: Driven from Their Lairs / Rain of Devastation; Strat: Honoured to Serve; Strat: Neural Lash; Strat: Helm Conditioning; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; +2 more |
| Contagion Engines + Paragons of Putrescence (Death Guard) | 156 | 8.5 / 2.6 | bloodrust-deluge 2.8, territorial-infection 2.2, reroll 2.1, bravery 0.9 | Rule: Warped and Rusted Animus / Hypervirulent Strains; Strat: Soulrot Flux; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Daemonic Incursion (Chaos Daemons) | 156 | 6.3 / 3.3 | reroll 4.3, explosives 0.8, bravery 0.8, crush 0.4 | Rule: Warp Rifts; Strat: Daemonic Invulnerability; Strat: The Realm of Chaos; Strat: Draught of Terror; Strat: Denizens of the Warp; Strat: Warp Surge; +1 more |
| Fellhammer Siege-host (Chaos Space Marines) | 148 | 5.4 / 3.7 | reroll 2.8, explosives 1.5, bravery 0.9, crush 0.2 | Rule: Iron Fortitude; Strat: Pitiless Cannonade; Strat: Point-Blank Destruction; Strat: Persistent Assailants; Strat: Brutal Attrition; Strat: Steadfast Determination; +1 more |
| Exhibition of Slaughter (Drukhari) | 146 | 4.8 / 4.2 | reroll 3.0, explosives 0.8, bravery 0.8, crush 0.2 | Rule: Exacting Cruelty; Strat: Acrobatic Display; Strat: Planned Strikes; Strat: Sculpting the Stage; Enh: Periapt of Torments |
| Brute Bosses (Orks) | 110 | 6.3 / 3.5 | reroll 5.0, bravery 0.9, crush 0.3, challenge 0.0 | - |
| Brandfast Oathband (Leagues of Votann) | 110 | 5.9 / 3.9 | reroll 5.0, bravery 0.7, crush 0.1, explosives 0.0 | Rule: Mobile Sensor Relays; Strat: Bastion Running; Strat: Inexorable Efficiency; Strat: Vengeance Flare; Strat: Opportunistic Escalation; Strat: Secure Positions; +3 more |
| Cryptek Conclave (Necrons) | 104 | 6.8 / 3.9 | reroll 5.9, bravery 0.8, crush 0.3, challenge 0.0 | Strat: Molecular Targeting; Strat: Untapped Power; Strat: Synergistic Empowerment; Strat: Potentiality Syphon; Strat: Microscarab Swarm; Strat: Animus Curse; +2 more |
| Penitent Host (Adepta Sororitas) | 102 | 7.3 / 2.6 | reroll 4.1, explosives 2.1, bravery 0.9, crush 0.3 | Rule: Desperate for Redemption; Strat: Passion of the Penitent; Strat: Purity of Suffering; Strat: Lash of Guilt; Strat: Final Redemption; Strat: Boundless Zeal; +2 more |
| Dominus Foebreakers (Imperial Knights) | 80 | 6.3 / 3.5 | reroll 5.1, bravery 0.8, crush 0.7, challenge 0.0 | Rule: Rain of Devastation; Strat: Ground-Shaking Strides; Strat: Foebreaker Firestorm; Strat: Fire Shocked; Enh: Blessed Plate; Enh: Archeotech Autoloaders |
| Tallyband Summoners (Death Guard) | 80 | 6.6 / 3.0 | reroll 4.5, avatars-of-decay 1.1, bravery 0.9, crush 0.5 | Rule: Reverberant Rancidity; Strat: Mireslick; Strat: Fleshy Avalanche; Strat: Persistent Pests; Enh: Entropic Knell |
| Lions of the Emperor (Adeptus Custodes) | 74 | 6.2 / 3.3 | reroll 4.9, bravery 0.8, crush 0.4 | Rule: On Gilded Wings; Strat: Fury of the Emperor; Strat: Unleash the Lions; Strat: Vigil Unending |
| Chaos Cult (Chaos Space Marines) | 68 | 5.6 / 4.0 | reroll 3.6, explosives 1.0, bravery 0.8, crush 0.2 | Rule: Desperate Devotion / KEYWORDS; Strat: Chosen for Glory; Strat: Infernal Sacrifice; Strat: Crazed Focus; Strat: Selfless Demise; Strat: Reckless Haste; +1 more |
| Bastions of Tyranny + Iconoclast Fiefdom (Chaos Knights) | 66 | 6.3 / 3.0 | reroll 4.0, explosives 0.9, bravery 0.8, crush 0.4 | Rule: Annihilate the Unworthy / Wretched Thralls; Strat: Rune-Cursed Stronghold; Strat: Pitiless Focus; Strat: Intimidating Reminder; Strat: Avenge the Masters!; Strat: Dark Sacrifice; +1 more |
| Warpmeld Pact (Thousand Sons) | 62 | 6.1 / 3.7 | reroll 4.8, bravery 0.8, crush 0.4, explosives 0.1 | Rule: Warpmeld Sacrifice; Strat: Gift of Change; Strat: Deranged Ferocity; Strat: Blessed Transmutations; Strat: Touched by Tzeentch; Strat: Twisted Mirage; +2 more |
| Mortarion's Hammer (Death Guard) | 62 | 7.9 / 1.5 | blighted-land 3.0, drawn-to-despair 1.3, bravery 0.8, font-of-filth 0.3 | Strat: Relentless Grind; Strat: Stinking Mire; Strat: Eyestinger Storm; Enh: Bilemaw Blight; Enh: Shriekworm Familiar |
| Advanced Acquisition Cadre (T'au Empire) | 60 | 6.3 / 4.0 | reroll 5.0, bravery 0.8, explosives 0.6, crush 0.2 | Rule: Expert Fieldcraft; Strat: Microdrone Support; Strat: Autoreactive Camouflage; Strat: Marker Beacon |
| Champions of Contagion (Death Guard) | 60 | 6.5 / 3.2 | reroll 3.7, blessings-of-filth 1.0, bravery 0.8, explosives 0.6 | Rule: Manifold Maladies; Strat: Malignance Magnified; Strat: Grotesque Fortitude; Strat: Mobile Vector; Strat: Rabid Infusion |
| Contagion Engines (Death Guard) | 60 | 6.7 / 2.8 | reroll 3.0, bloodrust-deluge 1.9, bravery 0.9, explosives 0.5 | Rule: Warped and Rusted Animus; Strat: Soulrot Flux |
| Death Lord's Chosen (Death Guard) | 60 | 7.2 / 2.6 | reroll 2.5, mortarions-teachings 1.3, signal-pox 1.1, blooming-pestilence 0.8 | Strat: Sickening Impact; Enh: Vile Vigour |
| Flyblown Host (Death Guard) | 60 | 6.4 / 3.9 | reroll 5.2, eye-of-the-swarm 1.0, bravery 0.8, crush 0.4 | Rule: Verminous Haze; Strat: Droning Horror |
| Paragons of Putrescence (Death Guard) | 60 | 7.3 / 2.6 | reroll 3.5, territorial-infection 2.5, bravery 0.7, crush 0.4 | Rule: Hypervirulent Strains; Strat: Aggravus Spasms; Strat: Simultaneous Contamination |
| Shamblerot Vectorium (Death Guard) | 60 | 6.7 / 2.5 | reroll 3.7, gnawing-hunger 1.8, shock-and-horror 1.0, bravery 0.8 | Strat: Shambling Wall; Strat: Hidden Amongst the Dead; Strat: Grip of the Walking Pox; Enh: Sorrowsyphon; Enh: Witherbone Pipes |
| Kroot Hunting Pack (T'au Empire) | 58 | 5.3 / 4.5 | reroll 3.9, bravery 0.8, explosives 0.4, crush 0.2 | Rule: Hunter's Instincts / Skirmish Fighters / KEYWORDS; Strat: Join the Hunt; Strat: A Trap Well Laid; Strat: Hidden Hunters; Strat: The Grisly Feast; Strat: Guerrilla Warriors; +3 more |
| Unending Swarm (Tyranids) | 58 | 6.8 / 5.2 | reroll 5.4, bravery 0.8, crush 0.8, challenge 0.1 | Rule: Insurmountable Odds; Strat: Teeming Masses; Strat: Swarming Masses; Strat: Bounding Advance; Strat: Synaptic Goading; Strat: Preservation Imperative; +2 more |
| Peerless Bladesmen (Emperor's Children) | 56 | 6.9 / 3.1 | reroll 4.8, bravery 0.8, crush 0.8, explosives 0.5 | Rule: Exquisite Swordsmanship; Strat: Incessant Violence; Strat: Cruel Bladesman; Strat: Deft Parry; Strat: Death Ecstasy; Strat: Terrifying Spectacle; +1 more |
| Changehost of Deceit (Thousand Sons) | 56 | 6.6 / 3.4 | reroll 5.3, bravery 0.8, explosives 0.2, crush 0.1 | Rule: Infernal Pacts; Strat: Sulphurous Veil; Strat: Deceptive Glamour; Strat: Chronosorcerous Bleed; Strat: Ethereal Phantasm; Strat: Fractal Disjunction; +5 more |
| Imperialis Fleet (Imperial Agents) | 54 | 7.1 / 2.7 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.3 | Rule: At all Costs; Strat: Close-Quarters Barrage; Strat: Masters of the Void; Strat: Selfless Bodyguard; Strat: Violent Acquisition; Strat: Emperor's Will; +2 more |
| Houndpack Lance (Chaos Knights) | 52 | 6.1 / 3.3 | reroll 3.9, bravery 0.9, explosives 0.9, crush 0.4 | Rule: Marked Prey; Strat: Hungry for Combat; Strat: Vox-Howl; Strat: Animalistic Rage; Strat: Encircling Pack; Strat: Harrying Hounds; +3 more |
| Kauyon (T'au Empire) | 52 | 6.4 / 3.5 | reroll 4.9, bravery 0.9, explosives 0.5, crush 0.2 | Rule: Patient Hunter; Strat: Point-Blank Ambush; Strat: A Tempting Trap; Strat: Wall of Mirrors; Strat: Coordinate to Engage; Strat: Combat Embarkation; +1 more |
| Realspace Raiders (Drukhari) | 50 | 6.3 / 3.6 | reroll 3.5, explosives 1.7, bravery 0.8, crush 0.3 | Rule: Alliance of Agony; Strat: Insensible to Pain; Strat: Instinctive Spite; Strat: Eager for the Kill; Strat: Fighting Shadows; Strat: Dark Harvest; +4 more |
| Vanguard Onslaught (Tyranids) | 48 | 7.1 / 5.2 | reroll 6.2, crush 1.1, bravery 0.8, counter 0.0 | Rule: Questing Tendrils; Strat: Assassin Beasts; Strat: Surprise Assault; Strat: Unseen Lurkers; Strat: Invisible Hunter; Strat: Seeded Broods; +1 more |
| Tools of Torment (Drukhari) | 46 | 6.8 / 2.9 | reroll 4.0, explosives 1.8, bravery 0.8, crush 0.3 | Rule: Darkest Artifice; Strat: Urgent Metamorphosis; Strat: Salting the Wound; Strat: Dividends of Agony |
| Cult of Blood (World Eaters) | 46 | 6.4 / 3.5 | reroll 4.5, bravery 0.9, crush 0.7, explosives 0.2 | Rule: Idols of Khorne; Strat: Bloodthirsty Horde; Strat: Brazen Idol; Strat: Bloody Vengeance; Strat: Drawn to the Slaughter; Strat: In the Shadow of Brass Idols; +3 more |
| Solar Watch (Adeptus Custodes) | 46 | 5.5 / 4.3 | reroll 4.7, bravery 0.7, challenge 0.1, crush 0.1 | Rule: Talon Sortie; Strat: At Spear's Length; Strat: Gravimetric Grenade; Strat: Inexorable; Enh: Sally Forth |
| Vessels of Wrath (World Eaters) | 44 | 6.4 / 3.5 | reroll 4.1, bravery 0.8, explosives 0.8, crush 0.5 | Rule: Wrath of Khorne; Strat: Scorn the Witch; Strat: Aspire to Infamy; Strat: Punish the Craven; Enh: Archslaughterer; Enh: Gateways to Glory |
| Headhunter Task Force (Space Marines) | 44 | 6.0 / 3.6 | reroll 5.1, bravery 1.0, crush 0.0 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Siege Regiment (Astra Militarum) | 40 | 6.9 / 3.0 | reroll 4.9, explosives 1.0, bravery 0.8, crush 0.3 | Rule: Artillery Support; Strat: Trench Fighters; Strat: Callous Sacrifice; Strat: Over the Top; Strat: Furious Fusillade; Strat: Flare Burst; +1 more |
| Anvil Siege Force (Space Marines) | 40 | 6.5 / 3.3 | reroll 5.5, bravery 0.8, explosives 0.1 | Strat: Armour of Contempt; Strat: Rigid Discipline; Strat: Not One Backwards Step; Strat: No Threat Too Great; Strat: Battle Drill Recall; Strat: Hail of Vengeance; +1 more |
| Retaliation Cadre (T'au Empire) | 38 | 6.0 / 4.0 | reroll 3.9, explosives 1.0, bravery 0.8, crush 0.3 | Rule: Bonded Heroes; Strat: The Arro'kon Protocol; Strat: Fail-Safe Detonator; Strat: The Torchstar Gambit; Strat: The Shortened Blade; Strat: Grav-Inhibitor Field; +2 more |
| Xenocult Masses (Genestealer Cults) | 36 | 7.1 / 2.8 | reroll 4.3, explosives 1.6, bravery 0.8, crush 0.5 | Rule: Hordes of the Faithful; Strat: Slunk from the Underbelly; Strat: Eyes of the Cult; Strat: Fanatical Hail |
| Cavalcade of Chaos + Warptide (Chaos Daemons) | 36 | 8.5 / 4.6 | reroll 7.5, bravery 0.8, crush 0.2, counter 0.0 | Rule: Unholy Avalanche / Shudderblink; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Incorporeal Entities; Strat: Daemonic Infestation; +1 more |
| Madcap Meks + Da Big Hunt (Orks) | 36 | 6.8 / 3.2 | reroll 5.7, bravery 0.8, crush 0.1, challenge 0.1 | Rule: Unpredictable Genius / Da Hunt is On; Strat: Vindictive Artillerists; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters |
| Veiled Blade Elimination Force (Imperial Agents) | 36 | 6.8 / 2.9 | reroll 4.9, bravery 0.9, explosives 0.9, crush 0.1 | Rule: Extremis Sanction; Strat: Prime Target; Strat: Hyperstimms; Strat: Ensnaring Trap; Strat: Will‑sapping Salvo; Strat: Orbital Oversight; +2 more |
| Rad-Zone Corps (Adeptus Mechanicus) | 36 | 5.7 / 3.6 | reroll 4.8, bravery 0.8, crush 0.5 | Rule: Rad-bombardment; Strat: Aggressor Imperative; Strat: Baleful Halo; Strat: Pre-Calibrated Purge Solution; Strat: Bulwark Imperative; Strat: Extinction Order; +3 more |
| Renegade Warband (Chaos Space Marines) | 34 | 6.8 / 2.9 | reroll 3.3, explosives 2.6, bravery 0.8, crush 0.1 | Rule: Slaves to None / Vendetta / Twisted Doctrine; Strat: Corrupted Munitions; Strat: Vengeful Destruction; Strat: Never Outgunned; Strat: Renegade Claim; Strat: Reavers' Reaction; +2 more |
| Sanctified Orators + Chorus of Condemnation (Adepta Sororitas) | 34 | 6.8 / 3.2 | reroll 4.6, explosives 2.0, bravery 0.8, crush 0.2 | Rule: Hymns of Battle / Angelic Judgement; Strat: Devastating Reprise; Strat: Harmonised Exorcism; Strat: Inspirational Battle Canticles; Enh: Clarion of Urgency |
| Shadow Legion (Chaos Daemons) | 34 | 7.2 / 2.7 | reroll 4.8, explosives 1.3, bravery 0.9, crush 0.1 | Rule: Thralls of the First Prince / First Prince of Chaos; Strat: Encroaching Darkness; Strat: Death Denied; Strat: Shade Path; Strat: Spiteful Demise; Strat: Channelled Wrath; +2 more |
| Might of the Moritoi (Adeptus Custodes) | 34 | 6.1 / 3.6 | reroll 5.2, bravery 0.9 | Rule: Moritoi Ancients; Strat: Unstoppable Momentum; Strat: Honoured Interred; Strat: Unceasing Onslaught |
| Mercurial Host (Emperor's Children) | 32 | 6.1 / 3.8 | reroll 4.6, bravery 0.7, explosives 0.7, crush 0.1 | Rule: Quicksilver Grace; Strat: Capricious Reactions; Strat: Honour the Prince; Strat: Combat Stimms; Strat: Violent Excess; Strat: Dark Vigour; +2 more |
| Firestorm Assault Force (Space Marines) | 32 | 6.6 / 3.3 | reroll 5.8, bravery 0.8 | Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; Strat: Burning Vengeance; +1 more |
| Champions of Faith (Adepta Sororitas) | 32 | 7.6 / 3.9 | reroll 4.8, explosives 2.1, bravery 0.8, crush 0.3 | Strat: Path of the Righteous; Strat: Bastion of Faith; Strat: To the Heart of Heresy; Strat: Shield of Denial; Strat: Indefatigable Dedication; Strat: Suffer Not the Unfaithful |
| Corsair Coterie (Aeldari) | 32 | 6.2 / 3.8 | reroll 4.0, bravery 0.8, crush 0.7, explosives 0.7 | Rule: Relentless Raiders / Veterans of the Void; Strat: Pirates' Due; Strat: Vengeful Sorrow; Strat: Lethal Ruse; Strat: Cloak and Shadow; Strat: Into the Breach; +1 more |
| Fulguris Task Force (Space Marines) | 28 | 6.4 / 3.1 | reroll 5.4, bravery 0.9, explosives 0.2, crush 0.1 | Rule: Skystrike; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge |
| Honoured Companions (Adeptus Custodes) | 28 | 6.0 / 4.0 | reroll 5.4, bravery 0.5, challenge 0.0 | Rule: Companion's Watch; Strat: Avenge the Fallen; Strat: Emperor's Domain; Strat: Swift As the Eagle |
| Terminator Storm Force (Salamanders) | 28 | 7.1 / 2.9 | reroll 3.7, explosives 2.2, bravery 0.8, crush 0.3 | Rule: Death Blow; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction |
| Persecution Prospect (Leagues of Votann) | 28 | 6.3 / 3.6 | reroll 5.4, bravery 0.9 | Rule: Assailed From Every Angle; Strat: Frontier Momentum; Strat: Exposed Flaws; Strat: Ranger Tactics; Strat: Dispersed Formation; Strat: Claimstaker Reflex; +1 more |
| Cabal of Chaos (Chaos Space Marines) | 26 | 6.2 / 3.8 | reroll 4.5, explosives 1.1, bravery 0.8, crush 0.5 | Rule: Empyric Wellspring; Strat: Infernal Vigour; Strat: Fleshy Curse; Strat: Wreathed in Warpflame |
| Eldritch Raiders (Aeldari) | 26 | 6.1 / 3.7 | reroll 5.2, bravery 1.0, crush 0.2, explosives 0.0 | Rule: Yriel's Own / Veterans of the Void; Strat: No Prey Too Big; Strat: Yriel's Example; Strat: Withdraw and Reinforce; Strat: Raiders' Spoils; Strat: Ruthless Killers; +1 more |
| Synaptic Nexus (Tyranids) | 26 | 7.2 / 2.8 | reroll 5.4, crush 1.0, bravery 0.9 | Rule: Synaptic Imperatives; Strat: Irresistible Will; Strat: Synaptic Channelling; Strat: Reinforced Hive Node; Strat: Imperative Dominance; Strat: Override Instincts; +1 more |
| Hearthfyre Arsenal (Leagues of Votann) | 26 | 7.0 / 2.9 | reroll 6.1, bravery 0.7, explosives 0.2, challenge 0.1 | Rule: Optimal Application; Strat: Wall of Steel; Strat: Unwavering Accuracy; Strat: Cogitated Need; Strat: First Concern; Strat: Preventative Purge; +2 more |
| Legion of Excess (Chaos Daemons) | 26 | 6.7 / 3.3 | reroll 5.0, bravery 0.8, explosives 0.7, crush 0.1 | Rule: Beguiling Aura / Seductive Gambit; Strat: Archagonists; Strat: Overwhelming Excess; Strat: Cavalcade of Blades; Strat: Rapturous Agony; Strat: Phantasmal Longing; +2 more |
| Court of the Phoenician (Emperor's Children) | 26 | 6.4 / 3.3 | reroll 4.6, bravery 0.8, crush 0.8, explosives 0.2 | Rule: Sensational Performance / Master of the Pageant; Strat: Close-Quarters Excruciation; Strat: Sinuous Breach; Strat: Prideful Superiority; Strat: Contemptuous Disregard; Strat: Catalytic Stimulus; +2 more |
| Immaterial Interdiction (Grey Knights) | 26 | 6.3 / 3.5 | reroll 4.6, bravery 0.8, explosives 0.6, crush 0.3 | Rule: Echojump; Strat: Blades from the Beyond; Strat: Responsive Displacement; Strat: By Thought Alone |
| Iconoclast Fiefdom (Chaos Knights) | 24 | 6.4 / 3.4 | reroll 4.8, bravery 0.8, explosives 0.5, crush 0.3 | Rule: Wretched Thralls; Strat: Avenge the Masters!; Strat: Dark Sacrifice; Strat: Coursing Thralls |
| Farseekers + Armoured Trailblazers (Leagues of Votann) | 24 | 6.3 / 3.6 | reroll 5.4, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Eye of the Hunt / Sagitaur Spearhead; Strat: No Shot Wasted; Strat: Economy of Motion; Strat: Scornful Analysis; Strat: Built to Last; Strat: Coordinated Crossfire; +1 more |
| Wreckas (Orks) | 24 | 5.9 / 4.1 | reroll 4.7, bravery 0.8, crush 0.4 | Rule: Wreckin' and Lootin'; Strat: Gun-Crazy Show-Offs; Strat: Grab It; Strat: Drive-by Bustin' |
| Heroes of the Uprising (Genestealer Cults) | 24 | 7.3 / 2.7 | reroll 4.8, explosives 1.8, bravery 0.9, crush 0.3 | Rule: Killer Reputation; Strat: Living Up to Legend; Strat: Surging Broodworship; Strat: Loyal to the End |
| Ironclad Champions + Gravis Linebreaker Force (Black Templars) | 24 | 6.2 / 3.8 | reroll 4.5, explosives 1.2, bravery 0.5, crush 0.0 | Rule: Enduring Vengeance / Walking Fortress; Strat: Adamantine Terror; Strat: Upstoppable Advance; Strat: Mercy Is Weakness; Strat: Armoured Impact; Strat: Annihilating Force; +1 more |
| Armoured Warhost (Aeldari) | 24 | 6.6 / 3.1 | reroll 4.0, explosives 1.2, bravery 0.9, crush 0.5 | Rule: Skilled Crews; Strat: Layered Wards; Strat: Vectored Engines; Strat: Soulsight |
| Fist of the God-Emperor (Black Templars) | 24 | 7.0 / 2.9 | reroll 4.7, explosives 1.5, bravery 0.7, challenge 0.1 | Rule: Purge and Sanctify; Strat: Doctrinal Flexibility; Strat: Avowed Destruction; Strat: Angels Defiant |
| Ordo Malleus Daemon Hunters (Imperial Agents) | 24 | 6.3 / 3.5 | reroll 4.4, bravery 1.0, explosives 0.8, crush 0.1 | Rule: Destroy the Daemonic; Strat: Ritual of Warding; Strat: Rites of Exorcism; Strat: Steel Heart; Strat: Psybolt Ammunition; Strat: Truesilver Armour; +1 more |
| Butchers of Khorne (World Eaters) | 24 | 6.1 / 3.4 | reroll 4.6, bravery 0.9, crush 0.6 | Rule: Adamantine Avalanche; Strat: Wrath Beyond Reason; Strat: A Trophy for the Throne; Strat: Focused Ferocity |
| Sacred Champions + Chorus of Condemnation (Adepta Sororitas) | 24 | 5.8 / 3.5 | reroll 2.7, explosives 2.0, bravery 0.8, crush 0.3 | Rule: Holy Quest / Angelic Judgement; Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Strat: Devastating Reprise; Strat: Harmonised Exorcism; +2 more |
| Veterans of the Long War (Chaos Space Marines) | 24 | 6.0 / 3.0 | reroll 3.5, explosives 1.7, bravery 0.8, crush 0.1 | Rule: Focus of Hatred; Strat: Let the Galaxy Burn; Strat: Contemptuous Disregard; Strat: Bringers of Despair; Strat: Endless Ire; Strat: Millennia of Experience; +1 more |
| Hunting Warpack (Chaos Knights) | 24 | 6.3 / 3.1 | reroll 3.5, explosives 1.4, bravery 1.0, crush 0.5 | Rule: Scenting Fear; Strat: Stalking Focus; Strat: Insensate Bloodthirst; Strat: Leash of the Masters |
| Flyboyz (Orks) | 24 | 6.0 / 3.4 | reroll 4.6, bravery 1.0, crush 0.3, counter 0.0 | Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Sanctified Orators (Adepta Sororitas) | 24 | 6.1 / 3.3 | reroll 3.9, explosives 2.0, bravery 1.0, crush 0.1 | Rule: Hymns of Battle |
| Firestorm Assault Force (Salamanders) | 24 | 6.4 / 3.5 | reroll 3.9, explosives 1.4, bravery 0.9, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Wurrband + Flyboyz (Orks) | 24 | 6.3 / 3.5 | reroll 4.9, bravery 1.0, crush 0.4 | Rule: Powers of da Waaagh! / Skyborne Loons; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion |
| Deathwatch Support + Ironstorm Spearhead (Space Marines) | 24 | 6.1 / 3.2 | reroll 5.1, bravery 1.0, challenge 0.0 | Rule: Mission Tactics / Ironstorm Auto-targeters; Strat: Hellfire Rounds; Strat: Kraken Rounds; Strat: Dragonfire Rounds; Strat: Blackstar Extraction; Strat: Might of the Machine Spirit; +2 more |
| Army of Faith (Adepta Sororitas) | 24 | 8.9 / 4.5 | reroll 5.8, explosives 1.7, bravery 0.8, crush 0.6 | Rule: Sacred Rites; Strat: Shield of Faith; Strat: Light of the Emperor; Strat: Divine Guidance; Strat: Faith and Fury; Strat: Angelic Descent; +1 more |
| Brazen Engines (World Eaters) | 24 | 6.0 / 3.2 | reroll 3.8, explosives 1.0, bravery 0.7, crush 0.5 | Rule: Rampaging Terrors; Strat: Apoplectic Clarity; Strat: Goaded to Fury; Strat: Trail of Destruction |
| Flyboyz + Blitz Brigade (Orks) | 24 | 5.8 / 3.8 | reroll 4.3, bravery 1.0, crush 0.5 | Rule: Skyborne Loons / Unstoppable Momentum; Strat: Flyin' Headbutt; Strat: Long, Uncontrolled Bursts; Strat: Whirligig Evasion; Strat: Impending Krunch; Strat: Keep It Runnin'; +1 more |
| Explorator Maniple (Adeptus Mechanicus) | 24 | 6.2 / 3.8 | reroll 5.1, bravery 0.8, crush 0.3, explosives 0.1 | Rule: Acquisition At Any Cost; Strat: Priority Reclamation; Strat: Auto-Oracular Retrieval; Strat: Cached Acquisition; Strat: Reactive Safeguard; Strat: Incense Exhausts; +1 more |
| Devoted of Ynnead (Aeldari) | 24 | 6.3 / 3.5 | reroll 5.0, bravery 0.8, crush 0.5, explosives 0.0 | Rule: Strength from Death; Strat: Emissaries of Ynnead; Strat: Macabre Resilience; Strat: Soulsight; Strat: Parting the Veil; Strat: Death Answers Death; +2 more |
| Firestorm Assault Force (Black Templars) | 22 | 6.7 / 3.3 | reroll 4.5, explosives 1.5, bravery 0.6, crush 0.1 | Rule: Close-range Eradication; Strat: Armour of Contempt; Strat: Crucible of Battle; Strat: Rapid Embarkation; Strat: Immolation Protocols; Strat: Onslaught of Fire; +1 more |
| Sacred Champions (Adepta Sororitas) | 22 | 8.1 / 3.4 | reroll 5.7, explosives 1.3, bravery 0.8, crush 0.3 | Strat: Faithful Fortitude; Strat: Unflinching Determination; Strat: Sanctified Blows; Enh: Perfervid Haste |
| Cohort Acquisitus (Adeptus Mechanicus) | 22 | 6.7 / 3.3 | reroll 5.5, bravery 1.0, crush 0.5, challenge 0.1 | Rule: Noospheric Recon; Strat: Repolarised Augurs; Strat: Defect Scrutiny; Strat: Clandestine Reposition |
| Cavalcade of Chaos (Chaos Daemons) | 22 | 7.0 / 2.9 | reroll 6.3, bravery 0.6 | Rule: Unholy Avalanche; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil |
| Needgaârd Oathband (Leagues of Votann) | 22 | 7.2 / 2.8 | reroll 5.6, bravery 1.0, crush 0.4, explosives 0.2 | Rule: Martial Leverage; Strat: Huntr's Mark; Strat: Ancestral Sentence; Strat: Honour of the Hold; Strat: Ordered Retreat; Strat: Reactive Reprisal; +2 more |
| Auric Champions (Adeptus Custodes) | 20 | 5.5 / 4.5 | reroll 4.6, bravery 0.9, crush 0.1 | Rule: Assemblage of Might; Strat: Duty Unto Death; Strat: Gilded Champion; Enh: Shroud of the Hidden Blade |
| Hand of the Dynasty + The Phaeron's Armoury (Necrons) | 20 | 6.5 / 3.5 | reroll 5.5, bravery 0.8, challenge 0.1, crush 0.1 | Rule: Hypermotility Protocols / Empowered Engines; Strat: Dominance Protocols; Strat: Will of the Conqueror; Strat: Nanosaturation; Strat: Particle Pulse; Strat: Cosmic Storm; +1 more |
| Spirit Conclave (Aeldari) | 20 | 6.0 / 3.8 | reroll 4.5, bravery 0.7, explosives 0.6, crush 0.3 | Rule: Shepherds of the Dead; Strat: Seer's Eye; Strat: Crushing Strides; Strat: Wraithbone Armour; Strat: Blades from Beyond; Strat: Soul Bridge; +1 more |
| Covenite Coterie (Drukhari) | 20 | 6.5 / 3.3 | reroll 4.1, explosives 1.4, bravery 1.0, crush 0.1 | Rule: Stitchflesh Abominations; Strat: Connoisseurs of Pain; Strat: Poisoner's Art; Strat: Symphony of Suffering; Strat: Postmortality; Strat: Enfolding Nightmare; +2 more |
| The Phaeron's Armoury (Necrons) | 20 | 6.4 / 3.6 | reroll 5.4, bravery 0.7, crush 0.2, challenge 0.1 | Rule: Empowered Engines; Strat: Particle Pulse; Strat: Cosmic Storm; Strat: Subsurface Quantumweave |
| Steel Hammer (Astra Militarum) | 20 | 6.5 / 3.3 | reroll 4.8, explosives 1.2, bravery 0.8, crush 0.2 | Rule: Ceaseless Cannonade; Strat: Accuracy Under Pressure; Strat: Engine of Wrath; Strat: Adamantine Behemoth; Strat: Imposing Arrival; Strat: Withering Firepower; +1 more |
| Ordo Hereticus Purgation Force (Imperial Agents) | 20 | 6.4 / 3.5 | reroll 4.3, explosives 1.4, bravery 0.7 | Rule: Root out Heresy; Strat: Dispense Justice; Strat: Execution Order; Strat: Line of Fire; Strat: Exact Punishment; Strat: Inviolate Jurisdiction; +1 more |
| Sekhetar Cohort + Ritual of Regeneration (Thousand Sons) | 18 | 6.4 / 3.4 | reroll 4.3, bravery 0.9, explosives 0.8, crush 0.3 | Rule: Ensorcelled Animus / Sorcerous Invigoration; Strat: Ectoplasmic Extrusion; Strat: Arcane Venting; Strat: Warp Fields; Strat: Multitudinous Limbs; Strat: Relentless Rebirth; +1 more |
| Hammer of the Emperor (Astra Militarum) | 18 | 6.1 / 3.6 | reroll 4.7, explosives 1.2, bravery 0.8, crush 0.1 | Rule: Iron Tread; Strat: Blazing Advance; Strat: Furious Cannonade; Strat: Final Hour; Strat: Tactical Withdrawal; Strat: Crash Through; +1 more |
| Kabalite Agonysts (Drukhari) | 18 | 6.7 / 3.0 | reroll 4.6, explosives 1.1, bravery 0.9, crush 0.2 | Rule: Contracted Harvest; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Enh: Towering Arrogance |
| Kabalite Agonysts + Exhibition of Slaughter (Drukhari) | 18 | 6.3 / 3.3 | reroll 4.8, bravery 1.0, explosives 0.3, crush 0.2 | Rule: Contracted Harvest / Exacting Cruelty; Strat: Prioritised Victim; Strat: Killers from the Dark Spires; Strat: Shadows' Reach; Strat: Acrobatic Display; Strat: Planned Strikes; +1 more |
| Berzerker Warband (World Eaters) | 16 | 5.7 / 4.1 | reroll 4.2, bravery 0.9, crush 0.4, explosives 0.3 | Rule: Relentless Rage; Strat: Frenzied Resilience; Strat: Hack and Slash; Strat: Blood Offering; Strat: Skulls for the Skull Throne!; Strat: Apoplectic Frenzy; +2 more |
| Fulguris Task Force + Gauntlet Task Force (Space Marines) | 16 | 5.3 / 4.7 | reroll 4.4, bravery 0.8, crush 0.1 | Rule: Skystrike / Combined Deployment; Strat: Data-link Augury; Strat: Reactive Evasion; Strat: Anti-grav Surge; Strat: Duty Is Never Done; Strat: Storm and Secure; +1 more |
| Sanctic Spearhead (Grey Knights) | 16 | 6.3 / 3.8 | reroll 5.1, bravery 0.8, explosives 0.3, crush 0.1 | Rule: Mailed Fist; Strat: Abominus-Class Targets; Strat: Truesilver Will; Strat: Redoubled Assault; Strat: Argent Wrath; Strat: Force Wave; +2 more |
| Warptide (Chaos Daemons) | 16 | 6.1 / 3.4 | reroll 4.1, explosives 1.2, bravery 0.8, challenge 0.1 | Rule: Shudderblink; Strat: Incorporeal Entities; Strat: Daemonic Infestation; Strat: Soulseeing |
| Hexwarp Thrallband (Thousand Sons) | 14 | 7.4 / 2.5 | reroll 4.9, crush 1.0, bravery 0.9, explosives 0.6 | Rule: Flow of Magic; Strat: Kaleidoscopic Tempest; Strat: Warding Hex; Strat: Through the Veil; Strat: Strands of Time; Strat: Wrath of the Doomed; +1 more |
| Gauntlet Task Force (Salamanders) | 14 | 6.4 / 3.3 | reroll 3.6, explosives 1.8, bravery 0.7, crush 0.2 | Rule: Combined Deployment; Strat: Duty Is Never Done; Strat: Storm and Secure; Strat: Aggressive Disembarkation; Enh: Damocles-class Uplink |
| Plague Legion (Chaos Daemons) | 14 | 6.4 / 3.6 | reroll 4.6, explosives 1.2, bravery 0.9 | Rule: Melancholic Miasma; Strat: Seeping Virulence; Strat: Fever Visions; Strat: Murkshadows; Strat: Plague of Woes; Strat: Rot and Renewal; +1 more |
| Purestrain Broodswarm (Genestealer Cults) | 14 | 6.1 / 3.7 | reroll 4.9, bravery 0.8, explosives 0.5, crush 0.2 | Rule: Enemy Within; Strat: Lurk and Strike; Strat: Inhuman Reactions; Strat: Crawling Horror |
| Cursed Legion (Necrons) | 14 | 5.6 / 4.2 | reroll 4.7, bravery 0.9, crush 0.4 | Strat: Spreading Madness; Strat: Methodical Murder; Strat: Image of Death; Strat: Unnatural Aggression; Strat: Driven to Butchery; Strat: Mortis Protocols |
| Blitz Brigade (Orks) | 14 | 7.0 / 2.8 | reroll 5.5, bravery 0.9, crush 0.3 | Strat: Impending Krunch; Strat: Keep It Runnin'; Strat: Readied Brawlers |
| Rapid Evisceration (Emperor's Children) | 14 | 7.8 / 2.8 | reroll 5.9, crush 0.9, bravery 0.9, explosives 0.1 | Rule: Mechanised Murder; Strat: Dynamic Breakthrough; Strat: Outflanking Strike; Strat: Reactive Disembarkation; Strat: Onto the Next; Strat: Ceaseless Onslaught; +3 more |
| Fateful Performance (Aeldari) | 12 | 6.2 / 3.3 | reroll 4.3, bravery 1.0, crush 0.6, explosives 0.3 | Rule: Acrobatic Onslaught; Strat: Exit the Stage; Strat: Deceptive Feint; Strat: Heroes' Fall |
| Assault Brethren + Terminator Storm Force (Space Marines) | 12 | 5.6 / 4.3 | reroll 4.6, bravery 0.6, crush 0.3, counter 0.1 | Rule: Assault Mastery / Death Blow; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; +1 more |
| Phobos Shadow Force (Salamanders) | 12 | 6.3 / 3.4 | reroll 3.1, explosives 2.1, bravery 1.0, crush 0.1 | Rule: Shadow Masters; Strat: Tactical Withdrawal; Strat: Mortis Snares; Strat: Strike from the Shadows; Enh: Execute and Redeploy; Enh: Venator Omni-auspex |
| Brotherhood Strike (Grey Knights) | 12 | 5.8 / 4.2 | reroll 4.6, bravery 1.0, crush 0.3 | Rule: Fury of Titan; Strat: Purgation Pattern; Strat: Shining Veil; Strat: Combat Manifestation; Strat: Duty Unending; Strat: Expeditious Exit; +2 more |
| Renegade Raiders (Chaos Space Marines) | 12 | 7.8 / 2.2 | reroll 4.7, explosives 2.3, bravery 0.8, crush 0.1 | Rule: Raiders and Reavers; Strat: Scour and Seize; Strat: Unfailingly Obdurate; Strat: Ruinous Raid; Strat: Reavers' Haste; Strat: Opportunistic Raiders; +1 more |
| Cavalcade of Chaos + Lords of the Warp (Chaos Daemons) | 12 | 6.6 / 3.3 | reroll 5.4, bravery 0.8, explosives 0.4 | Rule: Unholy Avalanche / Loci of Power; Strat: Inescapable Manifestations; Strat: Warp-Riders; Strat: From Beyond the Veil; Strat: Carnival of Excess; Strat: Call to Murder; +2 more |
| Gladius Task Force (Black Templars) | 12 | 7.0 / 2.7 | reroll 4.3, explosives 1.7, bravery 0.8, crush 0.1 | Rule: Codex Discipline; Strat: Storm of Devastation; Strat: Responsive Tactics; Strat: A Worthy Death; Strat: Armour of Contempt; Strat: Might of Angels; +1 more |
| Blood Legion (Chaos Daemons) | 12 | 6.7 / 2.8 | reroll 4.8, bravery 1.0, explosives 0.9 | Rule: Murdercall / Blood Tainted; Strat: Sheathed in Brass; Strat: Fools' Flight; Strat: Blood Begets Skulls; Strat: Skulls Beget Blood; Strat: Gore‑hungry Onslaught; +1 more |
| Saga of the Beastslayer + Terminator Storm Force (Space Marines) | 12 | 4.8 / 4.9 | reroll 3.8, bravery 1.0 | Rule: Legendary Slayers / Death Blow; Strat: Unbridled Feroicity; Strat: Co-Ordinated Strike; Strat: Impetuosity; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; +2 more |
| Bridgehead Strike (Astra Militarum) | 12 | 6.4 / 3.3 | reroll 4.5, crush 0.8, bravery 0.7, explosives 0.7 | Rule: Fire Zone Purge; Strat: Servo‑designators; Strat: Firing Hot; Strat: On My Position |
| Seer Council (Aeldari) | 12 | 6.4 / 3.4 | reroll 4.3, explosives 1.0, bravery 0.7, crush 0.2 | Rule: Strands of Fate; Strat: Fate Inescapable; Strat: Isha's Fury; Strat: Forewarned; Strat: Presentiment of Dread; Strat: Psychic Shield; +2 more |
| Orbital Assault Force (Space Marines) | 12 | 5.5 / 4.1 | reroll 4.5, bravery 1.0 | Strat: Suppression Strafing; Strat: Tactical Decapitation; Strat: Shock Onslaught; Strat: Auto-sense Coordination; Strat: Blind Screen; Strat: Onward for the Emperor |
| Headhunter Task Force (Black Templars) | 12 | 6.6 / 3.1 | reroll 4.2, explosives 1.7, bravery 0.8 | Rule: Target Sighted; Strat: Armour of Contempt; Strat: Target Weak Point; Strat: Kill Shot; Strat: Rapid Gunnery; Strat: Reactive Repositioning; +1 more |
| Tacticus Attack Force (Black Templars) | 12 | 7.5 / 2.3 | reroll 3.6, explosives 2.8, bravery 0.9, crush 0.3 | Rule: Wrath of the Chapter; Strat: Tactical Focus; Strat: Relentless Assault; Strat: Transhuman Swiftness; Enh: Martial Paragon |
| Xenocreed Congregation (Genestealer Cults) | 12 | 6.7 / 3.2 | reroll 4.9, bravery 0.7, explosives 0.6, crush 0.3 | Rule: Unquestioning Fanaticism; Strat: Frenzied Devotion; Strat: Vengeance for the Martyr!; Strat: Tireless Fervour; Strat: The Downtrodden Rise; Strat: The Path of Anguish; +3 more |
| Haloscreed Battle Clade (Adeptus Mechanicus) | 12 | 6.3 / 3.7 | reroll 5.8, bravery 1.0, crush 0.7 | Rule: Noospheric Transference; Strat: Targeting Override; Strat: Eradication Protocols; Strat: Neural Overload; Strat: Aggressive Impulse; Strat: Guided Retreat; +1 more |
| Hearthguard Covenant (Leagues of Votann) | 12 | 6.5 / 3.5 | reroll 5.1, bravery 0.8, explosives 0.5, challenge 0.1 | Rule: Avatars of the Ancestors; Strat: Materialisation Matrices; Strat: Brëkkeknots; Strat: Fury of the Hearth |
| Scintillating Legion (Chaos Daemons) | 12 | 5.9 / 3.8 | reroll 5.3, bravery 0.8, explosives 0.8 | Rule: Fates in Flux; Strat: Pyrogenesis; Strat: Fateborne Nightmares; Strat: Impossible Eclipse; Strat: Flickering Reality; Strat: Ficklefire; +1 more |
| Bridgehead Strike + Designation Force (Astra Militarum) | 12 | 9.1 / 10.2 | reroll 7.8, explosives 1.2, bravery 0.9, crush 0.3 | Rule: Fire Zone Purge / Designated Targets; Strat: Servo‑designators; Strat: Firing Hot; Strat: On My Position; Strat: Triggered Alerts; Strat: Close-Range Detection; +1 more |
| Questoris Companions (Imperial Knights) | 12 | 6.5 / 3.3 | reroll 5.7, bravery 0.8, crush 0.3, challenge 0.1 | Rule: Heroes of Legend / Valour's Reward; Strat: Unstoppable Warrior; Strat: Driven by the Past; Strat: Courageous Stand; Strat: Titanic Duel; Strat: Moment of Glory; +3 more |
| Canoptek Court (Necrons) | 12 | 5.9 / 3.8 | reroll 5.2, bravery 0.7, challenge 0.1 | Strat: Curse of the Cryptek; Strat: Cynosure of Eradication; Strat: Solar Pulse; Strat: Suboptimal Facade; Strat: Countertemporal Shift; Strat: Reactive Subroutines; +1 more |
| Warhost (Aeldari) | 12 | 6.4 / 7.1 | reroll 5.1, explosives 0.7, bravery 0.7 | Rule: Martial Grace; Strat: Blitzing Firepower; Strat: Lightning-Fast Reactions; Strat: Skyborne Sanctuary; Strat: Webway Tunnel; Strat: Feigned Retreat; +1 more |
| Cohort Cybernetica (Adeptus Mechanicus) | 12 | 5.0 / 4.8 | reroll 4.2, bravery 0.8, explosives 0.2 | Rule: Cyber-Psalm Programming; Strat: Motive Imperative; Strat: Auto-Divinatory Targeting; Strat: Benevolence of the Omnissiah; Strat: Machine Spirit Resurgent; Strat: Machine Superiority; +2 more |
| Spectacle of Spite (Drukhari) | 11 | 6.4 / 3.1 | reroll 4.5, explosives 0.6, bravery 0.6, crush 0.5 | Rule: Combat Drugs; Strat: A Challenge Met; Strat: Acrobatic Display; Strat: Deadly Debut; Strat: Preternatural Agility; Strat: Feigned Weakness; +1 more |
| Final Day (Genestealer Cults) | 11 | 7.0 / 2.8 | reroll 5.3, bravery 0.9, crush 0.5, explosives 0.1 | Rule: Psionic Parasitism; Strat: Divine Imperative; Strat: Avenge the Star Children; Strat: Hyperferocity; Strat: Psi Surge; Strat: Darting Attacks; +1 more |
| Hypercrypt Legion (Necrons) | 10 | 7.3 / 2.7 | reroll 6.1, bravery 1.0, crush 0.2 | Rule: Hyperphasing; Strat: Hyperphasic Recall; Strat: Reanimation Crypts; Strat: Cosmic Precision; Strat: Dimensional Corridor; Strat: Entropic Damping; +2 more |
| Guardians of the Throne (Adeptus Custodes) | 10 | 5.7 / 4.1 | reroll 4.6, bravery 0.9, challenge 0.1, crush 0.1 | Rule: Martial Mastery; Strat: Superhuman Focus; Strat: Shield of Honour; Strat: Unlimited Endurance; Strat: Swift As the Eagle; Strat: In Auramite Clad; +2 more |
| Kult of Speed (Orks) | 10 | 6.8 / 3.2 | reroll 5.8, bravery 0.7, crush 0.3 | Rule: Adrenaline Junkies; Strat: Speediest Freeks; Strat: Delicious Eating Squigs; Strat: Dakkastorm |
| Spearhead-At-Arms (Imperial Knights) | 10 | 6.5 / 3.5 | reroll 5.3, bravery 0.9, crush 0.6 | Rule: Knightly Teachings; Strat: Exemplar's Wisdom; Strat: Thin Their Ranks; Strat: Virtue of Courage; Strat: Let Duty Be Your Shield; Strat: Mantle of the Mentor; +3 more |
| Da Big Hunt (Orks) | 10 | 5.5 / 4.1 | reroll 4.8, bravery 0.7 | Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Enh: It Came from da Drops |
| Vanguard Spearhead (Black Templars) | 8 | 6.6 / 3.3 | reroll 5.3, bravery 0.8, explosives 0.4, crush 0.3 | Rule: Shadow Masters; Strat: A Deadly Prize; Strat: Armour of Contempt; Strat: Surgical Strikes; Strat: Strike from the Shadows; Strat: Calculated Feint; +2 more |
| Hallowed Martyrs (Adepta Sororitas) | 8 | 5.9 / 4.1 | reroll 4.1, explosives 1.1, bravery 0.8, crush 0.5 | Strat: Righteous Vengeance; Strat: Divine Intervention; Strat: Sanctified Immolation; Strat: Suffering and Sacrifice; Strat: Praise the Fallen |
| Dêlve Assault Shift (Leagues of Votann) | 8 | 6.9 / 3.1 | reroll 5.5, bravery 1.0, explosives 0.4, crush 0.1 | Rule: Fury From The Dêlve; Strat: Cyberstimm Infusion; Strat: Weavewërke Buttress; Strat: Tectonic Fracture; Strat: Unstoppable Force; Strat: Hidden Accessways; +2 more |
| Obeisance Phalanx (Necrons) | 8 | 6.0 / 3.8 | reroll 5.1, bravery 0.8, crush 0.1 | Strat: Nanoassembly Protocols; Strat: Suffer No Rival; Strat: Enslaved Artifice; Strat: Sentinels of Eternity; Strat: Your Time Is Nigh; Strat: Territorial Obsession |
| Mechanised Assault (Astra Militarum) | 8 | 5.9 / 4.1 | reroll 4.6, explosives 1.3, bravery 0.8 | Rule: Armoured Fist; Strat: Clear and Secure; Strat: Swift Interception; Strat: Hasty Extraction; Strat: Rapid Dispersal; Strat: Move Out; +1 more |
| Terminator Storm Force + Phobos Shock Force (Salamanders) | 8 | 6.0 / 3.9 | reroll 4.3, bravery 1.0, crush 0.4, explosives 0.3 | Rule: Death Blow / Vanguard Ambushers; Strat: Tactical Dreadnought Fortitude; Strat: Merciless Veterans; Strat: Gunship Extraction; Strat: Strike from the Shadows; Strat: Transhuman Reactions; +3 more |
| Starshatter Arsenal (Necrons) | 8 | 6.9 / 3.8 | reroll 6.0, bravery 0.9 | Strat: Unyielding Forms; Strat: Merciless Reclamation; Strat: Dimensional Tunnel; Strat: Chronoshift; Strat: Reactive Reposition; Strat: Endless Servitude; +2 more |
| Kabalite Cartel (Drukhari) | 8 | 6.4 / 3.6 | reroll 3.5, explosives 1.9, bravery 1.0 | Rule: Murderous Agenda; Strat: Taken Alive; Strat: Making a Point; Strat: Tailored Toxins; Strat: Enemies Without Number; Strat: Double-Cross; +3 more |
| Taktikal Brigade (Orks) | 8 | 5.0 / 4.9 | reroll 3.8, bravery 0.8, crush 0.5 | Rule: Suspiciously Well Organised; Strat: While Their Backs Are Turned; Strat: Mind Mostly on the Mission; Strat: Dubious Restraint; Enh: Kill Kommanda |
| Da Big Hunt + Wreckas (Orks) | 8 | 6.9 / 3.1 | reroll 5.1, bravery 0.9, crush 0.9 | Rule: Da Hunt is On / Wreckin' and Lootin'; Strat: Where D'ya Fink You're Going?; Strat: Goaded Into Action; Strat: Instinctive Hunters; Strat: Gun-Crazy Show-Offs; Strat: Grab It; +1 more |
| Goretrack Onslaught (World Eaters) | 8 | 5.6 / 3.9 | reroll 3.8, explosives 1.1, bravery 0.8 | Rule: Rush to the Fray; Strat: Smash Through; Strat: Full-Throttle Assault; Strat: Unrelenting Advance; Strat: Aggressive Disembarkation; Strat: Endless Pursuit of Violence; +1 more |
| Hallowed Conclave (Grey Knights) | 8 | 6.5 / 3.5 | reroll 3.8, explosives 1.8, bravery 0.9, crush 0.1 | Rule: Duty Before All; Strat: Giants of the Battlefield; Strat: Point-Blank Purgation; Strat: Unending Fidelity; Strat: Grind Them Underfoot; Strat: Precognitive Strategies; +1 more |
| Assault Brethren (Black Templars) | 8 | 6.3 / 3.8 | reroll 4.6, explosives 0.9, bravery 0.6, challenge 0.1 | Rule: Assault Mastery; Strat: Armour of Contempt; Strat: Duty in Death; Strat: Gene-Wrought Might; Enh: Imperium's Sword |
| Windrider Host (Aeldari) | 8 | 6.0 / 3.9 | reroll 4.6, explosives 1.5, bravery 0.5, crush 0.4 | Rule: Ride the Wind; Strat: Death from on High; Strat: Spiralling Evasion; Strat: Focused Firepower; Strat: Overflight; Strat: Wind of Blades; +1 more |
| Data-Psalm Conclave (Adeptus Mechanicus) | 8 | 6.1 / 3.9 | reroll 5.8, bravery 0.9 | Rule: Benedictions Of The Omnissiah; Strat: Chant of the Remorseless Fist; Strat: Luminescent Blessing; Strat: Incantation of the Iron Soul; Strat: Verse of Vengeance; Strat: Tribute of Emphatic Veneration; +2 more |
| Lords of Dread (Chaos Knights) | 7 | 6.9 / 3.1 | reroll 3.7, explosives 1.7, bravery 1.0, crush 0.4 | Rule: Tyrannical Court; Strat: Crushed Like Vermin; Strat: Trophy Hunter; Strat: Titanic Duel; Strat: Runes of Disdain; Strat: Spiteful Demise; +2 more |
| Tactical Brethren (Space Marines) | 6 | 5.8 / 4.0 | reroll 4.8, bravery 1.0 | Rule: Tactical Mastery; Strat: Armour of Contempt; Strat: Domination Fire; Strat: Masterful Tactics |
| Auxiliary Cadre (T'au Empire) | 6 | 6.3 / 3.7 | reroll 4.8, bravery 0.8, explosives 0.7, crush 0.2 | Rule: Integrated Command Structure |

## Matchups by faction (row's win rate vs column; cells with fewer than 4 games show ·)
| | IA | DG | CK | IK | LoV | CD | D | CSM | S | O | AS | SM |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Imperial Agents** |  | 72% | 73% | 90% | 68% | 90% | 95% | 88% | 72% | 83% | 85% | 42% |
| **Death Guard** | 28% |  | 66% | 72% | 56% | 77% | 82% | 80% | 66% | 75% | 90% | 100% |
| **Chaos Knights** | 27% | 34% |  | 64% | 58% | 75% | 69% | 61% | 27% | 47% | 50% | 59% |
| **Imperial Knights** | 10% | 28% | 36% |  | 42% | · | 58% | 50% | 25% | 53% | 54% | 32% |
| **Leagues of Votann** | 32% | 44% | 42% | 58% |  | 58% | 77% | 83% | 46% | 41% | 29% | 55% |
| **Chaos Daemons** | 10% | 23% | 25% | · | 42% |  | 29% | 13% | · | 13% | 35% | 0% |
| **Drukhari** | 5% | 18% | 31% | 42% | 23% | 71% |  | 50% | 50% | 63% | 0% | 0% |
| **Chaos Space Marines** | 12% | 20% | 39% | 50% | 17% | 88% | 50% |  | 25% | 25% | 50% | 50% |
| **Salamanders** | 28% | 34% | 73% | 75% | 54% | · | 50% | 75% |  | 72% | 58% | 38% |
| **Orks** | 17% | 25% | 53% | 47% | 59% | 88% | 38% | 75% | 28% |  | 50% | 25% |
| **Adepta Sororitas** | 15% | 10% | 50% | 46% | 71% | 65% | 100% | 50% | 42% | 50% |  | 17% |
| **Space Marines** | 58% | 0% | 41% | 68% | 45% | 100% | 100% | 50% | 63% | 75% | 83% |  |

Key: IA = Imperial Agents, DG = Death Guard, CK = Chaos Knights, IK = Imperial Knights, LoV = Leagues of Votann, CD = Chaos Daemons, D = Drukhari, CSM = Chaos Space Marines, S = Salamanders, O = Orks, AS = Adepta Sororitas, SM = Space Marines.

## Results by situation (first army's win rate; 50% means no bias)
- First army as: defender 45% (1903), attacker 46% (1813)
- First army went first: no 41% (2760), yes 59% (956)
- Layout: layout-B 45% (1286), layout-A 44% (1215), layout-C 47% (1215)
- Win rate by the army's own Primary Mission: Consecrate 86% (450), Purge and Secure 73% (242), Search and Scour 67% (307), Unstoppable Force 64% (463), Determined Acquisition 62% (174), Destroyer's Wrath 59% (336), Punishment 56% (278), Inescapable Dominion 56% (270), Surveil the Foe 55% (202), Locate and Deny 54% (192), Battlefield Dominance 50% (260), Gather Intel 50% (224), Sabotage 50% (416), Meatgrinder 50% (588), Outmanoeuvre 50% (116), Extract Relic 46% (192), Smoke and Mirrors 45% (202), Secure Asset 44% (270), Delaying Action 44% (278), Vital Link 41% (336), Death Trap 38% (174), Immovable Object 36% (463), Vanguard Operation 33% (307), Reconnaissance Sweep 27% (242), Triangulation 14% (450)

## Health checks
- Errors / timeouts: 18 of 4662 games (0%), 12 of them finished when re-played after a harness fix: async: TypeError: Cannot read properties of null (reading 'flat') / async: ReferenceError: d3 is not defined.
- Games where a side scored 0 VP: 27 (1%).
- Armies at 0% or 100% over 10+ games: V0 0% of 24 (World Eaters, Butchers of Khorne).
- Tabling: 22% of games ended with a side wiped out.
