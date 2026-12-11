#!/usr/bin/env node
/* Fire Overwatch may only shoot the enemy unit that triggered it (moved, advanced, fell back, arrived from reserves or disembarked).
   Reported bug: the AI's Doomsday Ark fired Overwatch at Plague Marines that had not moved when Deathshroud Terminators deep struck.
   Usage: node tools/tests/overwatch-target.js --lib lib.json --dets dets.json [--app index.html]
   Builds a Death Guard vs Necrons game, puts two Death Guard units in front of an AI shooter (one Remained Stationary, one arrived),
   and checks the AI, the player's target lists and doOverwatch itself all pick only the unit that moved or arrived. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: false });
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  const r = await page.evaluate(async () => {
    const res = [], ok = (name, cond, info) => res.push([name, !!cond, info || '']);
    const b1 = IG.build(IG.random(5, { faction: 'Death Guard' }), 'x').b, b2 = IG.build(IG.random(5, { faction: 'Necrons' }), 'y').b;
    NEXT_B = { p: b1, a: b2 }; NEXT_CP = null; newGame(); NEXT_B = null;
    Object.assign(G, { stage: 'battle', phase: 'movement', active: 'player', turnNo: 3, round: 2, phaseNo: 9 });
    G.cp.ai = 5; G.cp.player = 5;
    G.units.forEach(x => { x.placed = true; x.reserve = false; x.x = -200; x.y = -200; x.alive = false; });
    const add = (nm, side) => { const l = LIB.find(x => x.name === nm && !x.legends); const u = G.mkUnit(side, unitFromLib(l)); Object.assign(u, { alive: true, placed: true, reserve: false, faction: l.faction }); resetFlags(u); G.units.push(u); return u; };
    const ark = add('Doomsday Ark', 'ai'); ark.x = 30; ark.y = 22;
    const pm = add('Plague Marines', 'player'); pm.x = 30; pm.y = 34;
    const ds = add('Deathshroud Terminators', 'player'); ds.x = 42; ds.y = 30;
    G.terrain = []; if (typeof TERR !== 'undefined' && Array.isArray(TERR)) TERR.length = 0;
    const shots = []; const D0 = window.doOverwatch; window.doOverwatch = async (u, t) => { shots.push(t.name); };
    const R0 = Math.random; Math.random = () => 0.01;
    const run = async () => { shots.length = 0; G.strat.ai.units.clear && G.strat.ai.units.clear(); G.strat.ai.used = {}; G.cp.ai = 5; await aiOverwatch(); return shots.slice(); };
    try {
      ok('setup: Ark sees both units', visible(ark, pm) && visible(ark, ds), `${edge(ark, pm).toFixed(1)} / ${edge(ark, ds).toFixed(1)}`);
      /* Plague Marines Remained Stationary, Deathshroud arrived by Deep Strike */
      pm.moved = true; pm.stayed = true; ds.moved = true; ds.arrived = true; ds.movedDist = 99;
      let s = await run(); ok('AI Overwatch shoots only the unit that arrived', s.length === 1 && s[0] === ds.name, s.join(','));
      /* Plague Marines never selected (stayed set at end of phase) */
      pm.moved = false; pm.stayed = true;
      s = await run(); ok('AI Overwatch ignores a unit that never moved', !s.includes(pm.name), s.join(','));
      /* nothing moved: no Overwatch at all */
      Object.assign(ds, { moved: true, stayed: true, arrived: false, movedDist: 0 });
      s = await run(); ok('AI Overwatch not used when no enemy moved', s.length === 0, s.join(','));
      /* Normal move, Advance, Fall Back, disembark all trigger */
      for (const [nm, f] of [['normal move', { moved: true, stayed: false, movedDist: 5 }], ['advance', { moved: true, advanced: true, stayed: false }], ['fall back', { moved: true, fellBack: true, stayed: false }], ['disembark', { disembarked: 'tactical', stayed: true }]]) {
        resetFlags(pm); Object.assign(pm, f); pm.stayed = f.stayed;
        ok('owTrig: ' + nm, owTrig(pm));
      }
      resetFlags(pm); pm.moved = true; pm.stayed = true; ok('owTrig: Remain Stationary is not a trigger', !owTrig(pm));
      /* player side: AI moved its Ark, a second AI unit stayed */
      const sk = add('Skorpekh Destroyers', 'ai'); sk.x = 34; sk.y = 22;
      resetFlags(pm); resetFlags(ds);
      Object.assign(ark, { moved: true, stayed: false, movedDist: 6 }); Object.assign(sk, { moved: true, stayed: true, movedDist: 0 });
      const tg = owTargets(pm).map(e => e.name);
      ok('player Overwatch targets only the AI unit that moved', tg.includes(ark.name) && !tg.includes(sk.name), tg.join(','));
      Object.assign(ark, { stayed: true, movedDist: 0 });
      ok('player has no Overwatch shooters when no AI unit moved', owUnits().length === 0, owUnits().map(u => u.name).join(','));
      window.doOverwatch = D0;
      let logged = ''; const L0 = window.log; window.log = h => { logged += h; };
      await doOverwatch(pm, sk);
      window.log = L0;
      ok('doOverwatch refuses a stationary target', /cannot fire Overwatch/.test(logged), logged.replace(/<[^>]+>/g, '').slice(0, 160));
    } finally { Math.random = R0; window.doOverwatch = D0; }
    return res;
  });
  let fail = 0;
  for (const [n, c, i] of r) { if (!c) fail++; console.log(`${c ? 'PASS' : 'FAIL'}  ${n}${i ? '  (' + i + ')' : ''}`); }
  if (errs.length) { console.log('page errors:', errs.join(' | ')); fail++; }
  console.log(fail ? `${fail} failed` : 'all passed');
  await browser.close(); process.exit(fail ? 1 : 0);
})();
