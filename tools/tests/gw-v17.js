/* Games Workshop v1.7 (December 2026): published points in the builder, and the core rules that changed.
   Usage: node tools/tests/gw-v17.js --lib lib.json --dets dets.json [--app index.html] */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const fails = await page.evaluate(() => {
    const out = [], eq = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) out.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
    const dg = n => LIB.find(u => u.faction === 'Death Guard' && u.name === n);
    /* a datasheet saved from a later export keeps its own points */
    const typhus = dg('Typhus'); typhus.ptsAt = Date.parse('2027-03-01'); typhus.pts = 999;
    gwApplyLib(); gwApplyDets();
    eq('newer export wins', typhus.pts, 999); delete typhus.ptsAt; gwApplyLib(); eq('Typhus', typhus.pts, 105);
    eq('Mortarion', dg('Mortarion').pts, 390);
    const pm = dg('Plague Marines'); eq('Plague Marines 5/6/7/10', [5, 6, 7, 10].map(n => estPts(pm, n)), [100, 125, 125, 190]);
    eq('unpriced size falls back to scaling', gwCost(pm, 11), null);
    const dw = dg('Deathshroud Terminators'); eq('third unit costs more', gwRepeat([[dw, 3], [dw, 3], [dw, 6], [pm, 5]]), 10);
    const det = DETS.find(d => d.name === 'Champions of Contagion'); eq('Cornucophagus', det.enh.find(e => e.name === 'Cornucophagus').pts, 20);
    B.faction = 'Death Guard'; B.dets = []; B.det = null; B.enh = {}; B.limit = 1000;
    B.roster = [dw, dw, dw].map((u, i) => ({ key: i + 1, id: u.id, models: 3, pts: i ? 150 : 140, leadTo: null }));
    eq('roster total with a repeat unit and one old price', rosterPts(), 140 + 150 + 150 + 10); eq('old price noticed', rosterStale().length, 1);

    /* a full-rules game */
    let b = null; for (let s = 1; s < 400 && !b; s++) { const x = IG.build(IG.random(s, { faction: 'Death Guard' }), 't' + s).b; if (x.units.some(u => u.vehicle || (u.kw || []).includes('vehicle'))) b = x; }
    NEXT_B = { p: b, a: b }; NEXT_CP = null; newGame(); NEXT_B = null; G.stage = 'battle'; G.round = 1; G.phaseNo = 1; G.phase = 'shooting';
    const [t, foot] = [G.units.find(u => u.side === 'ai' && !isMV(u)), G.units.find(u => u.side === 'player' && !isMV(u))], tank = G.units.find(u => u.side === 'player' && isMV(u) && !canFly(u)) || G.units.find(u => u.side === 'player' && isMV(u));
    for (const u of G.units) { u.placed = false; u.x = -99; }
    for (const [u, x] of [[foot, 10], [tank, 10], [t, 20]]) { u.placed = true; u.alive = true; u.x = x; u.y = 20; }
    t.kw = t.kw.filter(k => k !== 'stealth');
    const cov = (extra, cover) => profile(foot, Object.assign({ name: 'Test gun', range: 24, A: '1', skill: 3, S: 4, AP: 0, D: '1' }, extra), t, true, cover).cover;
    eq('cover', [cov({}, true), cov({ ignoresCover: true }, true)], [true, false]);
    t.kw.push('stealth'); eq('Ignores Cover has no effect on Stealth', cov({ ignoresCover: true }, true), true);
    t.nocoverPh = G.phaseNo; eq('"cannot have the Benefit of Cover" still works on Stealth', cov({}, true), false); delete t.nocoverPh; t.kw.pop();

    /* 17.01 */
    tank.abilities = []; const mid = [foot.y, tank.y]; foot.y = 5; t.kw = t.kw.filter(k => k !== 'monster' && k !== 'vehicle'); const T0 = TERRAIN.splice(0);
    const clear = (u, kind) => segClear(u, 10, 20, 30, 20, { thru: moveThru(u, kind) });
    eq('tank through infantry: normal, advance, fall back; infantry never', [clear(tank, 'normal'), clear(tank, 'advance'), clear(tank, 'retreat'), clear(foot, 'normal')], [true, true, false, false]);
    t.kw.push('vehicle'); eq('tank through a vehicle', clear(tank, 'normal'), false); t.kw.pop(); TERRAIN.push(...T0); [foot.y, tank.y] = mid;

    /* Strategic Commander and Tactical Leader */
    const wl = side => { for (const u of G.units) if (u.side === side) { u.kw = u.kw.filter(k => k !== 'warlord'); u.abilities = u.abilities.filter(a => a.name !== 'Warlord'); u.leader = null; u.leaders = null; } };
    wl('player'); wl('ai'); foot.ds = 'Typhus'; foot.kw.push('warlord'); t.ds = 'Plague Marines'; t.kw.push('warlord'); G.cp = { player: 0, ai: 0 };
    stratCommander(); eq('warlord CP', G.cp, { player: 1, ai: 0 });
    foot.alive = false; stratCommander(); eq('no CP once the Warlord is destroyed', G.cp.player, 1); foot.alive = true;
    G.cpMode = true; stratCommander(); eq('not in Combat Patrol', G.cp.player, 1); G.cpMode = false;
    const prince = MK_UNIT('player', unitFromLib(LIB.find(u => u.name === 'Daemon Prince of Nurgle' && u.faction === 'Death Guard'))); prince.placed = true; prince.x = 40; prince.y = 20; G.units.push(prince); G.discount = { player: 0, ai: 0 };
    eq('Tactical Leader replaces Fevered Strategist', prince.abilities.map(a => a.name).filter(n => /tactical|fevered/i.test(n)), ['Tactical Leader']);
    eq('core stratagem, detachment stratagem, another unit', [effCost('player', 1, prince, 'overwatch'), effCost('player', 1, prince, 'fresh-vectors'), effCost('player', 1, foot, 'overwatch')], [0, 1, 1]);
    G.discount.player = G.round; eq('once per round', effCost('player', 1, prince, 'overwatch'), 1);
    return out;
  });
  await browser.close();
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'gw-v17: all checks passed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
