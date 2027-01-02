/* Blood Angels Crusade: the random Captain (rolled once, kept, re-rolled only before the first battle, leads every chapter), the Chapter's shop and detachments,
   the Angelic Inheritors rule and Stratagems. Usage: node tools/tests/crusade-captain.js --lib lib.json --dets dets.json [--shots dir] */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  page.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  const shot = async n => { if (arg('shots')) await page.screenshot({ path: `${arg('shots')}/${n}.png` }); };
  const r = await page.evaluate(() => {
    const fails = [], info = {}, ok = (c, m) => { if (!c) fails.push(m); };
    fixLibSizes(); fixLibStats(); gwApplyLib(); MINI.on = true; try { localStorage.setItem('bd.camp3d', '0'); } catch (e) { }
    showTab('campaign'); campUse('dg'); campRender(); ok(!document.getElementById('cr-cap'), 'Death Guard shows a Captain'); ok(CAMP[0].title === 'Patient Zero', 'Death Guard chapters changed');
    document.querySelector('[data-camp="ba"]').click(); const a = crCapName(); info.cap = a; ok(a, 'no Captain');
    campUse('dg'); campUse('ba'); ok(crCapName() === a, 'Captain changed after leaving and coming back'); CAMP_UI.step = 'setup'; campRender();
    const names = new Set(); for (let i = 0; i < 25; i++) { document.querySelector('[data-cr="captain"]').click(); names.add(crCapName()); ok(CAMP[0].story.includes(crCapName()), 'story has the old name'); } info.rolled = names.size; ok(names.size > 15, 'few different Captains');
    campUse('dg'); campUse('ba'); ok([...names].pop() && names.has(crCapName()), 're-roll not saved');
    /* every gift changes the unit or its leader */
    const base = JSON.stringify(schUnitFor(SMF, 'Assault Intercessor Squad', 5, 'Blood Angels Captain'));
    for (const g of BA_CAPTAIN.gifts) { const u = JSON.parse(base); g[2](u, u.leader); ok(JSON.stringify(u) !== base, 'gift does nothing: ' + g[0]); }
    /* first battle won: no more re-rolls, same Captain in every later chapter */
    const c = crCapName(); CAMP_STATE.done = { 1: 1 }; CAMP_STATE.ch = 9; CAMP_STATE.setup = true; campSave(); campRender();
    ok(!document.querySelector('[data-cr="captain"]'), 're-roll still offered after a win');
    for (const ch of CAMP) { const s = campBuildSpec(ch), hits = [s.hero.unit, ...s.allies.map(x => x.unit)].filter(u => u.leader && u.leader.name === c); ok(hits.length === 1, `chapter ${ch.n}: Captain leads ${hits.length} units`); }
    /* shop and detachments keep to Blood Angels */
    const shop = crBuyable().map(x => x.l); info.shop = shop.length; ok(shop.some(l => l.name === 'Baal Predator') && shop.some(l => l.name === 'Redemptor Dreadnought'), 'shop misses units');
    ok(!shop.some(l => { const k = smChapterOf(l); return k && k !== 'Blood Angels'; }), 'shop has another Chapter: ' + shop.filter(l => { const k = smChapterOf(l); return k && k !== 'Blood Angels'; }).map(l => l.name));
    ok(!crDetAll().some(d => { const k = detChap(d); return k && k !== 'Blood Angels'; }), 'another Chapter\'s detachment'); ok(crDetActive().name === 'Angelic Inheritors', 'starter is ' + crDetActive().name); info.dets = crDetAll().map(d => d.name);
    CAMP_UI.step = 'setup'; campRender(); window.scrollTo(0, 0);
    return { fails, info };
  });
  const fails = r.fails; await page.setViewportSize({ width: 1280, height: 1000 }); await page.evaluate(() => document.getElementById('cr-cap').scrollIntoView({ block: 'center' })); await shot('setup');
  await page.evaluate(() => { CAMP_STATE = crFresh('standard'); crRebuildRoster(); CAMP_STATE.setup = true; CAMP_UI.sel = 1; CAMP_UI.step = 'missions'; campRender(); window.scrollTo(0, 0); }); await shot('chapter1');
  await page.setViewportSize({ width: 390, height: 844 }); await shot('phone'); await page.setViewportSize({ width: 1280, height: 1000 });
  const b = await page.evaluate(async () => {
    const fails = [], ok = (c, m) => { if (!c) fails.push(m); }; campStart(1); const me = G.units.find(u => u.campId === 'ai'), foe = G.units.find(u => u.side === 'ai');
    ok(me.name.includes(crCapName()), 'battle name: ' + me.name); ok(armyRule('player', 'oath of moment'), 'no Oath of Moment'); ok(armyScheme(G.pb) === 'Blood Angels', 'scheme ' + armyScheme(G.pb));
    const mods = () => { const q = { rrHit: '', rrWound: '', budget: {}, a: 0, s: 0, ap: 0, hit: 0, wound: 0 }, n = []; smUnitMods(me, me.melee[0], foe, false, q, x => n.push(x), (k, v, t) => n.push(k + v + ' ' + t)); return n.join('|'); };
    ok(/rrHit1s Legacy of the Angel\|rrWound1s Legacy/.test(mods()), 'Legacy of the Angel: ' + mods());
    me.leader.alive = false; ok(!/Legacy/.test(mods()), 'Legacy without a Character'); GS['instant-of-grace'].set(me); ok(/Legacy/.test(mods()), 'Instant of Grace'); G.turnNo += 2; ok(!/Legacy/.test(mods()), 'Instant of Grace never ends'); G.turnNo -= 2; me.leader.alive = true;
    ok(['strike-now-for-glory', 'focused-fury', 'instant-of-grace'].every(k => DET_SIM.includes(k)), 'stratagems not listed as simulated');
    me.x = foe.x - foe.r - me.r - .5; me.y = foe.y; me.charged = true; const P = () => { const p = profile(me, me.melee[0], foe, false, false); return [!!p.lethal, p.woundMod]; }, p0 = P(); DET_UNIT['focused-fury'].apply(me); const p1 = P(); ok(!p0[0] && p1[0] && p1[1] === p0[1] + 1, `Focused Fury (Lethal Hits, Lance): ${p0} -> ${p1}`); me.dg = {};
    render(); return { fails, name: me.name, fury: [p0, p1] };
  });
  fails.push(...b.fails); await page.waitForTimeout(1500); await shot('battle2d');
  if (arg('shots')) { await page.evaluate(() => { CAMP_STATE.ch = 9; campStart(9); render(); BF3D.set(true); }); await page.waitForTimeout(9000); await shot('battle3d'); }
  console.log(JSON.stringify(Object.assign(r.info, { battle: b.name, fury: b.fury }))); console.log(fails.length ? 'FAILS\n' + fails.join('\n') : 'ok'); await browser.close(); process.exit(fails.length ? 1 : process.exitCode || 0);
})();
