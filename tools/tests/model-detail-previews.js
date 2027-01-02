#!/usr/bin/env node
/* The spinning model previews (squad cards, datasheet cards, the Crusade / builder pane) draw with the model surface detail.
   node tools/tests/model-detail-previews.js [--app index.html] [--shot file.png]
   Seeds a plain test shape as the imported model, mounts each preview, and checks what its renderer draws. Exit code 1 on failure. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1100, height: 460 }, deviceScaleFactor: A.shot ? 2 : 1 }), html = fs.readFileSync(path.resolve(A.app || 'index.html'), 'utf8'), fails = [], check = (ok, m) => { console.log((ok ? 'ok   ' : 'FAIL ') + m); if (!ok) fails.push(m); };
  p.on('pageerror', e => fails.push('page error: ' + e.message.slice(0, 200)));
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && window.BDModels && window.BDPreview && window.BDSquad);
  await p.evaluate(async () => {
    /* a ridged ring: neutral shape with both edges and recesses */
    const V = [], N = [], C = [], T = [], a = 96, c = 24, f = (u, v) => { const q = u * 6.2832, w = v * 6.2832, r = .26 + .05 * Math.sign(Math.sin(q * 8 + .01)); return [(.62 + r * Math.cos(w)) * Math.cos(q), .95 + (.62 + r * Math.cos(w)) * Math.sin(q), r * Math.sin(w)]; };
    for (let i = 0; i <= a; i++) for (let j = 0; j <= c; j++) { const u = i / a, v = j / c, q = u * 6.2832, w = v * 6.2832, P = f(u, v); V.push(...P); N.push(Math.cos(w) * Math.cos(q), Math.cos(w) * Math.sin(q), Math.sin(w)); C.push(120, 70, 150); }
    for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) { const k = i * (c + 1) + j, m = k + c + 1; T.push(k, m, k + 1, m, m + 1, k + 1); }
    const d = await new Promise((res, rej) => { const r = indexedDB.open('battleDrillModels2', 1); r.onupgradeneeded = () => { r.result.createObjectStore('figs', { keyPath: 'key' }); r.result.createObjectStore('index', { keyPath: 'key' }); }; r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const t = d.transaction(['figs', 'index'], 'readwrite'), key = 'Death Guard|0', faction = 'Death Guard', name = 'Plague Marines';
    t.objectStore('figs').put({ key, faction, name, parts: [{ V: new Float32Array(V), N: new Float32Array(N), C: new Uint8Array(C), T: new Uint32Array(T) }] }); t.objectStore('index').put({ key, faction, name, h: 1.9, tris: T.length / 3 });
    await new Promise(r => { t.oncomplete = r; }); d.close(); await BDModels.load(); BDModels.pick(name, faction, 'x');
    const o = BF.Renderer.prototype.draw; window.__R = new Map(); BF.Renderer.prototype.draw = function (...x) { o.apply(this, x); const box = this.cv.closest('[data-case]'); if (box) __R.set(box.dataset.case, { det: BF_DET.on && (this.q.level == null ? 1 : this.q.level) > 0, near: !!this.shTexN, attr: this.meshes.some(m => m.bs.length === 5 && m.count > 1000), err: this.gl.getError() }); };
  });
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    const w = document.createElement('div'); w.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#222;display:flex;gap:12px;padding:12px;overflow:hidden'; document.body.appendChild(w);
    const mk = (k, cls, at) => { const e = document.createElement('div'); e.dataset.case = k; e.style.width = '340px'; e.innerHTML = '<div class="' + cls + '" ' + (at || '') + '><div class="ds-head"></div></div>'; w.appendChild(e); return e.firstChild; };
    BDPreview.pane(mk('pane', 'ds'), 'Plague Marines', 'Death Guard', 'x'); mk('card', 'ds', 'data-3d="1" data-ds3="Plague Marines" data-fac3="Death Guard" data-key3="x"');
    const u = Object.assign({}, CP_BUILDS.find(x => x.id === 'cp-maggot-lords').units.find(x => /plague marines/i.test(x.name))), id = ++SQREG.n; SQREG.m.set(id, { u, faction: 'Death Guard' }); mk('squad', 'ds', 'data-sq="' + id + '"'); BDPreview.cards(document); BDSquad.mount(document);
  });
  await p.waitForTimeout(2500); const r = await p.evaluate(() => Object.fromEntries(__R));
  for (const [k, n] of [['pane', 'Crusade / builder pane'], ['card', 'datasheet card'], ['squad', 'squad card']]) { const x = r[k]; check(x && x.det && x.near && x.attr && !x.err, n + ' draws with detail and close-up shadows' + (x ? '' : ' (not drawn)')); }
  if (A.shot) await p.screenshot({ path: A.shot });
  await b.close(); console.log(fails.length ? 'FAILED: ' + fails.join('; ') : 'all checks passed'); process.exit(fails.length ? 1 : 0);
})();
