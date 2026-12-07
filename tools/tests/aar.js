#!/usr/bin/env node
/* After-action report: play self-play games, then build the report for each saved record.
   node tools/tests/aar.js [--app index.html] [--p cp-maggot-lords] [--a cp-frenzied-reavers] [--n 3] [--seed 1] [--shot dir] [--out records.json] [--lib lib.json --dets dets.json]
   Checks: every game saves a v2 record with turn snapshots and objective snapshots; the report and its text build without errors
   for the new record and for an old-style copy (new fields stripped); the game-over banner button opens the report.
   --shot saves screenshots of the report and of a game in Game records. Exit code 1 on a failed check. */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const app = path.resolve(A.app || 'index.html'), N = +(A.n || 3), seed0 = +(A.seed || 1);
const drv = fs.readFileSync(path.join(__dirname, '..', 'sp', 'sp-page.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const html = fs.readFileSync(app, 'utf8'); const fails = [], recs = [];
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: A.shot ? 2 : 1 }); const p = await ctx.newPage(); const errs = [];
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  await p.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, 0, ...a); try { localStorage.clear(); } catch (e) { } });
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function');
  if (A.lib && A.dets) { await p.evaluate(fs.readFileSync(path.join(__dirname, '..', 'incursion', 'gen-page.js'), 'utf8')); await p.evaluate(([l, d]) => { if (typeof IG !== 'undefined' && IG.load) IG.load(JSON.parse(l), JSON.parse(d)); }, [fs.readFileSync(A.lib, 'utf8'), fs.readFileSync(A.dets, 'utf8')]); }   /* library points: the report counts points instead of wounds */
  await p.evaluate(drv); await p.evaluate(() => { GREC.recAll = true; });
  for (let i = 0; i < N; i++) {
    const r = await p.evaluate(([pa, aa, role, seed]) => SP.play(pa, aa, role, { seed, maxMs: 240000, defReact: true }), [A.p || 'cp-maggot-lords', A.a || 'cp-frenzied-reavers', i % 2 ? 'defender' : 'attacker', seed0 + i]);
    const chk = await p.evaluate(() => {
      const g = GREC.last; if (!g || g.id !== G.recId) return { err: 'no record saved' };
      const kinds = {}; for (const e of g.events) kinds[e.k] = (kinds[e.k] || 0) + 1;
      const out = { id: g.id, v: g.v, rounds: g.rounds, vp: g.sides.map(s => s.vp), kinds, objs: g.objs.length };
      try { for (const i of [0, 1]) { const M = AAR.model(g, i); AAR.html(g, i); const t = AAR.text(g, i); if (i === 0) { out.turning = M.turning.length; out.lost = M.lost.length; out.declined = M.declined.length; out.cpDeaths = M.cpDeaths.length; out.long = M.longCharges.length; out.tgt = M.targets.length; out.idle = M.idle.length; out.textLen = t.length; out.take = M.take.map(x => x.text); } } } catch (e) { out.err = 'new: ' + e.stack; }
      try { const old = JSON.parse(JSON.stringify(g)); delete old.v; delete old.objs; old.events = old.events.filter(e => !['tend', 'offer', 'chgTry', 'tgt'].includes(e.k)).map(e => { const x = Object.assign({}, e); delete x.os; delete x.near; delete x.ph; delete x.a; delete x.t; delete x.cp; return x; }); AAR.model(old, 0); AAR.html(old, 0); AAR.text(old, 0); } catch (e) { out.err = (out.err || '') + ' old: ' + e.stack; }
      out.unit = AAR.model(g, 0).unit;
      return out;
    });
    console.log(`game ${i + 1}: ${r.winner} ${r.p}-${r.a} r${r.rounds}${r.err ? ' ERR ' + String(r.err).slice(0, 200) : ''}`);
    console.log('  ', JSON.stringify(chk).slice(0, 900));
    recs.push(chk);
    if (chk.err) fails.push(chk.err);
    if (r.winner === 'timeout') fails.push('game timed out');
    if (!chk.err && (!chk.kinds.tend || !chk.kinds.obj || chk.v !== 2)) fails.push('record lacks turn or objective snapshots');
  }
  /* decision-check recording on the final board: an idle unit, a long charge attempt, and how the report reads them */
  const dc = await p.evaluate(() => {
    const st = G.stage; G.stage = 'battle'; const out = {};
    try {
      const u = aliveSide('player').find(x => x.placed && !x.reserve && x.x >= 0 && !OBJ.some(o => objIn(x, o))); if (!u) return { skip: 'no unit off objectives' };
      resetFlags(u); GREC.turnEnd('player'); const te = G.rec.events.filter(e => e.k === 'tend').pop(); out.idle = (te.idle || []).some(x => x.u === u.name);
      GREC.charge(u, false, null, 7); const ct = G.rec.events.filter(e => e.k === 'chgTry').pop(); out.chg = !aliveSide('ai').some(e => e.placed && !e.reserve && e.x >= 0) || (!!ct && ct.u === u.name && typeof ct.d === 'number');
      const g = JSON.parse(JSON.stringify(GREC.last)); g.events.push({ r: 2, s: 'player', k: 'chgTry', ph: 'charge', a: 'player', t: 3, u: 'Test Unit', d: 10.2, roll: 6 }, { r: 2, s: 'player', k: 'tend', a: 'player', t: 3, idle: [{ u: 'Idle Unit', d: 30, rg: 24, p: 90 }] }, { r: 3, s: 'player', k: 'tend', a: 'player', t: 5, idle: [{ u: 'Idle Unit', d: 28, rg: 24, p: 90 }] });
      const M = AAR.model(g, 0); out.long = M.longCharges.some(c => c.e.u === 'Test Unit' && c.need === 11 && Math.abs(c.p - 3 / 36) < 1e-9); out.idleM = M.idle[0] && M.idle[0].u === 'Idle Unit' && M.idle[0].n === 2 && M.idle[0].far === 2;
      out.offers = GREC.last.events.filter(e => e.k === 'offer').map(e => e.used).join('');
    } catch (e) { out.err = e.stack; } finally { G.stage = st; }
    return out;
  });
  console.log('decision checks:', JSON.stringify(dc));
  if (!dc.skip && (dc.err || !dc.idle || !dc.chg || !dc.long || !dc.idleM)) fails.push('decision checks: ' + JSON.stringify(dc).slice(0, 300));
  /* the banner button opens the report */
  const ui = await p.evaluate(() => { battleStarted = true; setupOpen = false; showTab && showTab('battle'); render(); const btn = document.querySelector('#b-banner [data-aar]'); if (!btn) return 'no banner button'; btn.click(); return 'ok'; });
  await p.waitForTimeout(300);
  const modal = await p.evaluate(() => { const m = document.querySelector('#modal'); return m && !m.hidden ? [...m.querySelectorAll('h3')].map(h => h.textContent.trim()) : null; });
  console.log('banner:', ui, 'report sections:', JSON.stringify(modal));
  if (ui !== 'ok' || !modal || modal.length < 7) fails.push('banner button did not open the report');
  if (A.shot) {
    fs.mkdirSync(A.shot, { recursive: true });
    await p.screenshot({ path: path.join(A.shot, 'aar-report-dark.png') });
    const hh = await p.evaluate(() => { const box = document.querySelector('#modal-box'); box.style.maxHeight = 'none'; box.style.overflow = 'visible'; return box.scrollHeight + 60; });
    await p.setViewportSize({ width: 1280, height: Math.min(8000, hh) }); await p.waitForTimeout(200);
    const box = await p.$('#modal-box'); await box.screenshot({ path: path.join(A.shot, 'aar-report-full-dark.png') });
    await p.evaluate(() => closeModal()); await p.setViewportSize({ width: 1280, height: 900 });
  }
  /* Game records: each game has a report button */
  const rec = await p.evaluate(async () => { closeModal(); showTab('armies'); armSub('records'); await renderRecords(); await new Promise(r => setTimeout(r, 50)); const bs = document.querySelectorAll('#arm-sub-records [data-aar]'); if (!bs.length) return 'no record buttons'; bs[0].click(); await new Promise(r => setTimeout(r, 300)); return !document.querySelector('#modal').hidden && document.querySelector('#modal-box.aar') ? 'ok ' + bs.length : 'did not open'; });
  console.log('game records:', rec); if (!/^ok/.test(rec)) fails.push('records button: ' + rec);
  if (A.shot) { await p.evaluate(() => { closeModal(); const d = document.querySelector('#arm-sub-records details.rec-g'); if (d) { d.open = true; d.scrollIntoView(); } }); await p.waitForTimeout(200); const d = await p.$('#arm-sub-records details.rec-g'); if (d) await d.screenshot({ path: path.join(A.shot, 'aar-records-button.png') }).catch(() => { }); }
  if (A.out) fs.writeFileSync(A.out, JSON.stringify(await p.evaluate(() => GREC.list), null, 0));
  if (errs.length) console.log('page errors:', errs.slice(0, 5));
  await b.close();
  if (fails.length) { console.log('FAIL', fails.slice(0, 5)); process.exit(1); }
  console.log('PASS');
})();
