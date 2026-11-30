const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js');
(async () => {
  const [a, c, role, seed, def] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const r = await p.evaluate(async ([a, c, d, seed, def]) => { try { SP.seed = +seed; SP.defReact = def === '1'; AI2.on = false; const o = await SP.play(a, c, d, 60000); o.errs = SP.errs.slice(0, 5); o.log = G.log.map(x => x.html.replace(/<[^>]+>/g, '')).filter(t => /Berserk|Duellist|Rabid|Shatter|Profane|Horrifying|Martial|Invigorating|Blood Surge|Direct the Slaughter|secured|Icon of Excess|Berzerker Charge|Devastating Assault|Worthy Skull|Excessive|Peerless/i.test(t)).slice(0, 40); return o; } catch (e) { return { err: String(e.stack || e).slice(0, 500) }; } }, [a, c, role || 'attacker', seed || 1, def || '0']);
  console.log(JSON.stringify(r, null, 1).slice(0, 6000)); console.log('errs', errs.slice(0, 4)); await b.close();
})();
