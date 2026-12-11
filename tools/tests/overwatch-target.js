#!/usr/bin/env node
/* Fire Overwatch targeting, 11th edition: at the end of the enemy Movement phase one unengaged, non-Titanic unit snap-shoots
   one visible eligible enemy unit within 24". Unlike 10th edition, the target does not have to be the unit that moved or arrived.
   Report checked: the AI's Doomsday Ark fired Overwatch at Plague Marines that had not moved when Deathshroud Terminators deep struck (legal in 11th).
   Usage: node tools/tests/overwatch-target.js --lib lib.json --dets dets.json [--app index.html]
   Builds a Death Guard vs Necrons game, puts two Death Guard units in front of an AI shooter (one Remained Stationary, one arrived),
   and checks the AI and the player's target lists allow either, and nothing beyond 24". */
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
    const run = async () => { shots.length = 0; G.strat.ai.units.clear(); G.strat.ai.names.clear(); G.cp.ai = 5; await aiOverwatch(); return shots.slice(); };
    try {
      ok('setup: Ark sees both units', visible(ark, pm) && visible(ark, ds), `${edge(ark, pm).toFixed(1)} / ${edge(ark, ds).toFixed(1)}`);
      /* 11th edition: Fire Overwatch is used at the end of the enemy Movement phase and may target any one visible, eligible enemy unit within 24" (Snap Shooting 15.09), not only a unit that moved. */
      pm.moved = true; pm.stayed = true; ds.moved = true; ds.arrived = true; ds.movedDist = 99;
      let s = await run(); ok('AI Overwatch fires once', s.length === 1, s.join(','));
      ds.x = 120; ds.y = 120;
      s = await run(); ok('AI Overwatch may shoot a unit that Remained Stationary', s.length === 1 && s[0] === pm.name, s.join(','));
      pm.x = 30; pm.y = 60;
      s = await run(); ok('AI Overwatch not used beyond 24"', s.length === 0, `${edge(ark, pm).toFixed(1)}" ${s.join(',')}`);
      pm.x = 30; pm.y = 34; ds.x = 42; ds.y = 30;
      const sk = add('Skorpekh Destroyers', 'ai'); sk.x = 34; sk.y = 22;
      Object.assign(ark, { moved: true, stayed: false, movedDist: 6 }); Object.assign(sk, { moved: true, stayed: true, movedDist: 0 });
      const tg = owTargets(pm).map(e => e.name);
      ok('player Overwatch may target moved and stationary AI units', tg.includes(ark.name) && tg.includes(sk.name), tg.join(','));
      ok('player has Overwatch shooters', owUnits().length > 0);
    } finally { Math.random = R0; window.doOverwatch = D0; }
    return res;
  });
  let fail = 0;
  for (const [n, c, i] of r) { if (!c) fail++; console.log(`${c ? 'PASS' : 'FAIL'}  ${n}${i ? '  (' + i + ')' : ''}`); }
  if (errs.length) { console.log('page errors:', errs.join(' | ')); fail++; }
  console.log(fail ? `${fail} failed` : 'all passed');
  await browser.close(); process.exit(fail ? 1 : 0);
})();
