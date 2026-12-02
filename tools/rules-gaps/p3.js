/* ---- rules coverage pass 3 (2026-12-02) ----
   Reactive moves for the AI (and the self-play defender), the one-sided Combat Patrol stratagems for both sides,
   Grot Infestation, Swift Embarkation, Warrior Elite, Gate of Infinity, D3+3" moves, Lone Operative 9", Seer's Hand,
   Tears of Isha, Spirit Mark, Engulfing Flames, Mechanical Guidance, Fear Incarnate, Bladeguard, Thrill Seekers'
   targeting limits and Dark Pacts as a choice. Names start with p3. */
const p3d3 = () => Math.ceil(d6() / 2);
const p3Auto = side => side === 'ai' ? !(G && G.hot) && !(typeof ONL !== 'undefined' && ONL.on) : !!(typeof window !== 'undefined' && window.SP && SP.live && SP.defReact);
/* a sync stratagem for either side: the AI (or the self-play defender) spends it when it has a CP to spare */
function p3StratSync(side, slug, u) {
  if (side === 'ai') return rgStratSync(side, slug, u);
  if (!p3Auto(side)) return false;
  const s = detFindFor(side, slug); if (!s || !canStrat(side, s.slug, s.cost, u) || G.cp[side] < s.cost + 1 - cpLate()) return false;
  SNAME[s.slug] = s.name; return !!useStrat(side, s.slug, s.cost, u);
}
/* ---- reactive Normal moves made by the computer ---- */
function p3ReactGoal(u, enemy) {
  const side = u.side, foes = aliveSide(other(side)).filter(e => e.placed && !e.reserve && !isAircraft(e));
  if (!foes.length) return null;
  const onObj = OBJ.find(o => objIn(u, o));
  const rw = usableRanged(u);
  const mel = Math.max(0, ...foes.map(e => expDmg(u, u.melee, e, false, false)));
  const rng = rw.length ? Math.max(0, ...foes.map(e => expDmg(u, rw, e, true, false))) : 0;
  if (mel >= 1 && mel > rng * 1.2 && !(onObj && controller(onObj) === side)) {
    const t = foes.slice().sort((a, b) => expDmg(u, u.melee, b, false, false) / (1 + edge(u, b) / 6) - expDmg(u, u.melee, a, false, false) / (1 + edge(u, a) / 6))[0];
    if (t && edge(u, t) <= 18 && edge(u, t) > 9) return { x: t.x, y: t.y, stop: t.r + u.r + ENG + 0.3, why: `toward ${t.name}` };
  }
  if (!onObj) {
    const o = OBJ.filter(o => controller(o) !== side).sort((a, b) => Math.hypot(u.x - a.x, u.y - a.y) - Math.hypot(u.x - b.x, u.y - b.y))[0];
    if (o && Math.hypot(u.x - o.x, u.y - o.y) - u.r - (o.R || OBJ_R) <= 9) return { x: o.x, y: o.y, stop: Math.max(0.2, (o.R || OBJ_R) + u.r - 0.8), why: `toward the ${o.name} objective` };
  }
  if (enemy && !onObj && enemy.alive && edge(u, enemy) <= 12 && expDmg(enemy, enemy.melee, u, false, false) > Math.max(1, expDmg(u, u.melee, enemy, false, false) * 1.5)) {
    const dx = u.x - enemy.x, dy = u.y - enemy.y, d = Math.hypot(dx, dy) || 1;
    return { x: Math.max(1, Math.min(BW - 1, u.x + dx / d * 12)), y: Math.max(1, Math.min(BH - 1, u.y + dy / d * 12)), stop: 0.2, why: `away from ${enemy.name}` };
  }
  return null;
}
function p3ReactWant(u, enemy, avg) {
  const g = p3ReactGoal(u, enemy); if (!g) return false;
  const p = planToward(u, g.x, g.y, avg, g.stop, false, null, {});
  return !!(p && p.len >= 1);
}
function p3ReactMove(u, enemy, r, name, dsc) {
  const g = p3ReactGoal(u, enemy);
  const d = g ? moveToward(u, g.x, g.y, r, g.stop, false, null, {}) : 0;
  if (d > 0.05) u.movedDist = (u.movedDist || 0) + d;
  log(`${name}: ${u.name} ${d > 0.05 ? `moves ${d.toFixed(1)}" ${g.why}` : 'stays put'} (rolled ${dsc === r ? r : dsc + ' = ' + r}").`, u.side);
}
/* the AI reacts when one of your units ends a move */
function p3PlayerMoved(u) {
  if (!G || G.stage !== 'battle' || G.active !== 'player' || !u || u.side !== 'player' || !u.alive || isAircraft(u) || !(u.movedDist > 0.1)) return;
  if (!p3Auto('ai')) return;
  reactMovesSide('ai', 'oppmove', u).then(() => render()).catch(() => { });
}
/* Born Hunters needs to know who a falling-back unit left (the AI already records it; now your units do too) */
{ const f0 = fallBackAfter; fallBackAfter = function (u) { try { u.aiFBFrom = (G.fbEng || []).slice(); } catch (e) { } return f0.apply(this, arguments); }; }
/* ---- Brute Speed for the AI: change a low Advance roll to a 6 ---- */
{ const a0 = advRoll; advRoll = function (u) {
  const r = a0.apply(this, arguments);
  try {
    if (rgOn() && u && (u.side === 'ai' || p3Auto(u.side)) && G.active === u.side && G.phase === 'movement' && cpPat(u) === 'cp-the-vardenghast-swarm' && u.rgAdv6 !== G.turnNo && r - advBonus(u) <= 2 && G.round >= 2 && p3StratSync(u.side, 'brute-speed', u)) {
      u.rgAdv6 = G.turnNo; log(`${u.side === 'ai' ? 'The AI uses' : 'You use'} Brute Speed: ${u.name}'s Advance roll of ${r - advBonus(u)} becomes a 6.`, u.side);
      return 6 + advBonus(u);
    }
  } catch (e) { }
  return r;
}; }
/* ---- Skulking Hunters for you (start of the AI's Shooting phase) ---- */
async function p3SkulkAsk() {
  if (!rgOn() || p3Auto('player') || rgPid(aliveSide('player')[0] || {}) !== 'cp-the-vardenghast-swarm') return;
  const s = detFindFor('player', 'skulking-hunters'); if (!s || !canStrat('player', s.slug, s.cost)) return;
  const c = aliveSide('player').filter(x => has(x, 'infantry') && x.placed && !x.reserve && !isEngaged(x) && canStrat('player', s.slug, s.cost, x))
    .map(x => ({ x, n: rgFoes('player').filter(e => usableRanged(e).length && edge(e, x) <= detRange(x) && edge(e, x) > detRange(x) - 6).length })).filter(o => o.n > 0).sort((a, b) => b.n - a.n)[0];
  if (!c) return;
  if (!(await askStrat(s, `Start of the AI's Shooting phase. Use ${s.name} (${s.cost} CP) on ${c.x.name}? It has -6" detection range this phase, which hides it from ${plural(c.n, 'enemy unit')}.`)) || !useDetStrat(s, c.x)) return;
  c.x.rgDetAdd = { ph: G.phaseNo, add: -6 }; log(`Skulking Hunters: ${c.x.name} has -6" detection range this phase.`, 'player');
}
/* ---- Bestial Dominance for you: asked after the attack that destroyed the unit ---- */
async function p3BestialAsk() {
  const ids = (G.p3Bestial || []).splice(0);
  for (const id of ids) {
    const k = G.units.find(x => x.id === id); if (!k || !k.alive) continue;
    if (!(await rgStrat('player', 'bestial-dominance', k, `${k.name} destroyed an enemy unit. Use Bestial Dominance? It has +1 OC for the rest of the battle.`))) continue;
    k.OC = (+k.OC || 0) + 1; log(`Bestial Dominance: ${k.name} has +1 OC for the rest of the battle.`, 'player');
  }
}
/* ---- Grot Infestation: once per battle a destroyed Gretchin unit goes back into Strategic Reserves at full strength, with Deep Strike ---- */
function p3OnDestroyed(u) {
  if (!rgOn() || !u) return;
  if (abIn(u, /^grot infestation/i) && !u.p3GrotUsed && G.round < 5) (G.p3Pend = G.p3Pend || []).push(u.id);
  const k = G.curAtt;
  if (k && k.side === 'player' && k.side !== u.side && k.alive && !p3Auto('player') && /wulfen/i.test(k.name) && rgPid(k) === 'cp-askars-wolfpack' && (G.phase === 'shooting' || G.phase === 'fight')) (G.p3Bestial = G.p3Bestial || []).push(k.id);
}
function p3GrotReturn() {
  for (const id of (G.p3Pend || []).splice(0)) {
    const u = G.units.find(x => x.id === id); if (!u || u.alive || u.p3GrotUsed) continue;
    u.p3GrotUsed = true;
    Object.assign(u, { alive: true, models: u.start, cur: mW(u), placed: false, reserve: true, x: -50, y: -50, shocked: false, embarkedIn: null, cpRes: 0, fought: false, charged: false, arrived: false });
    if (!has(u, 'deep strike')) u.kw = (u.kw || []).concat(['deep strike']);
    G.turnKilled = (G.turnKilled || []).filter(x => x !== u); G.turnAll = (G.turnAll || []).filter(x => x !== u);
    log(`Grot Infestation: more grots crawl out of the scrap. ${u.name} returns to Strategic Reserves at full strength and gains Deep Strike (once per battle).`, u.side);
  }
}
/* ---- end of the opponent's Fight phase: Gate of Infinity (Crowe's Sanctifiers) and Swift Embarkation (Sudden Dawn Cadre) ---- */
async function p3OppFightEnd(side) {
  if (!rgOn() || G.active === side) return;
  /* Swift Embarkation */
  if (rgPid(aliveSide(side)[0] || {}) === 'cp-sudden-dawn-cadre') {
    const s = detFindFor(side, 'swift-embarkation');
    if (s && canStrat(side, s.slug, s.cost)) {
      const pairs = [];
      for (const u of aliveSide(side).filter(u => has(u, 'infantry') && u.placed && !u.reserve && !u.embarkedIn && !isEngaged(u) && u.models > 0))
        for (const t of aliveSide(side).filter(t => has(t, 'transport') && t.placed && !t.reserve && !isEngaged(t) && canLoad(t, u) && Math.hypot(u.x - t.x, u.y - t.y) - t.r + u.r <= 6 + 1e-6)) pairs.push({ u, t });
      let pick = null;
      if (side === 'player' && !p3Auto(side)) { for (const p of pairs) if (await askStrat(s, `End of the AI's Fight phase. Use ${s.name} (${s.cost} CP)? ${p.u.name} embarks within ${p.t.name}.`)) { pick = p; break; } }
      else pick = pairs.find(p => !OBJ.some(o => objIn(p.u, o)) && (belowHalf(p.u) || aliveSide(other(side)).some(e => e.placed && !e.reserve && e.melee.length && edge(p.u, e) <= 9 && expDmg(e, e.melee, p.u, false, false) >= totalModels(p.u) * (+p.u.W || 1) * 0.4))) || null;
      if (pick && (side === 'player' && !p3Auto(side) ? useDetStrat(s, pick.u) : (G.cp[side] >= s.cost + 1 - cpLate() && (SNAME[s.slug] = s.name, useStrat(side, s.slug, s.cost, pick.u))))) {
        embarkInto(pick.t, pick.u); log(`Swift Embarkation: ${pick.u.name} embarks within ${pick.t.name}.`, side); render();
      }
    }
  }
  /* Gate of Infinity: up to 2 unengaged units go into Strategic Reserves and arrive in the next Movement phase */
  if (G.round >= 5) return;
  const gk = aliveSide(side).filter(u => abIn(u, /^gate of infinity/i) && u.placed && !u.reserve && !u.embarkedIn && !isEngaged(u) && u.models + (leaderUp(u) ? 1 : 0) > 0);
  if (!gk.length) return;
  let picks = [];
  if (side === 'player' && !p3Auto(side)) {
    for (const u of gk) {
      if (picks.length >= 2) break;
      const r = await askPlayer({ kind: 'yesno', strat: 'gate-of-infinity', text: `Gate of Infinity: put ${u.name} into Strategic Reserves? It can arrive in your next Movement phase, wholly within 6" of a battlefield edge and more than 8" from every enemy (or anywhere with Deep Strike).`, yes: 'Teleport out', no: 'Stay' });
      if (r === 'yes') picks.push(u);
    }
  } else picks = gk.filter(u => p3GateWant(u)).slice(0, 2);
  for (const u of picks) {
    Object.assign(u, { placed: false, reserve: true, x: -50, y: -50, p3Gate: G.turnNo, cpRes: 0 });
    log(`Gate of Infinity: ${u.name} steps through the warp into Strategic Reserves.`, side);
  }
  if (picks.length) render();
}
function p3GateWant(u) {
  const side = u.side, foes = aliveSide(other(side)).filter(e => e.placed && !e.reserve);
  if (OBJ.some(o => objIn(u, o) && controller(o) === side)) return false;
  if (!foes.length) return false;
  const near = Math.min(...foes.map(e => edge(u, e)));
  const objD = Math.min(...OBJ.filter(o => controller(o) !== side).map(o => Math.hypot(u.x - o.x, u.y - o.y)).concat([99]));
  const meleeU = u.melee.length && Math.max(...foes.map(e => expDmg(u, u.melee, e, false, false))) > (usableRanged(u).length ? Math.max(...foes.map(e => expDmg(u, usableRanged(u), e, true, false))) : 0);
  return near > moveOf(u) + 9 && objD > moveOf(u) + 4 && (meleeU || near > 24);
}
{ const ok0 = arriveOk; arriveOk = function (u, x, y) {
  const r = ok0.apply(this, arguments);
  if (!r || !u || !u.p3Gate) return r;
  return !(G.round < 3 && zoneDist(zoneOf(other(u.side)), x, y) < u.r);
}; }
/* ---- Warrior Elite (Kasrkin): once per battle round a second Order, chosen at the start of a phase ---- */
const hasOrd = (u, k) => orderOf(u) === k || (!!u && u.p3Ord2 && u.p3Ord2.k === k && !u.shocked && u.faction === 'Astra Militarum');
function p3WarriorElite(ph) {
  for (const u of G.units.filter(u => u.alive && u.placed && !u.reserve && abIn(u, /^warrior elite/i) && u.p3WeRound !== G.round && u.models > 0 && !u.shocked)) {
    const mine = G.active === u.side, foes = aliveSide(other(u.side)).filter(e => e.placed && !e.reserve);
    const near = foes.length ? Math.min(...foes.map(e => edge(u, e))) : 99;
    let k = null;
    if (mine && ph === 'movement' && near > 14) k = 'move';
    else if (mine && ph === 'shooting' && usableRanged(u).length && foes.some(e => visible(u, e) && usableRanged(u).some(w => edge(u, e) <= w.range))) k = hasOrd(u, 'aim') ? ((u.ranged || []).some(w => w.rapid) ? 'rank' : null) : 'aim';
    else if (ph === 'fight' && isEngaged(u)) k = hasOrd(u, 'bayonets') ? null : 'bayonets';
    else if (!mine && ph === 'shooting' && near <= 30 && (+u.Sv || 7) > 3) k = hasOrd(u, 'cover') ? null : 'cover';
    if (!k) continue;
    u.p3WeRound = G.round; u.p3Ord2 = { k };
    log(`Warrior Elite: ${u.name} also follows <b>${OR_LIST[k]}</b> (${OR_TXT[k]}) until the start of its next Command phase.`, u.side);
  }
}
/* ---- Seer's Hand, Tears of Isha, Spirit Mark (Kygharil's Protectors) ---- */
const p3Wraith = v => has(v, 'wraith construct') || /wraith(blades|guard|lord|knight)/i.test(v.name || '');
function p3Kygharil(ph, side) {
  if (ph === 'command') for (const u of aliveSide(side).filter(u => hasFx(u, 'p3-tears') && u.placed && !u.reserve)) {
    const v = aliveSide(side).filter(v => p3Wraith(v) && v.placed && !v.reserve && (v === u || edge(u, v) <= 6) && (v.models < v.start || v.cur < mW(v))).sort((a, b) => (b.start - b.models) - (a.start - a.models))[0];
    if (!v) continue;
    if (v.models < v.start && v.models > 0) { v.models++; log(`Tears of Isha: one destroyed model returns to ${v.name}.`, side); }
    else { const h = healUnit(v, p3d3()); log(`Tears of Isha: ${v.name} heals ${plural(h.wounds + (h.leader || 0), 'wound')}.`, side); }
  }
  if (ph === 'shooting') for (const u of aliveSide(side).filter(u => hasFx(u, 'p3-seer') && u.placed && !u.reserve)) {   /* end of your Movement phase */
    const v = aliveSide(side).filter(v => /wraithblade/i.test(v.name) && v.placed && !v.reserve && (v === u || edge(u, v) <= 12)).sort((a, b) => (b.start - b.models) - (a.start - a.models))[0];
    if (!v) continue;
    const h = healUnit(v, p3d3()); v.p3Prec = G.turnNo;
    log(`Seer's Hand: ${v.name}${h.wounds || h.back ? ` heals ${plural(h.wounds + (h.leader || 0), 'wound')}${h.back ? ' and returns ' + plural(h.back, 'model') : ''} and` : ''} has [PRECISION] until your next Movement phase.`, side);
  }
  if (ph === 'movement') for (const u of aliveSide(side).filter(u => hasFx(u, 'p3-spiritmark') && u.placed && !u.reserve)) {
    const wc = aliveSide(side).filter(v => p3Wraith(v) && v.placed && !v.reserve && (v === u || edge(u, v) <= 6));
    for (const v of wc) {
      const t = aliveSide(other(side)).filter(e => e.placed && !e.reserve && visible(v, e)).sort((a, b) => edge(v, a) - edge(v, b))[0];
      if (!t) continue;
      v.p3Mark = { t: t.id, turn: G.turnNo };
      log(`Spirit Mark: ${v.name} has [SUSTAINED HITS 1] against ${t.name} until your next Movement phase.`, side);
    }
  }
}
/* ---- Fear Incarnate: enemy units below Starting Strength within 6" take a Battle-shock test too ---- */
const p3Fear = u => !!(G && G.cpMode && u && u.models < u.start && aliveSide(other(u.side)).some(v => v.placed && !v.reserve && abIn(v, /^fear incarnate/i) && edge(u, v) <= 6));
/* ---- Thrill Seekers: after an Advance or Fall Back, no targets it started the turn engaged with, or that another unit already charged or attacked this phase ---- */
function p3TsBlock(att, t) {
  if (!G || !G.cpMode || G.stage !== 'battle' || !att || !t || G.active !== att.side || !(att.advanced || att.fellBack)) return false;
  if (!fxAll(att).some(x => x.a && /thrill seekers/i.test(x.a.name || ''))) return false;
  if (att.p3EngStart && att.p3EngStart.turn === G.turnNo && att.p3EngStart.ids.includes(t.id)) return true;
  return !!(t.p3Tgt && t.p3Tgt.ph === G.phaseNo && t.p3Tgt.ids.some(id => id !== att.id));
}
const p3Targeted = (u, t) => { if (!G || !t) return; if (!t.p3Tgt || t.p3Tgt.ph !== G.phaseNo) t.p3Tgt = { ph: G.phaseNo, ids: [] }; if (!t.p3Tgt.ids.includes(u.id)) t.p3Tgt.ids.push(u.id); };
{ const s0 = doShoot; doShoot = async function (u, t) { try { p3Targeted(u, t); } catch (e) { } const r = await s0.apply(this, arguments); try { if (u && u.side === 'player') await p3BestialAsk(); } catch (e) { } return r; }; }
{ const c0 = doCharge; doCharge = function (u, t) { try { p3Targeted(u, t); } catch (e) { } return c0.apply(this, arguments); }; }
{ const cs0 = chargeSpot; chargeSpot = function (u, t) { if (p3TsBlock(u, t) && G.phase === 'charge') return null; return cs0.apply(this, arguments); }; }
{ const rf0 = resolveFight; resolveFight = async function (u) { const r = await rf0.apply(this, arguments); try { if (u && u.side === 'player') await p3BestialAsk(); } catch (e) { } return r; }; }
/* ---- D3+3" pile-ins and consolidations (Overwhelming Charge, Gilded Spear, Exigent Assignments) ---- */
function p3D33(u) {
  if (u.p3D33 && u.p3D33.ph === G.phaseNo) return u.p3D33.v;
  const v = p3d3() + 3; u.p3D33 = { ph: G.phaseNo, v };
  log(`${u.name} rolls D3+3 for its ${G.fight && G.fight.finishing ? 'consolidation' : 'pile-in'}: ${v}".`, u.side);
  return v;
}
const p3CloseD33 = u => {
  if (!G) return false;
  const cons = !!(G.fight && G.fight.finishing);
  return (cons && !!(u.dg && u.dg.d33)) || (!cons && hasFx(u, 'pile-d33'));
};
/* ---- attack modifiers (called from rgMods) ---- */
function p3Mods(u, w, t, shooting, r, N) {
  if (!rgOn()) return;
  const ph = G.phaseNo;
  if (u.p3Prec !== undefined && G.turnNo - u.p3Prec <= 1 && /wraithblade/i.test(u.name)) { r.prec = true; N("Seer's Hand"); }
  if (u.p3Mark && u.p3Mark.t === t.id && G.turnNo - u.p3Mark.turn <= 1) { r.sus = Math.max(r.sus, 1); N('Spirit Mark'); }
  if (shooting && hasFx(u, 'p3-engulf') && has(t, 'infantry') && (u.p3EngPh === ph || !u.p3EngUsed)) { u.p3EngUsed = true; u.p3EngPh = ph; r.antiN = r.antiN ? Math.min(r.antiN, 3) : 3; N('Engulfing Flames'); }
  /* Mechanical Guidance: once per turn, a Purge Corps unit within 12" of (or visible to) the Skitarii Marshal re-rolls Wound rolls; spent when it wounds on 4+ or worse */
  if (rgPid(u) === 'cp-purge-corps-deltic-9') {
    const S = G.p3MG = G.p3MG || {}, k = u.side, cur = S[k];
    const live = cur && cur.turn === G.turnNo && cur.id === u.id && cur.ph === ph;
    if (live || (!(cur && cur.turn === G.turnNo) && woundNeed(+w.S || 4, +t.T || 4) >= 4 && aliveSide(u.side).some(v => v.placed && !v.reserve && abIn(v, /^mechanical guidance/i) && (v === u || edge(u, v) <= 12 || visible(v, u))))) {
      if (!live) S[k] = { turn: G.turnNo, id: u.id, ph };
      r.rrWound = 'all'; N('Mechanical Guidance');
    }
  }
  /* Bladeguard (Vengeful Brethren): once per turn, +1 to Hit when it is selected to fight first, -1 to be hit when it is attacked first */
  const bg = x => abIn(x, /^bladeguard/i) && rgPid(x) === 'cp-vengeful-brethren';
  if (!shooting && bg(u)) { if (!u.p3BG || u.p3BG.turn !== G.turnNo) u.p3BG = { turn: G.turnNo, opt: 'atk' }; if (u.p3BG.opt === 'atk') { r.hit += 1; N('Bladeguard'); } }
  if (bg(t) && t.side !== u.side) { if (!t.p3BG || t.p3BG.turn !== G.turnNo) t.p3BG = { turn: G.turnNo, opt: 'def' }; if (t.p3BG.opt === 'def') { r.hit -= 1; N('Bladeguard (-1 to Hit)'); } }
}
{ const m0 = rgMods; rgMods = function (u, w, t, shooting, r, N) { m0.apply(this, arguments); try { p3Mods(u, w, t, shooting, r, N); } catch (e) { } }; }
/* ---- Dark Pacts: optional, and the ability is chosen for the target (Lethal Hits when wounding on 5+, otherwise Sustained Hits 1) ---- */
function p3PactTarget(u, shooting) {
  const foes = aliveSide(other(u.side)).filter(e => e.placed && !e.reserve);
  if (!shooting) return engagedWith(u)[0] || null;
  const ws = usableRanged(u);
  return foes.filter(e => visible(u, e) && ws.some(w => edge(u, e) <= w.range)).sort((a, b) => expDmg(u, ws, b, true, false) - expDmg(u, ws, a, true, false))[0] || null;
}
function p3PactWorth(u) {   /* skip it when a failed test (D3 mortal wounds) would likely wipe out a fragile unit */
  const ld = ldOf(u), pFail = (() => { let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b < ld) n++; return n / 36; })();
  const left = (u.models > 0 ? (u.models - 1) * (+u.W || 1) + u.cur : 0) + (leaderUp(u) ? liveLeaders(u).reduce((a, l) => a + l.cur, 0) : 0);
  return !(left <= 2 && pFail >= 0.25);
}
function p3PactKind(u, shooting, t) {
  const ws = shooting ? usableRanged(u) : (u.melee || []);
  if (!t || !ws.length) return ws.some(w => avgDice(parseDice(String(w.A))) >= 2) ? 'sus' : 'lethal';
  const w = ws.slice().sort((a, b) => expDmg(u, [b], t, shooting, false) - expDmg(u, [a], t, shooting, false))[0];
  return woundNeed(+w.S || 4, +t.T || 4) >= 5 ? 'lethal' : 'sus';
}
/* ---- phase start hook (called from setPhase after rgPhaseStart) ---- */
function p3PhaseStart(ph) {
  if (!rgOn() || !G.active) return;
  const side = G.active;
  p3GrotReturn();
  if (ph === 'command') {
    for (const u of aliveSide(side)) u.p3EngStart = { turn: G.turnNo, ids: engagedWith(u).map(e => e.id) };
    for (const u of aliveSide(side)) if (u.p3Ord2) u.p3Ord2 = null;   /* Warrior Elite lasts until the start of your next Command phase */
  }
  p3Kygharil(ph, side);
  p3WarriorElite(ph);
  /* Skulking Hunters for the self-play defender (the real player is asked in p3SkulkAsk) */
  if (ph === 'shooting') {
    const opp = other(side);
    if (opp === 'player' && p3Auto('player') && rgPid(aliveSide(opp)[0] || {}) === 'cp-the-vardenghast-swarm') {
      const v = aliveSide(opp).filter(x => has(x, 'infantry') && x.placed && !x.reserve && !isEngaged(x)).map(x => ({ x, n: rgFoes(opp).filter(e => usableRanged(e).length && edge(e, x) <= detRange(x) && edge(e, x) > detRange(x) - 6).length })).filter(o => o.n > 0).sort((a, b) => b.n - a.n)[0];
      if (v && p3StratSync(opp, 'skulking-hunters', v.x)) { v.x.rgDetAdd = { ph: G.phaseNo, add: -6 }; log(`Skulking Hunters: ${v.x.name} has -6" detection range this phase.`, opp); }
    }
  }
}
for (const k of ['swift-embarkation']) if (!DET_SIM.includes(k)) DET_SIM.push(k);
