/* Game records: points killed must count against armies whose list has no unit points (an imported list, an older save).
   Usage: node tools/tests/rec-points.js --lib lib.json --dets dets.json [--app index.html] [--seed 7]
   Plays one full game, Death Guard vs a Thousand Sons army whose units were saved with 0 points, and checks the record:
   the Thousand Sons units carry library points, the Death Guard side gets points killed, the side totals count every model
   removed (attacks and mortal wounds), and the feedback does not say "killed 0". Then it turns the record back into the
   old shape (0 points, no losses field) and checks that fixRec() repairs it without crashing. Exit code 1 on a failed check. */
const { openPages, playGame } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const seed = +(arg('seed') || 7), fails = [];
  const armies = await page.evaluate(() => {
    const pick = f => { for (let s = 1; s < 200; s++) { const g = IG.random(s, { faction: f }); const x = IG.build(g, 't' + f + s).b; if (x && x.units.length >= 3) return x; } return null; };
    const p = pick('Death Guard'), a = pick('Thousand Sons'); if (a) for (const u of a.units) u.pts = 0; return { p, a };
  });
  if (!armies.p || !armies.a) { console.log('could not generate the armies'); process.exit(1); }
  await page.evaluate(() => { window.__recs = []; GREC.add = async r => { window.__recs.push(JSON.parse(JSON.stringify(r))); }; });
  await playGame(page, armies.p, armies.a, 'attacker', seed, 300000);
  const r = await page.evaluate(() => {
    const g = window.__recs[0]; if (!g) return { err: 'no record saved' };
    /* a = the Thousand Sons side (saved with 0 points), p = the side that kills it; the self-play driver may swap who is 'player' */
    const ai = g.sides.findIndex(s => s.faction === 'Thousand Sons'), pi = 1 - ai, [p, a] = [g.sides[pi], g.sides[ai]], sp = GREC.score(g, pi), sa = GREC.score(g, ai), fb = GREC.feedback(g, pi).map(f => f.text);
    const lostModels = s => s.units.reduce((x, u) => x + (u.lostN || 0), 0), atkModels = s => s.units.reduce((x, u) => x + (u.mk || 0), 0);
    /* back to the shape saved before the fix: AI units at 0 points, kills priced at 0, no lostN / pl */
    const old = JSON.parse(JSON.stringify(g)); for (const s of old.sides) for (const u of s.units) { delete u.lostN; delete u.pl; if (s.faction === 'Thousand Sons') u.pts = 0; }
    for (const u of old.sides[pi].units) u.pk = 0;
    let fixed = null, err = '';
    try { GREC.fixRec(old); fixed = { aiPts: old.sides[ai].units.reduce((x, u) => x + u.pts, 0), est: !!old.ptsEst, pk: old.sides[pi].units.reduce((x, u) => x + u.pk, 0), score: GREC.score(old, pi), fb: GREC.feedback(old, pi).map(f => f.text), roll: GREC.rollup([old], '').U.length }; } catch (e) { err = e.message; }
    return { fac: g.sides.map(s => s.faction + ": " + s.units.map(u => u.name + " " + u.pts).join(", ")), rounds: g.rounds, aiPts: a.units.map(u => u.pts), pkUnits: p.units.reduce((x, u) => x + u.pk, 0), pkScore: sp.pk, plScore: sp.pl, aiPk: sa.pk,
      lostAi: lostModels(a), killedByAttacks: atkModels(p), fb, fixed, err, killEvents: (g.events || []).filter(e => e.k === 'kill').map(e => e.p) };
  });
  console.log(JSON.stringify({ ...r, fixed: r.fixed && { aiPts: r.fixed.aiPts, est: r.fixed.est, pk: Math.round(r.fixed.pk), des: r.fixed.score.des } }, null, 1));
  if (r.err) fails.push(r.err);
  else {
    if (r.aiPts.some(p => !(p > 0))) fails.push('a Thousand Sons unit has no points in the record: ' + r.aiPts.join(','));
    if (r.killedByAttacks > 0 && !(r.pkUnits > 0)) fails.push('Death Guard units slew models but have 0 points killed');
    if (r.lostAi > 0 && !(r.pkScore > 0)) fails.push('Thousand Sons lost models but the score says 0 points killed');
    if (r.lostAi < r.killedByAttacks) fails.push(`models lost (${r.lostAi}) fewer than models slain by attacks (${r.killedByAttacks})`);
    if (r.pkScore + 1e-6 < r.pkUnits - 1) fails.push(`side points killed ${r.pkScore} below the units' total ${r.pkUnits}`);
    if (r.fb.some(t => /killed 0\./.test(t)) && r.lostAi > 0) fails.push('feedback still says killed 0');
    if (r.killEvents.some(p => !(p > 0))) fails.push('a kill event has 0 points: ' + r.killEvents.join(','));
    if (!r.fixed) fails.push('fixRec crashed on an old record');
    else {
      if (!(r.fixed.aiPts > 0) || !r.fixed.est) fails.push('old record: AI points not filled in from the library');
      if (r.killedByAttacks > 0 && !(r.fixed.pk > 0)) fails.push('old record: points killed not shared out');
      if (r.fixed.fb.some(t => /killed 0\./.test(t)) && r.lostAi > 0) fails.push('old record: feedback still says killed 0');
    }
  }
  /* mortal wounds outside an attack (a Stratagem, Hazardous, an ability) still count as points lost */
  const mw = await page.evaluate(([pb, ab]) => {
    window.__recs = []; NEXT_B = { p: pb, a: ab }; NEXT_CP = null; newGame(); NEXT_B = null;
    const t = G.units.find(u => u.side === 'ai' && u.models > 1); if (!t) return { skip: 1 };
    G.round = 2; G.curAtt = null; const w = mW(t), before = t.models; applyMortal(t, w * 2); G.recSaved = 0; GREC.finish(true);
    const g = window.__recs[0]; if (!g) return { err: 'no record' };
    const ri = g.sides.findIndex(s => s.side === 'ai'), row = g.sides[ri].units.find(r => r.id === t.id);
    return { name: t.name, slain: before - t.models, lostN: row.lostN, pts: row.pts, pl: row.pl, pk: GREC.score(g, 1 - ri).pk };
  }, [armies.p, armies.a]);
  console.log('mortal wounds:', JSON.stringify(mw));
  if (mw.err) fails.push('mortal wounds: ' + mw.err);
  else if (!mw.skip && mw.slain > 0 && !(mw.lostN >= mw.slain && mw.pk > 0)) fails.push('models slain by mortal wounds not counted as points killed');
  await browser.close();
  if (fails.length) { console.log('FAIL\n- ' + fails.join('\n- ')); process.exit(1); }
  console.log('PASS');
})();
