/* The Points history tab: its latest prices must equal the ones the builder uses, and every faction must draw.
   Usage: node tools/tests/points-history.js [--app index.html] [--shots folder] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const html = fs.readFileSync(path.resolve(arg('app') || 'index.html'), 'utf8'), b = await chromium.launch(), errs = [], shots = arg('shots');
  const open = async o => {
    const p = await (await b.newContext(o)).newPage(); p.on('pageerror', e => errs.push(String(e)));
    await p.route('**/*', r => r.request().url() === 'http://sp.local/' ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
    await p.goto('http://sp.local/'); await p.waitForFunction(() => typeof GW_PTS !== 'undefined' && typeof showTab === 'function');
    return p;
  };
  const p = await open({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: shots ? 2 : 1 });
  await p.click('.tabs button[data-tab="history"]'); await p.waitForSelector('#hist-root .row1', { timeout: 8000 });
  if (shots) await p.screenshot({ path: path.join(shots, 'history-top.png') });
  const fails = await p.evaluate(() => {
    const H = BD_POINTS, now = H.versions.length - 1, out = []; let n = 0;
    if (H.versions[now].v !== GW_PTS.v) return [`history ends at v${H.versions[now].v}, the app uses v${GW_PTS.v}: run python3 tools/gw/gw.py history`];
    for (const [f, F] of Object.entries(H.factions)) for (const u of Object.values(F.u)) {
      const row = (GW_PTS.u[f] || {})[gwKey(u.n)], live = Object.keys(u.s).filter(s => !s.includes('+') && !/[b-z]$/.test(s) && BDHIST.at(u.s[s], now));
      if (!live.length) continue; if (!row) { out.push(`${f}: ${u.n} is not in the app's prices`); continue; }
      for (const s of live) { const i = row[0][1].findIndex((x, k) => k % 2 === 0 && x === +s); n++; if (row[0][1][i + 1] !== BDHIST.at(u.s[s], now)) out.push(`${f}: ${u.n} ${s}: ${BDHIST.at(u.s[s], now)} against ${row[0][1][i + 1]}`); }
    }
    if (n < 1000) out.push(`only ${n} prices compared`);
    const dg = H.factions['death-guard'], pm = dg.u['plague marines'].s['5'];
    if ([0, 6, 20, 21].map(i => BDHIST.at(pm, i)).join() !== '90,95,90,100') out.push('Plague Marines history is wrong');
    if (!BDHIST.changes(dg, 21).up.some(t => /^Typhus/.test(t))) out.push('Typhus is missing from the v1.7 rises');
    return out;
  });
  for (const f of await p.$$eval('[data-h=fac] option', o => o.map(x => x.value))) {
    await p.selectOption('[data-h=fac]', f); if (!await p.$('#hist-root .row1') || /NaN|undefined/.test(await p.innerHTML('#hist-root'))) fails.push(f + ' does not draw');
  }
  await p.selectOption('[data-h=fac]', 'death-guard');
  for (const s of ['dn', 'pc', 'cost', 'name', 'up']) await p.selectOption('[data-h=sort]', s);
  for (const n of ['21', '20', '12']) { if (await p.$(`[data-h=from] option[value="${n}"]`)) { await p.selectOption('[data-h=from]', n); if (/NaN|undefined/.test(await p.innerHTML('#hist-root'))) fails.push('from ' + n); } }
  await p.selectOption('[data-h=from]', '0'); await p.click('[data-u="plague marines"]'); await p.focus('[data-ch] svg'); await p.keyboard.press('ArrowLeft');
  if (!/90 pts/.test(await p.innerText('[data-ch] .tipbox'))) fails.push('chart read-out is wrong');
  await p.click('[data-h=gone]'); if (!/last listed/.test(await p.innerText('#hist-root'))) fails.push('dropped units do not show');
  await p.click('[data-h=gone]');
  if (shots) {
    await p.locator('[data-u="plague marines"]').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(shots, 'history-unit.png') });
    await p.locator('.log').scrollIntoViewIfNeeded(); await p.locator('#hist-root .log').screenshot({ path: path.join(shots, 'history-log.png') });
    const m = await open({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: 'dark' });
    await m.click('#sb-open'); await m.click('.tabs button[data-tab="history"]'); await m.waitForSelector('#hist-root .row1', { timeout: 8000 }); await m.waitForTimeout(500); await m.screenshot({ path: path.join(shots, 'history-phone.png') });
    await m.locator('.rows').scrollIntoViewIfNeeded(); await m.click('[data-u="typhus"]'); await m.screenshot({ path: path.join(shots, 'history-phone-units.png') });
    fails.push(...await m.evaluate(() => document.documentElement.scrollWidth > innerWidth ? ['phone layout is wider than the screen'] : []));
  }
  await b.close(); fails.push(...errs);
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'points history: OK'); process.exit(fails.length ? 1 : 0);
})();
