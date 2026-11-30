const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const r = await p.evaluate(() => CP_BUILDS.map(b => ({ id: b.id,
    strats: (b.detachment.strats || []).map(x => [x.name, DET_SIM.includes(slugOf(x.name))]).filter(x => !x[1]).map(x => x[0]),
    abil: [...new Set(b.units.flatMap(u => (u.abilities || []).concat(u.leader ? u.leader.abilities || [] : []).filter(a => !(a.fx && a.fx.length)).map(a => a.name)))],
    enh: (b.enhancements || []).map(e => e.name) })));
  for (const x of r) console.log(x.id + '\n  strats: ' + x.strats.join(' | ') + '\n  abil(no fx): ' + x.abil.join(' | '));
  await b.close();
})();
