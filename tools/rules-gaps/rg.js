/* NOTE: pass 1 module. app.html in the repo root is now the source of truth and already contains this code; pass 2 (2026-11-30) was written straight into app.html (search "rules coverage pass 2"). */
/* ============ COMBAT PATROL RULES GAPS (coverage pass, Nov 2026) ============
   Closes gaps found by the rules coverage audit (claude/rules-coverage.md):
   - patrol abilities whose paraphrased text the parser missed, mapped onto engine effects that already exist (RG_ABFX)
   - detachment rules as abilities on the units they cover (RG_DET), enhancements on their bearers (RG_ENH)
   - stratagems: new GS / CP_REACT entries plus hooks for charge, after-shooting, destroyed, fall-back and phase-start timings
   - marked targets (one enemy unit picked by a rule; friendly attacks against it get a bonus) and once-per-turn/battle attack boosts
   All names start with rg. Hooks are called from the engine by tools/rules-gaps/patch_rg.py. */
const rgOn = () => !!(G && G.stage === 'battle' && G.cpMode);
const rgS = () => (G.rg = G.rg || { marks: [], used: {} });
const rgPid = u => { const b = u && (u.side === 'player' ? G.pb : G.ab); return b && b.id; };
const rgFoes = side => aliveSide(other(side)).filter(e => e.placed && !e.reserve && e.models + (leaderUp(e) ? 1 : 0) > 0);
const rgVal = e => totalModels(e) * (+e.W || 1) + (has(e, 'character') ? 4 : 0) + (isMV(e) ? 6 : 0);
const rgLogS = side => side === 'player' ? 'you' : 'the AI';
/* ---- 1. abilities: patrol text -> engine effects ---- */
const RG_ABFX = {
  'cp-maggot-lords': { 'Malicious Calculations': ['mod ignore-hit-mods'], 'Obstinate Resistance': ['oc-eng 1'], 'Enemy Spotted': ['rg-spot 18 6'] },
  'cp-vengeful-brethren': { 'Gravis Protection': ['damage-minus 1'], 'Bladeguard': ['mod hit+1 melee'], 'Punishing Volley': ['wrath-shock'] },
  'cp-askars-wolfpack': { 'Heroic Last Stand': ['fight-on 2'] },
  'cp-vow-sworn-of-vedrenn': { 'Bladeguard': ['mod rr-hit-1s melee'], 'Exploit Their Cowardice': ['exploit-cowardice'] },
  'cp-sanctuary-guardians': { 'Cherub': ['cherub 1'], 'Simulacrum Imperialis': ['simulacrum'], 'Divine Guidance': ['rg-once turn-army both rr-hit-all'], 'Extremis Trigger Word': ['extremis'], 'Sworn Protectors': ['dmod wound-1 if-led'] },
  'cp-tristraens-gilded-blades': { 'From Golden Light': ['reserve-end 1'] },
  'cp-ardmob': { 'Indiscriminate Detonations': ['rg-suppress'] },
  'cp-kygharils-protectors': { 'Psychic Guidance': ['guidance'], 'Aspect Shrine Token': ['aspect-shrine'], 'Engulfing Flames': ['rg-once battle ranged wound+1 vs-infantry'], 'Tears of Isha': ['heal-command 2'], 'Spirit Mark': ['mod sus1 melee'] },
  'cp-crowes-sanctifiers': { 'Guidance of the Ancients': ['guide-hit'] },
  'cp-prism-of-zadophon': { 'Prophesied Doom': ['rg-doom'], 'Bestial Prophet': ['mod hit+1 led'], 'Sacrificial Blessing': ['ts-sacrifice'], 'Spirit Snare': ['ts-snare'], 'Glamour of Tzeentch': ['ts-glamour'] },
  'cp-sudden-dawn-cadre': { 'Grav-inhibitor Drone': ['charge-penalty 2'] },
  'cp-drayden-s-lance': { 'Melta Mine': ['mine 3 2 veh'], 'Over There': ['rg-spot 24 3'] },
  'cp-purge-corps-deltic-9': { 'Rad-saturation': ['rad-sat'], 'Defend the Divine Work': ['divine-work'], 'Searing Conflagration': ['mod rr-wound-1s wn:phosphor_torch vs-objective'], 'Pinning Fire': ['rg-pin'], 'Mechanical Guidance': ['rg-once turn both rr-wound-all'], 'Doctrina Imperatives': ['rg-doctrina'] },
  'cp-amonhotekhs-guard': { 'Iron Will': ['fight-on 2'], 'Plasmacyte': ['plasmacyte'] },
  'cp-the-vardenghast-swarm': { 'Pouncing Leap': ['pouncing-leap'], 'Bio-stimulus': ['rg-fnp-aura 6 6'], 'Disruption Bombardment': ['rg-pin'], 'Bio-Reserves': ['rg-bioreserve'] },
  'cp-coven-of-agonies': { "Torturer's Craft": ['rg-shockhit'], 'Fear Incarnate': ['rg-ld-aura 6'] },
  'cp-bane-slayers-bulwark': { 'Prioritised Efficiency': ['rg-yield'], 'Fast-firing Targeters': ['perm shoot-adv'], 'Breaching Fire': ['rg-markhit ignore-cover'] },
  'cp-zarkans-daemonkin': { 'Sacrificial Dagger': ['dagger'], 'Daemonkin': ['advance+1', 'charge+1'] },
  'cp-claw-of-ascension': { 'Priority Target': ['prio-gsc'], 'Survey Augur': ['rg-markhit ignore-cover'], 'Crossfire': ['rg-markhit ap+1'] },
  'cp-inquisitors-hand': { 'Tome Skull': ['unshock imperium 6 battle'], 'Zealot': ['zealot'], 'Holy Hatred': ['mod sus1 melee led'], 'Merciless Judgement': ['mod wound+1 ranged vs-below-half'], 'Nuncio-Aquila': ['nuncio'], 'Overkill': ['rg-once battle melee ap+4'] }
};
/* profile facts the patrol text states but the unit data lacked */
const RG_DATA = { 'Medi-pack': c => { c.fnp = c.fnp ? Math.min(c.fnp, 6) : 6; } };
/* ---- 2. detachment rules -> abilities on the units they cover ---- */
const RG_DET = {
  'cp-sanguinary-spearhead': { fx: ['reroll-advance'] },
  'cp-vengeful-brethren': { fx: ['rg-stance'] },
  'cp-askars-wolfpack': { fx: ['rg-det -3'] },
  'cp-sanctuary-guardians': { fx: ['dmod hit-1 melee'] },
  'cp-ardmob': { fx: ['rg-ardnails'] },
  'cp-kygharils-protectors': { fx: ['kw-add stealth', 'rg-det -3'], who: u => !/wraithblades/i.test(u.name) },
  'cp-crowes-sanctifiers': { fx: ['rg-warpshock'] },
  'cp-prism-of-zadophon': { fx: ['rg-ld-obj'] },
  'cp-sudden-dawn-cadre': { fx: ['rg-erad'] },
  'cp-drayden-s-lance': { fx: ['mod rr-dmg'] },
  'cp-amonhotekhs-guard': { fx: ['rg-territorial'] },
  'cp-purge-corps-deltic-9': { fx: ['rg-overload'] },
  'cp-the-vardenghast-swarm': { fx: ['rg-skitter'], who: u => has(u, 'infantry') },
  'cp-bane-slayers-bulwark': { fx: ['cp-secure-mv'] },
  'cp-zarkans-daemonkin': { fx: ['rg-ld-aura 3'] },
  'cp-claw-of-ascension': { fx: ['rg-xenos'] },
  'cp-inquisitors-hand': { fx: ['rg-mfd'] }
};
/* ---- 3. enhancements on their bearer (L = the bearer is the attached leader) ---- */
const rgWeap = (c, re, f) => { for (const w of (c.ranged || []).concat(c.melee || [])) if (re.test(w.name)) f(w); };
const RG_ENH = {
  'Blade Masters': { fx: ['rg-blademasters'] },
  'Battle-line Veterans': { fx: [], data: c => rgWeap(c, /bolt rifle/i, w => { w.rapid = Math.max(+w.rapid || 0, 1); }) },
  'Bountiful Regeneration': { fx: ['heal-command 1'] },
  'Masterful Fighter': { fx: ['mod s+2 melee self', 'mod ap+1 melee self'] },
  'Overwhelming Charge': { fx: ['pile6'] },
  'Supreme Combatant': { fx: ['mod sus1 self'] },
  'Aggressive Response': { fx: ['ts-surge hit 1 d3'] },
  'Lone Hunter': { fx: ['kw-add stealth'], data: (c, L) => { const b = L ? c.leader : c; b.T = (+b.T || 4) + 1; } },
  'Righteous Fervour': { fx: ['mod d+1 melee self', 'mod wound+1 melee'] },
  'Divine Miracle': { fx: ['rg-heal-once self'] },
  'Comrades in Wrath': { fx: ['charge+1'] },
  'Shattering Charge': { fx: ['rg-chargeshock'] },
  "Extra Platin'": { fx: [], data: (c, L) => { const b = L ? c.leader : c; b.Sv = Math.min(+b.Sv || 6, 3); b.inv = b.inv ? Math.min(b.inv, 4) : 4; } },
  'Rallying War Cry': { fx: ['rg-rally'] },
  "Seer's Hand": { fx: ['heal-command 2'] },
  'Guided Jump': { fx: [], data: c => { c.scouts = Math.max(+c.scouts || 0, 6); } },
  'Purifying Force': { fx: ['rg-once battle melee lethal if-charged'] },
  'Warp-tainted Shells': { fx: [], data: c => rgWeap(c, /infernal cannon/i, w => { w.xkw = (w.xkw || []).concat(['psychic']); }) },
  'Earth Caste Modifications': { fx: ['rg-suppress'] },
  'Call Up the Reserves': { fx: ['rg-heal-once army'] },
  'Miniaturised Autosimulacra': { fx: ['rg-heal-once army'] },
  'Empowered Mechanisms': { fx: [], data: c => rgWeap(c, /./, w => { if (+w.range > 0) w.xkw = (w.xkw || []).concat(['anti-infantry 4+']); }) },
  'Metalline Might': { fx: ['mod s+2 melee self'] },
  'Unblemished Legions': { fx: ['perm shoot-adv'], data: c => { c.M = (+c.M || 5) + 1; } },
  'Adapted Organism': { fx: ['mod ap+2 melee self'], data: (c, L) => { const b = L ? c.leader : c; b.inv = b.inv ? Math.min(b.inv, 4) : 4; } },
  'Toxin-laced Blades': { fx: ['mod ap+1 melee self'] },
  'Indomitable Exemplar': { fx: ['fight-on 2'] },
  'Killer Reflexes': { fx: ['fight-on 2'] },
  'Brôkhyr Barrage': { fx: ['mod ignore-cover ranged', 'rg-shockhit'] },
  'Infernal Infusion': { fx: ['mod s+1 self'] },
  'Prey on the Weak': { fx: [], data: c => { c.scouts = Math.max(+c.scouts || 0, 6); } },
  'Practiced Eye': { fx: ['rg-practiced'] },
  'Heavy Munitions': { fx: [], data: c => rgWeap(c, /missile launcher/i, w => { w.A = String((+w.A || 1) + 1); w.S = (+w.S || 0) + 1; w.AP = (+w.AP || 0) + 1; }) },
  'Sanctic Slayers': { fx: ['rg-sanctic'] }
};
const RG_ABIL_NOTE = 'Simulated (rules coverage pass).';
for (const b of CP_BUILDS) {
  const P = CP_PATROLS.find(p => p.id === b.id); if (!P) continue;
  const T = RG_ABFX[b.id] || {};
  for (const c of b.units) {
    for (const list of [c.abilities || [], (c.leader && c.leader.abilities) || []]) for (const a of list) {
      if ((!a.fx || !a.fx.length) && T[a.name]) a.fx = T[a.name].slice();
      if (RG_DATA[a.name]) RG_DATA[a.name](c);
    }
    const D = RG_DET[b.id];
    if (D && (!D.who || D.who(c)) && !(c.abilities || []).some(a => a.name === P.det.rule)) c.abilities = (c.abilities || []).concat([{ name: P.det.rule, text: 'Detachment rule: ' + P.det.ruleText, fx: D.fx.slice() }]);
    for (const e of (P.enh || [])) {
      const R = RG_ENH[e.name]; if (!R || !e.who) continue;
      const onL = !!(c.leader && c.leader.name && c.leader.name.includes(e.who)), onU = c.name.includes(e.who);
      if (!onL && !onU) continue;
      const host = onL ? c.leader : c; host.abilities = host.abilities || [];
      if (!host.abilities.some(a => a.name === e.name)) host.abilities.push({ name: e.name, text: 'Enhancement: ' + e.text, fx: R.fx.slice() });
      if (R.data) R.data(c, onL);
    }
  }
}
/* ---- marked targets ---- */
function rgMark(side, t, effs, opts) {
  opts = opts || {};
  const S = rgS(); S.marks = S.marks.filter(m => !(m.src === opts.src && m.side === side));
  S.marks.push({ side, t: t.id, effs, src: opts.src || '', until: opts.until || { turn: G.turnNo }, who: opts.who || null, ranged: !!opts.ranged });
  log(`${opts.src || 'Marked'}: ${side === 'player' ? 'your' : "the AI's"} ${opts.whoTxt || 'units'} get ${opts.txt || effs.join(', ')} against ${t.name}${opts.untilTxt ? ' ' + opts.untilTxt : ''}.`, side);
}
const rgMarkLive = m => m.until.battle || (m.until.turn !== undefined ? G.turnNo <= m.until.turn : m.until.ph === G.phaseNo);
function rgBestTarget(side, range, need) {
  const mine = aliveSide(side).filter(v => v.placed && !v.reserve);
  return rgFoes(side).filter(e => (!need || need(e)) && mine.some(v => edge(v, e) <= range && visible(v, e))).sort((a, b) => rgVal(b) - rgVal(a))[0] || null;
}
/* ---- strategem use from hooks (player is asked; the AI uses it when it has a CP to spare) ---- */
async function rgStrat(side, slug, u, text, aiOk) {
  const s = detFindFor(side, slug); if (!s || !canStrat(side, s.slug, s.cost, u)) return false;
  if (side === 'player') { if (!DET_SIM.includes(s.slug)) return false; return !!(await askStrat(s, text) && useDetStrat(s, u)); }
  if (aiOk === false || G.cp.ai < s.cost + 1 - cpLate()) return false;
  SNAME[s.slug] = s.name; return !!useStrat('ai', s.slug, s.cost, u);
}
function rgStratSync(side, slug, u) {   /* AI only: hooks that cannot wait for a prompt */
  if (side !== 'ai') return false;
  const s = detFindFor(side, slug); if (!s || !canStrat(side, s.slug, s.cost, u) || G.cp.ai < s.cost + 1 - cpLate()) return false;
  SNAME[s.slug] = s.name; return !!useStrat('ai', s.slug, s.cost, u);
}
/* ---- battle-shock helpers ---- */
function rgShock(e, mod, nm, side) {
  if (!e || !e.alive || e.shocked) return;
  const sr = shockRoll(e, mod || 0), ld = ldOf(e);
  if (sr.r >= ld) log(`${nm}: ${e.name} passes its Battle-shock test (${sr.txt} vs ${ld}+).`, side);
  else { e.shocked = true; log(`${nm}: ${e.name} fails its Battle-shock test (${sr.txt} vs ${ld}+) and is battle-shocked.`, side); }
}
/* ---- hooks ---- */
function rgPhaseStart(ph) {
  if (!rgOn() || !G.active) return;
  const side = G.active, opp = other(side), S = rgS();
  S.marks = S.marks.filter(rgMarkLive);
  for (const s of [side, opp]) for (const u of aliveSide(s)) if (hasFx(u, 'rg-heal-once') && !u.rgHealUsed && u.placed && !u.reserve) {
    const army = fxGet(u, 'rg-heal-once')[0].t[1] === 'army';
    const cands = (army ? aliveSide(s).filter(v => v.placed && !v.reserve && (!rgPid(u) || rgPid(v) === rgPid(u))) : [u]).map(v => ({ v, lost: (v.start * (+v.W || 1)) - ((v.models - 1) * (+v.W || 1) + v.cur) })).filter(x => x.v.models > 0 && x.lost >= 4).sort((a, b) => b.lost - a.lost);
    if (!cands.length) continue;
    u.rgHealUsed = true; const n = Math.ceil(d6() / 2) + 2, h = healUnit(cands[0].v, n);
    log(`${fxGet(u, 'rg-heal-once')[0].a.name}: ${cands[0].v.name} heals ${plural(h.wounds + (h.leader || 0), 'wound')}${h.back ? ' and returns ' + plural(h.back, 'model') : ''} (once per battle).`, s);
  }
  /* Prioritised Efficiency: Hostile Acquisition re-rolls Advance and Charge rolls (dg.mods are cleared every phase) */
  for (const s of ['player', 'ai']) if (rgYield(s).mode === 'hostile') for (const u of aliveSide(s)) if (hasFx(u, 'rg-yield')) { u.dg = u.dg || {}; u.dg.mods = (u.dg.mods || []).concat([{ fx: 'reroll-advance', name: 'Hostile Acquisition' }, { fx: 'reroll-charge', name: 'Hostile Acquisition' }]); }
  if (ph === 'command') {
    for (const s of ['player', 'ai']) rgDoctrinaRound(s);
    rgYieldGain(side);
    for (const u of aliveSide(side)) {
      if (hasFx(u, 'rg-rally') && !u.rgRallyUsed && u.placed && u.models > 0 && u.start - u.models >= 2) { u.rgRallyUsed = true; const n = Math.min(u.start - u.models, Math.ceil(d6() / 2) + 2); u.models += n; log(`Rallying War Cry: ${n} destroyed models return to ${u.name}.`, side); }
    }
    const terr = aliveSide(side).filter(u => hasFx(u, 'rg-territorial') && u.placed && !u.reserve && u.models > 0);
    if (terr.length) { const u = terr.sort((a, b) => (OBJ.some(o => objIn(b, o)) - OBJ.some(o => objIn(a, o))) || (b.OC * b.models - a.OC * a.models))[0]; u.ocBoost = { until: (G.turnNo || 0) + 1, add: 1, dbl: false }; log(`Territorial Imperatives: ${u.name} has +1 OC until your next Command phase.`, side); }
    if (aliveSide(side).some(u => hasFx(u, 'rg-mfd'))) { const t = rgBestTarget(side, 30); if (t) rgMark(side, t, ['ignore-cover', 'lethal'], { src: 'Marked for Death', until: { turn: (G.turnNo || 0) + 1 }, who: u => hasFx(u, 'rg-mfd'), txt: '[IGNORES COVER] and [LETHAL HITS]', untilTxt: 'until your next Command phase', whoTxt: "Inquisitor's Hand units" }); }
  }
  if (ph === 'movement') {
    for (const u of aliveSide(side)) if (hasFx(u, 'rg-bioreserve') && !u.rgBioUsed) {
      const t = aliveSide(side).filter(v => /termagant/i.test(v.name) && v.placed && !v.reserve && !isEngaged(v) && v.start - v.models >= 4)[0];
      if (t) { u.rgBioUsed = true; const n = d6() + d6(), h = healUnit(t, n); log(`Bio-Reserves: ${t.name} regains ${plural(h.back, 'model')} (rolled ${n}).`, side); }
    }
  }
  if (ph === 'shooting') {
    for (const u of aliveSide(side)) {
      const sp = fxGet(u, 'rg-spot')[0];
      if (sp && u.placed && !u.reserve && u.models + (leaderUp(u) ? 1 : 0) > 0) {
        const R = +sp.t[1], add = +sp.t[2];
        const e = rgFoes(side).filter(e => edge(u, e) <= R && aliveSide(side).some(v => v.placed && !v.reserve && edge(v, e) > detRange(e) && edge(v, e) <= detRange(e) + add)).sort((a, b) => rgVal(b) - rgVal(a))[0];
        if (e) { e.rgDetAdd = { ph: G.phaseNo + 0, add }; log(`${sp.a.name}: ${e.name} has +${add}" detection range this phase.`, side); }
      }
    }
    const pe = aliveSide(side).find(u => hasFx(u, 'rg-practiced') && u.placed && !u.reserve);
    if (pe) { const t = rgBestTarget(side, 36); if (t) rgMark(side, t, ['hit+1'], { src: 'Practiced Eye', until: { ph: G.phaseNo }, who: u => rgPid(u) === 'cp-claw-of-ascension', txt: '+1 to Hit', untilTxt: 'this phase', whoTxt: 'Claw of Ascension units' }); }
    /* Skulking Hunters: the defender hides its most exposed infantry unit */
    if (rgPid(aliveSide(opp)[0] || {}) === 'cp-the-vardenghast-swarm') {
      const v = aliveSide(opp).filter(x => has(x, 'infantry') && x.placed && !x.reserve && !isEngaged(x)).map(x => ({ x, n: rgFoes(opp).filter(e => usableRanged(e).length && edge(e, x) <= detRange(x) && edge(e, x) > detRange(x) - 6).length })).filter(o => o.n > 0).sort((a, b) => b.n - a.n)[0];
      if (v && rgStratSync(opp, 'skulking-hunters', v.x)) { v.x.rgDetAdd = { ph: G.phaseNo, add: -6 }; log(`Skulking Hunters: ${v.x.name} has -6" detection range this phase.`, opp); }
    }
  }
}
function rgOnDestroyed(u) {
  if (!rgOn()) return;
  const k = G.curAtt;
  if (k && k.side !== u.side && k.alive && /wulfen/i.test(k.name) && rgPid(k) === 'cp-askars-wolfpack' && (G.phase === 'shooting' || G.phase === 'fight') && rgStratSync(k.side, 'bestial-dominance', k)) { k.OC = (+k.OC || 0) + 1; log(`Bestial Dominance: ${k.name} has +1 OC for the rest of the battle.`, k.side); }
}
/* attack modifiers (called from tsMods, like caMods) */
function rgMods(u, w, t, shooting, r, N) {
  if (!rgOn()) return;
  const better = (a, b) => a === 'all' || b === 'all' ? 'all' : a === '1s' || b === '1s' ? '1s' : 'none';
  const eff = (e, name) => {
    if (e === 'hit+1') r.hit += 1; else if (e === 'wound+1') r.wound += 1; else if (e === 'ap+1') r.ap += 1; else if (e === 'ap+4') r.ap += 4;
    else if (e === 'lethal') r.lethal = true; else if (e === 'ignore-cover') r.noCover = true; else if (e === 'rr-wound-1s') r.rrWound = better(r.rrWound, '1s');
    else if (e === 'rr-wound-all') r.rrWound = better(r.rrWound, 'all'); else if (e === 'rr-hit-all') r.rrHit = better(r.rrHit, 'all'); else if (e === 'rr-hit-1s') r.rrHit = better(r.rrHit, '1s');
    else if (e === 'sus1') r.sus = Math.max(r.sus, 1); else return;
    N(name);
  };
  for (const m of rgS().marks) if (m.side === u.side && m.t === t.id && rgMarkLive(m) && (!m.who || m.who(u)) && (!m.ranged || shooting)) for (const e of m.effs) if (e !== 'ignore-cover' || shooting) eff(e, m.src);
  /* once-per-turn / once-per-battle boosts, spent on the first attack they apply to */
  for (const x of fxGet(u, 'rg-once')) {
    const scope = x.t[1], ph = x.t[2], key = 'once:' + x.a.name;
    if ((ph === 'melee' && shooting) || (ph === 'ranged' && !shooting)) continue;
    const conds = x.t.slice(4); if (conds.includes('if-charged') && !u.charged) continue; if (conds.includes('vs-infantry') && !has(t, 'infantry')) continue;
    u.rgOnce = u.rgOnce || {};
    const S = rgS(), armyKey = u.side + ':' + key;
    const live = u.rgOnce[key] === G.phaseNo || (scope === 'turn-army' && S.used[armyKey] && S.used[armyKey].ph === G.phaseNo && S.used[armyKey].id === u.id);
    if (!live) {
      const spent = scope === 'battle' ? u.rgOnce[key] !== undefined : scope === 'turn' ? u.rgOnceT && u.rgOnceT[key] === G.turnNo : (S.used[armyKey] && S.used[armyKey].turn === G.turnNo);
      if (spent) continue;
      if (scope === 'battle' && (G.round || 1) < 2 && !(has(t, 'character') || isMV(t))) continue;
      u.rgOnce[key] = G.phaseNo; u.rgOnceT = u.rgOnceT || {}; u.rgOnceT[key] = G.turnNo;
      if (scope === 'turn-army') S.used[armyKey] = { turn: G.turnNo, ph: G.phaseNo, id: u.id };
      log(`${x.a.name}: ${u.name} uses it this phase${scope === 'battle' ? ' (once per battle)' : ''}.`, u.side);
    }
    eff(x.t[3], x.a.name);
  }
  if (hasFx(u, 'rg-sanctic') && (u.rgSancT !== G.turnNo || u.rgSancPh === G.phaseNo) && (+w.S || 0) + (r.s || 0) <= unitT(t)) { u.rgSancT = G.turnNo; u.rgSancPh = G.phaseNo; r.wound += 1; N('Sanctic Slayers'); }
  /* Doctrina Imperatives */
  const di = rgDoc(u);
  if (di.protector && shooting) { r.skill = (r.skill || 0) - 1; N('Protector Imperative'); if (!w.heavy && u.movedDist <= 3 && !isEngaged(u) && !u.arrived && !u.disembarked) r.hit += 1; }
  if (di.conqueror && !shooting) { r.skill = (r.skill || 0) - 1; N('Conqueror Imperative'); }
  if (di.conqueror && rgDocBl(u)) { r.ap += 1; N('Conqueror Imperative'); }
  const dt = rgDoc(t); if (dt.protector && !shooting && rgDocBl(t)) { r.hit -= 1; N('Protector Imperative'); }
  /* Prioritised Efficiency */
  if (hasFx(u, 'rg-yield')) { const m = rgYield(u.side).mode; if (m === 'hostile' && OBJ.some(o => objIn(t, o))) { r.hit += 1; N('Hostile Acquisition'); } else if (m === 'fortify' && OBJ.some(o => objIn(u, o) && controller(o) === u.side)) { r.hit += 1; N('Fortify Takeover'); } }
  /* the defender's rules */
  const S = (+w.S || 0) + (r.s || 0), T = unitT(t);
  if (hasFx(t, 'rg-yield') && rgYield(t.side).mode === 'fortify' && S > T && !has(t, 'vehicle')) { r.wound -= 1; N('Fortify Takeover'); }
  if (shooting && hasFx(t, 'rg-skitter') && edge(u, t) > 12) { r.hit -= 1; N('Skittering Hordes'); }
  if (shooting && hasFx(t, 'rg-xenos') && S > T) { r.wound -= 1; N('Xenos Resilience'); }
  if (hasFx(t, 'rg-ardnails') && isRiled(t) && S > T) { r.wound -= 1; N("'Ard As Nails"); }
  if (hasFx(t, 'rg-stance') && t.rgStance === G.turnNo && S > T) { r.wound -= 1; N('Honoured Knights'); }
  if (!shooting && hasFx(t, 'rg-blademasters') && u.charged && u.rgBladeT === t.id) { r.wound -= 1; N('Blade Masters'); }
}
/* defence profile: +1 save (Take Cover, Reinforced Resilience), Bio-stimulus FNP */
function rgDefProfile(t, R) {
  if (!rgOn()) return;
  if (t.rgSvPh === G.phaseNo && R.Sv > 2) R.Sv -= 1;
  if (aliveSide(t.side).some(v => v !== t && v.placed && !v.reserve && hasFx(v, 'rg-fnp-aura') && edge(t, v) <= +fxGet(v, 'rg-fnp-aura')[0].t[2] && (v.faction === t.faction))) R.fnp = R.fnp ? Math.min(R.fnp, 6) : 6;
}
/* detection range and Leadership */
function rgDet(b) {
  if (!G || !G.cpMode) return 0;
  let n = 0; for (const x of fxGet(b, 'rg-det')) n = Math.min(n, +x.t[1] || 0);
  if (b.rgDetAdd && b.rgDetAdd.ph === G.phaseNo) n += b.rgDetAdd.add;
  return n;
}
function rgLd(u) {
  if (!G || !G.cpMode || !G.units || !u.placed) return 0;
  let n = 0;
  if (aliveSide(other(u.side)).some(v => v.placed && !v.reserve && v.models + (leaderUp(v) ? 1 : 0) > 0 && fxGet(v, 'rg-ld-aura').some(x => edge(u, v) <= +x.t[1]))) n += 1;
  if (hasFx(u, 'rg-ld-obj') && OBJ.some(o => objIn(u, o))) n -= 1;
  return n;
}
/* ---- Doctrina Imperatives (Adeptus Mechanicus) and Imperative Overload ---- */
function rgDoctrinaRound(side) {
  const S = rgS(); S.doc = S.doc || {};
  const mine = aliveSide(side).filter(u => hasFx(u, 'rg-doctrina') && u.placed !== false);
  if (!mine.length || (S.doc[side] && S.doc[side].round === G.round)) return;
  const foes = rgFoes(side), near = u => foes.some(e => edge(u, e) <= 9) || isEngaged(u);
  const pick = side === 'player' && S.doc.playerPick ? S.doc.playerPick : (G.round >= 2 && mine.filter(near).length * 2 >= mine.length ? 'conqueror' : 'protector');
  let ov = null;
  if (mine.some(u => hasFx(u, 'rg-overload'))) ov = mine.filter(u => u.placed && !u.reserve).sort((a, b) => (near(b) - near(a)) || (rgVal(b) - rgVal(a)))[0] || null;
  S.doc[side] = { round: G.round, pick, ov: ov ? ov.id : null };
  log(`Doctrina Imperatives: ${side === 'player' ? 'your' : "the AI's"} Adeptus Mechanicus units use the ${pick === 'conqueror' ? 'Conqueror' : 'Protector'} Imperative this battle round${ov ? `; Imperative Overload gives ${ov.name} both` : ''}.`, side);
}
function rgDoc(u) {
  const S = G && G.rg && G.rg.doc && G.rg.doc[u.side]; if (!S || S.round !== G.round || !hasFx(u, 'rg-doctrina')) return {};
  const both = S.ov === u.id; return { protector: both || S.pick === 'protector', conqueror: both || S.pick === 'conqueror' };
}
const rgDocBl = u => has(u, 'battleline') || aliveSide(u.side).some(v => v !== u && v.placed && has(v, 'battleline') && hasFx(v, 'rg-doctrina') && edge(u, v) <= 6);
/* ---- Prioritised Efficiency (Leagues of Votann): Yield Points ---- */
function rgYield(side) { const S = G && G.rg ? G.rg : null; const y = S && S.yp && S.yp[side]; return y || { yp: 0, mode: (G && G.units && aliveSide(side).some(u => hasFx(u, 'rg-yield'))) ? 'hostile' : null }; }
function rgYieldGain(side) {
  if (!aliveSide(side).some(u => hasFx(u, 'rg-yield'))) return;
  const S = rgS(); S.yp = S.yp || {}; const y = S.yp[side] = S.yp[side] || { yp: 0, mode: 'hostile' };
  const held = OBJ.filter(o => controller(o) === side), z = zoneOf(side), inZ = o => z && zoneHas(z, o.x, o.y, 0);
  let g = held.some(inZ) ? 1 : 0;
  if (G.round >= 2) { const out = held.filter(o => !inZ(o)).length; g += (out >= 1 ? 1 : 0) + (out >= 2 ? 1 : 0) + (held.length > OBJ.filter(o => controller(o) === other(side)).length ? 1 : 0); }
  y.yp += g; const was = y.mode; y.mode = y.yp >= 7 ? 'fortify' : 'hostile';
  log(`Prioritised Efficiency: ${side === 'player' ? 'you gain' : 'the AI gains'} ${g} Yield Point${g === 1 ? '' : 's'} (${y.yp} total); ${y.mode === 'fortify' ? 'Fortify Takeover' : 'Hostile Acquisition'} until the next Command phase${was !== y.mode ? ' (switched)' : ''}.`, side);
}
function rgPermHas(u, k) { return !!(G && u.rgPerm && u.rgPerm.turn === G.turnNo && u.rgPerm.list.includes(k)); }
/* after one weapon's attacks */
function rgAfterAttack(u, w, t, shooting, st) {
  if (rgOn() && t && (st.hits || 0) > 0) t.rgHit = { ph: G.phaseNo, by: u.id };
  if (rgOn() && t && (st.dmg || 0) > 0) t.rgLostPh = G.phaseNo;
}
const rgWasHit = (u, t) => !!(t && t.alive && t.rgHit && t.rgHit.ph === G.phaseNo && t.rgHit.by === u.id);
/* after a unit has shot at t */
async function rgAfterShot(u, t) {
  if (!rgOn() || !u.alive) return;
  const side = u.side, pid = rgPid(u);
  if (rgWasHit(u, t)) {
    if (hasFx(u, 'rg-suppress') && !t.suppressed) { t.suppressed = { by: u.id, side }; log(`${fxGet(u, 'rg-suppress')[0].a.name}: ${t.name} is suppressed (-1 to Hit) until the start of ${side === 'player' ? 'your' : "the AI's"} next turn.`, side); }
    if (hasFx(u, 'rg-pin')) { t.pinnedUntil = G.turnNo + 1; log(`${fxGet(u, 'rg-pin')[0].a.name}: ${t.name} is pinned (-2" Move and -2 to Charge rolls) until the start of ${side === 'player' ? 'your' : "the AI's"} next turn.`, side); }
    if (hasFx(u, 'rg-shockhit') && !isMV(t) && !t.shocked) rgShock(t, 0, fxGet(u, 'rg-shockhit')[0].a.name, side);
    for (const x of fxGet(u, 'rg-markhit')) rgMark(side, t, [x.t[1]], { src: x.a.name, until: { turn: G.turnNo }, who: v => v.faction === u.faction, txt: x.t[1] === 'ap+1' ? '+1 AP' : '[IGNORES COVER]', untilTxt: 'this turn', whoTxt: u.faction + ' units' });
    if (pid === 'cp-kygharils-protectors' && !has(u, 'character') && !t.suppressed && t.models + (leaderUp(t) ? 1 : 0) > 0 && rgVal(t) >= 6 && await rgStrat(side, 'suppressing-storm', u, `Use Suppressing Storm on ${t.name}? It is suppressed (-1 to Hit) until your next turn.`)) { t.suppressed = { by: u.id, side }; log(`Suppressing Storm: ${t.name} is suppressed (-1 to Hit) until the start of ${side === 'player' ? 'your' : "the AI's"} next turn.`, side); }
    if (pid === 'cp-sudden-dawn-cadre' && has(u, 'infantry') && !(t.pinnedUntil >= G.turnNo + 1) && (t.melee || []).length && rgFoes(side).length && edge(u, t) <= 14 && await rgStrat(side, 'suppressing-fire', u, `Use Suppressing Fire on ${t.name}? It is pinned (-2" Move) until your next Command phase.`)) { t.pinnedUntil = G.turnNo + 1; log(`Suppressing Fire: ${t.name} is pinned (-2" Move) until the start of ${side === 'player' ? 'your' : "the AI's"} next turn.`, side); }
  }
  /* Co-ordinated Eradication: once per battle, the army's best target gets +1 AP from every Sudden Dawn Cadre attack */
  if (hasFx(u, 'rg-erad') && t && t.alive && !rgS().used['erad:' + side] && rgVal(t) >= 8) { rgS().used['erad:' + side] = 1; rgMark(side, t, ['ap+1'], { src: 'Co-ordinated Eradication', until: { battle: true }, who: v => hasFx(v, 'rg-erad'), txt: '+1 AP', untilTxt: 'for the rest of the battle', whoTxt: 'Sudden Dawn Cadre units' }); }
}
/* surge reactions after being shot (Get Stuck In, Opportune Advance, Inevitable Wrath) */
async function rgReactAfterShot(att, t) {
  if (!rgOn() || !t || !t.alive || !t.placed || t.reserve || isEngaged(t) || isAircraft(t) || t.models + (leaderUp(t) ? 1 : 0) <= 0) return;
  const side = t.side, pid = rgPid(t); if (side === G.active || !(t.melee || []).length) return;
  const R = { 'cp-ardmob': ['get-stuck-in', 'D6+1', t2 => rgWasHit(att, t2)], 'cp-bane-slayers-bulwark': ['opportune-advance', 'D6+1', t2 => rgWasHit(att, t2)], 'cp-tristraens-gilded-blades': ['inevitable-wrath', 'D3+1', t2 => /blade champion/i.test(t2.name) && t2.rgLostPh === G.phaseNo] }[pid];
  if (!R || !R[2](t) || t.rgSurgePh === G.phaseNo) return;
  const gap = edge(t, att); if (gap < 3 || gap > 14) return;
  if (!(await rgStrat(side, R[0], t, `${att.name} has shot your ${t.name}. Use ${R[0].replace(/-/g, ' ')}? ${t.name} makes a surge move of up to ${R[1]}" toward the nearest enemy.`))) return;
  t.rgSurgePh = G.phaseNo;
  const roll = R[1] === 'D6+1' ? d6() + 1 : Math.ceil(d6() / 2) + 1, step = Math.min(roll, Math.max(0, gap - 2.4));
  const dx = att.x - t.x, dy = att.y - t.y, dd = Math.hypot(dx, dy) || 1, nx = t.x + dx / dd * step, ny = t.y + dy / dd * step;
  if (step >= 0.5 && (typeof posOk !== 'function' || posOk(t, nx, ny, false))) { t.x = nx; t.y = ny; log(`${SNAME[R[0]] || R[0]}: ${t.name} surges ${step.toFixed(1)}" toward ${att.name} (rolled ${roll}).`, side); }
}
/* the end of a charge move */
async function rgCharge(u, t) {
  if (!rgOn() || !u.alive) return;
  const side = u.side, pid = rgPid(u), eng = engagedWith(u).filter(e => e.alive && !e.shocked);
  for (const e of engagedWith(u)) if (hasFx(e, 'rg-stance')) { e.rgStance = G.turnNo; log(`Honoured Knights: ${e.name} enters a defence stance (-1 to Wound from attacks with Strength above its Toughness) this turn.`, e.side); }
  for (const e of engagedWith(u)) if (hasFx(e, 'rg-blademasters')) { u.rgBladeT = e.id; log(`Blade Masters: ${u.name}'s melee attacks against ${e.name} have -1 to Wound this turn.`, e.side); }
  if (!eng.length) return;
  const tg = eng.sort((a, b) => rgVal(b) - rgVal(a))[0];
  if (hasFx(u, 'rg-chargeshock')) rgShock(tg, -1, fxGet(u, 'rg-chargeshock')[0].a.name, side);
  if (hasFx(u, 'rg-warpshock') && u.arrived) rgShock(tg, 0, 'Strike from the Warp', side);
  if (hasFx(u, 'rg-doom')) { const n = Array.from({ length: Math.max(1, u.models) }, () => d6()).filter(r => r >= 4).length; if (n) { log(`Prophesied Doom: ${tg.name} suffers ${plural(n, 'mortal wound')}.`, side); applyMortal(tg, n); } }
  if (pid === 'cp-assault-force' && tg.alive && !tg.shocked && await rgStrat(side, 'terrifying-charge', u, `${u.name} ended a charge. Use Terrifying Charge? ${tg.name} takes a Battle-shock test with -1.`)) rgShock(tg, -1, 'Terrifying Charge', side);
}
/* fall back: Bane of the Craven / Savage Frenzy / Show No Mercy / Daemonic Frenzy force Desperate Escape */
function rgBaneStrat(u) {
  if (!rgOn() || isMV(u)) return null;
  for (const e of engagedWith(u)) { const pid = rgPid(e), slug = pid === 'cp-sanguinary-spearhead' ? 'show-no-mercy' : pid === 'cp-zarkans-daemonkin' ? 'daemonic-frenzy' : null; if (slug && rgStratSync(e.side, slug, e)) return SNAME[slug] || slug; }
  return null;
}
function rgAiDesperate(u) {     /* the AI's unit u is about to fall back; returns true if it must take Desperate Escape tests */
  if (!rgOn() || isMV(u)) return false;
  const foes = engagedWith(u); let why = null;
  const bane = foes.find(e => hasFx(e, 'bane-cowards')); if (bane) why = fxGet(bane, 'bane-cowards')[0].a.name;
  if (!why) for (const e of foes) { const pid = rgPid(e), slug = pid === 'cp-sanguinary-spearhead' ? 'show-no-mercy' : pid === 'cp-zarkans-daemonkin' ? 'daemonic-frenzy' : null; if (slug && e.side === 'player' && G.cp.player >= 2) { const s = detFindFor('player', slug); if (s && canStrat('player', s.slug, s.cost, e) && DET_SIM.includes(s.slug)) { SNAME[s.slug] = s.name; if (useStrat('player', s.slug, s.cost, e)) { why = s.name; break; } } } }
  if (!why && !u.shocked) return false;
  let fails = 0; const n = totalModels(u); for (let i = 0; i < n; i++) if (d6() - (why && u.shocked ? 1 : 0) <= 2) fails++;
  const mw = fails * (isMV(u) && !leaderUp(u) ? 3 : 1);
  log(`${why ? why + ': ' : ''}${u.name} makes a Desperate Escape: ${plural(n, 'Hazard roll')}, ${plural(fails, 'failure')}, so ${plural(mw, 'mortal wound')}.`, u.side);
  if (mw) applyMortal(u, mw);
  if (u.alive && !u.shocked) { const sr = shockRoll(u); if (sr.r < ldOf(u)) { u.shocked = true; log(`Desperate Escape: ${u.name} fails its Battle-shock roll and is battle-shocked.`, u.side); } }
  return true;
}
/* ---- stratagems through the GS framework (player card + AI use) and reactions ---- */
const rgFightObj = (u, ph) => cpEng(u, ph) && OBJ.some(o => Math.hypot(u.x - o.x, u.y - o.y) - u.r <= (o.R || OBJ_R) + 6 && controller(o) !== u.side);
const rgPerm = (list, txt) => ({ ph: 'move', mods: [], set: u => { u.rgPerm = { turn: G.turnNo, list }; }, txt });
const rgMarkStrat = (src, effs, txt, until, ranged, whoF) => u => { const t = rgBestTarget(u.side, 36); if (t) rgMark(u.side, t, effs, { src, until: until(), who: whoF, ranged, txt, whoTxt: 'units' }); };
Object.assign(GS, {
  'bring-it-down': { ph: 'fight', who: u => cpPat(u) === 'cp-askars-wolfpack', mods: ['mod anti-mv4 melee'], txt: 'melee weapons have [ANTI-MONSTER 4+] and [ANTI-VEHICLE 4+] this phase.', cpAi: (u, ph) => cpEng(u, ph) && engagedWith(u).some(isMV) },
  'relentless-aggression': { ph: 'fight', who: u => cpPat(u) === 'cp-assault-force', mods: [], set: u => { u.dg.devout = true; }, txt: 'can consolidate up to 6" this phase.', cpAi: rgFightObj },
  'gilded-spear': { ph: 'fight', who: u => cpPat(u) === 'cp-tristraens-gilded-blades', mods: [], set: u => { u.dg.devout = true; }, txt: 'can consolidate up to D3+3" (6" here) this phase.', cpAi: rgFightObj },
  'exigent-assignments': { ph: 'fight', who: u => cpPat(u) === 'cp-crowes-sanctifiers', mods: [], set: u => { u.dg.devout = true; }, txt: 'can consolidate up to D3+3" (6" here) this phase.', cpAi: rgFightObj },
  'embroiling-energies': { ph: 'shoot', who: u => cpPat(u) === 'cp-prism-of-zadophon' && /rubric/i.test(u.name), mods: ['mod hit+1 ranged wn:malefic'], set: u => { u.dg.cq = true; }, txt: 'its malefic curse weapon has +1 to Hit and [CLOSE-QUARTERS] this phase.', cpAi: (u, ph) => cpShootNow(u, ph) && u.ranged.some(w => /malefic/i.test(w.name)) },
  'focused-strikes': { ph: 'shoot', who: u => cpPat(u) === 'cp-kygharils-protectors', mods: [], set: rgMarkStrat('Focused Strikes', ['rr-wound-1s'], 're-roll Wound rolls of 1 (ranged)', () => ({ ph: G.phaseNo }), true), txt: 'marks the best enemy target: your ranged attacks against it re-roll Wound rolls of 1 this phase.', cpAi: (u, ph) => ph === 'shooting' && G.round >= 2 && cpShootNow(u, ph) },
  'focus-attacks': { ph: 'command', who: u => cpPat(u) === 'cp-drayden-s-lance' && has(u, 'officer'), mods: [], set: rgMarkStrat('Focus Attacks', ['lethal', 'ignore-cover'], '[LETHAL HITS] (and [IGNORES COVER] for ranged attacks)', () => ({ turn: G.turnNo + 1 }), false, u => rgPid(u) === 'cp-drayden-s-lance'), txt: "marks the best enemy target: Drayden's Lance attacks against it have Lethal Hits until your next turn.", cpAi: (u, ph) => ph === 'command' && G.round >= 1 },
  'fervent-devotion': Object.assign(rgPerm(['shoot-adv', 'charge-adv'], 'can Advance and still shoot and charge this turn.'), { who: u => cpPat(u) === 'cp-sanctuary-guardians' }),
  'aggression-protocols': Object.assign(rgPerm(['shoot-adv', 'charge-adv', 'shoot-fb', 'charge-fb'], 'can Advance or Fall Back and still shoot and charge this turn.'), { who: u => cpPat(u) === 'cp-amonhotekhs-guard' && !has(u, 'vehicle') }),
  'guerrilla-warriors': Object.assign(rgPerm(['shoot-adv', 'charge-adv', 'shoot-fb', 'charge-fb'], 'can Advance or Fall Back and still shoot and charge this turn.'), { who: u => cpPat(u) === 'cp-claw-of-ascension' }),
  'fading-fusillade': Object.assign(rgPerm(['shoot-fb'], 'can Fall Back and still shoot this turn.'), { who: u => cpPat(u) === 'cp-kygharils-protectors' && isEngaged(u) }),
  'angelic-terror': { ph: 'command', who: u => cpPat(u) === 'cp-sanguinary-spearhead' && /sanguinary guard/i.test(u.name) && rgFoes(u.side).some(e => !e.shocked && edge(u, e) <= 3), mods: [], set: u => { const e = rgFoes(u.side).filter(e => !e.shocked && edge(u, e) <= 3).sort((a, b) => rgVal(b) - rgVal(a))[0]; if (e) rgShock(e, -1, 'Angelic Terror', u.side); }, txt: 'makes an enemy unit within 3" take a Battle-shock test with -1.', cpAi: (u, ph) => ph === 'command' },
  'brute-speed': { ph: 'move', who: u => cpPat(u) === 'cp-the-vardenghast-swarm', mods: [], set: u => { u.rgAdv6 = G.turnNo; }, txt: 'its Advance roll counts as a 6 this turn.' }
});
/* Combat Patrol AI: worth a CP to Advance/Fall Back and keep shooting? Only for units that will move anyway and have guns */
const rgAiPerm = (u, ph) => ph === 'movement' && G.round >= 2 && usableRanged(u).length > 0 && (isEngaged(u) || rgFoes(u.side).every(e => edge(u, e) > 14));
GS['fervent-devotion'].cpAi = rgAiPerm; GS['aggression-protocols'].cpAi = rgAiPerm; GS['guerrilla-warriors'].cpAi = rgAiPerm; GS['fading-fusillade'].cpAi = (u, ph) => ph === 'movement' && isEngaged(u) && usableRanged(u).length > 0;
const rgSv = t => { t.dg = t.dg || {}; t.rgSvPh = G.phaseNo; };
Object.assign(CP_REACT, {
  'take-cover': { ph: 'both', who: cpDef('cp-sanctuary-guardians', t => !has(t, 'vehicle') && !has(t, 'character')), txt: 'It has +1 to its saving throws until the end of the phase.', apply: rgSv },
  'reinforced-resilience': { ph: 'shoot', who: cpDef('cp-amonhotekhs-guard', t => true), txt: 'It has +1 to its saving throws until the end of the phase.', apply: rgSv }
});
const RG_SIM = ['bring-it-down', 'relentless-aggression', 'gilded-spear', 'exigent-assignments', 'embroiling-energies', 'focused-strikes', 'focus-attacks', 'fervent-devotion', 'aggression-protocols', 'guerrilla-warriors', 'fading-fusillade', 'brute-speed',
  'take-cover', 'reinforced-resilience', 'terrifying-charge', 'angelic-terror', 'show-no-mercy', 'daemonic-frenzy', 'bestial-dominance', 'suppressing-storm', 'suppressing-fire', 'get-stuck-in', 'opportune-advance', 'inevitable-wrath', 'skulking-hunters'];
