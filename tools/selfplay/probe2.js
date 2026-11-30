const { chromium } = require('playwright'); const { INIT, DRIVER } = require('./sp.js');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 600 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1200); await p.evaluate(DRIVER);
  const r = await p.evaluate(() => { NEXT_B = { p: CP_BUILDS.find(b => b.id === 'cp-frenzied-reavers'), a: CP_BUILDS.find(b => b.id === 'cp-callous-blades') }; NEXT_CP = {}; NEXT_FD = null; try { newGame(); } finally { NEXT_B = null; NEXT_CP = null; }
    const out = []; const fr = G.units.filter(u => u.side === 'player'), cb = G.units.filter(u => u.side === 'ai');
    const tgt = cb[0]; 
    for (const u of fr) { out.push(u.name + ' fx: ' + fxAll(u).map(x => x.t.join(' ') + '<' + x.a.name + '/' + x.src + '>').join('; ') + ' OC=' + u.OC + ' leader=' + (u.leader ? u.leader.name : '-') + ' leaderUp=' + leaderUp(u)); }
    for (const u of cb) out.push(u.name + ' fx: ' + fxAll(u).map(x => x.t.join(' ') + '<' + x.a.name + '/' + x.src + '>').join('; '));
    for (const u of fr) { u.x = 10; u.y = 10; tgt.x = 12; tgt.y = 10; for (const ch of [false, true]) { u.charged = ch; for (const w of u.melee) { try { const pr = profile(u, w, tgt, false, false); out.push(`${u.name} charged=${ch} ${w.name} S=${pr.S} dev=${pr.dev} lethal=${pr.lethal} rrW=${pr.rrWound} notes=${(pr.notes||[]).join(',')}`); } catch (e) { out.push('ERR ' + e.message); } } } u.charged = false; }
    return out; });
  console.log(r.join('\n')); console.log(errs); await b.close();
})();
