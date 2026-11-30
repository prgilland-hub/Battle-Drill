/* ============ COMBAT PATROL ARMY RULES (11th edition Combat Patrol pages, Nov 2026) ============
   Blessings of Khorne + Bloodshed points (World Eaters), Thrill Seekers (Emperor's Children), Dark Pacts gating (Heretic Astartes only),
   Binding Ritual for the Cult Ritual mission (Thousand Sons), Power from Pain (Drukhari), For the Greater Good (T'au), Battle Focus (Aeldari),
   Cult Ambush (Genestealer Cults). Both sides spend tokens automatically (the log says when), so the rules also work in the player's army. */
const CA_RULES = {
  'Blessings of Khorne': { text: 'Army rule: at the start of each battle round roll 8D6 (plus 1D6 per Bloodshed Point, then lose them) and activate up to two Blessings until the end of the round: Unbridled Bloodlust (double 1+, +1 to charge rolls), Rage-Fuelled Invigoration (double 2+, 6" pile-in and consolidation), Martial Excellence (double 3+, melee [SUSTAINED HITS 1]), Total Carnage (double 4+, a model destroyed in melee before it fought fights on a 4+), Warp Blades (double 5+, melee [LETHAL HITS]), Decapitating Strikes (triple 1+, melee attacks against INFANTRY have [DEVASTATING WOUNDS]). Simulated; the dice needed for every Blessing except Warp Blades are assumed.', fx: ['ca-khorne'] },
  'Icon of Khorne': { fx: ['ca-icon-khorne'] },
  'Pact of Excess / Thrill Seekers': { text: 'Army rule (Thrill Seekers): this unit can shoot and declare a charge in a turn in which it Advanced or Fell Back. Simulated (the targeting limits after an Advance or Fall Back are not).', fx: ['perm shoot-adv shoot-fb charge-adv charge-fb'] },
  'Dark Pacts': { text: 'Army rule: when selected to shoot or fight, take a Leadership test (D3 mortal wounds on a fail), then the weapons gain [LETHAL HITS] or [SUSTAINED HITS 1] until the end of the phase. Simulated.' },
  'Chaos Icon': { fx: ['dp-reroll'] },
  'Unholy Bloodshed': { fx: ['dp-bloodshed'] },
  'Pain tokens': { text: 'Army rule (Power from Pain): gain 1 Pain token at the start of your Command phase, each time an enemy unit is destroyed and each time an enemy unit fails a Battle-shock test; spend them to Empower units. Simulated (tokens are spent automatically).', fx: ['ca-pain'] },
  'Pain Adept': { fx: ['ca-pain-adept'] },
  'Vile Weaponry': { fx: ['ca-pain-vile'] },
  'Experimental Enhancements': { fx: ['ca-pain-wracks'] },
  'Empowered Engines': { fx: ['ca-pain-engines'] },
  'Pain Engine': { fx: ['ca-pain-engine-aura'] },
  'Mindless Killing Machines': { fx: ['ca-pain-talos'] },
  'Torture Device': { fx: ['ca-pain-torture'] },
  'For the Greater Good': { text: 'Army rule: at the start of your Shooting phase one unit becomes an Observer and Spots a visible enemy unit; your other units get +1 BS against it ([IGNORES COVER] too if the Observer has MARKERLIGHT). Simulated.', fx: ['ca-fftgg'] },
  'Battle Focus': { text: 'Army rule: 2 Battle Focus tokens each battle round in Combat Patrol, spent on Agile Manoeuvres. Simulated: Swift as the Wind (+2" Move), Sudden Strike (6" pile-in and consolidation) and Fade Back (D6+1" move after being shot).', fx: ['ca-focus'] },
  'Cult Ambush': { text: 'Army rule: 2 Resurgence points. When a 5-model Hybrid Metamorphs or Atalan Jackals unit is destroyed, spend 2 to put an identical unit into Cult Ambush; it arrives at the end of your opponent\'s next Movement phase more than 9" from every enemy unit. Simulated.', fx: ['ca-ambush'] }
};
const caSide = side => { G.ca = G.ca || {}; return G.ca[side] = G.ca[side] || { pain: 0, bloodshed: 0, focus: 0, focusRound: 0, resurg: 2, bless: null, shockSeen: [] }; };
const caOn = () => !!(G && G.stage === 'battle' && G.cpMode);
const caArmy = (side, k) => aliveSide(side).some(u => hasFx(u, k));
/* turn the army-rule abilities on (the text no longer says "not simulated") */
for (const b of CP_BUILDS) for (const u of b.units) for (const list of [u.abilities || [], (u.leader && u.leader.abilities) || []]) for (const a of list) {
  const R = CA_RULES[a.name]; if (!R) continue;
  if (R.text) a.text = R.text;
  if (R.fx && !(a.fx && a.fx.length)) a.fx = R.fx.slice();
}
/* ---- Blessings of Khorne ---- */
const CA_BLESS = [
  { k: 'bloodlust', name: 'Unbridled Bloodlust', n: 2, min: 1 }, { k: 'rage', name: 'Rage-Fuelled Invigoration', n: 2, min: 2 },
  { k: 'martial', name: 'Martial Excellence', n: 2, min: 3 }, { k: 'carnage', name: 'Total Carnage', n: 2, min: 4 },
  { k: 'blades', name: 'Warp Blades', n: 2, min: 5 }, { k: 'decap', name: 'Decapitating Strikes', n: 3, min: 1 }
];
const caBless = (u, k) => !!(u && G && G.ca && hasFx(u, 'ca-khorne') && (() => { const b = caSide(u.side).bless; return b && b.round === G.round && b.list.includes(k); })());
function caKhorneRound(side) {
  const S = caSide(side), extra = S.bloodshed; S.bloodshed = 0;
  const dice = Array.from({ length: 8 + extra }, () => d6()).sort((a, b) => b - a);
  const order = G.round <= 1 ? ['bloodlust', 'blades', 'decap', 'martial', 'carnage', 'rage'] : ['blades', 'decap', 'martial', 'bloodlust', 'carnage', 'rage'];
  const pool = dice.slice(), got = [];
  for (const k of order) {
    if (got.length >= 2) break;
    const B = CA_BLESS.find(x => x.k === k), cnt = {};
    for (const v of pool) if (v >= B.min) cnt[v] = (cnt[v] || 0) + 1;
    const val = Object.keys(cnt).map(Number).filter(v => cnt[v] >= B.n).sort((a, b) => a - b)[0];
    if (val === undefined) continue;
    for (let i = 0; i < B.n; i++) pool.splice(pool.indexOf(val), 1);
    got.push(k);
  }
  S.bless = { round: G.round, list: got };
  log(`Blessings of Khorne: ${sideName(side) === 'You' ? 'you roll' : 'the AI rolls'} ${dice.length}D6${extra ? ` (${plural(extra, 'Bloodshed Point')})` : ''}: ${dice.join(' ')}. ${got.length ? 'Active this round: <b>' + got.map(k => CA_BLESS.find(x => x.k === k).name).join('</b> and <b>') + '</b>.' : 'No Blessing can be activated.'}`, side);
}
/* ---- Power from Pain ---- */
function caPainGain(side, n, why) { if (!caArmy(side, 'ca-pain')) return; const S = caSide(side); S.pain += n; log(`Power from Pain: ${side === 'player' ? 'you gain' : 'the AI gains'} ${plural(n, 'Pain token')} (${why}); ${S.pain} in the pool.`, side); }
function caPainSpend(u, why) {
  const S = caSide(u.side); if (S.pain < 1) return false;
  S.pain -= 1; log(`Power from Pain: ${u.name} is Empowered (${why}); ${S.pain} Pain left.`, u.side);
  const eng = aliveSide(u.side).find(v => hasFx(v, 'ca-pain-engine-aura') && v.placed && !v.reserve && edge(u, v) <= 9);
  if (eng) { const r = d6() + ((eng.ranged || []).some(w => /spirit vortex/i.test(w.name)) ? 0 : 1); if (r >= 5) { S.pain += 1; log(`Pain Engine: ${eng.name} rolls ${r} and the pool regains 1 Pain token.`, u.side); } }
  return true;
}
function caShockScan() {
  for (const side of ['player', 'ai']) {
    const S = caSide(side), foes = G.units.filter(e => e.side !== side && e.alive);
    for (const e of foes) { const seen = S.shockSeen.includes(e.id); if (e.shocked && !seen) { S.shockSeen.push(e.id); caPainGain(side, 1, `${e.name} failed a Battle-shock test`); } else if (!e.shocked && seen) S.shockSeen = S.shockSeen.filter(x => x !== e.id); }
  }
}
/* ---- For the Greater Good ---- */
function caGreaterGood(side) {
  const mine = aliveSide(side).filter(u => hasFx(u, 'ca-fftgg') && u.placed && !u.reserve && !u.embarkedIn && !u.shocked && !isEngaged(u) && usableRanged(u).length);
  if (mine.length < 2) return;
  const foes = aliveSide(other(side)).filter(e => e.placed && !e.reserve);
  const reach = (u, e) => visible(u, e) && usableRanged(u).some(w => edge(u, e) <= (+w.range || 0));
  const cands = [];
  for (const o of mine) for (const e of foes) if (visible(o, e)) {
    const shooters = mine.filter(v => v !== o && reach(v, e));
    if (shooters.length) cands.push({ o, e, s: shooters.reduce((a, v) => a + expDmg(v, usableRanged(v), e, true, false), 0) - expDmg(o, usableRanged(o), e, true, false) * 0.5 + (has(o, 'markerlight') ? 0.5 : 0) });
  }
  const best = cands.sort((a, b) => b.s - a.s)[0]; if (!best) return;
  best.e.spotPh = G.phaseNo; best.e.spotSide = side; best.e.spotMl = has(best.o, 'markerlight'); best.e.spotBy = best.o.id;
  log(`For the Greater Good: ${best.o.name} is the Observer and Spots ${best.e.name}; your other units get +1 BS against it${best.e.spotMl ? ' and [IGNORES COVER] (Markerlight)' : ''} this phase.`, side);
}
/* ---- Battle Focus ---- */
function caFocusTok(side) { const S = caSide(side); if (S.focusRound !== G.round) { S.focusRound = G.round; S.focus = caArmy(side, 'ca-focus') ? 2 : 0; } return S; }
function caFocusSpend(u, what) { const S = caFocusTok(u.side); if (S.focus < 1 || u.focusPh === G.phaseNo) return false; S.focus -= 1; u.focusPh = G.phaseNo; log(`Battle Focus: ${u.name} performs ${what} (${S.focus} token${S.focus === 1 ? '' : 's'} left this round).`, u.side); return true; }
/* ---- Cult Ambush ---- */
function caAmbushArrive(side) {
  for (const u of G.units.filter(x => x.side === side && x.alive && x.caAmbush && !x.placed)) {
    const foes = aliveSide(other(side)).filter(e => e.placed && !e.reserve);
    let best = null;
    for (let x = u.r + .5; x <= BW - u.r - .5; x += 1.5) for (let y = u.r + .5; y <= BH - u.r - .5; y += 1.5) {
      if (foes.some(e => Math.hypot(e.x - x, e.y - y) - e.r - u.r <= 9)) continue;
      if (!posOk(u, x, y, false)) continue;
      const s = Math.min(...OBJ.filter(o => controller(o) !== side).concat([OBJ[0]]).map(o => Math.hypot(o.x - x, o.y - y)));
      if (!best || s < best.s) best = { x, y, s };
    }
    if (!best) continue;
    Object.assign(u, { x: best.x, y: best.y, placed: true, reserve: false, arrived: true, everArrived: true, caAmbush: false });
    log(`Cult Ambush: ${u.name} springs from hiding more than 9" from every enemy unit.`, side);
  }
}
function caAmbushDestroyed(u) {
  if (!hasFx(u, 'ca-ambush') || u.start !== 5 || !/hybrid metamorphs|atalan jackals/i.test(u.name)) return;
  const S = caSide(u.side); if (S.resurg < 2) return;
  S.resurg -= 2;
  Object.assign(u, { alive: true, models: u.start, cur: mW(u), placed: false, reserve: true, caAmbush: true, shocked: false, embarkedIn: null });
  log(`Cult Ambush: ${sideName(u.side) === 'You' ? 'you spend' : 'the AI spends'} 2 Resurgence points; a fresh ${u.name} lurks in Cult Ambush (it can attack again from the end of the opponent's next Movement phase).`, u.side);
}
/* ---- hooks, called from the engine ---- */
function caPhaseStart(ph) {
  if (!caOn() || !G.active) return;
  const side = G.active;
  for (const id of (G.caPend || []).splice(0)) { const u = G.units.find(x => x.id === id); if (u && !u.alive) caAmbushDestroyed(u); }
  caShockScan();
  if (ph === 'command') {
    if (G.caRound !== G.round) { G.caRound = G.round; for (const s of ['player', 'ai']) if (caArmy(s, 'ca-khorne')) caKhorneRound(s); }
    if (caArmy(side, 'ca-pain')) {
      caPainGain(side, 1, 'Command phase');
      for (const u of aliveSide(side)) if (hasFx(u, 'ca-pain-adept') && u.placed && !u.reserve) { const r = d6(); if (r >= 4) caPainGain(side, 1, `Pain Adept rolled ${r}`); }
    }
  }
  if (ph === 'movement') {
    for (const u of aliveSide(side).filter(u => hasFx(u, 'ca-pain-engines') && u.placed && !u.reserve && !u.embarkedIn)) if (caSide(side).pain >= 2 && caPainSpend(u, 'Empowered Engines: +2" Move')) u.caMvPh = G.phaseNo;
    if (caArmy(side, 'ca-focus')) {
      const S = caFocusTok(side), keep = 1;
      const movers = aliveSide(side).filter(u => hasFx(u, 'ca-focus') && u.placed && !u.reserve && !u.embarkedIn && !isEngaged(u))
        .map(u => ({ u, d: Math.min(...aliveSide(other(side)).filter(e => e.placed && !e.reserve).map(e => edge(u, e)).concat([99])) }))
        .sort((a, b) => (b.u.melee.length > b.u.ranged.length) - (a.u.melee.length > a.u.ranged.length) || a.d - b.d);
      for (const m of movers) { if (S.focus <= keep) break; if (caFocusSpend(m.u, 'Swift as the Wind (+2" Move)')) m.u.caMvPh = G.phaseNo; }
    }
  }
  if (ph === 'shooting') {
    if (caArmy(side, 'ca-fftgg')) caGreaterGood(side);
    caAmbushArrive(other(side));      /* end of the opponent's Movement phase */
  }
  if (ph === 'fight') {
    for (const s of [side, other(side)]) for (const u of aliveSide(s).filter(u => u.placed && !u.reserve && isEngaged(u))) {
      if (hasFx(u, 'ca-pain-talos') && caPainSpend(u, 'Mindless Killing Machines: destroyed models fight on a 2+')) { u.dg = u.dg || {}; u.dg.fightOn = { thr: 2, bonus: 0, src: 'Mindless Killing Machines' }; }
      if (hasFx(u, 'ca-pain-wracks') && caPainSpend(u, 'Experimental Enhancements: 3 melee Attacks')) u.caWrackPh = G.phaseNo;
      if (hasFx(u, 'ca-pain-vile') && leaderUp(u) && caPainSpend(u, 'Vile Weaponry: the Haemonculus deals more Damage')) u.caVilePh = G.phaseNo;
      if (hasFx(u, 'ca-focus') && caSide(s).focus > 0 && caFocusSpend(u, 'Sudden Strike (6" pile-in and consolidation)')) u.caPilePh = G.phaseNo;
    }
  }
}
function caOnDestroyed(u) {
  if (!caOn()) return;
  const k = G.curAtt;
  if (k && k.side !== u.side) {
    if (hasFx(k, 'ca-icon-khorne')) { caSide(k.side).bloodshed++; log(`Icon of Khorne: ${k.name} destroyed ${u.name}; ${k.side === 'player' ? 'you gain' : 'the AI gains'} 1 Bloodshed Point.`, k.side); }
    if (hasFx(k, 'ca-pain-torture')) caPainGain(k.side, 1, `Torture Device: ${k.name} destroyed a unit`);
  }
  caPainGain(other(u.side), 1, `${u.name} destroyed`);
  if (hasFx(u, 'ca-pain')) caPainGain(u.side, 1, `Pain Enlivens: ${u.name} destroyed`);
  if (hasFx(u, 'ca-ambush')) (G.caPend = G.caPend || []).push(u.id);
}
function caMods(u, w, t, shooting, r, N) {
  if (!caOn()) return;
  const ph = G.phaseNo;
  if (!shooting) {
    if (caBless(u, 'blades')) { r.lethal = true; N('Warp Blades'); }
    if (caBless(u, 'martial')) { r.sus = Math.max(r.sus, 1); N('Martial Excellence'); }
    if (caBless(u, 'decap') && has(t, 'infantry')) { r.dev = true; N('Decapitating Strikes'); }
    if (u.caWrackPh === ph && !w.leader && (+w.A || 0) < 3) { r.a += 3 - (+w.A || 0); N('Experimental Enhancements'); }
    if (u.caVilePh === ph && w.leader) { r.d = (r.d || 0) + 1; N('Vile Weaponry'); }
  }
  if (shooting && t.spotPh === ph && t.spotSide === u.side && t.spotBy !== u.id && hasFx(u, 'ca-fftgg')) { r.skill = (r.skill || 0) - 1; N('Guided (+1 BS)'); if (t.spotMl) { r.noCover = true; N('Markerlight'); } }
}
function caAfterAttack(u, w, t, shooting, st) {
  if (caOn() && shooting && t && (st.hits || 0) > 0) t.caHit = { ph: G.phaseNo, by: u.id };
}
/* Fade Back: just after an enemy unit has shot, a unit it hit moves D6+1" away */
function caAfterShot(u, t) {
  if (!caOn() || !t || !t.alive || t.models <= 0 || !t.placed || t.reserve || G.active === t.side || !hasFx(t, 'ca-focus') || isEngaged(t) || isAircraft(t)) return;
  if (!t.caHit || t.caHit.ph !== G.phaseNo || t.caHit.by !== u.id || t.caFadePh === G.phaseNo) return;
  if (!caFocusSpend(t, 'Fade Back')) return;
  t.caFadePh = G.phaseNo;
  const n = d6() + 1, dx = t.x - u.x, dy = t.y - u.y, dd = Math.hypot(dx, dy) || 1;
  for (let s = n; s >= 0.5; s -= 0.5) { const nx = t.x + dx / dd * s, ny = t.y + dy / dd * s; if (nx > t.r && ny > t.r && nx < BW - t.r && ny < BH - t.r && posOk(t, nx, ny, false)) { t.x = nx; t.y = ny; t.movedDist = (t.movedDist || 0) + s; log(`Fade Back: ${t.name} moves ${s.toFixed(1)}" away from ${u.name} (rolled D6+1 = ${n}).`, t.side); return; } }
}
const caMove = u => (G && u.caMvPh === G.phaseNo) ? 2 : 0;
const caCharge = u => caBless(u, 'bloodlust') ? 1 : 0;
const caPile6 = u => caBless(u, 'rage') || (G && u.caPilePh === G.phaseNo);
const caCarnage = t => caBless(t, 'carnage') && !t.fought;
/* ---- Binding Ritual (Cult Ritual mission): a Warp Charge 7+ Ritual near an unbound objective binds it for 10 VP (once per turn, round 2+) ---- */
const caBindOk = side => !!(G && G.cpMode && G.pri && G.pri[side] === 'Cult Ritual' && G.round >= 2);
const caBound = side => { const st = stOf(side); return st.bound = st.bound || []; };
function caBind(u) {
  const side = u.side, o = OBJ.find(x => objIn(u, x) && !caBound(side).includes(x.name)); if (!o) { log('Binding Ritual: no unbound objective in range.', side); return; }
  caBound(side).push(o.name); const st = stOf(side); st.bindN = (st.bindTurn === G.turnNo ? (st.bindN || 0) : 0) + 1; st.bindTurn = G.turnNo;
  log(`Binding Ritual: ${u.name} binds ${o.name} (10 VP at the end of the turn).`, side);
}
