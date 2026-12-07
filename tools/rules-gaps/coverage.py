#!/usr/bin/env python3
"""Write claude/rules-coverage.md from a patrol dump.
   node tools/rules-gaps/dump.js index.html /tmp/cp.json && python3 tools/rules-gaps/coverage.py /tmp/cp.json index.html > claude/rules-coverage-table.md"""
import json, re, sys, os
STRICT = bool(os.environ.get('STRICT'))   # ignore the hand notes (for a before/after count)
d = json.load(open(sys.argv[1])); src = open(sys.argv[2], encoding='utf-8').read()
rg = open(__file__.replace('coverage.py', 'rg.js'), encoding='utf-8').read()
abin = set(m.lower() for m in re.findall(r"abIn\([a-z]+, /\^([^/]*)/", src))
nameH = lambda n: any(re.match(rx, n.lower()) for rx in abin)
# P = partial / approximation, N = not simulated, X = no game effect here (profile, list building, transport text)
NOTE = {
 'Relic Shield': ('X', 'in the profile'), 'Praesidium Shield': ('X', 'in the profile'), 'Shield Drone': ('X', 'in the profile'), 'Regimental Standard': ('X', 'in the profile'),
 'Forceshield': ('X', 'in the profile'), 'Shimmershield': ('X', 'in the profile'), 'Weavefield Crest': ('X', 'in the profile'), 'Transport': ('X', 'transports are simulated'),
 'Combat Squad': ('X', 'list building'), 'Master of War': ('✓', 'free counter-charge, roll capped at 6; you are asked'),
 'Sentinel Storm': ('✓', 'shoots again once per battle (same target if it can, otherwise the nearest); you are asked'), 'Grot Infestation': ('✓', 'pass 3: back into Strategic Reserves at full strength with Deep Strike, once per battle (used before round 5)'),
 'Spiritseer': ('✓', 'Lone Operative when on its own near a Wraith Construct'), 'Lord of Murder': ('✓', 'Lone Operative near Frenzied Reavers Infantry'),
 'Gate of Infinity': ('✓', 'pass 3: end of the opponent\'s Fight phase, up to 2 units into Strategic Reserves; you are asked, the AI teleports units far from objectives and enemies'), 'Cabal of Sorcerers': ('✓', 'Rituals simulated by the Thousand Sons engine'),
 'Target Uploaded': ('✓', 'part of For the Greater Good (Markerlight)'), 'Rapid Disembark': ('✓', '6" set-up distance'),
 'Orders': ('✓', 'pass 3: up to 2 Orders a round (they never fired before: the rule text did not parse); Master Vox 24"'), 'Warrior Elite': ('✓', 'pass 3: second Order picked automatically at the start of a phase, both sides'), 'Vox-caster': ('✓', 'CP gain on 5+'),
 'Doctrina Imperatives': ('✓', 'picked automatically each round for both sides (Conqueror once most units are within 9" of the enemy)'), 'Imperative Overload': ('✓', 'unit closest to the fight'),
 'Shadow in the Warp / Synapse': ('✓', 'pass 3: the Terror of Vardenghast now gives Synapse while leading; Shadow in the Warp once per battle'), 'Skulking Horrors': ('✓', 'you are asked; the AI moves too'),
 'Prioritised Efficiency': ('✓', 'Yield Points; Hostile Acquisition below 7 YP, Fortify Takeover from 7'), 'Assigned Agents': ('X', 'list building (allies in non-Agents armies)'),
 'Dark Pacts': ('✓', 'optional; Lethal Hits against targets it wounds on 5+, otherwise Sustained Hits 1; skipped when a failed test could wipe the unit'), 'Daemonic Patrons': ('✓', 'Critical Wounds on 3+, loses a model if nothing dies; AI uses it when it wounds on 4+'), 'Master Outrider': ('✓', 'you are asked; the AI moves toward an objective'),
 'Bladeguard': ('✓', 'attack option when it fights first in a turn, defence option when it is attacked first'), 'Divine Guidance': ('✓', 'once per turn per army, first attack that turn'),
 'Engulfing Flames': ('✓', '[ANTI-INFANTRY 3+], once per battle'), 'Spirit Mark': ('✓', 'start of your Movement phase: Sustained Hits 1 against the nearest visible enemy until your next Movement phase'),
 'Tears of Isha': ('✓', 'returns a model, or heals D3'), "Seer's Hand": ('✓', 'end of your Movement phase: heals D3 and [PRECISION]'),
 'Psychic Guidance': ('✓', ''), 'Bio-stimulus': ('✓', 'FNP 6+ within 6"'), 'Fear Incarnate': ('✓', '-1 Ld aura and the extra Battle-shock test'),
 'Mechanical Guidance': ('✓', 'once per turn, first Purge Corps unit within 12" that wounds on 4+ or worse'), 'From Golden Light': ('P', 'engine reserve-end rule'),
 'Experienced Veterans': ('✓', 'Damage and Attacks re-rolls'), 'Co-ordinated Eradication': ('✓', 'AI and player: first good target'),
 'Committed to the Ritual': ('✓', '+1 Ld on objectives; Binding Ritual in army-rules module'), 'Indomitable Resolve': ('✓', 'OC in profiles; Combat Doctrines engine'),
 'Creeping Rot': ('✓', 'Scouts in profiles'), 'Rapid Manoeuvres': ('✓', ''), 'Fearless and Unrelenting': ('✓', 'one Battle-shock re-roll per turn; reserves timing too'),
 'Strike from the Warp': ('✓', 'after arriving from reserves'), 'Nimble Strikes': ('P', 'through enemy models (not Monsters/Vehicles); friendly models still block'), 'Pain Enlivens': ('✓', 'army-rules module'),
 'Hidden Hunters': ('✓', '-3" detection range'), 'Graceful Warriors': ('✓', ''), "'Ard As Nails": ('✓', 'while Waaagh! is active'),
 'Overwhelming Charge': ('✓', 'D3+3" pile-in'), 'Dutiful Defenders': ('✓', 'Heroic Intervention discount'),
 'Divine Endurance': ('✓', 'the unit near the Champion that needs it'), 'Sanctified Auspexes': ('✓', ''), 'Foresight of the Changer': ('✓', 'you are asked; the AI moves too'),
 'Proximity Scanners': ('✓', '+1 A after disembarking'), "Drayden's Drill": ('✓', 'snap shooting hits on 4+'), 'Psychoclastic Overload': ('✓', ''), 'Superior Soulcraft': ('✓', ''),
 'Empowered Mechanisms': ('✓', '[ANTI-INFANTRY 4+] and Attacks re-rolls'), 'Lone Hunter': ('✓', '+1 T, Stealth, Lone Operative 9"'),
 'Rallying War Cry': ('✓', 'when 2+ models are lost'), 'Divine Miracle': ('✓', 'when 4+ wounds are lost'), 'Call Up the Reserves': ('✓', 'most damaged unit, 4+ wounds lost'), 'Miniaturised Autosimulacra': ('✓', 'most damaged unit, 4+ wounds lost'),
 'Inexorable Executioners': ('✓', 'offered when a target is only reachable through enemy models'), 'Born Hunters': ('✓', 'you are asked; the AI uses it too'), 'Veteran Skirmishers': ('✓', 'you are asked; the AI uses it too'), 'Alert to Danger': ('✓', 'you are asked; the AI uses it too'),
 'Psi-Reactive Ammunition': ('X', 'Psychic keyword has no effect against these patrols'), 'Point-Blank Fusillade': ('✓', 'lets an engaged unit shoot'),
 'Swift Embarkation': ('✓', 'you are asked; the AI embarks a threatened unit that is off objectives'), 'Preservation Imperatives': ('✓', 'you are asked; the AI moves toward an objective'),
 'Come to Their Aid': ('✓', 'bespoke charge-roll code'), 'Gilded Spear': ('✓', 'D3+3" consolidation'), 'Exigent Assignments': ('✓', 'D3+3" consolidation'),
 'Skulking Hunters': ('✓', 'AI uses it; you are asked at the start of the AI\'s Shooting phase'), 'Brute Speed': ('✓', 'player card; the AI turns an Advance roll of 1-2 into a 6 from round 2'),
 'Show No Mercy': ('P', 'AI uses it automatically; the player version is automatic too when you have 2+ CP'), 'Daemonic Frenzy': ('P', 'AI uses it automatically; the player version is automatic too when you have 2+ CP'),
 'Suppressing Storm': ('P', 'AI uses it; you are asked after each shooting attack'), 'Bestial Dominance': ('✓', 'AI uses it; you are asked after the attack'),
 'Warp-tainted Shells': ('X', 'Psychic keyword added; no effect against these patrols'), 'Extra Platin\'': ('✓', 'profile'), 'Guided Jump': ('✓', 'profile'),
 'Prey on the Weak': ('✓', 'profile'), 'Heavy Munitions': ('✓', 'profile'), 'Battle-line Veterans': ('✓', 'profile'), 'Medi-pack': ('✓', 'profile (FNP 6+)'),
 'Sevenfold Chant': ('✓', ''), 'Pact of Excess / Thrill Seekers': ('✓', 'shoot and charge after an Advance or Fall Back, with both targeting limits; Pact of Excess only limits list building'), 'Waaagh!': ('✓', 'Ork engine (AI calls it from round 2)'), 'Infused with the Blessings of Nurgle': ('✓', ''), 'Master Vox': ('✓', ''),
}
NOTE_P = {('cp-vow-sworn-of-vedrenn', 'Bladeguard'): ('✓', 'Hit rolls of 1 when it fights first in a turn, saving throws of 1 when it is attacked first')}
ENH_OK = {'Divine Protection', 'Martial Perfection', 'Noisome Veil', 'Fearsome Presence', 'Bane of the Craven', 'Invigorating Agonies'}
CODE = {'✓': 'yes', 'P': 'partly', 'N': '**no**', 'X': 'n/a'}
tot = {'✓': 0, 'P': 0, 'N': 0, 'X': 0}
def row(kind, name, ok, note='', pid=''):
    st, nt = NOTE_P.get((pid, name)) or NOTE.get(name, (('✓' if ok else 'N'), note))
    if STRICT and st != 'X' and not (st == '✓' and nt in ('', 'army-rules module')): st, nt = ('✓' if ok else 'N'), ''
    tot[st] += 1
    return f'| {kind} | {name} | {CODE[st]} | {nt} |'
