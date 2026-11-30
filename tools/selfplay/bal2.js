const { chromium } = require('playwright'); const fs = require('fs'); const { INIT, DRIVER } = require('./sp.js');
const [w, W, R, out, lo, hi] = process.argv.slice(2); const OPPS = (process.env.OPPS || '').split(',').filter(Boolean); const DEF = process.env.DEF || '0';
(async () => {
  const b = await chromium.launch(); let p = null, used = 0;
  const fresh = async () => { if (p) await p.close(); p = await b.newPage({ viewport: { width: 800, height: 600 } }); await p.addInitScript(INIT); await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html')) + ''); await p.waitForTimeout(1000); await p.evaluate(DRIVER); used = 0; };
  await fresh(); const ids = (await p.evaluate(() => CP_BUILDS.map(b => b.id))).filter(i => i !== 'cp-maggot-lords' && (!OPPS.length || OPPS.includes(i))).slice(+lo, +hi);
  const ws = fs.createWriteStream(out, { flags: 'a' });
  for (const opp of ids.filter((_, i) => i % +W === +w)) for (let k = 0; k < +R; k++) for (const seat of ['p', 'a']) for (const role of ['attacker', 'defender']) {
    if (used++ > 55) await fresh();
    const seed = 2000 + k * 13 + (role === 'attacker' ? 0 : 7000) + (seat === 'a' ? 31 : 0);
    const r = await p.evaluate(async ([opp, seat, role, seed, DEF]) => { try { SP.seed = seed; SP.oldSide = null; AI2.on = false; SP.defReact = DEF === '1'; return await (seat === 'p' ? SP.play('cp-maggot-lords', opp, role, 40000) : SP.play(opp, 'cp-maggot-lords', role, 40000)); } catch (e) { return { err: String(e.stack || e).slice(0, 300) }; } }, [opp, seat, role, seed, DEF]);
    ws.write(JSON.stringify({ opp, seat, role, seed, ...r }) + '\n');
  }
  ws.end(); await b.close();
})();
