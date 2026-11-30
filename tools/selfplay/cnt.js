const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js');
(async () => {
  const [a, c, n, def] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const pats = ['Berserk Resilience', 'Duellist', 'Rabid Response', 'Shatter Strike', 'Profane Desecration', 'Horrifying Butchery', 'Martial Perfection', 'Invigorating Agonies', 'Blood Surge', 'Direct the Slaughter', 'is secured by', 'Icon of Excess', 'Berzerker Charge', 'Devastating Assault', 'Worthy Skull', 'Excessive Assault', 'Peerless Killer'];
  const tot = {}; let games = 0, errsAll = [];
  for (let i = 0; i < +n; i++) {
    const r = await p.evaluate(async ([a, c, seed, def, pats]) => { try { SP.seed = seed; SP.defReact = def === '1'; AI2.on = false; const o = await SP.play(a, c, 'attacker', 40000); const txt = G.log.map(x => x.html.replace(/<[^>]+>/g, '')); const cnt = {}; for (const pt of pats) cnt[pt] = txt.filter(t => t.includes(pt)).length; return { cnt, e: SP.errs.slice(0, 3), vpP: o.vpP, vpA: o.vpA }; } catch (e) { return { err: String(e.stack || e).slice(0, 300) }; } }, [a, c, 100 + i * 7, def, pats]);
    if (r.err) { errsAll.push(r.err); continue; } games++; for (const k in r.cnt) tot[k] = (tot[k] || 0) + r.cnt[k]; if (r.e.length) errsAll.push(...r.e);
  }
  console.log('games', games, JSON.stringify(tot)); console.log('errors', errsAll.slice(0, 5)); console.log('pageerrs', errs.slice(0, 3)); await b.close();
})();
