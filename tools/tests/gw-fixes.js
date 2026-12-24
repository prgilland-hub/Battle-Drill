/* Games Workshop's rules changes (tools/gw/changes/*.json) laid over the datasheet library: every change must find its datasheet, weapon, ability,
   stratagem or enhancement, must be safe to apply twice, and the changed rules must work in a full-rules game.
   Usage: node tools/tests/gw-fixes.js --lib lib.json --dets dets.json [--app index.html] */
const fs = require('fs');
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const fails = await page.evaluate(([rawL, rawD]) => {
    const out = [], raw = JSON.parse(rawL).map(x => x.data || x), dets = JSON.parse(rawD), clone = x => JSON.parse(JSON.stringify(x)), str = JSON.stringify;
    let n = 0;
    /* the 2 December library does not hold these (options its own datasheet says can't be picked here, a detachment saved without its stratagems) */
    const GAP = /has no weapon (heavy wraithcannon|leaders bio weapons)|winged hive tyrant has no weapon|auxiliary cadre has no stratagem/, put = out.push.bind(out); out.push = m => GAP.test(m) ? 0 : put(m);
    for (const [page, F] of Object.entries(GW_FIX)) {
      const mine = f => gwPages(f)[0] === page || (page === 'space-marines' && gwPages(f).includes(page));
      for (const [k, f] of Object.entries(F.u || {})) {
        const us = raw.filter(u => mine(u.faction) && (k === '*' || (k[0] === '*' ? u.kw.includes(k.slice(1)) : gwKey(u.name) === k))); n++;
        if (!us.length) { out.push(`${page}: no datasheet ${k}`); continue; }
        const weaps = us.flatMap(u => [...u.ranged, ...u.melee, ...(u.wgOpts || []).flatMap(r => r.choices.flatMap(c => (c.add || []).map(a => a.w).filter(Boolean)))].map(w => gwKey(w.name)));
        for (const w of [...Object.keys(f.w || {}), ...(f.sw || []).flatMap(z => z.from)]) if (!weaps.includes(w)) out.push(`${page}: ${k} has no weapon ${w}`);
        for (const [a, p] of Object.entries(f.ab || {})) { const hit = us.flatMap(u => u.abilities).filter(x => gwAbKey(x.name) === a); if (!hit.length) out.push(`${page}: ${k} has no ability ${a}`); else if (p && p.sub && hit.every(x => gwSub(x.text, p.sub) === x.text)) out.push(`${page}: ${k}: the text change to ${a} matched nothing`); }
        for (const c of Object.keys(f.o || {})) if (!us.some(u => (u.wgOpts || []).some(r => r.choices.some(x => gwKey(x.name) === c)))) out.push(`${page}: ${k} has no option ${c}`);
        for (const u of us) { const a = clone(u); gwErrata(a, a.faction); const b = clone(a); gwErrata(b, b.faction); if (str(a) !== str(b)) out.push(`${u.name}: applying twice changes it again`);  }
      }
      for (const [k, f] of Object.entries(F.d || {})) {
        const d = dets.find(d => mine(d.faction) && gwKey(d.name) === k); n++; if (!d) { out.push(`${page}: no detachment ${k}`); continue; }
        for (const s of Object.keys(f.s || {})) if (!(d.strats || []).some(x => gwKey(x.name) === s)) out.push(`${page}: ${k} has no stratagem ${s}`);
        for (const s of Object.keys(f.h || {})) if (!(d.enh || []).some(x => gwKey(x.name) === s)) out.push(`${page}: ${k} has no enhancement ${s}`);
        const a = gwFixDet(clone(d), d.faction), b = gwFixDet(clone(a), a.faction);
        if (str(a) !== str(b)) out.push(`${k}: applying twice changes it again`);
        for (const [q, p] of Object.entries(f.s || {})) if (p.sub) { const s = (d.strats || []).find(x => gwKey(x.name) === q); if (s && gwSub(s.text, p.sub) === s.text) out.push(`${k}: the text change to ${q} matched nothing`); }
        if (f.r && f.r.sub && gwSub(d.ruleText, f.r.sub) === d.ruleText) out.push(`${k}: the rule text change matched nothing`);
      }
    }
    if (n < 80) out.push(`only ${n} entries checked`);
    return out;
  }, [fs.readFileSync(arg('lib'), 'utf8'), fs.readFileSync(arg('dets'), 'utf8')]);
  fails.push(...await page.evaluate(() => {
    gwApplyLib(); gwApplyDets();
    const out = [], eq = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) out.push(`${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
    /* ---- every detachment with new effects: they are on the right units in a game ---- */
    const army = (f, id) => { for (let s = 1; s < 60; s++) { const r = IG.build(IG.random(s, { faction: f, dets: id ? [id] : undefined }), 'x' + s); if (r.b.units.length > 2) return r.b; } };
    const game = (p, a) => { NEXT_B = { p, a }; NEXT_CP = null; newGame(); NEXT_B = null; G.stage = 'battle'; G.round = 1; G.phaseNo = 1; G.turnNo = 1; G.phase = 'shooting'; G.active = 'player'; };
    const dg = army('Death Guard'), base = dg;
    for (const [page, F] of Object.entries(GW_FIX)) for (const [k, f] of Object.entries(F.d || {})) {
      const d = DETS.find(d => gwPages(d.faction)[0] === page && gwKey(d.name) === k) || DETS.find(d => gwPages(d.faction).includes(page) && gwKey(d.name) === k); if (!d || !f.e) continue;
      let b; try { b = army(d.faction, d.id); } catch (e) { b = null; } if (!b) { if (!/bastions|helhunt/.test(k)) out.push(`${k}: no army to test with`); continue; }
      game(b, base); const all = G.units.filter(u => u.side === 'player');
      for (const e of f.e) if (e.who === 'all' && e.fx && !all.every(u => fxAll(u).some(x => x.t.join(' ') === e.fx))) out.push(`${k}: ${e.fx} is missing from a unit`);
      if (f.e.every(e => e.who !== 'all') && all.some(u => (u.kw || []).some(q => f.e.some(e => (e.who || []).includes(q)))) && !all.some(u => f.e.some(e => (e.fx && fxAll(u).some(x => x.t.join(' ') === e.fx)) || e.T || e.ab || e.inv || e.range))) out.push(`${k}: nobody has its effects`);
    }

    /* ---- the changed rules, on a bare table ---- */
    game(dg, dg); TERRAIN.splice(0);
    const lib = (f, n) => LIB.find(u => u.faction === f && u.name === n), put = (side, f, n, x, y) => { const L = lib(f, n); if (!L) { out.push(`no datasheet ${n}`); return null; } const u = MK_UNIT(side, unitFromLib(L)); u.placed = true; u.x = x; u.y = y; G.units.push(u); return u; };
    const clear = () => { G.units.length = 0; };
    const give = (u, ...fx) => { u.abilities.push({ name: 'Test', text: '', fx }); return u; }, gun = (u, extra, t) => profile(u, Object.assign({ name: 'Test gun', range: 48, A: '2', skill: 3, S: 5, AP: 1, D: '1' }, extra), t, true, false);
    clear();
    const pm = put('player', 'Death Guard', 'Plague Marines', 10, 20), foe = give(put('ai', 'Death Guard', 'Plague Marines', 34, 20), 'shroud');
    eq('shrouded: Stealth beyond 12", not within', [hasStealth(foe, pm), (foe.x = 20, hasStealth(foe, pm))], [true, false]); foe.x = 34;
    G.cpMode = true; eq('Combat Patrol keeps its own rules', hasStealth(foe, pm), false); G.cpMode = false;
    eq('blast 2 / blast / none', [gun(pm, { xkw: ['BLAST 2'] }, foe).blast, gun(pm, { blast: true }, foe).blast, gun(pm, {}, foe).blast], [2, 1, 0]);
    foe.epi = { ph: G.phaseNo, side: 'player' }; give(pm, 'mod ignore-cover ranged vs-epi'); foe.abilities.pop();
    eq('Enemy Position Identified ignores cover', profile(pm, { name: 'Test gun', range: 48, A: '2', skill: 3, S: 5, AP: 1, D: '1' }, foe, true, true).cover, false); foe.epi = null;
    eq('and not without it', profile(pm, { name: 'Test gun', range: 48, A: '2', skill: 3, S: 5, AP: 1, D: '1' }, foe, true, true).cover, true);
    G.gwPrey = { player: { turn: G.turnNo, id: foe.id } }; give(pm, 'mod sus1 vs-marked'); eq('Marked Prey', gun(pm, {}, foe).sustained, 1); G.gwPrey = null; eq('no prey', gun(pm, {}, foe).sustained, 0);
    eq('detection range', detRange(foe) - (give(foe, 'det-range -3'), detRange(foe)), 3);
    foe.gwDet = { ph: G.phaseNo, n: 3 }; eq('prey-marked cancels it out', detRange(foe), 15); foe.gwDet = null;

    clear(); const cast = put('ai', 'Imperial Knights', 'Knight Castellan', 40, 20), arm = put('ai', 'Imperial Knights', 'Armiger Helverin', 34, 20), pm2 = put('player', 'Death Guard', 'Plague Marines', 10, 20);
    if (cast && arm) { eq('Ion Aegis: Feel No Pain 6+ near the Castellan', defOf(arm).fnp, 6); arm.y = 44; arm.x = 10; eq('and not far away', !defOf(arm).fnp || defOf(arm).fnp > 6, true); }

    clear(); const cl = put('player', 'Genestealer Cults', 'Achilles Ridgerunners', 10, 20), t2 = put('ai', 'Death Guard', 'Plague Marines', 26, 20), pal = put('player', 'Genestealer Cults', 'Neophyte Hybrids', 10, 26) || put('player', 'Genestealer Cults', 'Primus', 10, 26);
    if (cl && pal) { const ap = gun(pal, {}, t2).AP; cl.gwShotAt = { ph: G.phaseNo, l: [{ t: t2.id, hit: true, arc: false }] }; gwAfterShot(cl); eq('Crossfire: friends get +1 AP', gun(pal, {}, t2).AP, ap + 1); G.turnNo++; G.phaseNo++; eq('until the end of the turn', gun(pal, {}, t2).AP, ap); }

    clear(); const v = give(put('player', 'Leagues of Votann', 'Hearthkyn Warriors', 10, 20), 'gw-suppress any'), t3 = put('ai', 'Death Guard', 'Plague Marines', 26, 20);
    v.gwShotAt = { ph: G.phaseNo, l: [{ t: t3.id, hit: true }] }; gwAfterShot(v); eq('Graviton Vault suppresses what it hits', !!t3.suppressed, true);

    clear(); const ab = put('player', 'Necrons', 'Annihilation Barge', 10, 20), t4 = put('ai', 'Death Guard', 'Plague Marines', 26, 20); let hurt = 0;
    const w0 = () => totalModels(t4) * 100 + (t4.cur || 0); const R0 = Math.random; ab.gwShotAt = { ph: G.phaseNo, l: [{ t: t4.id, hit: true, arc: true }] }; Math.random = () => .99; hurt = w0(); gwAfterShot(ab); Math.random = R0; eq('Malevolent Arcing wounds on a 5+', w0() < hurt, true);

    /* the Thousand Sons' Flow of Magic */
    clear(); const ts = put('player', 'Thousand Sons', 'Rubric Marines', 30, 22); for (const o of OBJ) { o.ctl = null; } eq('no objectives, no Flow of Magic', gwFlow(ts), false);
    for (const [f, n, a] of [['Chaos Knights', 'Knight Desecrator', 'Obsessive Ruthlessness'], ['Space Marines', 'Lion El\'jonson', 'Martial Exemplar']]) { const L = lib(f, n); if (L && !L.abilities.some(x => gwAbKey(x.name) === gwAbKey(a) && (x.fx || []).length)) out.push(`${n}: ${a} has no effect in the simulator`); }

    /* maps: 45, sixteen footprints each, every footprint and objective mirrored across the centre */
    eq('maps', LAYOUTS.length, 45);
    for (const L of LAYOUTS) {
      const n = `map ${L.a} / ${L.b} ${L.l}`, c = L.t.map(P => [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length]);
      if (c.length !== 16 || c.some(p => !c.some(q => Math.hypot(60 - p[0] - q[0], 44 - p[1] - q[1]) < 1.6))) out.push(`${n}: footprints are not mirrored`);
      if (L.o.length < 5 || L.o.some(o => !ptInPoly(o[1], o[2], L.t[o[3]]))) out.push(`${n}: an objective is outside its terrain`);
    }

    /* wargear GW charges for */
    const gear = (f, n, picks, m) => { const u = lib(f, n), opt = {}; if (!u) return 'no ' + n; for (const [q, v] of picks || []) { const r = u.wgOpts.find(r => !(r.id in opt) && r.choices.some(c => c.name.includes(q))); if (!r) return 'no ' + q; opt[r.id] = r.perN ? v : r.choices.findIndex(c => c.name.includes(q)); } return gwGear(u, { off: {}, cnt: {}, add: [], opt }, m || u.models); };
    eq('Forgefiend, one / three ectoplasma cannons', [gear('Chaos Space Marines', 'Forgefiend'), gear('Chaos Space Marines', 'Forgefiend', [['1 ectoplasma']]), gear('Chaos Space Marines', 'Forgefiend', [['2 ectoplasma'], ['1 ectoplasma']])], [0, 5, 15]);
    eq('Leman Russ: its lascannon, plus two plasma cannons', [gear('Astra Militarum', 'Leman Russ Battle Tank'), gear('Astra Militarum', 'Leman Russ Battle Tank', [['plasma cannons']])], [5, 15]);
    eq('Ravager: three dark lances', gear('Drukhari', 'Ravager'), 15); eq('Fireknives: a missile pod each, then two', [gear("T'au Empire", 'Crisis Fireknife Battlesuits'), gear("T'au Empire", 'Crisis Fireknife Battlesuits', [['1 missile pod', 3]])], [15, 30]);
    eq('Meganobz: one twin killsaws', gear('Orks', 'Meganobz', [['1 Twin Killsaws', 1]]), 5); eq('no priced wargear', gear('Death Guard', 'Plague Marines'), 0);
    B.faction = 'Drukhari'; B.dets = []; B.det = null; B.enh = {}; const rv = lib('Drukhari', 'Ravager'); B.roster = [{ key: 1, id: rv.id, models: 1, pts: 110, leadTo: null }]; eq('army total includes it', rosterPts(), 125);

    /* stratagem cards and enhancements that changed */
    for (const id of ['methodical-brutality', 'primed-and-readied', 'close-range-shoot-out', 'unwavering-accuracy', 'claimed-for-the-dark-gods', 'flush-the-quarry', 'untrammelled-ferocity', 'experimental-modifications']) if (!GS[id]) out.push(`no card ${id}`);
    for (const p of Object.values(GW_FIX)) for (const [dn, d] of Object.entries(p.d || {})) for (const [k, h] of Object.entries(d.h || {})) if (h.x && !ENH_FX[(h.n || h.k || k).toLowerCase()]) out.push(`${dn}: ${k} has no effect`);
    return out;
  }));
  await browser.close();
  console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'gw-fixes: all checks passed'); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
