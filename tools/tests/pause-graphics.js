/* 3D drawing pauses while the app is minimized or hidden, and resumes on return.
   node tools/tests/pause-graphics.js [--app index.html]
   The hidden signal is simulated: headless Chromium keeps running animation frames, so this checks the app's own guards. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const i = process.argv.indexOf('--app'), html = fs.readFileSync(path.resolve(i > 0 ? process.argv[i + 1] : 'index.html'), 'utf8');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 900, height: 600 } });
  let bad = 0; const ok = (n, c) => { console.log((c ? 'ok   ' : 'FAIL ') + n); if (!c) bad++; }, errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  await p.goto('http://t.local/'); await p.waitForTimeout(1500);
  await p.evaluate(() => { document.querySelector('[role=tab][data-tab=battle]').click(); document.getElementById('b-new').click(); }); await p.waitForTimeout(1500);
  await p.evaluate(() => { window.DRAWS = 0; const d = BF.Renderer.prototype.draw; BF.Renderer.prototype.draw = function () { DRAWS++; return d.apply(this, arguments); }; });
  await p.evaluate(() => document.getElementById('b-3dbtn').click());
  await p.waitForFunction(() => DRAWS > 1, null, { timeout: 60000 });
  const hide = h => p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); }, h);
  const count = async (ms, act) => { await p.evaluate(() => { DRAWS = 0; }); if (act) await p.evaluate(act); await p.waitForTimeout(ms); return p.evaluate(() => DRAWS); };
  const dice = () => { BF3D.throwDice([{ v: 3 }, { v: 5 }, { v: 6 }]); };
  ok('visible: a dice roll draws', await count(1500, dice) > 0);
  await p.waitForTimeout(2500); await p.evaluate(dice); await hide(true); await p.waitForTimeout(300);
  ok('hidden: nothing is drawn, mid-roll', await count(1500) === 0);
  ok('hidden: a new roll draws nothing', await count(700, dice) === 0);
  await hide(false); ok('back: drawing resumes by itself', await count(1500) > 0);
  ok('no page errors' + (errs.length ? ': ' + errs[0] : ''), !errs.length);
  await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
