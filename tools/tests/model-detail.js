#!/usr/bin/env node
/* 3D model surface detail (edge highlights, recess washes, wear, close-up shadows).
   node tools/tests/model-detail.js [--app index.html]
   Checks the curvature values, that detail lines up with the vertices, that it draws without WebGL errors, and that the option and Low quality turn it off. Exit code 1 on failure. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 500, height: 400 } }), html = fs.readFileSync(path.resolve(A.app || 'index.html'), 'utf8'), fails = [], check = (ok, m) => { console.log((ok ? 'ok   ' : 'FAIL ') + m); if (!ok) fails.push(m); };
  p.on('pageerror', e => fails.push('page error: ' + e.message.slice(0, 200)));
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof BF !== 'undefined' && window.BDModels);
  const r = await p.evaluate(() => {
    /* a ridge and a valley folded from two flat sheets each */
    const fold = s => { const q = Math.SQRT1_2, V = [], N = [], T = [], C = []; for (const d of [-1, 1]) { const i = V.length / 3; V.push(0, 1, 0, 0, 1, 1, d, 1 - s, 1, d, 1 - s, 0); for (let k = 0; k < 4; k++) { N.push(d * s * q, q, 0); C.push(.2, .3, .5); } T.push(i, i + 1, i + 2, i, i + 2, i + 3); } return { V: new Float32Array(V), N: new Float32Array(N), T: new Uint32Array(T), C: new Float32Array(C) }; };
    const ridge = fold(1), valley = fold(-1), o = { ridge: bfCurv(ridge)[0], valley: bfCurv(valley)[0], cached: bfCurv(ridge) === bfCurv(ridge) };
    const mb = new BF.MB(); BF.box(mb, 0, -.1, 0, 6, .1, 6, 0, [.3, .3, .3], [0, 0]); const pre = mb.n; BDModels.add(mb, { parts: [ridge] }, -1, 0, 0, .3); BDModels.add(mb, { parts: [valley] }, 1.2, 0, 0, .3);
    o.len = mb.D.length === mb.n * 4; o.pad = mb.D.slice(0, pre * 4).every(v => v === 0); o.first = mb.D[pre * 4 + 1] === 1 && Math.abs(mb.D[pre * 4 + 3] - o.ridge) < 1e-6; BF.box(mb, 0, 0, 2, .5, .5, .5, 0, [.3, .3, .3], [0, 0]);
    const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:300px;height:240px'; document.body.appendChild(c); const R = new BF.Renderer(c), cam = new BF.Cam(); cam.target = [0, .5, 0]; cam.dist = 8; R.upload(mb, 'solid');
    const env = { sun: [-.45, .62, .5], sunC: [1.5, 1.42, 1.3], ambT: [.34, .36, .42], ambB: [.2, .2, .22], fog: [.07, .08, .09], fogD: .0004, dust: 0 };
    const shot = (on, lv) => { BF_DET.on = on; R.q.level = lv; R.draw(cam, env); const W = c.width, H = c.height, d = new Uint8Array(W * H * 4); R.gl.readPixels(0, 0, W, H, R.gl.RGBA, R.gl.UNSIGNED_BYTE, d); return d; }, diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > 3) n++; return n; };
    o.onOff = diff(shot(true, 1), shot(false, 1)); BF_DET.on = true; R.q.ao = false; o.low = diff(shot(true, 0), shot(false, 0)); o.err = R.gl.getError(); BF_DET.on = true; return o;
  });
  check(r.ridge < -.1, 'ridge reads as a raised edge (' + r.ridge.toFixed(2) + ')'); check(r.valley > .1, 'valley reads as a recess (' + r.valley.toFixed(2) + ')'); check(r.cached, 'curvature is worked out once per geometry');
  check(r.len && r.pad && r.first, 'detail values line up with the vertices'); check(r.onOff > 500, 'the option changes the picture (' + r.onOff + ' values)'); check(r.low === 0, 'Low quality draws no detail'); check(r.err === 0, 'no WebGL error');
  await b.close(); console.log(fails.length ? 'FAILED: ' + fails.join('; ') : 'all checks passed'); process.exit(fails.length ? 1 : 0);
})();
