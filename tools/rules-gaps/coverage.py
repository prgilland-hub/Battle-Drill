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
 'Sentinel Storm': ('✓', 'shoots again once per battle (same target if it can, otherwise the nearest); you are asked'), 'Grot Infestation': ('N', 'returning a destroyed unit to reserves'),
 'Spiritseer': ('✓', 'Lone Operative when on its own near a Wraith Construct'), 'Lord of Murder': ('✓', 'Lone Operative near Frenzied Reavers Infantry'),
 'Gate of Infinity': ('P', 'units arrive from reserves; ingress options are not'), 'Cabal of Sorcerers': ('✓', 'Rituals simulated by the Thousand Sons engine'),
 'Target Uploaded': ('✓', 'part of For the Greater Good (Markerlight)'), 'Rapid Disembark': ('✓', '6" set-up distance'),
 'Orders': ('P', 'Astra Militarum Orders engine; Master Vox and Warrior Elite only partly'), 'Warrior Elite': ('N', 'extra Order'), 'Vox-caster': ('✓', 'CP gain on 5+'),
 'Doctrina Imperatives': ('✓', 'picked automatically each round for both sides (Conqueror once most units are within 9" of the enemy)'), 'Imperative Overload': ('✓', 'unit closest to the fight'),
 'Shadow in the Warp / Synapse': ('P', 'Synapse simulated by the Tyranid engine; Shadow in the Warp is not'), 'Skulking Horrors': ('P', 'you are asked; the AI makes no reactive moves'),
 'Prioritised Efficiency': ('✓', 'Yield Points; Hostile Acquisition below 7 YP, Fortify Takeover from 7'), 'Assigned Agents': ('X', 'list building (allies in non-Agents armies)'),
 'Dark Pacts': ('✓', 'army-rules module'), 'Daemonic Patrons': ('✓', 'Critical Wounds on 3+, loses a model if nothing dies; AI uses it when it wounds on 4+'), 'Master Outrider': ('✓', 'you are asked; the AI moves toward an objective'),
 'Bladeguard': ('P', 'always takes the attack option'), 'Divine Guidance': ('✓', 'once per turn per army, first attack that turn'),
 'Engulfing Flames': ('P', '[ANTI-INFANTRY 3+] approximated as +1 to Wound vs Infantry, once per battle'), 'Spirit Mark': ('P', 'Sustained Hits 1 on the Wraithblades every fight'),
 'Tears of Isha': ('P', 'heals 2 wounds each Command phase'), "Seer's Hand": ('P', 'heals 2 wounds each Command phase; Precision not'),
 'Psychic Guidance': ('✓', ''), 'Bio-stimulus': ('✓', 'FNP 6+ within 6"'), 'Fear Incarnate': ('P', '-1 Ld aura; the extra Battle-shock test is not'),
 'Mechanical Guidance': ('P', "re-rolls this unit's own Wound rolls once per turn"), 'From Golden Light': ('P', 'engine reserve-end rule'),
 'Experienced Veterans': ('✓', 'Damage and Attacks re-rolls'), 'Co-ordinated Eradication': ('✓', 'AI and player: first good target'),
 'Committed to the Ritual': ('✓', '+1 Ld on objectives; Binding Ritual in army-rules module'), 'Indomitable Resolve': ('✓', 'OC in profiles; Combat Doctrines engine'),
 'Creeping Rot': ('✓', 'Scouts in profiles'), 'Rapid Manoeuvres': ('✓', ''), 'Fearless and Unrelenting': ('✓', 'one Battle-shock re-roll per turn; reserves timing too'),
 'Strike from the Warp': ('✓', 'after arriving from reserves'), 'Nimble Strikes': ('P', 'through enemy models (not Monsters/Vehicles); friendly models still block'), 'Pain Enlivens': ('✓', 'army-rules module'),
 'Hidden Hunters': ('✓', '-3" detection range'), 'Graceful Warriors': ('✓', ''), "'Ard As Nails": ('✓', 'while Waaagh! is active'),
 'Overwhelming Charge': ('P', '6" pile-in/consolidate instead of D3+3"'), 'Dutiful Defenders': ('✓', 'Heroic Intervention discount'),
 'Divine Endurance': ('✓', 'the unit near the Champion that needs it'), 'Sanctified Auspexes': ('✓', ''), 'Foresight of the Changer': ('P', 'you are asked; the AI makes no reactive moves'),
 'Proximity Scanners': ('✓', '+1 A after disembarking'), "Drayden's Drill": ('✓', 'snap shooting hits on 4+'), 'Psychoclastic Overload': ('✓', ''), 'Superior Soulcraft': ('✓', ''),
 'Empowered Mechanisms': ('✓', '[ANTI-INFANTRY 4+] and Attacks re-rolls'), 'Lone Hunter': ('P', '+1 T and Stealth; Lone Operative 9" not'),
 'Rallying War Cry': ('✓', 'when 2+ models are lost'), 'Divine Miracle': ('✓', 'when 4+ wounds are lost'), 'Call Up the Reserves': ('✓', 'most damaged unit, 4+ wounds lost'), 'Miniaturised Autosimulacra': ('✓', 'most damaged unit, 4+ wounds lost'),
 'Inexorable Executioners': ('✓', 'offered when a target is only reachable through enemy models'), 'Born Hunters': ('P', 'you are asked; the AI makes no reactive moves'), 'Veteran Skirmishers': ('P', 'you are asked; the AI makes no reactive moves'), 'Alert to Danger': ('P', 'you are asked; the AI makes no reactive moves'),
 'Psi-Reactive Ammunition': ('X', 'Psychic keyword has no effect against these patrols'), 'Point-Blank Fusillade': ('✓', 'lets an engaged unit shoot'),
 'Swift Embarkation': ('N', 'embark at end of Fight phase'), 'Preservation Imperatives': ('✓', 'you are asked; the AI moves toward an objective'),
 'Come to Their Aid': ('✓', 'bespoke charge-roll code'), 'Gilded Spear': ('P', '6" consolidation instead of D3+3"'), 'Exigent Assignments': ('P', '6" consolidation instead of D3+3"'),
 'Skulking Hunters': ('P', 'AI uses it; not offered to the player'), 'Brute Speed': ('P', 'player card only; the AI does not use it'),
 'Show No Mercy': ('P', 'AI uses it automatically; the player version is automatic too when you have 2+ CP'), 'Daemonic Frenzy': ('P', 'AI uses it automatically; the player version is automatic too when you have 2+ CP'),
 'Suppressing Storm': ('P', 'AI uses it; you are asked after each shooting attack'), 'Bestial Dominance': ('P', 'AI only'),
 'Warp-tainted Shells': ('X', 'Psychic keyword added; no effect against these patrols'), 'Extra Platin\'': ('✓', 'profile'), 'Guided Jump': ('✓', 'profile'),
 'Prey on the Weak': ('✓', 'profile'), 'Heavy Munitions': ('✓', 'profile'), 'Battle-line Veterans': ('✓', 'profile'), 'Medi-pack': ('✓', 'profile (FNP 6+)'),
 'Sevenfold Chant': ('✓', ''), 'Waaagh!': ('✓', 'Ork engine (AI calls it from round 2)'), 'Infused with the Blessings of Nurgle': ('✓', ''), 'Master Vox': ('✓', ''),
}
ENH_OK = {'Divine Protection', 'Martial Perfection', 'Noisome Veil', 'Fearsome Presence', 'Bane of the Craven', 'Invigorating Agonies'}
CODE = {'✓': 'yes', 'P': 'partly', 'N': '**no**', 'X': 'n/a'}
tot = {'✓': 0, 'P': 0, 'N': 0, 'X': 0}
def row(kind, name, ok, note=''):
    st, nt = NOTE.get(name, (('✓' if ok else 'N'), note))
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
        out.append(row(kind, a['name'], bool(a['fx']) or nameH(a['name'])))
print(f"Totals: {tot['✓']} simulated, {tot['P']} partly, {tot['N']} not simulated, {tot['X']} no game effect.\n")
print('\n'.join(out))
