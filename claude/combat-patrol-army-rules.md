# Combat Patrol army rules (11th edition)

Source: the 11th-edition Combat Patrol pages on Wahapedia (`wahapedia.ru/wh40k11ed_cp/factions/<patrol>`), read 2026-11-30.
Code: `tools/army-rules/ca.js` (one module, inserted after `findBuild`) and `tools/army-rules/patch_ca.py` (applies it plus a few one-line hooks to `app.html`). All new names start with `ca`.

## What is simulated now

| Patrol | Army rule | How it plays |
|---|---|---|
| Zarkan's Daemonkin | Dark Pacts | Now applies (faction is Heretic Astartes). Chaos Icon re-roll and Unholy Bloodshed wired up. Pass 3: checked against the page ("can make a Dark Pact", Leadership test first, D3 mortal wounds on a fail, then choose). The pact is skipped when a failed test would probably wipe out a unit with 2 wounds or fewer left, and Lethal Hits is picked when the likely target needs 5+ to wound, otherwise Sustained Hits 1. |
| Maggot Lords, Frenzied Reavers, Prism of Zadophon | (no Dark Pacts) | **Fix:** the engine gave Dark Pacts to Death Guard, World Eaters and Thousand Sons. The 11th-edition rule is Heretic Astartes only, so they no longer make Pacts (in every game mode). |
| Frenzied Reavers | Blessings of Khorne, Bloodshed Points | Start of each round: 8D6 + 1D6 per Bloodshed Point, up to two Blessings until the end of the round. Icon of Khorne units gain Bloodshed Points for kills. All six Blessings work (+1 charge, 6" pile-in/consolidate, Total Carnage fight-on 4+, Sustained Hits 1, Lethal Hits, Devastating Wounds vs Infantry). |
| Callous Blades | Thrill Seekers, Pact of Excess | Units can shoot and charge after Advancing or Falling Back, but (pass 3) not at a unit they started the turn engaged with, or one another unit already charged or attacked this phase. Pact of Excess only stops you taking a Legions of Excess army, so it has no game effect. |
| Prism of Zadophon | Cult Ritual mission (Binding Ritual) | Round 2+, once per turn: a Prism model in range of an unbound objective attempts a Warp Charge 7 ritual at the start of the Shooting phase (Channel the Warp and Perils apply). Success binds it for 10 VP. Uses up Doombolt that turn. AI does this first. Cabal of Sorcerers rituals were already simulated. |
| Coven of Agonies | Power from Pain | Tokens: +1 each Command phase, +1 per enemy unit destroyed, +1 per enemy failed Battle-shock, +1 when a Coven unit dies, Pain Adept (4+), Torture Device, Pain Engine refund (5+). Spent automatically: Wracks 3 melee Attacks, Haemonculus +1 Damage (approximates D3 -> 3), Talos fight-on 2+, Cronos +2" Move (only with 2+ tokens). |
| Sudden Dawn Cadre | For the Greater Good | Start of Shooting: one Observer Spots the best enemy target; other units get +1 BS against it, and [IGNORES COVER] if the Observer has MARKERLIGHT. |
| Kygharil's Protectors | Battle Focus | 2 tokens per round. Swift as the Wind (+2" Move, keeps one token back), Sudden Strike (6" pile-in), Fade Back (D6+1" move away after being shot). |
| Claw of Ascension | Cult Ambush | 2 Resurgence points. A destroyed 5-model Hybrid Metamorphs or Atalan Jackals unit comes back at full strength in Cult Ambush (2 points). It arrives at the end of the opponent's next Movement phase more than 9" from every enemy, or earlier from Strategic Reserves. |
| 'Ardmob | Waaagh! | Already simulated (AI calls it in round 2+). Checked in Combat Patrol games. |

Both sides spend tokens automatically (Pain, Battle Focus, Blessing choice) and the battle log says when, so they also work when you play those patrols.

## Assumptions and gaps

- **Blessings of Khorne dice (still unconfirmed, 2026-12-02):** only Warp Blades (double 5+) is in the page text; the rest are images. Assumed: Unbridled Bloodlust double 1+, Rage-Fuelled Invigoration double 2+, Martial Excellence double 3+, Total Carnage double 4+, Decapitating Strikes triple 1+. Edit `CA_BLESS` in `ca.js` if the cards say otherwise.
- **Battle Focus tokens:** the page lists Incursion 2 / Strike Force 4 / Onslaught 6, not Combat Patrol; 2 assumed.
- **Not simulated:** Flitting Shadows, Star Engines, Opportunity Seized, the Wracks "4 Attacks + Hazardous" option, Cult Ambush markers being removed by nearby enemies, Cults of the Dark Gods (list building only), Contagion Range values (images on the page; engine values unchanged).

## Balance check (Death Guard win % vs each patrol, 80 games each, defenders use reactions)

Old = `dc57506`, new = this change. 1,840 games each, no errors or stalls.

| Patrol | Old | New | Change |
|---|---|---|---|
| Prism of Zadophon | 56% | 29% | -27 (Binding Ritual now scores 10 VP a turn) |
| Crowe's Sanctifiers | 13% | 9% | -4 |
| Sanguinary Spearhead | 41% | 38% | -3 |
| Askar's Wolfpack | 71% | 68% | -3 |
| Vengeful Brethren | 6% | 3% | -3 |
| Sudden Dawn Cadre | 41% | 39% | -2 |
| Frenzied Reavers | 43% | 42% | -1 |
| Coven of Agonies | 40% | 39% | -1 |
| Vardenghast Swarm | 72% | 71% | -1 |
| Assault Force | 16% | 15% | -1 |
| Inquisitor's Hand | 25% | 25% | 0 |
| Sanctuary Guardians | 21% | 22% | +1 |
| Bane-slayer's Bulwark | 61% | 63% | +2 |
| Zarkan's Daemonkin | 21% | 23% | +2 |
| Claw of Ascension | 79% | 81% | +2 |
| Vow-Sworn of Vedrenn | 33% | 36% | +3 |
| Tristraen's Gilded Blades | 23% | 26% | +3 |
| Kygharil's Protectors | 45% | 49% | +4 |
| Callous Blades | 51% | 55% | +4 |
| Amonhotekh's Guard | 24% | 29% | +5 |
| Drayden's Lance | 9% | 14% | +5 |
| Purge Corps Deltic-9 | 23% | 32% | +9 |
| 'Ardmob | 38% | 49% | +11 |

Standard error is about ±5 points per row. Only Prism of Zadophon moved by more than noise, and that is the mission finally scoring as written. Losing Dark Pacts did not hurt the Death Guard (if anything it helped slightly: failed Leadership tests cost them D3 mortal wounds). Frenzied Reavers and Callous Blades remain the evenest Chaos match-ups. This run used the harness from `wip/cp-bulk-rules` without the bulk stratagem patch.
