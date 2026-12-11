/* Variable Attacks (D6, D3, 2D6, D6+1...) are rolled for each model that fires, every time, and the dice tray shows that roll.
   Usage: node tools/tests/variable-attacks.js --lib lib.json --dets dets.json [--app index.html]
   Checks: Plague spewer (A D6, Torrent) from 2 models gives 2..12 attacks, not always 7; Torrent hits = attacks;
   recording the dice does not change the random stream (self-play stays identical); Rapid Fire and Blast still add on top;
   re-roll Attacks keeps a good first roll; the dice tray (step and manual modes) shows an Attacks row. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: false });
  const errs = []; page.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  const r = await page.evaluate(async () => {
    const res = [], ok = (name, cond, info) => res.push([name, !!cond, info === undefined ? '' : String(info)]);
    const b1 = IG.build(IG.random(3, { faction: 'Death Guard' }), 'x').b, b2 = IG.build(IG.random(5, { faction: 'Necrons' }), 'y').b;
    NEXT_B = { p: b1, a: b2 }; NEXT_CP = null; newGame(); NEXT_B = null;
    Object.assign(G, { stage: 'battle', phase: 'shooting', active: 'player', turnNo: 3, round: 2, phaseNo: 9 });
    G.units.forEach(x => { x.placed = true; x.reserve = false; });
    const l = LIB.find(x => x.name === 'Plague Marines' && !x.legends);
    const u = G.mkUnit('player', unitFromLib(l)); Object.assign(u, { alive: true, placed: true, reserve: false, faction: l.faction }); G.units.push(u);
    const e = G.units.find(v => v.side === 'ai' && v.alive); u.x = e.x + e.r + u.r + 4; u.y = e.y;
    let w = u.ranged.find(x => /spewer/i.test(x.name));
    if (!w) { const m = JSON.stringify(l).match(/\{[^{}]*"Plague spewer"[^{}]*\}/); w = Object.assign(JSON.parse(m[0]), { count: 2 }); u.ranged.push(w); }
    w.count = 2;
    const big = () => { const d = defOf(e); d.models = 99; d.cur = d.W; return d; };
    const run = (pp, rec) => resolve(pp, big(), rec);
    const p = profile(u, w, e, true, false);
    ok('Plague spewer is A D6 Torrent from 2 models', p.Aexpr.n === 1 && p.Aexpr.sides === 6 && p.torrent && p.models === 2, JSON.stringify(p.Aexpr) + ' models ' + p.models);
    const tot = {}; let sumOk = true, torOk = true;
    for (let i = 0; i < 600; i++) { const rec = { hit: [], wound: [], save: [], dmg: [] }, st = run(profile(u, w, e, true, false), rec); tot[st.A] = (tot[st.A] || 0) + 1;
      if (!rec.aRoll || rec.aRoll.length !== 2 || rec.aRoll.reduce((a, d) => a + d.v, 0) !== st.A) sumOk = false; if (st.hits !== st.A) torOk = false; }
    const ks = Object.keys(tot).map(Number);
    ok('Attacks vary across 2..12 (not always the 3.5 average x 2)', Math.min(...ks) <= 3 && Math.max(...ks) >= 11 && (tot[7] || 0) < 200, JSON.stringify(tot));
    ok('Attacks dice recorded, one D6 per model, summing to the total', sumOk);
    ok('Torrent: every attack hits', torOk);
    /* random stream unchanged by recording */
    const seeded = seed => { let s = seed; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; };
    const G0 = GR; GR = seeded(7); const a1 = run(profile(u, w, e, true, false), null); GR = seeded(7); const a2 = run(profile(u, w, e, true, false), { hit: [], wound: [], save: [], dmg: [] }); GR = G0;
    ok('Recording dice does not change the rolls', a1.A === a2.A && a1.dmg === a2.dmg && a1.wounds === a2.wounds, `${a1.A}/${a2.A}`);
    /* D3+1 flat, Rapid Fire and Blast still add */
    { const pp = Object.assign(profile(u, w, e, true, false), { Aexpr: parseDice('D3+1'), bonusA: 1, halfN: undefined, blast: false, models: 3 }), rec = { hit: [], wound: [], save: [], dmg: [] }, st = run(pp, rec);
      ok('D3+1 with Rapid Fire 1: dice + flat + bonus', rec.aRoll.length === 3 && rec.aRoll.every(d => d.v >= 1 && d.v <= 3) && st.A === rec.aRoll.reduce((a, d) => a + d.v, 0) + 3 + 3, `A ${st.A} dice ${rec.aRoll.map(d => d.v)}`); }
    { const pp = Object.assign(profile(u, w, e, true, false), { Aexpr: parseDice('D6'), bonusA: 0, blast: true, selModels: 10, models: 1 }), rec = { hit: [], wound: [], save: [], dmg: [] }, st = run(pp, rec);
      ok('Blast vs 10 models adds 2', st.A === rec.aRoll[0].v + 2, `A ${st.A} die ${rec.aRoll[0].v}`); }
    { const pp = Object.assign(profile(u, w, e, true, false), { Aexpr: parseDice('5'), models: 2 }), rec = { hit: [], wound: [], save: [], dmg: [] }, st = run(pp, rec);
      ok('Fixed Attacks: no Attacks dice', !rec.aRoll && st.A === 10, st.A); }
    /* re-roll Attacks keeps a roll at or above average, re-rolls one below */
    { let kept = true, single = true; for (let i = 0; i < 300; i++) { const pp = Object.assign(profile(u, w, e, true, false), { rrA: true, models: 1 }), rec = { hit: [], wound: [], save: [], dmg: [] }, st = run(pp, rec);
        if (rec.a && rec.a.length) { if (rec.a[0].r0 >= 4) kept = false; if (rec.aRoll.length !== 1 || rec.aRoll[0].v !== st.A) single = false; } else if (st.A < 4) kept = false; }
      ok('Re-roll Attacks keeps 4+ and re-rolls 1-3 once', kept && single); }
    /* dice tray */
    const tray = document.querySelector('#dice-tray');
    const trayHtml = async (mode) => {
      const old = diceMode; diceMode = mode; const rec = { hit: [], wound: [], save: [], dmg: [] }, pp = profile(u, w, e, true, false), d = defOf(e), before = totalModels(e), st = resolve(pp, d, rec);
      const pr = playTray({ u, w, t: e, p: pp, st, rec, snap: false, before, after: before, interactive: mode === 'step', manual: mode === 'manual' });
      await new Promise(r => setTimeout(r, 50));
      if (mode === 'step') { const b = tray.querySelector('[data-t="all"]'); if (b) b.click(); await new Promise(r => setTimeout(r, 900)); }
      const h = tray.innerHTML; diceMode = old;
      const done = tray.querySelector('[data-t="done"],[data-m="done"]'); if (done) done.click(); else { tray.hidden = true; tray.innerHTML = ''; G.trayOpen = false; }
      return { h, st };
    };
    { const { h, st } = await trayHtml('step'); ok('Step tray: Attacks row with the rolled dice', /Attacks: D6 for each of 2 models/.test(h) && new RegExp(`A D6 rolled per model: ${st.A} attack`).test(h), h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300)); }
    { const q0 = quizOn; quizOn = true; const { h } = await trayHtml('manual'); quizOn = q0;
      ok("Manual tray: asks how many dice for the number of attacks first, total hidden", /number of attacks/.test(h) && /rolled per model\)/.test(h), h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300)); }
    return res;
  });
  let bad = 0;
  for (const [n, pass, info] of r) { if (!pass) bad++; console.log(`${pass ? 'ok  ' : 'FAIL'} ${n}${info ? '  [' + info + ']' : ''}`); }
  if (errs.length) { console.log('page errors:', errs); bad++; }
  console.log(bad ? `${bad} failed` : `all ${r.length} passed`);
  await browser.close(); process.exit(bad ? 1 : 0);
})();
