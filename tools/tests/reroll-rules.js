/* Re-roll rules added by the 2026-12-07 audit (rr2Fx in app.html): each one actually changes a roll in a full-rules game.
   Usage: node tools/tests/reroll-rules.js --lib lib.json --dets dets.json [--app index.html]
   Builds a Space Marines vs Necrons game, drops library datasheets onto the board in the situation each rule needs,
   and checks the attack profile (or charge / advance / Battle-shock hook) names the rule. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: false });
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  const r = await page.evaluate(() => {
    const res = [], ok = (name, cond, info) => res.push([name, !!cond, info || '']);
    const b1 = IG.build(IG.random(3, { faction: 'Space Marines' }), 'x').b, b2 = IG.build(IG.random(5, { faction: 'Necrons' }), 'y').b;
    NEXT_B = { p: b1, a: b2 }; NEXT_CP = null; newGame(); NEXT_B = null;
    Object.assign(G, { stage: 'battle', phase: 'shooting', active: 'player', turnNo: 3, round: 2, phaseNo: 9 });
    G.units.forEach(x => { x.placed = true; x.reserve = false; });
    const foes = () => G.units.filter(e => e.side === 'ai' && e.alive);
    const add = (nm, side) => { const l = LIB.find(x => x.name === nm && !x.legends); const u = G.mkUnit(side || 'player', unitFromLib(l)); Object.assign(u, { alive: true, placed: true, reserve: false, faction: l.faction }); G.units.push(u); return u; };
    const near = (u, e, d) => { u.x = e.x + e.r + u.r + d; u.y = e.y; };
    const srcs = p => Object.values(p.rrSrc || {}).flat().map(x => x.n).join(',');
    const e0 = foes()[0];
    /* charges */
    { const u = add('Knight-Centura'); ok("Seeker's Instincts: charge re-roll", freeChargeReroll(u) && /seeker/i.test(chargeRrName(u)), chargeRrName(u)); }
    { const u = add('Boss Zagstruk'); u.arrived = true; ok('Plummeting Descent: after ingress', freeChargeReroll(u) && /plummeting/i.test(chargeRrName(u)), chargeRrName(u)); u.arrived = false; ok('Plummeting Descent: not without ingress', !/plummeting/i.test(chargeRrName(u))); }
    { const u = add('Red Corsairs Reave-Captain'); const o = OBJ[0]; e0.x = o.x; e0.y = o.y; near(u, e0, 8); ok("Raider's Due: enemy on an objective within 12\"", /raider/i.test(chargeRrName(u)), chargeRrName(u)); }
    { const s = add('Aethon Shaan'), a = add('Hellblaster Squad'), b = add('Desolation Squad'); const n = chargeRrName(a); ok('Master of Shadows: first unit', /shadows/i.test(n), n); rr2ChargeUsed(a, n); ok('Master of Shadows: only one unit per turn', !/shadows/i.test(chargeRrName(b)) && /shadows/i.test(chargeRrName(a))); }
    { const u = add('Deathwatch Terminator Squad'); ok('Terminatus Assault: charge re-roll', freeChargeReroll(u), chargeRrName(u)); }
    /* marks left by hits and kills */
    { const k = add('Inquisitor Kroyle'), bl = G.units.find(v => v.side === 'player' && has(v, 'infantry') && v !== k && v.ranged.length); bl.kw.push('battleline');
      rr2AfterAttack(k, k.ranged[0], e0, true, { hits: 1 }); near(bl, e0, 6); const p = profile(bl, bl.ranged[0], e0, true, false); ok('On My Signal, Fire!: Battleline re-rolls hits', /signal/i.test(srcs(p)), srcs(p)); }
    { const n = add('Nekrosor Ammentar', 'ai'), d = add('Skorpekh Destroyers', 'ai'); near(d, n, 3); const pl = G.units.find(v => v.side === 'player' && v.alive); pl.alive = false;
      G.units.filter(v => v.side === 'ai' && v !== d && v !== n).forEach(v => { v.x += 200; }); rr2AfterAttack(n, n.melee[0], pl, false, { hits: 1 }); pl.alive = true; near(d, pl, 0.5); const p = profile(d, d.melee[0], pl, false, false); ok('Prophet of Destruction: Destroyer Cult unit re-rolls wounds of 1', /prophet/i.test(srcs(p)), srcs(p)); }
    /* Bondsman */
    { const k = add('Knight Errant'); let logged = ''; const L0 = log; window.log = h => { logged += h; }; for (let i = 0; i < 30; i++) advRoll(k); window.log = L0; ok("Errant's Duty: advance re-roll", /Errant/.test(logged)); }
    /* Priority Objective Identified */
    { const lt = add('Lieutenant with Combi-weapon'), o = prioObjOf('player'); e0.x = o.x; e0.y = o.y; const sh = G.units.find(v => v.side === 'player' && v.ranged.length && v !== lt); near(sh, e0, 6); const p = profile(sh, sh.ranged[0], e0, true, false); ok('Priority Objective Identified', /priority/i.test(srcs(p)), srcs(p)); }
    /* Pain */
    { const sc = add('Scourges with Heavy Weapons'); G.ca = G.ca || {}; G.ca.player = Object.assign(G.ca.player || {}, { pain: 2 }); near(sc, e0, 8); rr2BeforeAttack(sc, sc.ranged[0], e0, true); const kept = G.ca.player.pain === 2; { const f = G.pb.faction; G.pb.faction = 'Drukhari'; gwEmpower(sc, 'Winged Strike'); G.pb.faction = f; }   /* full games: you choose when to spend a token */ const p = profile(sc, sc.ranged[0], e0, true, false); ok('Winged Strike: spends Pain, re-rolls hits', kept && G.ca.player.pain === 1 && /winged/i.test(srcs(p)), srcs(p)); }
    /* Battle-shock re-roll aura */
    { const s = add('The Sanguinor'), t = G.units.find(v => v.side === 'player' && v !== s && has(v, 'infantry')); near(t, s, 3); let logged = ''; const L0 = log; window.log = h => { logged += h; }; for (let i = 0; i < 40 && !/Fervour/.test(logged); i++) shockRoll(t, -6); window.log = L0; ok('Aura of Fervour: Battle-shock re-roll', /Fervour/.test(logged)); }
    /* Shadow Field: no Command Re-roll on invulnerable saves */
    ok('Shadow Field / Shadowfield flagged', autoMods('Shadowfield', 'While this model has an InSv, this unit cannot re-roll save rolls. When this model loses a wound...').includes('no-inv-rr'));
    return res;
  });
  let bad = 0; for (const [n, pass, info] of r) { if (!pass) bad++; console.log(pass ? 'ok  ' : 'FAIL', n, info ? '(' + String(info).slice(0, 80) + ')' : ''); }
  if (errs.length) { bad++; console.log('page errors', errs.slice(0, 3)); }
  await browser.close(); console.log(bad ? 'FAIL' : 'PASS'); process.exit(bad ? 1 : 0);
})();
