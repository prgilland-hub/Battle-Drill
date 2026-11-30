const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const sec = await p.evaluate(() => CP_BUILDS.map(b => [b.id, b.units.filter(u => (u.abilities || []).some(a => (a.fx || []).includes('cp-secure'))).map(u => u.name)]).filter(x => x[1].length));
  console.log('cp-secure:', JSON.stringify(sec));
  const ids = await p.evaluate(() => CP_BUILDS.map(b => b.id)); const bad = [];
  for (const [i, id] of ids.entries()) { const r = await p.evaluate(async ([id, i]) => { try { SP.seed = 900 + i; SP.defReact = true; AI2.on = false; const o = await SP.play(id, 'cp-maggot-lords', 'attacker', 40000); return { over: o.over, stall: o.stall, e: SP.errs.slice(0, 2) }; } catch (e) { return { err: String(e.stack || e).slice(0, 300) }; } }, [id, i]);
    if (r.err || r.stall || !r.over || (r.e && r.e.length)) bad.push([id, r]); }
  console.log('games', ids.length, 'bad', JSON.stringify(bad).slice(0, 1500)); console.log('pageerrs', errs.slice(0, 4)); await b.close();
})();
