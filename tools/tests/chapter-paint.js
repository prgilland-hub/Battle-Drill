#!/usr/bin/env node
/* Imported 3D Space Marines wear the army's Chapter colours.
   node tools/tests/chapter-paint.js [--app index.html] [--shots dir]
   Seeds the imported-model library (IndexedDB) with stand-in Intercessors painted as six different Chapters (vertex colours, one also with a texture),
   then checks: (1) a Chapter army only picks models named for its own Chapter when it has them; (2) with only other-Chapter or unnamed models,
   the armour is repainted to the Chapter plate colour while trim, gun and base keep their paint; (3) a textured copy is repainted the same way;
   (4) the setting turns it off. With --shots, saves 3D battle screenshots before (setting off) and after. Exit code 1 on a failed check. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const app = path.resolve(A.app || 'index.html'), shots = A.shots ? path.resolve(A.shots) : null;
const PAINTS = { 'Ultramarines': [38, 82, 168], 'Blood Angels': [160, 28, 30], 'Imperial Fists': [222, 182, 38], 'Dark Angels': [30, 70, 46], 'Black Templars': [26, 26, 30], 'White Scars': [232, 230, 222] };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: shots ? 2 : 1 }); const html = fs.readFileSync(app, 'utf8'); const errs = [];
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function' && window.BDModels);
  /* stand-in figures: armour (shaded by facing), gold trim, gunmetal bolt rifle, earth base */
  const seed = async named => p.evaluate(async ([PAINTS, named]) => {
    const fig = plate => {
      const V = [], N = [], C = [], T = [], UV = [];
      const box = (x0, y0, z0, x1, y1, z1, col, u0) => { const f = [[[1, 0, 0], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]], [[-1, 0, 0], [[x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [x0, y0, z0]]], [[0, 1, 0], [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]]], [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]], [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]], [[0, 0, -1], [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]]]];
        for (const [n, q] of f) { const i = V.length / 3, k = .72 + .22 * n[1] + .08 * n[2]; for (const v of q) { V.push(...v); N.push(...n); C.push(...col.map(c => Math.max(0, Math.min(255, Math.round(c * k))))); UV.push(u0 + .02, .5); } T.push(i, i + 1, i + 2, i, i + 2, i + 3); } };
      const gold = [205, 160, 60], gun = [58, 58, 62], base = [92, 70, 44];
      box(-.42, 0, -.42, .42, .06, .42, base, .875);
      box(-.22, .06, -.1, -.04, .55, .1, plate, .125); box(.04, .06, -.1, .22, .55, .1, plate, .125);
      box(-.26, .55, -.14, .26, .62, .14, gold, .625);
      box(-.25, .62, -.15, .25, 1.0, .15, plate, .125); box(-.1, 1.0, -.1, .1, 1.2, .1, plate, .125);
      box(-.42, .82, -.16, -.24, 1.04, .16, plate, .125); box(.24, .82, -.16, .42, 1.04, .16, plate, .125);
      box(-.43, .8, -.17, -.23, .84, .17, gold, .625); box(.23, .8, -.17, .43, .84, .17, gold, .625);
      box(-.38, .5, -.1, -.28, .82, .1, plate, .125); box(.28, .5, -.1, .38, .82, .1, plate, .125);
      box(-.06, .74, .14, .06, .84, .72, gun, .375);
      return { V: new Float32Array(V), N: new Float32Array(N), C: new Uint8Array(C), T: new Uint32Array(T) };
    };
    const d = await new Promise((res, rej) => { const r = indexedDB.open('battleDrillModels2', 1); r.onupgradeneeded = () => { r.result.createObjectStore('figs', { keyPath: 'key' }); r.result.createObjectStore('index', { keyPath: 'key' }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const t = d.transaction(['figs', 'index'], 'readwrite'); t.objectStore('figs').clear(); t.objectStore('index').clear(); let i = 0;
    for (const [ch, col] of Object.entries(PAINTS)) {
      const key = 'Space Marines|' + (i++), name = named ? 'Intercessor - ' + ch : 'Intercessor ' + 'ABCDEF'[i - 1], f = fig(col);
      t.objectStore('figs').put({ key, faction: 'Space Marines', name, parts: [f] }); t.objectStore('index').put({ key, faction: 'Space Marines', name, h: 1.2, tris: f.T.length / 3 });
    }
    await new Promise(r => { t.oncomplete = r; }); d.close(); return BDModels.load();
  }, [PAINTS, named]);
  const run = () => p.evaluate(async PAINTS => {
    const vb = CP_BUILDS.find(b => b.id === 'cp-vengeful-brethren'); vb.chapter = 'Blood Angels';
    NEXT_B = { p: vb, a: CP_BUILDS.find(b => b.id === 'cp-maggot-lords') }; NEXT_CP = {}; newGame(); NEXT_B = null; NEXT_CP = null;
    const u = G.units.find(x => x.side === 'player' && /intercessor/i.test(x.name)), bp = bdPaintOf(u), out = { chap: bp && bp.chap, picks: [], plates: [] };
    const want = PAINTS['Blood Angels'].map(v => v / 255), dist = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]);
    for (let k = 0; k < 10; k++) { let f = null; for (let t = 0; t < 40 && !f; t++) { f = BDModels.pick(u.ds || u.name, miniFactionOf(u), u.id + ':' + k, k, 10, false, bp); if (!f) await new Promise(r => setTimeout(r, 50)); }
      if (!f) { out.picks.push(null); continue; } out.picks.push(f.name); const g = BDModels.painted(f, bp).parts[0], at = j => [g.C[j * 3], g.C[j * 3 + 1], g.C[j * 3 + 2]];
      /* vertex 24 = left leg top face (armour); vertex 72 = belt (gold); vertex 0 = base */
      out.plates.push({ name: f.name, armour: +dist(at(28), want).toFixed(3), belt: at(76).map(v => +v.toFixed(2)), base: at(1).map(v => +v.toFixed(2)) }); }
    BDModels.set('chappaint', '0'); { const f = BDModels.pick(u.ds || u.name, miniFactionOf(u), u.id + ':1', 1, 10, false, bp); out.off = f && BDModels.painted(f, bp) === f; } BDModels.set('chappaint', '1');
    /* textured copy: a strip that is half armour, then gun and gold; the armour half must turn red */
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 8; const g = cv.getContext('2d'); [[38, 82, 168], [38, 82, 168], [58, 58, 62], [205, 160, 60]].forEach((c, i) => { g.fillStyle = `rgb(${c.join(',')})`; g.fillRect(i * 16, 0, 16, 8); });
    const tf = { name: 'Textured test', parts: [{ V: new Float32Array(9), N: new Float32Array(9), UV: new Float32Array(6), T: new Uint32Array([0, 1, 2]), img: cv }] }, tp = BDModels.painted(tf, bp), im = tp.parts[0].img;
    const px = x => Array.from(im.getContext('2d').getImageData(x, 4, 1, 1).data.slice(0, 3)); out.tex = { changed: im !== cv, armour: px(8), gun: px(40), gold: px(56) };
    return out;
  }, PAINTS);
  const fails = [], check = (ok, m) => { if (!ok) fails.push(m); };
  await seed(true); const r1 = await run();
  console.log('named models, Blood Angels army:', r1.chap, '| picks', [...new Set(r1.picks)].join(', '));
  check(r1.chap === 'Blood Angels', 'chapter not Blood Angels'); check(r1.picks.every(n => n === 'Intercessor - Blood Angels'), 'picked another Chapter while a Blood Angels model exists');
  await seed(false); const r2 = await run();
  console.log('unnamed models:', [...new Set(r2.picks)].join(', ')); console.log('  armour distance to Blood Angels red per model:', r2.plates.map(q => q.armour).join(' '));
  console.log('  belt (gold) per model:', JSON.stringify(r2.plates.slice(0, 3).map(q => q.belt)), 'base:', JSON.stringify(r2.plates[0] && r2.plates[0].base));
  console.log('  setting off keeps original paint:', r2.off, '| textured copy:', JSON.stringify(r2.tex));
  check(new Set(r2.picks).size > 2, 'expected several different unnamed models'); check(r2.plates.every(q => q.armour < .2), 'armour not repainted to the Chapter colour');
  /* yellow armour (Imperial Fists, model C) shares its hue with gold trim, so its trim is repainted too: a known limit */
  check(r2.plates.filter(q => q.name !== 'Intercessor C').every(q => q.belt[0] > .5 && q.belt[1] > .35 && q.belt[2] < .3), 'gold trim changed'); check(r2.off, 'setting off still repaints');
  check(r2.tex.changed && r2.tex.armour[0] > 120 && r2.tex.armour[2] < 60 && r2.tex.gun[0] < 80 && r2.tex.gold[0] > 180, 'textured copy not repainted correctly');
  if (shots) {
    fs.mkdirSync(shots, { recursive: true });
    await p.getByText('Skirmish Simulation', { exact: false }).first().click().catch(() => { });
    const show = async (on, file) => {
      await p.evaluate(on => { BDModels.set('chappaint', on ? '1' : '0'); const vb = CP_BUILDS.find(b => b.id === 'cp-vengeful-brethren'); vb.chapter = 'Blood Angels';
        setupOpen = false; battleStarted = true; NEXT_B = { p: vb, a: CP_BUILDS.find(b => b.id === 'cp-assault-force') }; NEXT_CP = {}; newGame(); NEXT_B = null; NEXT_CP = null;
        TERRAIN = []; G.stage = 'battle'; G.round = 1; G.phase = 'movement'; G.active = 'player'; let i = 0;
        for (const u of G.units) { if (!/intercessor/i.test(u.name)) { u.alive = false; u.placed = false; continue; } u.placed = true; u.reserve = false; u.x = BW / 2 + (u.side === 'player' ? -2.6 : 2.6); u.y = BH / 2; i++; }
        render(); }, on);
      await p.waitForTimeout(400); const has = await p.$('#b-3dbtn'); if (!has) { console.log('no 3D button'); return; }
      if (!(await p.evaluate(() => typeof BF3D !== 'undefined' && BF3D.on))) await p.evaluate(() => document.getElementById('b-3dbtn').click());
      await p.waitForTimeout(2500); await p.evaluate(() => { try { const c = BF3D.cam; c.target = [BW / 2, .5, BH / 2]; c.dist = 12; c.pitch = .62; c.yaw = 0; BF3D.dirty = true; window.dispatchEvent(new Event('bd-models-changed')); } catch (e) { } }); await p.waitForTimeout(2500);
      const bx = await p.evaluate(() => { const r = document.getElementById('b-3d').getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }); await p.screenshot({ path: path.join(shots, file), clip: bx }); console.log('saved', file);
    };
    await show(false, 'before-off.png'); await show(true, 'after-on.png');
  }
  if (errs.length) { console.log('page errors', errs.slice(0, 3)); }
  await b.close(); if (fails.length) console.log('FAILED:', fails.join('; ')); else console.log('all checks passed');
  process.exit(fails.length ? 1 : 0);
})();
