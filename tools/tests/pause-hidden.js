/* Music and ambient sound pause while the app is minimized or hidden, and resume only if switched on.
   node tools/tests/pause-hidden.js [--app index.html] */
const path = require('path'), { chromium } = require('playwright');
const i = process.argv.indexOf('--app'), app = path.resolve(i > 0 ? process.argv[i + 1] : 'index.html');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage();
  let bad = 0; const ok = (n, c) => { console.log((c ? 'ok   ' : 'FAIL ') + n); if (!c) bad++; };
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + app); await p.waitForTimeout(1500);
  const cdp = await p.context().newCDPSession(p), { windowId } = await cdp.send('Browser.getWindowForTarget');
  const win = async s => {
    await cdp.send('Browser.setWindowBounds', { windowId, bounds: { windowState: s } }); await p.waitForTimeout(500);
    const want = s === 'minimized';
    if (await p.evaluate(() => document.hidden) !== want) { // this browser build does not report minimizing: simulate it
      console.log('note: simulated ' + s);
      await p.evaluate(h => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); }, want); await p.waitForTimeout(500);
    }
  };
  const st = () => p.evaluate(() => ({ m: Mus.ctx && Mus.ctx.state, s: Snd.ctx && Snd.ctx.state, t: Mus.ctx && Mus.ctx.currentTime, on: Mus.on, ls: localStorage.getItem('battleDrill.music') }));
  await win('minimized'); await win('normal');
  ok('never started: stays silent', !(await st()).m);
  await p.evaluate(() => { setMusic(true); setSound(true); }); await p.waitForTimeout(500);
  let a = await st(); ok('both play when visible', a.m === 'running' && a.s === 'running');
  await win('minimized'); a = await st(); await p.waitForTimeout(700); let c = await st();
  ok('minimized: both pause, clock frozen', a.m === 'suspended' && a.s === 'suspended' && a.t === c.t);
  ok('music setting unchanged', c.on && c.ls === 'on');
  ok('no sound effects queue while minimized', await p.evaluate(() => { let n = 0; const o = Snd.ctx.createGain; Snd.ctx.createGain = function () { n++; return o.call(this); }; sfxBoom(); clatter(6); delete Snd.ctx.createGain; return n === 0; }));
  await win('normal'); a = await st(); await p.waitForTimeout(500); c = await st();
  ok('restored: both resume', c.m === 'running' && c.s === 'running' && c.t > a.t);
  await p.evaluate(() => { setMusic(false); setSound(false); }); await p.waitForTimeout(3800);
  await win('minimized'); await win('normal'); c = await st();
  ok('switched off: stays off on return', c.m === 'suspended' && c.s === 'suspended' && !c.on);
  ok('no page errors' + (errs.length ? ': ' + errs[0] : ''), !errs.length);
  await b.close(); process.exit(bad ? 1 : 0);
})();
