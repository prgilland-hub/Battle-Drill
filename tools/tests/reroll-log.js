/* Re-roll display: every re-rolled die names the rule that re-rolled it, and the battle log says so.
   Usage: node tools/tests/reroll-log.js [--app index.html] [--p cp-maggot-lords] [--a cp-vengeful-brethren] [--n 4]
   Plays self-play games, captures every log line, and checks: (1) re-roll lines appear, (2) none falls back to the generic "Re-roll" name,
   (3) a direct resolve() with a known source records first and second values and the source. Prints the re-roll lines grouped by rule. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const app = path.resolve(A.app || 'index.html'), html = fs.readFileSync(app, 'utf8');
const drv = fs.readFileSync(path.join(__dirname, '../sp/sp-page.js'), 'utf8');
(async () => {
  const browser = await chromium.launch(); const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 300)));
  await page.route('**/*', r => r.request().url().startsWith('http://sp.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  await page.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, 0, ...a); window.requestAnimationFrame = f => st(() => f(performance.now()), 16); try { localStorage.clear(); } catch (e) { } });
  await page.goto('http://sp.local/'); await page.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function');
  await page.evaluate(drv);
  const fails = [];
  /* 1. unit check of resolve() */
  const u = await page.evaluate(() => {
    const p = { models: 1, Aexpr: parseDice('20'), skill: 4, S: 4, T: 4, AP: 0, Dexpr: parseDice('D6'), Sv: 7, W: 99, hitMod: 0, woundMod: 0, rrHit: 'all', rrWound: '1s', rrDmg: true, notes: [], rrSrc: rrMk() };
    rrAdd(p.rrSrc, 'hit', 'Test Banner', 'all'); rrAdd(p.rrSrc, 'wound', 'Test Lord', '1s'); rrAdd(p.rrSrc, 'dmg', 'Test Relic');
    const rec = { hit: [], wound: [], save: [], dmg: [] }; resolve(p, { models: 1, cur: 99, W: 99 }, rec);
    return { hit: rec.hit.filter(d => d.rr), wound: rec.wound.filter(d => d.rr), dmg: rec.dmg.filter(d => d.rr), sum: rrSummary(rec) };
  });
  if (!u.hit.length || u.hit.some(d => d.rrBy !== 'Test Banner' || !(d.r0 >= 1 && d.r0 <= 3))) fails.push('hit re-rolls not traced: ' + JSON.stringify(u.hit.slice(0, 3)));
  if (u.wound.some(d => d.rrBy !== 'Test Lord' || d.r0 !== 1)) fails.push('wound re-rolls of 1 not traced: ' + JSON.stringify(u.wound.slice(0, 3)));
  if (u.dmg.some(d => d.rrBy !== 'Test Relic')) fails.push('damage re-rolls not traced');
  console.log('resolve():', u.sum.join(' | '));
  /* 2. games */
  const n = +(A.n || 4), lines = [];
  for (let i = 0; i < n; i++) {
    const r = await page.evaluate(async ([p, a, i]) => {
      const out = []; const L0 = log; window.log = function (h, c) { if (typeof h === 'string' && /↻|re-roll/i.test(h)) out.push(h.replace(/<[^>]+>/g, '')); return L0.apply(this, arguments); };
      try { await SP.play(p, a, i % 2 ? 'defender' : 'attacker', { seed: 500 + i, maxMs: 120000, defReact: true }); } catch (e) { out.push('ERR ' + e); }
      window.log = L0; return out;
    }, [A.p || 'cp-maggot-lords', A.a || 'cp-vengeful-brethren', i]);
    lines.push(...r);
  }
  const rr = lines.filter(l => l.startsWith('↻'));
  if (!rr.length) fails.push('no re-roll lines in ' + n + ' games');
  const generic = rr.filter(l => /: Re-roll re-rolled|one re-roll re-rolled/.test(l));
  if (generic.length) fails.push('re-rolls with no named source: ' + generic.slice(0, 3).join(' || '));
  const by = {}; for (const l of rr) for (const m of l.matchAll(/(?:: |; )([^:;]+?) re-rolled (?:a |\d+ )([a-zA-Z ]+?)s? \(/g)) { const k = m[1] + ' / ' + m[2]; by[k] = (by[k] || 0) + 1; }
  console.log('re-roll log lines:', rr.length); for (const [k, v] of Object.entries(by).sort((a, b) => b[1] - a[1])) console.log('  ', v, k);
  console.log('sample:\n  ' + rr.slice(0, 6).join('\n  '));
  if (errs.length) fails.push('page errors: ' + errs.slice(0, 3).join(' | '));
  await browser.close();
  if (fails.length) { console.log('FAIL\n' + fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
