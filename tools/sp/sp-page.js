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
  beginTurn = function () { if (SP.live && G.active === 'player') swap(); return origBegin.apply(this, arguments); };
  function answerPrompt(P) {
    if (P.kind === 'choice') { const o = (P.options || []).find(x => x.primary) || (P.options || [])[0]; return P.resolve(o ? o.value : null); }
    if (P.kind === 'yesno') return P.resolve(SP.defReact && P.strat && !(typeof REACT_MV !== 'undefined' && REACT_MV[P.strat]) && G.cp.player >= 2 ? 'yes' : 'no');   /* defReact: the defender uses its reactions while it has 2+ CP */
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
        else if (s === 'secondaries') nextStep();
        else if (s === 'formations') { if (!G._spForm) { G._spForm = 1; sideAsAI(aiFormations); if (dgFaction('player') && !G.plagueChosen) { G.plague.player = PLAGUES[0][0]; G.plagueChosen = true; } } await confirmFormations(); }
        else if (s === 'deploy') { if (G.deployTurn === 'player' && !G.busy) { const n = toDeploy('player').length; if (n) { sideAsAI(() => aiPlace(toDeploy('ai')[0])); G.deployTurn = 'ai'; continueDeploy(); } } }
        else if (s === 'first') { if (!G.roll) await rollFirstTurn(); else if (!G.first) chooseFirst(GR() < .5 ? 'player' : 'ai'); else nextStep(); }
        else if (s === 'scouts') { if (G.scoutPhase && G.scoutDone) { sideAsAI(aiScouts); const r = G.scoutDone; G.scoutDone = null; G.scoutPhase = false; r(); } else if (!G.scoutPhase && !G._spScoutGo) { G._spScoutGo = 1; nextStep(); } }
      } catch (e) { SP.err = SP.err || ('pre ' + G.step + ': ' + (e && e.stack || e)); }
      finally { busyStep = false; }
      return;
    }
    if (G.stage === 'battle' && G.phase === 'fight' && G.fight && G.fight.awaiting && G.fight.turn === 'player') {
      const pk = playerFightPick(); if (pk.u) { G.fight.awaiting = false; playerFight(pk.u, pk.t); } else { G.fight.awaiting = false; G.fight.turn = 'ai'; advanceFight(); }
    }
  }
  SP.play = function (pid, aid, roleP, opts) {
    opts = opts || {};
    return new Promise(res => {
      const seed = (opts.seed !== undefined ? opts.seed : SP.seed) >>> 0;
      GR = rng(seed); Math.random = rng(seed ^ 0x9E3779B9);
      diceMode = 'off'; MODELS.manualClose = false;
      flipped = false; SP.err = null; SP.roleP = roleP || null; SP.live = true; SP.defReact = !!opts.defReact;
      window.onerror = (m, s, l, c, e) => { SP.err = SP.err || String(e && e.stack || m); };
      const pb = CP_BUILDS.find(b => b.id === pid), ab = CP_BUILDS.find(b => b.id === aid);
      NEXT_B = { p: pb, a: ab }; NEXT_CP = {}; NEXT_FD = null;
      try { if (opts.setup) opts.setup(); newGame(); } catch (e) { SP.err = 'newGame: ' + (e && e.stack || e); } finally { NEXT_B = null; NEXT_CP = null; }
      if (opts.after) try { opts.after(); } catch (e) { }
      const t0 = Date.now();
      const iv = setInterval(() => {
        if (G.stage === 'over' || Date.now() - t0 > (opts.maxMs || SP.maxMs) || (SP.err && /pre /.test(SP.err))) {
          clearInterval(iv); SP.live = false;
          const vp = s => vpTotal(s), mine = flipped ? 'ai' : 'player', theirs = flipped ? 'player' : 'ai';
          const p = vp(mine), a = vp(theirs), done = G.stage === 'over';
          res({ p, a, winner: !done ? 'timeout' : p > a ? 'p' : a > p ? 'a' : 'draw', rounds: G.round, err: SP.err, ms: Date.now() - t0 });
          return;
        }
        tick();
      }, 1);
    });
  };
})();