for (const k of RG_SIM) if (!DET_SIM.includes(k)) DET_SIM.push(k);
for (const k of ['angelic-terror', 'bring-it-down', 'relentless-aggression', 'gilded-spear', 'exigent-assignments', 'embroiling-energies', 'focused-strikes', 'focus-attacks', 'fervent-devotion', 'aggression-protocols', 'guerrilla-warriors', 'fading-fusillade', 'brute-speed']) {
  const c = GS[k];
  DET_UNIT[k] = {
    dg: true, flag: 'gs_' + k,
    ctx: c.ph === 'fight' ? ((m, fs) => !!fs) : c.ph === 'shoot' ? ((m) => !!m && G.phase === 'shooting') : c.ph === 'move' ? ((m) => !!m && G.phase === 'movement') : ((m) => !!m && G.phase === 'command'),
    advice: c.ph === 'fight' ? 'Pick one of your units to fight first.' : c.ph === 'shoot' ? 'Select a unit that can shoot, in your Shooting phase.' : c.ph === 'move' ? 'Select one of your units in your Movement phase, before it moves.' : 'Select one of your units in your Command phase.',
    pred: (u, fs) => !!c.who(u) && (c.ph === 'move' || c.ph === 'command' ? true : fs ? !u.fought : (c.ph === 'fight' ? false : canShoot(u))),
    apply: u => { u.dg = u.dg || {}; if (c.set) c.set(u); const m = c.mods || []; u.dg.mods = (u.dg.mods || []).concat(m.map(fx => ({ fx, name: k.replace(/-/g, ' ').replace(/\b\w/g, x => x.toUpperCase()) }))); },
    log: u => `${u.name}: ${c.txt}`
  };
}
