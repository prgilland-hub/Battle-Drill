#!/usr/bin/env node
/* Run self-play games in headless Chromium.
   node tools/sp/run.js --app index.html --p cp-maggot-lords --a cp-frenzied-reavers --n 20 --seed 1 --workers 4 [--setup "js"] [--out file.jsonl] [--defreact 1] [--metrics 1 (per-unit damage/kills, objectives, strats in --out)] [--aireact 1 (the side not taking its turn uses the AI's own Overwatch / Rapid Ingress / Heroic Intervention / Smokescreen logic)]
   --setup is page JS run before each newGame(); --after is page JS run right after it, e.g. --after "G.diff.ai='recruit'" (side 'ai' is army --a).
   Handicaps: --after "G.hcap.ai={cp:1,vp:0}" or "G.vp.player.hc=5".
   Each game alternates which side is Attacker. Prints a summary; writes one JSON line per game with --out. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const app = path.resolve(A.app || 'index.html'), n = +(A.n || 10), seed0 = +(A.seed || 1), W = +(A.workers || 4), maxMs = +(A.maxms || 180000);
const drv = fs.readFileSync(path.join(__dirname, 'sp-page.js'), 'utf8');
const html = fs.readFileSync(app, 'utf8');
(async () => {
  const browser = await chromium.launch();
  const jobs = []; for (let i = 0; i < n; i++) jobs.push(i);
  const out = [];
  async function worker() {
    const ctx = await browser.newContext(); const page = await ctx.newPage();
    await page.route('**/*', r => r.request().url().startsWith('http://sp.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
    await page.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, 0, ...a); window.requestAnimationFrame = f => st(() => f(performance.now()), 16); try { localStorage.clear(); } catch (e) { } });
    await page.goto('http://sp.local/'); await page.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function');
    await page.evaluate(drv);
    while (jobs.length) {
      const i = jobs.shift(), seed = seed0 + i, roleP = i % 2 ? 'defender' : 'attacker';
      const r = await page.evaluate(([p, a, roleP, seed, setup, maxMs, after, defReact, metrics, aiReact]) => SP.play(p, a, roleP, { seed, maxMs, defReact, metrics, aiReact, setup: setup ? new Function(setup) : null, after: after ? new Function(after) : null }), [A.p, A.a, roleP, seed, A.setup || '', maxMs, A.after || '', !!+(A.defreact || 0), !!+(A.metrics || 0), !!+(A.aireact || 0)]).catch(e => ({ err: String(e) }));
      r.seed = seed; r.roleP = roleP; out.push(r);
      if (A.out) fs.appendFileSync(A.out, JSON.stringify(Object.assign({ p: A.p, a: A.a, tag: A.tag || '' }, { pv: r.p, av: r.a, winner: r.winner, seed, roleP, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms }, A.metrics ? { m: r.m } : {})) + '\n');
      if (A.v) console.log(JSON.stringify(r).slice(0, 300));
    }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: Math.min(W, n) }, worker));
  await browser.close();
  const w = out.filter(r => r.winner === 'p').length, l = out.filter(r => r.winner === 'a').length, d = out.filter(r => r.winner === 'draw').length, bad = out.filter(r => !['p', 'a', 'draw'].includes(r.winner) || r.err);
  const avg = k => (out.reduce((s, r) => s + (+r[k] || 0), 0) / out.length).toFixed(1);
  console.log(`${A.p} vs ${A.a} ${A.tag || ''}: ${w}-${l}-${d} (P win ${(100 * (w + d / 2) / out.length).toFixed(0)}%), VP ${avg('p')} vs ${avg('a')}, errors/timeouts ${bad.length}`);
  for (const b of bad.slice(0, 3)) console.log('  ', b.seed, b.winner, String(b.err).slice(0, 400));
})();
