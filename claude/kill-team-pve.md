# Kill Team PvE missions

Source list: a Reddit-compiled CSV, "Kill Team 24ed. Compendium of mission packs and rules - Individual Missions list" (148 rows; 38 PvE, 13 PvPE, 7 "Both"). It gives names and tags (win condition, mission actions, NPO types), not rules text. Rules for anything built here come from the Kill Team 2024 core rules as listed on Wahapedia ("The Missions", Joint Ops section) unless stated.

## Built: Joint Ops: Breach (December 2026)

- Kill Team > Play > Mission: "Joint Ops: Breach (PvE)". Your team (or the AI, "Watch AI vs NPOs") against a force of NPOs with up to 90 wounds.
- NPO datacards: Trooper (Brawler / Marksman, 1 in 3 Marksmen may carry the special weapon), Tough (Brawler), Warrior (Marksman), Heavy (Brawler, fights twice; Marksman, shoots twice). Bases are not on the datacards: 32mm, Heavies 40mm (our choice).
- Four ready-made forces: Mixed squad 85W, Trooper horde 84W, Heavy squad 84W, Close-combat rush 89W.
- NPOs are driven by `KT.NPO` (not `KT.AI`): Brawler = Fight, Charge the closest enemy, Reposition/Dash towards it to cover; Marksman = Fall Back to cover, Shoot, Reposition/Dash to cover with an unobscured target, else with a marker in view. Engage only if the key action is possible that activation. Activation priority, shoot priority (not obscured, not in cover, near a marker, closest, wounded, ready) and fight priority (wounded, near a marker, ready) follow the rules; remaining ties go to expected damage.
- NPOs pass every Gambit and get no CP.
- Win: every NPO incapacitated. Lose: your team wiped. The Joint Ops text gives no turning point limit; the app offers none (default, safety stop at 12), 4 or 6.
- Assumptions: any app killzone stands in for the Breach map; NPO drop zone = the usual enemy 3" zone; objective markers stay on the board for NPO targeting but are not scored.

Self-play (tools/kt/joint-sim.js, kill team AI vs NPOs, 6 games per pairing, no turning point limit): Angels of Death, Plague Marines and Legionaries won 72/72, usually by turning point 2-3 with 0-1 losses. Kommandos won 21/24 (3/6 vs the Heavy squad). As written, 90 wounds of NPOs is easy for elite teams; a harder setting (higher wounds limit) is a possible follow-up.

## Checked against the official packs (Pete's zip, Dec 2026)

- The zip has the Warhammer Community PDFs: Deadly Sniper, Typhon, Lieutenant Titus, Tomb World (+ killzone), Shadowhunt, Terror on Devlan, Ambull, Archivist, Volkus Compound, Blood and Zeal, Hivestorm, KT Lite, Ctesiphus Expedition, update logs. The core-book Joint Ops chapter (Breach, Sabotage, Escape) is not in it; those still come from Wahapedia.
- The Deadly Sniper pack reprints the same NPO datacards and Brawler/Marksman behaviours word for word, so the Breach NPOs match.
- Turning points: no Joint Ops mission in these packs has a turning-point limit; battles end on their victory conditions (Sniper Surrounded lets the players choose to end after TP3). So "No limit" is the correct default; 4 and 6 stay as optional house rules.
- Small differences in the Deadly Sniper version of the priorities: Shoot = not obscured, not in cover, closest, wounded, ready (no marker step); Fight = most likely to incapacitate, then ready; Marksman fallback spot = "appropriate to better win the mission". The app keeps the core-book version for Breach/Sabotage/Escape.
- Ambull pack: players start with 2 CP and NPOs gain none.
- No Joint Ops or NPO errata in the core rules or mission pack update logs.

## Built: Joint Ops: Sabotage and Escape

- Sabotage (90W): Sabotage action (1 AP, not TP1, not in enemy control range, marker you control). Win when every marker is sabotaged. Reinforcements at two R markers in the NPO drop zone (placement is our choice; the map is not in text).
- Escape (77W; forces trimmed by dropping the smallest NPOs): an operative escapes when its base reaches the NPO (right) edge; the board has no off-table space. Win if more than 50% escaped once none are left.
- Reinforcements: each Strategy phase, if half the NPOs are down, two random incapacitated non-Heavies or one Heavy return (Conceal, in cover if possible).
- Self-play, 4 games per pairing: Sabotage AoD 12/12, PM 12/12, Kommandos 5/12. Escape AoD 16/16, PM 15/16, Legionaries 15/16, Kommandos 5/16.

## Built: Deadly Sniper pack (3 missions) and coach support

- Rules from the official Deadly Sniper PDF. Killzone: Volkus is not in the app, so a stand-in "Stronghold" board (walled Stronghold B on the NPO side, nest in the middle) is used; positions are our approximation of the maps.
- Sniper NPO: never moves/activates, Conceal; replaces an NPO activation when loaded and it has a valid target; no obscuring; reloads at the Ready step and after D6 player activations. Elevated view approximated by sight from points 1" around the nest.
- 1 Sniper's Alley: Pick Up Marker (officer, carrier hits 1 worse), escape over your own edge; loss check for NPOs within 2" / no friendly within 6".
- 2 Flank the Sniper: escape over the NPO edge (>50%). Reserve and the campaign carry-over are not simulated.
- 3 Sniper Surrounded: stronghold control by APL; Seek Light inside; players may end after TP3; reinforcements from TP3 near edge centres; NPOs stay inside until players are within 6" (Defend the Stronghold, our reading). Flanking Forces and the barricade are not simulated.
- Self-play (3 games per pairing): mission 1 mostly won by marines, mission 2 is the hardest (about 30% wins), mission 3 mostly won.
- Coach: the Guided game can pick any of these missions; the coach gets sniper/officer/stronghold state and the pack's rules.

## Feasibility of the rest (in suggested order)

1. Joint Ops: Sabotage. Same NPOs. Needs the Sabotage action (1 AP, not TP1, marker you control) and reinforcements at Reinforcement markers. Rules text is on Wahapedia. Easy.
2. Joint Ops: Escape (77W). Escape over the NPO edge, reinforcements from the NPO drop zone edge, win if more than half escape. Easy-medium.
3. Deadly Sniper pack: built (see above).
4. Volkus Compound 1-2 (attack/defend the stronghold, stockade door). Needs a compound layout with a door. Medium.
5. Joint Ops: Shrine World (3 connected: cultist NPOs, Knife Fighter, Heavy Cultist, relic carrying). Needs datacards and relic rules from the pack. Medium.
6. Procession of the Firing Scroll (NPO activation cards). Medium-hard.
7. Joint Ops: Typhon (6 connected) and Lieutenant Titus / Space Marine 2 Operations: Tyranid NPO datacards, random spawns, events, dormant/alarm. Hard; needs the pack text.
8. Tomb World pack, its expansions and Shadowhunt: need a Tomb World killzone (corridors, hatches, doors) the engine does not have. Hard.
9. Gallowdark variants (Breach G etc.): need a Gallowdark board. Hard.
10. Terror on Devlan (9), Ambull (2), The Archivist (2), Tyrant's Claim, Escape the Submersible, Nemesis Operatives: the CSV has no data beyond names; need the rules from Pete's books or an approved source.

PvPE (Adversary Ops) needs two players plus an NPO side, which the two-sided engine cannot do yet.
