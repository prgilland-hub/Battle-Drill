import re,sys
p='/home/claude/w2/app.html'
s=open(p,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: print('MISMATCH',n,'for',old[:80]); sys.exit(1)
    s=s.replace(old,new)

# E1 cpHorror with modifier + name
rep("""function cpHorror(u) {
  const e = engagedWith(u).filter(x => !x.shocked).sort((a, b) => totalModels(b) * b.W - totalModels(a) * a.W)[0]; if (!e) return;
  const sr = shockRoll(e, 0);
  if (sr.r >= ldOf(e)) log(`Sickening Horror: ${e.name} passes its Battle-shock test (${sr.txt} vs ${ldOf(e)}+).`, u.side);
  else { e.shocked = true; log(`Sickening Horror: ${e.name} fails its Battle-shock test (${sr.txt} vs ${ldOf(e)}+) and is battle-shocked.`, u.side); }
}""","""function cpHorror(u, mod, nm) {
  const e = engagedWith(u).filter(x => !x.shocked).sort((a, b) => totalModels(b) * b.W - totalModels(a) * a.W)[0]; if (!e) return;
  const sr = shockRoll(e, mod || 0), N = nm || 'Sickening Horror';
  if (sr.r >= ldOf(e)) log(`${N}: ${e.name} passes its Battle-shock test (${sr.txt}${mod ? ' ' + mod : ''} vs ${ldOf(e)}+).`, u.side);
  else { e.shocked = true; log(`${N}: ${e.name} fails its Battle-shock test (${sr.txt}${mod ? ' ' + mod : ''} vs ${ldOf(e)}+) and is battle-shocked.`, u.side); }
}""")

# E2 GS additions
rep("""  'tyrannoformed': { ph: 'command',""","""  /* Combat Patrol: Callous Blades and Frenzied Reavers stratagems */
  'shatter-strike': { ph: 'fight', who: u => has(u, 'flawless blades') && has(u, 'callous blades'), mods: ['mod d+1 melee'], txt: 'melee attacks have +1 Damage this fight.', cpAi: (u, ph) => (ph === 'fightstart' || ph === 'fight') && engagedWith(u).length > 0 },
  'profane-desecration': { ph: 'move', who: u => has(u, 'callous blades') && u.alive && OBJ.some(o => objIn(u, o) && controller(o) === u.side && o.sticky !== u.side), mods: [], set: u => secureObjFor(u), txt: 'the objective it controls is secured.', cpAi: (u, ph) => ph === 'movement' && G.round >= 2 },
  'horrifying-butchery': { ph: 'fight', who: u => /khorne berzerkers/i.test(u.name) && has(u, 'frenzied reavers') && engagedWith(u).some(e => !e.shocked), mods: [], set: u => cpHorror(u, -1, 'Horrifying Butchery'), txt: 'makes an engaged enemy unit take a Battle-shock test with -1.', cpAi: (u, ph) => ph === 'fightstart' && engagedWith(u).some(e => !e.shocked && totalModels(e) * e.W >= 6) },
  'tyrannoformed': { ph: 'command',""")

# E3 CP reactions, fight-on, rabid response, AI react, phase start. Insert before the SHOOTBACK block comment
anchor = "/* \"shoot back\" after the AI shoots at you */"
new_block = r"""/* ---- Combat Patrol reactions: Berserk Resilience, Duellist's Death, Rabid Response ---- */
const CP_REACT = {
  'berserk-resilience': { ph: 'shoot', who: t => has(t, 'frenzied reavers') && has(t, 'infantry'), txt: 'Ranged attacks with Strength above its Toughness get -1 to Wound this phase.', apply: t => { t.dg = t.dg || {}; t.dg.alien = true; }, worth: (att, t) => att.ranged.some(w => (+w.S || 0) > t.T) && expDmg(att, att.ranged, t, true, false) >= Math.max(1, t.W) * 1.2 }
};
Object.assign(FO_STRATS, { 'duellists-death': { ph: 'fight', who: t => has(t, 'callous blades'), thr: () => 4, bonus: t => has(t, 'flawless blades') ? 1 : 0, txt: 'a destroyed model stays in play on a 4+ (+1 for Flawless Blades) and fights before it is removed.' } });
DET_SIM.push(...Object.keys(CP_REACT), 'duellists-death', 'rabid-response');
async function cpReactTargeted(att, t) {
  if (!G || G.stage !== 'battle' || !G.cpMode || t.side !== 'player' || att.side !== 'ai' || !t.alive) return;
  const ph = G.phase; if (ph !== 'shooting' && ph !== 'fight') return;
  for (const [slug, r] of Object.entries(CP_REACT)) {
    if (r.ph === 'shoot' && ph !== 'shooting') continue; if (r.ph === 'fight' && ph !== 'fight') continue;
    const s = detFind(slug); if (!s || !r.who(t, att) || !canStrat('player', s.slug, s.cost, t)) continue;
    if (await askStrat(s, `The AI's ${att.name} is attacking your ${t.name}. Use ${s.name} (${s.cost} CP)? ${r.txt}`) && useDetStrat(s, t)) { r.apply(t); log(`${t.name}: ${r.txt}`, 'player'); }
  }
}
async function cpAiReact(att, t) {
  if (!G || G.stage !== 'battle' || !G.cpMode || t.side !== 'ai' || att.side !== 'player' || !t.alive) return;
  const ph = G.phase; if (ph !== 'shooting' && ph !== 'fight') return;
  for (const [slug, r] of Object.entries(CP_REACT)) {
    if (r.ph === 'shoot' && ph !== 'shooting') continue; if (r.ph === 'fight' && ph !== 'fight') continue;
    const s = detFindFor('ai', slug); if (!s || !r.who(t, att) || !canStrat('ai', s.slug, s.cost, t) || G.cp.ai < s.cost + 1 - cpLate()) continue;
    if (r.worth && !r.worth(att, t)) continue;
    SNAME[s.slug] = s.name; if (useStrat('ai', s.slug, s.cost, t)) { r.apply(t); log(`The AI uses ${s.name} on ${t.name}: ${r.txt}`, 'ai'); }
  }
}
/* Rabid Response (Frenzied Reavers): after an enemy unit that targeted an unengaged Jakhals unit has shot, that unit can make a Normal move of up to D6" */
async function cpReactAfterShot(att, t, phase) {
  if (phase !== 'shooting' || !G || G.stage !== 'battle' || !G.cpMode || !t.alive || !t.placed || t.reserve || isEngaged(t) || !/jakhals/i.test(t.name) || !has(t, 'frenzied reavers')) return;
  const side = t.side, s = detFindFor(side, 'rabid-response'); if (!s || !canStrat(side, s.slug, s.cost, t)) return;
  const foes = aliveSide(other(side)).filter(e => e.placed && !e.reserve), tg = foes.slice().sort((a, b) => edge(t, a) - edge(t, b))[0]; if (!tg) return;
  if (side === 'player') { if (!(await askStrat(s, `The AI's ${att.name} has shot your ${t.name}. Use Rabid Response (${s.cost} CP)? It can make a Normal move of up to D6".`) && useDetStrat(s, t))) return; }
  else { const gap = edge(t, tg); if (gap < 6.5 || gap > 20 || G.cp.ai < s.cost + 1 - cpLate()) return; SNAME[s.slug] = s.name; if (!useStrat('ai', s.slug, s.cost, t)) return; }
  const roll = d6(), gap = edge(t, tg), step = Math.min(roll, Math.max(0, gap - 2.4));
  if (step < 0.5) { log(`Rabid Response: ${t.name} rolls ${roll} but cannot get closer.`, side); return; }
  const dx = tg.x - t.x, dy = tg.y - t.y, dd = Math.hypot(dx, dy) || 1, nx = t.x + dx / dd * step, ny = t.y + dy / dd * step;
  if (typeof posOk !== 'function' || posOk(t, nx, ny, false)) { t.x = nx; t.y = ny; t.movedDist = (t.movedDist || 0) + step; log(`Rabid Response: ${t.name} moves ${step.toFixed(1)}" toward ${tg.name} (rolled ${roll}).`, side); }
}
/* end of the Command phase: units that "secure" the objective they control (Objective Ravaged, For the Dark Gods) */
function cpPhaseStart(ph) {
  if (!G || G.stage !== 'battle' || !G.cpMode || ph !== 'movement' || !G.active) return;
  const side = G.active;
  for (const u of aliveSide(side)) if (u.placed && !u.reserve && !u.shocked && hasFx(u, 'cp-secure')) for (const o of OBJ) if (objIn(u, o) && controller(o) === side && o.sticky !== side) { o.sticky = side; log(`${o.name} is secured by ${u.name} and stays under your control until the opponent takes it.`, side); }
}
"""
rep(anchor, new_block+anchor)

# aiReactTargeted
rep("""  await dgReactTargeted(att, t); btAiSmoke(att, t);
};""","""  await dgReactTargeted(att, t); btAiSmoke(att, t); await cpAiReact(att, t);
};""")
# reactTargeted
rep("""  await ntReact(att, t);
  const s = detFind('masks-of-death');""","""  await ntReact(att, t);
  await cpReactTargeted(att, t);
  const s = detFind('masks-of-death');""")
# reactAfterAttack
rep("""async function reactAfterAttack(att, t, before, phase) {
  await reactAfterTyr(att, t);""","""async function reactAfterAttack(att, t, before, phase) {
  await reactAfterTyr(att, t);
  await cpReactAfterShot(att, t, phase);""")
# AI defender after shot
rep("""  else if (G.stage === 'battle') await flushHazards();
}""","""  else if (G.stage === 'battle') { if (t.side === 'ai') await cpReactAfterShot(u, t, 'shooting'); await flushHazards(); }
}""")

# setPhase hook
rep("secPhaseStart(ph); dgPhaseStart(ph);","secPhaseStart(ph); try { cpPhaseStart(ph); } catch (e) { } dgPhaseStart(ph);")

# E6 Martial Perfection
rep("""    if (shooting && t.cpEnh.includes('Noisome Veil') && !t.veilUsed) {""","""    if (!shooting && t.cpEnh.includes('Martial Perfection') && !t.mpUsed) { t.mpUsed = true; t.mpPh = G.phaseNo; log(`Martial Perfection: attacks against ${t.name} have -1 to Hit until the end of the phase.`, t.side); }
    if (shooting && t.cpEnh.includes('Noisome Veil') && !t.veilUsed) {""")
rep("""  if (shooting && t.veilPh && G && t.veilPh === G.phaseNo) { hitMod -= 1; note('Noisome Veil (Stealth)'); }""","""  if (shooting && t.veilPh && G && t.veilPh === G.phaseNo) { hitMod -= 1; note('Noisome Veil (Stealth)'); }
  if (!shooting && t.mpPh && G && t.mpPh === G.phaseNo) { hitMod -= 1; note('Martial Perfection'); }""")

# E8 ts-surge d3 / once
rep("""t.tsSurgePh = ph; const roll = d6(), n = roll + (+sg.t[2] || 0), gap = edge(t, u)""","""if (sg.t.includes('once') && t.surgeOnce) return; if (sg.t.includes('once')) t.surgeOnce = true;
      t.tsSurgePh = ph; const roll = sg.t.includes('d3') ? Math.ceil(d6() / 2) : d6(), n = roll + (+sg.t[2] || 0), gap = edge(t, u)""")

# E9 Direct the Slaughter
rep("""  if (u && cost > 0 && G.discount && G.discount[side] !== G.round && hasFx(u, 'strat-discount'))""","""  if (u && cost > 0 && G.cpMode && has(u, 'frenzied reavers')) { const v = aliveSide(side).find(x => x.placed && !x.reserve && abIn(x, /^direct the slaughter/i) && x.dtsRound !== G.round && edge(u, x) <= 12); if (v) out.push({ why: 'Direct the Slaughter', dts: v }); }
  if (u && cost - out.length > 0 && G.discount && G.discount[side] !== G.round && hasFx(u, 'strat-discount'))""")
rep("""  for (const d of ds) if (d.fev) d.fev.fsRound = G.round;""","""  for (const d of ds) if (d.fev) d.fev.fsRound = G.round;
  for (const d of ds) if (d.dts) d.dts.dtsRound = G.round;""")

# E10 cpPatrolFx table
rep("""  const en = (p.enh || []).filter(e => e.who && (c.name.includes(e.who)""","""  const T = CP_ABFX[p.id] || {};
  for (const list of [c.abilities || [], (c.leader && c.leader.abilities) || []]) for (const a of list) {
    if (a.fx && a.fx.length) continue;
    if (T[a.name]) a.fx = T[a.name].slice();
    else if (/^at the end of your command phase, if this unit (is controlling|controls) an objective(?: marker)?, that objective(?: marker)? is secured/i.test(a.text || '')) a.fx = ['cp-secure'];
  }
  if (p.id === 'cp-frenzied-reavers') { c.abilities.push({ name: 'Berzerker Charge', text: 'Detachment rule: +1 Strength on melee attacks after a charge move.', fx: ['mod s+1 melee if-charged'] }); if (c.leader) c.leader.abilities.push({ name: 'Berzerker Charge', text: 'Detachment rule: +1 Strength on melee attacks after a charge move.', fx: ['mod s+1 melee if-charged self'] }); }
  if (p.id === 'cp-frenzied-reavers' && (p.enh || []).some(e => e.name === 'Fearsome Presence' && c.name.includes(e.who))) c.OC = 5;
  if (p.id === 'cp-frenzied-reavers' && (p.enh || []).some(e => e.name === 'Bane of the Craven' && c.leader && c.leader.name.includes(e.who))) c.abilities.push({ name: 'Bane of the Craven', text: 'Engaged enemies must use Desperate Escape to fall back.', fx: ['bane-cowards'] });
  if (p.id === 'cp-callous-blades' && (p.enh || []).some(e => e.name === 'Invigorating Agonies' && c.leader && c.leader.name.includes(e.who))) c.abilities.push({ name: 'Invigorating Agonies', text: 'Once per battle: surge move of D3+1" after being hit.', fx: ['ts-surge hit 1 d3 once'] });
  const en = (p.enh || []).filter(e => e.who && (c.name.includes(e.who)""")
rep("""function cpPatrolFx(p, c) {""","""const CP_ABFX = {
  'cp-frenzied-reavers': { 'Devastating Assault': ['mod dev melee if-charged'], 'A Worthy Skull': ['mod rr-hit-all melee vs-character self', 'mod rr-wound-all melee vs-character self'], 'Blood Surge': ['ts-surge kill 2'] },
  'cp-callous-blades': { 'Icon of Excess': ['icon-excess'], 'Excessive Assault': ['mod rr-wound-1s melee', 'mod rr-wound-all melee vs-objective'], 'Peerless Killer': ['grant-lethal'] }
};
function cpPatrolFx(p, c) {""")
open(p,'w',encoding='utf-8').write(s)
print('ok')
