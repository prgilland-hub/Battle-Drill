const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js'); const fs=require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const r = await p.evaluate(() => CP_BUILDS.filter(b => !/maggot|callous|frenzied/.test(b.id)).map(b => ({ id: b.id,
    strats: (b.detachment.strats || []).filter(x => !DET_SIM.includes(slugOf(x.name))).map(x => x.name + ' [' + x.cp + 'CP; ' + x.when + ']: ' + x.text),
    enh: (b.enhancements || []).map(e => e.name + ' (' + e.who + '): ' + e.text),
    abil: [...new Set(b.units.flatMap(u => (u.abilities || []).concat(u.leader ? u.leader.abilities || [] : []).filter(a => !(a.fx && a.fx.length) && !/not simulated/.test(a.text)).map(a => a.name + ': ' + a.text)))] })));
  fs.writeFileSync('/tmp/sp/audit.json', JSON.stringify(r, null, 1)); 
  let o=''; for (const x of r) o += '## ' + x.id + '\nSTRATS\n' + x.strats.join('\n') + '\nENH\n' + x.enh.join('\n') + '\nABIL\n' + x.abil.join('\n') + '\n';
  fs.writeFileSync('/tmp/sp/audit.txt', o); console.log(o.length); await b.close();
})();
