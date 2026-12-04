/* Joint Ops self-play: the kill team AI plays Breach against the rule-following NPOs.
   node tools/kt/joint-sim.js [games per pairing=6] [team ids comma list] [npo sets comma list] [turning point limit, 0 = none] [mission: breach|sabotage|escape] */
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const n = +(process.argv[2] || 6);
  const teams = (process.argv[3] || 'aod,pm,leg,kom').split(',');
  const sets = (process.argv[4] || 'mixed,horde,elite,brawl').split(',');
  const tpl = +(process.argv[5] || 0);
  const mission = process.argv[6] || 'breach';
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('file://' + path.resolve(__dirname, '../../index.html'));
  await page.waitForFunction(() => window.KTMode && window.KTMode.NPO);
  const rows = [];
  for (const team of teams) for (const set of sets) {
    const r = await page.evaluate(async ({ team, set, n, tpl, mission }) => {
      const KT = window.KTMode; const out = { win: 0, loss: 0, tps: [], npoLeft: [], opsLeft: [], err: 0, reasons: {} };
      let seed = 7;
      for (let i = 0; i < n; i++) {
        let s = (seed += 977) >>> 0; KT.setRng(() => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; });
        const layout = ['cross', 'corridor', 'open'][i % 3];
        const g = KT.newGame({ mode: 'watch', layout, joint: mission, npoSet: set, maxTp: tpl, pace: 0, ctrl: [KT.AI, KT.NPO], sides: [{ team, opts: KT.defaultOpts(team) }, { team: 'npo', opts: {} }] });
        g.pace = 0;
        try { const o = await KT.run(); if (o.winner === 0) out.win++; else out.loss++; out.reasons[o.reason.replace(/\d+/g, 'N')] = (out.reasons[o.reason.replace(/\d+/g, 'N')] || 0) + 1; }
        catch (e) { out.err++; out.reasons['ERR ' + e.message] = 1; }
        const G = KT.G(); out.tps.push(G.tp); out.npoLeft.push(G.ops.filter(o => !o.dead && o.side === 1).length); out.opsLeft.push(G.ops.filter(o => !o.dead && o.side === 0).length);
      }
      return out;
    }, { team, set, n, tpl, mission });
    const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
    rows.push({ team, set, win: r.win, games: n, avgTp: avg(r.tps), npoLeft: avg(r.npoLeft), opsLeft: avg(r.opsLeft), err: r.err, reasons: r.reasons });
    console.log(`${team.padEnd(5)} vs ${set.padEnd(6)}: players won ${r.win}/${n}, avg TP ${avg(r.tps)}, NPOs left ${avg(r.npoLeft)}, operatives left ${avg(r.opsLeft)}${r.err ? ', ERRORS ' + r.err : ''}`);
    if (r.err) console.log(r.reasons);
  }
  if (errs.length) console.log('page errors:', errs.slice(0, 5));
  await browser.close();
})();
