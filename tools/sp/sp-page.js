/* Battle Drill self-play driver. Injected into the app page (see run.js).
   Plays a Combat Patrol game AI vs AI: at the start of each turn the side labels are swapped so the acting side is always 'ai';
   the other side's prompts are answered "no" (or with the AI's reaction logic when SP.defReact is set).
   SP.play(pid, aid, roleP, opts) -> { p: vpOfPid, a: vpOfAid, winner: 'p'|'a'|'draw', rounds, err } */
(function () {
  const SP = window.SP = { seed: 1, maxMs: 120000 };
  const rng = s => { s >>>= 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  let flipped = false;
  function swap() { G.hot = { flip: false, names: ['A', 'B'] }; try { hotSwapState(); } finally { G.hot = null; } flipped = !flipped; }
  SP.swap = swap;
  const origBegin = beginTurn;
  beginTurn = function () { if (SP.live && SP.first === null && G.first) SP.first = (G.first === 'player') !== flipped ? 'p' : 'a'; try { mSnap(); } catch (e) { } if (SP.live && G.active === 'player') swap(); return origBegin.apply(this, arguments); };
  function answerPrompt(P) {
    if (P.kind === 'choice') { const o = (P.options || []).find(x => x.primary) || (P.options || [])[0]; return P.resolve(o ? o.value : null); }
    if (P.kind === 'yesno') return P.resolve(SP.defReact && P.strat && !(typeof REACT_MV !== 'undefined' && REACT_MV[P.strat]) && G.cp.player >= 2 ? 'yes' : 'no');   /* defReact: the defender uses its reactions while it has 2+ CP */
    if (P.kind === 'ingress' && SP.ingress && SP.ingress[armOf('player')]) {   /* Rapid Ingress for the reacting side (the AI's own choice is never asked in self-play): the most expensive unit that may arrive */
      try { sideAsAI(() => { const r = reserves('ai').filter(u => canArriveNow(u) && !u.arrivedThisTurn).sort((x, y) => unitPts(y) - unitPts(x)); if (r.length && G.cp.ai >= 1 && useStrat('ai', 'ingress', 1, r[0])) { if (aiArrive(r[0])) log(`Rapid Ingress: ${r[0].name} arrives.`, 'ai'); } }); } catch (e) { SP.err = SP.err || ('ingress: ' + (e && e.stack || e)); }
      return P.resolve('skip');
    }
    if (P.kind === 'pickunit' || P.kind === 'pickspot') return P.resolve(null);
    return P.resolve('skip');
  }
  function playerFightPick() {
    const pool = fightPool('player'); let best = null;
    for (const u of pool) { const ts = engagedWith(u); const cand = ts.length ? ts : aliveSide('ai').filter(e => edge(u, e) <= 5); for (const t of cand) { const v = expDmg(u, u.melee, t, false, false); if (!best || v > best.v) best = { u, t, v }; } }
    return best || { u: pool[0], t: null };
  }
  function sideAsAI(fn) { swap(); try { return fn(); } finally { swap(); } }
  function aiFormations() {   /* the same reserve and transport choices confirmFormations makes for the AI */
    const aiRes0 = inArmy('ai').filter(u => dstrike(u) && !forcedReserve(u)).filter((u, i, arr) => arr.slice(0, i + 1).reduce((a, x) => a + unitPts(x), 0) + inArmy('ai').filter(x => forcedReserve(x)).reduce((a, x) => a + unitPts(x), 0) <= reservePtsCap('ai')).slice(0, G.cpMode ? Math.max(0, maxReserves('ai') - inArmy('ai').filter(x => x.reserve).length) : 99);
    aiRes0.forEach(u => u.reserve = true); aiLoadTransports();
  }
  function aiScouts() {
    for (const u of scoutUnits('ai')) { const o = (typeof aiCentreGoal === 'function' && aiCentreGoal(u)) ? { x: BW / 2, y: BH / 2, R: 1.2 } : OBJ.filter(o => controller(o) !== 'ai').sort((a, b) => Math.hypot(u.x - a.x, u.y - a.y) - Math.hypot(u.x - b.x, u.y - b.y))[0] || OBJ[0]; moveToward(u, o.x, o.y, u.scouts, (o.R || OBJ_R) + u.r - 1, false, (x, y) => !nearEnemy(u, x, y, 8), { free: true }); u.scouted = true; }
  }
  let busyStep = false;
  async function tick() {
    if (!G || G.stage === 'over' || busyStep) return;
    if (G.prompt && G.prompt.resolve) { answerPrompt(G.prompt); return; }
    if (G.stage === 'pre') {
      if (G.rolling) return; busyStep = true;
      try {
        const s = G.step;
        if (s === 'mission') nextStep();
        else if (s === 'roles') { if (!G.roll) await rollOffRoles(); else if (!G.roles) chooseRole(SP.roleP || (GR() < .5 ? 'attacker' : 'defender')); else nextStep(); }
        else if (s === 'secondaries') { G.sec.player.mode = 'tactical'; await confirmSecondaries(); }   /* full games: both sides play Tactical secondaries, as the AI does */
        else if (s === 'formations') { if (!G._spForm) { G._spForm = 1; sideAsAI(aiFormations); if (dgFaction('player') && !G.plagueChosen) { if (typeof dgAiSetup === 'function') sideAsAI(dgAiSetup); else G.plague.player = PLAGUES[0][0]; G.plagueChosen = true; }   /* the second Death Guard side makes the same formation choices as the AI (Plague, Verminous Haze); older builds: first Plague */ } await confirmFormations(); }
        else if (s === 'deploy' && SP.resv && !G._spResv) { G._spResv = 1; for (const u of G.units) if (u.reserve && !u.placed && SP.resv[armOf(u.side)] === 'table' && !forcedReserve(u)) u.reserve = false; }
        else if (s === 'deploy') { if (G.deployTurn === 'player' && !G.busy) { const n = toDeploy('player').length; if (n) { sideAsAI(() => aiPlace(toDeploy('ai')[0])); G.deployTurn = 'ai'; continueDeploy(); } } }
        else if (s === 'first') { if (!G.roll) await rollFirstTurn(); else if (!G.first) chooseFirst(GR() < .5 ? 'player' : 'ai'); else nextStep(); }
        else if (s === 'scouts') { if (G.scoutPhase && G.scoutDone) { sideAsAI(aiScouts); const r = G.scoutDone; G.scoutDone = null; G.scoutPhase = false; r(); } else if (!G.scoutPhase && !G._spScoutGo) { G._spScoutGo = 1; nextStep(); } }
      } catch (e) { SP.err = SP.err || ('pre ' + G.step + ': ' + (e && e.stack || e)); }
      finally { busyStep = false; }
      return;
    }
    if (G.stage === 'battle' && G.phase === 'fight' && G.fight && G.fight.awaiting && G.fight.turn === 'player') {
      const pk = playerFightPick(); if (pk.u) { G.fight.awaiting = false; if (SP.defReact) try { sideAsAI(() => dgAiStrats(pk.u, 'fight')); } catch (e) { } playerFight(pk.u, pk.t); }   /* defReact: the defender uses its Fight-phase Stratagems as the AI would */ else { G.fight.awaiting = false; G.fight.turn = 'ai'; advanceFight(); }
    }
  }
  /* ---- optional per-game metrics (opts.metrics): damage, kills, survival, VP split, objective control, CP and Stratagems, rule mentions ----
     Armies are 'p' (the first army passed to SP.play) and 'a'; side labels flip every turn, so everything is keyed by army. */
  const armOf = side => (side === 'player') !== flipped ? 'p' : 'a';
  const hp = u => !u || !u.alive ? 0 : (u.models > 0 ? (u.models - 1) * (+u.W || 1) + Math.max(0, +u.cur || 0) : 0) + leadersOf(u).filter(l => l.alive).reduce((a, l) => a + Math.max(0, +l.cur || 0), 0);
  const urec = u => { const M = SP.M; if (!M || !u || u._k === undefined) return null; return M.u[u._k]; };
  const origAttack = attack;
  attack = async function (u, w, t) {
    if (!SP.M) return origAttack.apply(this, arguments);
    const h0 = hp(t), a0 = t && t.alive;
    const r = await origAttack.apply(this, arguments);
    const d = Math.max(0, h0 - hp(t)), ru = urec(u), rt = urec(t);
    if (ru) { ru.dmg += d; ru.att++; if (a0 && !t.alive) ru.kills++; } if (rt) rt.hit += d;
    return r;
  };
  /* experiment (opts.fixResv): clear u.reserve when a unit arrives from Reserves, as if the app's arrival code did it */
  const origAiArrive = aiArrive;
  aiArrive = function (u) { const r = origAiArrive.apply(this, arguments); if (r && SP.fixResv && u && u.placed) u.reserve = false; return r; };
  const origUseStrat = useStrat;
  useStrat = function (side, key) {
    const c0 = G && G.cp ? G.cp[side] : 0, r = origUseStrat.apply(this, arguments);
    if (r && SP.M) { const arm = armOf(side); SP.M.cp[arm] += Math.max(0, c0 - G.cp[side]); SP.M.strat[arm][key] = (SP.M.strat[arm][key] || 0) + 1; }
    return r;
  };
  function mSnap() {   /* start of each turn: objective control, VP, unit deaths */
    const M = SP.M; if (!M || G.stage !== 'battle') return;
    for (const o of OBJ) { const c = controller(o); if (c === 'player' || c === 'ai') M.obj[armOf(c)]++; }
    for (const u of G.units) { const r = urec(u); if (r && r.res === undefined) r.res = !!u.reserve; }   /* started the battle in Reserves (Deep Strike etc.) */
    /* deployment: at the first snapshot (start of the first turn, before anyone moves) the distance from each deployed unit to its own home objective and to the nearest enemy unit */
    try { for (const u of alive()) { const r = urec(u); if (!r || r.dep || u.reserve) continue; const home = OBJ.find(o => o.name === (u.side === 'player' ? 'Your home' : 'AI home')), en = alive().filter(e => e.side !== u.side && !e.reserve);
      r.dep = { home: home ? +Math.hypot(u.x - home.x, u.y - home.y).toFixed(1) : null, enemy: en.length ? +Math.min(...en.map(e => Math.hypot(u.x - e.x, u.y - e.y))).toFixed(1) : null }; } } catch (e) { }
    /* per unit: snapshots spent on an objective, split into its own home, the enemy home and the others (mid) */
    try { for (const u of alive()) { const r = urec(u); if (!r || !u.placed || u.embarkedIn) continue; const o = OBJ.find(o => objIn(u, o)); if (!o) continue; const mine = u.side === 'player' ? 'Your home' : 'AI home', theirs = u.side === 'player' ? 'AI home' : 'Your home'; const k = o.name === mine ? 'home' : o.name === theirs ? 'enemy' : 'mid'; r.obj = r.obj || { home: 0, mid: 0, enemy: 0 }; r.obj[k]++; } } catch (e) { }
    const vp = { p: 0, a: 0 }; for (const s of ['player', 'ai']) vp[armOf(s)] = vpTotal(s);
    M.vp.push([G.round, vp.p, vp.a]);
    mDeaths();
  }
  function mDeaths() { const M = SP.M; if (!M || G.stage !== 'battle') return; for (const u of G.units) { const r = urec(u); if (!r || u.alive || r.died != null) continue; r.died = G.round; if (M.firstCas[r.arm] == null) M.firstCas[r.arm] = G.round; } }
  const origSetPhase = setPhase;
  setPhase = function () { try { mDeaths(); } catch (e) { } return origSetPhase.apply(this, arguments); };
  SP.mSnap = mSnap;
  function mStart() {
    const M = SP.M = { u: {}, cp: { p: 0, a: 0 }, strat: { p: {}, a: {} }, obj: { p: 0, a: 0 }, vp: [], firstCas: {}, meta: {} };
    G.units.forEach((u, k) => { u._k = k; M.u[k] = { arm: u.side === 'player' ? 'p' : 'a', name: u.name, ig: u.ig || null, pts: +u.pts || 0, dmg: 0, hit: 0, att: 0, kills: 0, died: null }; });
    M.meta = { map: G.map && G.map.key, pri: { p: G.pri && G.pri.player, a: G.pri && G.pri.ai }, fd: { p: G.fd && G.fd.player, a: G.fd && G.fd.ai } };
  }
  function mEnd() {
    const M = SP.M; if (!M) return null; mSnap();
    for (const u of G.units) { const r = urec(u); if (!r) continue; r.alive = !!u.alive && !!u.placed;   /* the app keeps u.reserve set after a unit arrives from Reserves, so placed is the on-table test */ r.end = hp(u); if (!u.alive && r.died == null) r.died = G.round; }
    const by = arm => G.units.filter(u => urec(u) && urec(u).arm === arm);
    const out = { units: Object.values(M.u), cp: M.cp, cpLeft: {}, strat: M.strat, obj: M.obj, vp: M.vp, firstCas: M.firstCas, meta: M.meta, vpSplit: {}, tabled: {}, mentions: {} };
    for (const s of ['player', 'ai']) { const arm = armOf(s); out.cpLeft[arm] = G.cp[s]; out.vpSplit[arm] = { pri: G.vp[s].pri, sec: G.vp[s].sec }; }
    for (const arm of ['p', 'a']) out.tabled[arm] = by(arm).every(u => !u.alive);
    /* which named rules show up in the game log at all (a rough "did this ever trigger" check) */
    const txt = (G.log || []).map(x => String(x.html || x.t || '')).join('\n').replace(/<[^>]+>/g, '').toLowerCase();
    for (const arm of ['p', 'a']) {
      const b = arm === 'p' ? SP.M.pb : SP.M.ab, names = new Set();
      const d = b && b.detachment; if (d) { if (d.rule) names.add('Rule: ' + d.rule); for (const x of d.strats || []) names.add('Strat: ' + x.name); }
      for (const u of b ? b.units : []) for (const a of [...(u.abilities || []), ...((u.leader && u.leader.abilities) || [])]) { const m = /^Enhancement:\s*(.+)$/i.exec(a.name || ''); if (m) names.add('Enh: ' + m[1]); else if (a.name && !/^(leader|warlord|deep strike|scouts|infiltrators|deadly demise.*|feel no pain.*|stealth|lone operative|firing deck.*|fights first|wargear:.*|invulnerable save.*|damaged:.*)$/i.test(a.name)) names.add('Ability: ' + a.name); }
      const unitNames = G.units.map(u => String(u.name || '').toLowerCase());
      const m = {}; for (const n of names) { const k = n.replace(/^\w+:\s*/, '').replace(/\s*\(aura\)\s*$/i, '').toLowerCase(); if (k.length <= 3 || unitNames.some(x => x.includes(k))) continue; m[n] = txt.split(k).length - 1; } out.mentions[arm] = m;   /* names that are part of a unit's name can't be told apart, so they are skipped */
    }
    SP.M = null; return out;
  }
  SP.play = function (pid, aid, roleP, opts) {
    opts = opts || {};
    return new Promise(res => {
      const seed = (opts.seed !== undefined ? opts.seed : SP.seed) >>> 0;
      GR = rng(seed); Math.random = rng(seed ^ 0x9E3779B9);
      diceMode = 'off'; MODELS.manualClose = false;
      flipped = false; SP.err = null; SP.first = null; SP.roleP = roleP || null; SP.live = true; SP.defReact = !!opts.defReact; SP.resv = opts.resv || null; SP.fixResv = !!opts.fixResv; SP.ingress = opts.ingress || null;   /* experiments: resv = { p|a: 'table' } deploys that army's Deep Strikers on the table; ingress = { p|a: true } makes that army use Rapid Ingress whenever it can */
      window.onerror = (m, s, l, c, e) => { SP.err = SP.err || String(e && e.stack || m); };
      window.onunhandledrejection = ev => { SP.err = SP.err || ('async: ' + String(ev.reason && ev.reason.stack || ev.reason)); };
      const pb = typeof pid === 'object' ? pid : CP_BUILDS.find(b => b.id === pid), ab = typeof aid === 'object' ? aid : CP_BUILDS.find(b => b.id === aid);
      NEXT_B = { p: pb, a: ab }; NEXT_CP = opts.full ? null : {}; NEXT_FD = opts.fd || null;   /* opts.full: a full-rules game (Incursion / Strike Force) between saved-army objects; opts.fd = { player, ai } Force Dispositions */
      try { if (opts.setup) opts.setup(); newGame(); } catch (e) { SP.err = 'newGame: ' + (e && e.stack || e); } finally { NEXT_B = null; NEXT_CP = null; }
      if (opts.after) try { opts.after(); } catch (e) { }
      /* defReact: the side that is not taking its turn reacts with the AI's judgement (Death Guard reactions in the app read G.autoDef;
         other factions' reaction prompts are answered by answerPrompt) and uses its start-of-Fight Stratagems as the AI would */
      if (G && SP.defReact) { G.autoDef = true; G.autoDefFight = elig => sideAsAI(() => { for (const u of aliveSide('ai')) if (elig.has(u.id)) dgAiStrats(u, 'fightstart'); }); }
      SP.M = null; if (opts.metrics && G && G.units) { mStart(); SP.M.pb = pb; SP.M.ab = ab; }
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (G.stage === 'over' || Date.now() - t0 > (opts.maxMs || SP.maxMs) || (SP.err && /pre /.test(SP.err))) {
          clearInterval(iv); SP.live = false;
          const vp = s => vpTotal(s), mine = flipped ? 'ai' : 'player', theirs = flipped ? 'player' : 'ai';
          const p = vp(mine), a = vp(theirs), done = G.stage === 'over';
          let met = null; try { met = mEnd(); } catch (e) { met = { err: String(e) }; }
          res({ p, a, winner: !done ? 'timeout' : p > a ? 'p' : a > p ? 'a' : 'draw', rounds: G.round, err: SP.err || (!done ? `stuck at ${G.stage}/${G.step}/${G.phase}/${G.active} prompt=${G.prompt ? (G.prompt.kind || '?') + ':' + String(G.prompt.text || G.prompt.title || '').slice(0, 80) : '-'} busy=${G.busy}` : null), ms: Date.now() - t0, first: SP.first || null, m: met });
          return;
        }
        tick();
      }, 1);
    });
  };
})();
