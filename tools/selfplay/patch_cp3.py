import sys
p='/home/claude/w2/app.html'
s=open(p,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: print('MISMATCH',n,'for',old[:90]); sys.exit(1)
    s=s.replace(old,new)

# 1. secure regexes
rep("""    else if (/^at the end of your command phase, if this unit (is controlling|controls) an objective(?: marker)?, that objective(?: marker)? is secured/i.test(a.text || '')) a.fx = ['cp-secure'];""",
"""    else if (/^at the end of your command phase, (?:if this unit (?:is controlling|controls) an objective(?: marker)?, that objective(?: marker)? (?:is secured|stays under your control)|an objective marker this unit controls stays under your control)/i.test(a.text || '')) a.fx = ['cp-secure'];
    else if (/^at the end of your movement phase, if this unit (?:is controlling|controls) an objective(?: marker)?, that objective(?: marker)? is secured/i.test(a.text || '')) a.fx = ['cp-secure-mv'];""")
rep("""  if (!G || G.stage !== 'battle' || !G.cpMode || ph !== 'movement' || !G.active) return;
  const side = G.active;
  for (const u of aliveSide(side)) if (u.placed && !u.reserve && !u.shocked && hasFx(u, 'cp-secure'))""","""  if (!G || G.stage !== 'battle' || !G.cpMode || (ph !== 'movement' && ph !== 'shooting') || !G.active) return;
  const side = G.active, fxk = ph === 'movement' ? 'cp-secure' : 'cp-secure-mv';
  for (const u of aliveSide(side)) if (u.placed && !u.reserve && !u.shocked && hasFx(u, fxk))""")

# 2. ability tables
rep("""function cpPatrolFx(p, c) {""","""const CP_RRW = ['mod rr-wound-1s melee', 'mod rr-wound-all melee vs-objective'];
const CP_ABFX2 = {
  'cp-assault-force': { 'Empyric Insight': ['mod ignore-hit-mods ranged'], 'Rapid Reactions': ['ts-surge any 1'], 'Stalwart Defenders': ['dmod ap-1-obj'] },
  'cp-sanguinary-spearhead': { 'Targeted Intercession': CP_RRW, 'Born To Fight': ['oc-eng 2'] },
  'cp-vengeful-brethren': { 'Objective Secured': ['cp-secure'] },
  'cp-askars-wolfpack': { 'Berserk Charge': ['perm charge-adv'], 'Rugged Resilience': ['dmod wound-1-sgt'], 'Death Totem': ['mod rr-hit-1s melee'], 'Savage Frenzy': ['bane-cowards'] },
  'cp-vow-sworn-of-vedrenn': { 'Righteous Zeal': ['ts-surge kill 2'] },
  'cp-sanctuary-guardians': { 'Defenders of the Faith': ['cp-secure'], 'Null Rod': ['fnp-mortal-self 4'] },
  'cp-tristraens-gilded-blades': { 'Slayers of Tyrants': ['mod rr-wound-all vs-cmv'], 'Stand Vigil': CP_RRW },
  'cp-ardmob': { 'Grab Dat Scrap': ['oc-eng 1'], "Smash 'Em Up": ['mod sus1 melee'] },
  'cp-kygharils-protectors': { 'Malevolent Souls': ['fight-on 3'], 'Bladestorm': ['mod sus1 ranged half-range'] },
  'cp-crowes-sanctifiers': { 'Foesight': ['mod rr-hit-all vs-character'], 'Force Edge': ['mod ap+1 melee vs-not-veh'] },
  'cp-prism-of-zadophon': { 'Icon of Flame': ['mod ignore-cover ranged'], 'Bringers of Change': ['mod rr-wound-1s ranged', 'mod rr-wound-all ranged vs-objective'] },
  'cp-sudden-dawn-cadre': { 'Superior Weapon Support System': ['mod ignore-hit-mods ranged'], 'Breach and Clear': ['mod rr-wound-all ranged vs-objective'] },
  'cp-drayden-s-lance': { 'Horsemasters': ['perm shoot-fb charge-fb'] },
  'cp-amonhotekhs-guard': { 'Whirling Onslaught': ['mod rr-hit-1s melee', 'mod rr-hit-all melee if-charged'], 'Scarab Interference': ['dmod hit-1 melee'] },
  'cp-the-vardenghast-swarm': { 'Feeding Frenzy': ['mod hit+1 melee tgt-below-start'], 'Death Blow': ['fight-on 4'] },
  'cp-bane-slayers-bulwark': { 'Decisive Destruction': ['mod rr-hit-1s ranged closest'] },
  'cp-zarkans-daemonkin': { 'Veterans of the Long War': CP_RRW },
  'cp-claw-of-ascension': { 'Adaptable Fighters': ['mod sus1'] },
  'cp-inquisitors-hand': { 'Loyal To The Cause': ['dmod wound-1-obj'] }
};
for (const k in CP_ABFX2) CP_ABFX[k] = Object.assign(CP_ABFX[k] || {}, CP_ABFX2[k]);
function cpPatrolFx(p, c) {""")

# 3. oc-eng
rep("""    if (hasFx(u, 'hounds-kroot') && base >= 0""","""    if (base > 0 && hasFx(u, 'oc-eng') && isEngaged(u)) oc += (+fxGet(u, 'oc-eng')[0].t[1] || 0);
    if (hasFx(u, 'hounds-kroot') && base >= 0""")
# 4. dmod obj tokens
rep("""  if (t.burnedUntil && G.turnNo <= t.burnedUntil && shooting) { r.noCover = true; N('Burna Bomb'); }""","""  for (const x of fxAll(t)) if (x.t[0] === 'dmod' && OBJ.some(o => objIn(t, o))) { if (x.t[1] === 'ap-1-obj') { r.ap -= 1; N(x.a.name); } else if (x.t[1] === 'wound-1-obj') { r.wound -= 1; N(x.a.name); } }
  if (t.burnedUntil && G.turnNo <= t.burnedUntil && shooting) { r.noCover = true; N('Burna Bomb'); }""")
# 5. ts-surge any
rep("""(sg.t[1] === 'hurt' ? (st.dmg || 0) > 0 : sg.t[1] === 'hit' ? (st.hits || 0) > 0 : killed > 0)""","""(sg.t[1] === 'hurt' ? (st.dmg || 0) > 0 : sg.t[1] === 'hit' ? (st.hits || 0) > 0 : sg.t[1] === 'any' ? true : killed > 0)""")
# 6. inv5
rep("""if (t.dg && t.dg.inv4) v = v && v < 4 ? v : 4; return v; };""","""if (t.dg && t.dg.inv4) v = v && v < 4 ? v : 4; if (t.dg && t.dg.inv5) v = v && v < 5 ? v : 5; return v; };""")
# 7. GS additions
rep("""Object.assign(DET_UNIT, Object.fromEntries(Object.entries(GS).filter""","""const cpPat = u => { const b = u && u.side === 'player' ? G.pb : G.ab; return b && b.id; };
const cpHold = u => u.alive && OBJ.some(o => objIn(u, o) && controller(o) === u.side && o.sticky !== u.side);
const cpEng = (u, ph) => (ph === 'fightstart' || ph === 'fight') && engagedWith(u).length > 0;
const cpShootNow = (u, ph) => ph === 'shooting' && aliveSide(other(u.side)).some(e => e.placed && visible(u, e) && u.ranged.some(w => edge(u, e) <= w.range));
const cpOcBoost = u => { u.ocBoost = { until: G.turnNo || 0, add: 1, dbl: false }; };
Object.assign(GS, {
  'decapitating-strike': { ph: 'fight', who: u => cpPat(u) === 'cp-assault-force', mods: ['mod prec melee'], txt: 'melee weapons have Precision this fight.', cpAi: (u, ph) => cpEng(u, ph) && engagedWith(u).some(e => has(e, 'character') || leaderUp(e)) },
  'mission-focus': { ph: 'both', who: u => cpPat(u) === 'cp-vengeful-brethren' && OBJ.some(o => objIn(u, o)), mods: ['mod hit+1'], txt: 'attacks have +1 to Hit this phase.', cpAi: (u, ph) => cpEng(u, ph) || cpShootNow(u, ph) },
  'for-the-lion': { ph: 'command', who: u => cpPat(u) === 'cp-vengeful-brethren' && u.alive, mods: [], set: cpOcBoost, txt: 'has +1 OC until the end of the turn.', cpAi: (u, ph) => ph === 'command' && G.round >= 2 && OBJ.some(o => objIn(u, o)) },
  'krump-em': { ph: 'fight', who: u => cpPat(u) === 'cp-ardmob', mods: ['mod s+1 melee'], txt: 'melee attacks have +1 Strength this fight.', cpAi: cpEng },
  'fires-of-damnation': { ph: 'both', who: u => cpPat(u) === 'cp-sanctuary-guardians', mods: ['mod ap+1'], txt: 'attacks have +1 AP this phase.', cpAi: (u, ph) => cpEng(u, ph) || cpShootNow(u, ph) },
  'never-outmatched': { ph: 'fight', who: u => cpPat(u) === 'cp-tristraens-gilded-blades' && belowStart(u), mods: ['mod a+1 melee'], txt: 'melee attacks have +1 Attack this fight.', cpAi: cpEng },
  'cult-zealotry': { ph: 'fight', who: u => cpPat(u) === 'cp-claw-of-ascension', mods: ['mod rr-wound-all melee'], txt: 'melee attacks can re-roll Wound rolls this fight.', cpAi: cpEng },
  'vindictive-strategy': { ph: 'both', who: u => cpPat(u) === 'cp-zarkans-daemonkin' && /legionaries/i.test(u.name), mods: ['mod rr-hit-1s', 'mod rr-wound-1s'], txt: 'attacks can re-roll Hit and Wound rolls of 1.', cpAi: (u, ph) => cpEng(u, ph) || cpShootNow(u, ph) },
  'powerful-creations': { ph: 'fight', who: u => cpPat(u) === 'cp-coven-of-agonies' && has(u, 'monster'), mods: ['mod wound+1 vs-mv', 'mod ap+1 vs-mv'], txt: 'attacks against Monsters and Vehicles have +1 Wound and +1 AP.', cpAi: (u, ph) => cpEng(u, ph) && engagedWith(u).some(isMV) },
  'agonising-onslaught': { ph: 'both', who: u => cpPat(u) === 'cp-coven-of-agonies', mods: ['mod rr-hit-1s'], txt: 'attacks can re-roll Hit rolls of 1.', cpAi: (u, ph) => cpEng(u, ph) || cpShootNow(u, ph) },
  'optimised-targeting': { ph: 'shoot', who: u => cpPat(u) === 'cp-purge-corps-deltic-9', mods: ['mod rr-hit-1s ranged'], txt: 'ranged attacks can re-roll Hit rolls of 1.', cpAi: cpShootNow },
  'gauss-storm': { ph: 'shoot', who: u => cpPat(u) === 'cp-amonhotekhs-guard' && /necron warriors/i.test(u.name), mods: ['mod hit+1 ranged'], txt: 'attacks have +1 to Hit this phase.', cpAi: cpShootNow },
  'superior-weaponry': { ph: 'both', who: u => cpPat(u) === 'cp-inquisitors-hand' && !/eversor/i.test(u.name), mods: ['mod ap+1'], txt: 'attacks have +1 AP this phase.', cpAi: (u, ph) => cpEng(u, ph) || cpShootNow(u, ph) },
  'rapid-acquisition': { ph: 'move', who: u => cpPat(u) === 'cp-sudden-dawn-cadre' && cpHold(u), mods: [], set: u => secureObjFor(u), txt: 'the objective it controls is secured.', cpAi: (u, ph) => ph === 'movement' },
  'first-wave': { ph: 'move', who: u => cpPat(u) === 'cp-drayden-s-lance' && cpHold(u), mods: [], set: u => secureObjFor(u), txt: 'the objective it controls is secured.', cpAi: (u, ph) => ph === 'movement' },
  'swarm-marked': { ph: 'move', who: u => cpPat(u) === 'cp-the-vardenghast-swarm' && /termagants/i.test(u.name) && cpHold(u), mods: [], set: u => secureObjFor(u), txt: 'the objective it controls is secured.', cpAi: (u, ph) => ph === 'movement' },
  'inquisitorial-mandate': { ph: 'move', who: u => cpPat(u) === 'cp-inquisitors-hand' && !/eversor/i.test(u.name) && cpHold(u), mods: [], set: u => secureObjFor(u), txt: 'the objective it controls is secured.', cpAi: (u, ph) => ph === 'movement' },
  'claimed-for-the-kindred': { ph: 'command', who: u => cpPat(u) === 'cp-bane-slayers-bulwark' && /hearthkyn warriors/i.test(u.name), mods: [], set: cpOcBoost, txt: 'has +1 OC until the end of the turn.', cpAi: (u, ph) => ph === 'command' && G.round >= 2 && OBJ.some(o => objIn(u, o)) }
});
Object.assign(DET_UNIT, Object.fromEntries(Object.entries(GS).filter""")

# 8. CP_REACT additions
rep("""const CP_REACT = {""","""const cpInTerr = t => TERRAIN.some(a => inRect(t, a));
const cpCentre = t => Math.hypot(t.x - BW / 2, t.y - BH / 2) - t.r <= 3;
const cpOnObj = t => OBJ.some(o => objIn(t, o));
const cpDef = (id, f) => t => cpPat(t) === id && f(t);
const CP_REACT = {
  'dauntless-bravery': { ph: 'both', who: cpDef('cp-sanguinary-spearhead', cpCentre), txt: 'Attacks with Strength above its Toughness get -1 to Wound this phase.', apply: t => { t.dg = t.dg || {}; t.dg.alien = true; } },
  'medi-squigs': { ph: 'shoot', who: t => cpPat(t) === 'cp-ardmob', txt: 'It has a 5+ invulnerable save until the end of the phase.', apply: t => { t.dg = t.dg || {}; t.dg.inv5 = true; } },
  'twist-of-fate': { ph: 'both', who: cpDef('cp-prism-of-zadophon', t => /mutant/i.test(t.name)), txt: 'It has a 4+ invulnerable save until the end of the phase.', apply: t => { t.dg = t.dg || {}; t.dg.inv4 = true; } },
  'spell-warded-armour': { ph: 'shoot', who: cpDef('cp-prism-of-zadophon', t => /rubric/i.test(t.name)), txt: 'Ranged attacks with Strength above its Toughness get -1 to Wound this phase.', apply: t => { t.dg = t.dg || {}; t.dg.alien = true; } },
  'lockdown-protocols': { ph: 'both', who: cpDef('cp-purge-corps-deltic-9', cpOnObj), txt: 'Attacks against it get -1 to Wound this phase.', apply: t => { t.dg = t.dg || {}; t.dg.woundm = 1; } },
  'hardened-physiology': { ph: 'both', who: cpDef('cp-coven-of-agonies', t => /wracks/i.test(t.name)), txt: 'Attacks against it get -1 to Wound this phase.', apply: t => { t.dg = t.dg || {}; t.dg.woundm = 1; } },
  'urban-enforcers': { ph: 'both', who: cpDef('cp-inquisitors-hand', cpInTerr), txt: 'Attacks against it worsen their AP by 1.', apply: t => { t.dg = t.dg || {}; t.dg.node = true; } },""")
rep("""Object.assign(FO_STRATS, { 'duellists-death':""","""Object.assign(FO_STRATS, { 'determined-to-the-last': { ph: 'fight', who: t => cpPat(t) === 'cp-vengeful-brethren' && /bladeguard/i.test(t.name), thr: () => 2, bonus: () => 0, txt: 'a destroyed model stays in play on a 2+ and fights before it is removed.' },
  'dedicated-to-the-end': { ph: 'fight', who: t => cpPat(t) === 'cp-claw-of-ascension', thr: () => 3, bonus: () => 0, txt: 'a destroyed model stays in play on a 3+ and fights before it is removed.' },
  'duellists-death':""")
rep("""DET_SIM.push(...Object.keys(CP_REACT), 'duellists-death', 'rabid-response');""","""DET_SIM.push(...Object.keys(CP_REACT), 'duellists-death', 'rabid-response', 'determined-to-the-last', 'dedicated-to-the-end');""")
rep("""    if (r.worth && !r.worth(att, t)) continue;
    SNAME[s.slug] = s.name; if (useStrat('ai', s.slug, s.cost, t))""","""    if (r.worth ? !r.worth(att, t) : expDmg(att, ph === 'shooting' ? att.ranged : att.melee, t, ph === 'shooting', false) < Math.max(1, t.W) * 1.2) continue;
    SNAME[s.slug] = s.name; if (useStrat('ai', s.slug, s.cost, t))""")
open(p,'w',encoding='utf-8').write(s)
print('patched')
