#!/usr/bin/env node
/* No attached leader is drawn as a plain block in 3D while its unit has a model.
   node tools/tests/leader-models.js [--app index.html] [--shot file.png]
   Seeds the imported-model library with stand-ins, then checks every Combat Patrol leader (e.g. Kaa'skrek) resolves to a model. Exit code 1 on failure. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 860 } }), html = fs.readFileSync(path.resolve(A.app || 'index.html'), 'utf8'), fails = [], check = (ok, m) => { console.log((ok ? 'ok   ' : 'FAIL ') + m); if (!ok) fails.push(m); };
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  p.on('pageerror', e => fails.push('page error: ' + e.message.slice(0, 200)));
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function' && window.BDModels);
  await p.getByText('Skirmish Simulation', { exact: false }).first().click().catch(() => { });
  const fig = await p.evaluate(() => { const u = CP_BUILDS.find(x => x.id === 'cp-prism-of-zadophon').units.find(x => x.leader); return lArchOf(Object.assign({ faction: 'Thousand Sons' }, u), { leader: true, lid: 0 }, null); });
  check(!!fig, "built-in figures: Kaa'skrek has a figure (" + fig + ')');
  const seed = names => p.evaluate(async names => {
    const V = [], N = [], C = [], T = []; const quad = (q, n) => { const i = V.length / 3; for (const v of q) { V.push(...v); N.push(...n); C.push(60, 120, 200); } T.push(i, i + 1, i + 2, i, i + 2, i + 3); };
    quad([[-.5, 0, 0], [.5, 0, 0], [.5, 1.5, 0], [-.5, 1.5, 0]], [0, 0, 1]); quad([[0, 0, -.5], [0, 0, .5], [0, 1.5, .5], [0, 1.5, -.5]], [1, 0, 0]);
    const d = await new Promise((res, rej) => { const r = indexedDB.open('battleDrillModels2', 1); r.onupgradeneeded = () => { r.result.createObjectStore('figs', { keyPath: 'key' }); r.result.createObjectStore('index', { keyPath: 'key' }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const t = d.transaction(['figs', 'index'], 'readwrite'); t.objectStore('figs').clear(); t.objectStore('index').clear();
    names.forEach(([faction, name], i) => { const key = faction + '|' + i; t.objectStore('figs').put({ key, faction, name, parts: [{ V: new Float32Array(V), N: new Float32Array(N), C: new Uint8Array(C), T: new Uint32Array(T) }] }); t.objectStore('index').put({ key, faction, name, h: 1.5, tris: 4 }); });
    await new Promise(r => { t.oncomplete = r; }); d.close(); return BDModels.load();
  }, names);
  const kaa = () => p.evaluate(() => { const u = Object.assign({ faction: 'Thousand Sons' }, CP_BUILDS.find(x => x.id === 'cp-prism-of-zadophon').units.find(x => x.leader)); return BDModels.variants(modelDsOf(u, { leader: true, lid: 0 }), miniFactionOf(u)).map(m => m.name).join(', '); });
  await seed([['Thousand Sons', 'Tzaangor'], ['Thousand Sons', 'Tzaangor Enlightened'], ['Thousand Sons', 'Tzaangor Shaman']]); check(await kaa() === 'Tzaangor Shaman', "Kaa'skrek uses the Tzaangor Shaman model");
  await seed([['Thousand Sons', 'Tzaangor'], ['Thousand Sons', 'Tzaangor Enlightened']]); check(await kaa() === 'Tzaangor Enlightened', "with no Shaman model, Kaa'skrek uses an Enlightened model");
  /* a library that holds only each led unit: every leader must still resolve */
  const led = await p.evaluate(() => CP_BUILDS.flatMap(b => b.units.filter(u => u.leader).map(u => [miniFactionOf(Object.assign({}, u, { faction: b.faction })), u.ds || u.name])));
  await seed(led); const miss = await p.evaluate(() => CP_BUILDS.flatMap(b => b.units.filter(u => u.leader).filter(q => { const u = Object.assign({}, q, { faction: b.faction }), f = miniFactionOf(u); return !BDModels.variants(modelDsOf(u, { leader: true, lid: 0 }), f).length && !lArchOf(u, { leader: true, lid: 0 }, miniArchOf(u.leader.ds || u.leader.name, f)); }).map(u => u.leader.name)));
  check(!miss.length, 'all ' + led.length + ' patrol leaders have a model' + (miss.length ? ', missing: ' + miss.join(', ') : ''));
  /* seen in a real 3D battle: all four models are drawn from the library, so none falls back to a block */
  await p.evaluate(() => { setupOpen = false; battleStarted = true; NEXT_B = { p: CP_BUILDS.find(b => b.id === 'cp-maggot-lords'), a: CP_BUILDS.find(b => b.id === 'cp-prism-of-zadophon') }; NEXT_CP = {}; newGame(); NEXT_B = null; NEXT_CP = null; TERRAIN = []; G.stage = 'battle'; G.round = 1; G.phase = 'movement'; G.active = 'player';
    for (const u of G.units) { if (!/enlightened/i.test(u.name)) { u.alive = false; u.placed = false; continue; } u.placed = true; u.reserve = false; u.x = BW / 2; u.y = BH / 2; } window.__adds = 0; const o = BDModels.add; BDModels.add = function () { window.__adds++; return o.apply(this, arguments); }; render(); document.getElementById('b-3dbtn').click(); });
  await p.waitForTimeout(2500); await p.evaluate(() => { const c = BF3D.cam; c.target = [BW / 2, .5, BH / 2]; c.dist = 20; c.pitch = .6; c.yaw = 0; window.__adds = 0; window.dispatchEvent(new Event('bd-models-changed')); }); await p.waitForTimeout(2000);
  check(await p.evaluate(() => BF3D.on && !!BF3D.dyn && window.__adds > 0 && window.__adds % 4 === 0), '3D battle draws all 4 models (3 Enlightened + leader), no plain block');
  if (A.shot) { const bx = await p.evaluate(() => { const r = document.getElementById('b-3d').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }); await p.screenshot({ path: A.shot, clip: bx }); }
  await b.close(); console.log(fails.length ? 'FAILED: ' + fails.join('; ') : 'all checks passed'); process.exit(fails.length ? 1 : 0);
})();