out = []
for p in d:
    out.append(f"\n### {p['name']} ({p['faction']})\n\n| Kind | Rule | Simulated | Notes |\n|---|---|---|---|")
    det_ab = next((a for a in p['abil'] if a['name'] == p['rule']), None)
    out.append(row('Detachment rule', p['rule'], bool(det_ab and det_ab['fx']) or p['rule'] in ('Berzerker Charge', 'Close-range Destruction')))
    for s in p['strats']:
        out.append(row('Stratagem', s['name'], s['sim'], 'AI uses it' if s['ai'] else ''))
    for e in p['enh']:
        out.append(row('Enhancement', e['name'], e['name'] in ENH_OK or ("'" + e['name'] + "'") in rg or ('"' + e['name'] + '"') in rg))
    for a in p['abil']:
        if a['name'] in (p['rule'],) or a['text'].startswith('Enhancement:'): continue
        kind = 'Army rule' if a['text'].startswith('Army rule') or a['name'] in ('Dark Pacts', 'Battle Focus', 'Cult Ambush', 'Pain tokens', 'For the Greater Good', 'Blessings of Khorne', 'Pact of Excess / Thrill Seekers') else 'Ability'
        out.append(row(kind, a['name'], bool(a['fx']) or nameH(a['name']), pid=p['id']))
print(f"Totals: {tot['✓']} simulated, {tot['P']} partly, {tot['N']} not simulated, {tot['X']} no game effect.\n")
print('\n'.join(out))
