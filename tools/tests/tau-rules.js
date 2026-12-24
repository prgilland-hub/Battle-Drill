/* T'au Empire in full games: For the Greater Good, the detachment rules that build on it, and the two enhancements that do.
   Usage: node tools/tests/tau-rules.js --lib lib.json --dets dets.json [--app index.html] */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const res = await page.evaluate(async () => {
    { let s = 7; Math.random = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    gwApplyLib(); gwApplyDets(); diceMode = 'off';
    const out = []; let cur = '', n = 0; const eq = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) out.push(`${cur}: ${what}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); };
    const F = "T'au Empire", dg = (() => { for (let s = 1; s < 60; s++) { const r = IG.build(IG.random(s, { faction: 'Death Guard' }), 'x' + s); if (r.b.units.length > 2) return r.b; } })();
    const army = d => { const D = JSON.parse(JSON.stringify(DETS.find(x => x.faction === F && gwKey(x.name) === d))); return { faction: F, name: 'T', limit: 1000, units: [], detachment: Object.assign(D, { dispositions: ['take and hold'] }) }; };
    const start = (det, round, tau, foes) => {   /* [name, x, y, models] in a real game, so that detachment effects are applied as they are for a saved army */
      const pb = army(det); pb.units = tau.map(([nm, , , m]) => unitFromLib(LIB.find(u => u.faction === F && u.name === nm), m));
      NEXT_B = { p: pb, a: dg }; NEXT_CP = null; newGame(); NEXT_B = null; const us = G.units.filter(u => u.side === 'player'), pm = foes.map(([x, y]) => { const u = MK_UNIT('ai', unitFromLib(LIB.find(u => u.faction === 'Death Guard' && u.name === 'Plague Marines'))); Object.assign(u, { faction: 'Death Guard', placed: true, reserve: false, x, y }); return u; });
      us.forEach((u, i) => Object.assign(u, { placed: true, reserve: false, x: tau[i][1], y: tau[i][2] })); G.units.length = 0; G.units.push(...us, ...pm); G.units.forEach((u, i) => { u.id = 100 + i; layoutModels(u); }); TERRAIN.splice(0);
      Object.assign(G, { stage: 'battle', round, turnNo: round * 2 - 1, phaseNo: 5, phase: 'movement', active: 'player', first: 'player', cpMode: false, gwA: {}, ca: {}, busy: false }); G.cp = { player: 5, ai: 5 }; return [us, pm];
    };
    const prof = (u, t, sh, w) => profile(u, Object.assign({ name: 'Test', range: 48, A: '2', skill: 4, S: 5, AP: 0, D: '1' }, w), t, sh !== false, false), obsOf = e => { const o = G.units.find(v => v.id === e.spotBy); return tauSpotted(G.units[0], e) ? o : null; };
    const T = (name, f) => { cur = name; try { f(); } catch (e) { out.push(`${name}: ${String(e.stack || e).slice(0, 300)}`); } };
    T('For the Greater Good', () => {
      const [[st, br, kr], [e]] = start('auxiliary cadre', 1, [['Strike Team', 10, 20], ['Broadside Battlesuits', 10, 28], ['Kroot Carnivores', 10, 36]], [[26, 24]]);
      eq('before the Shooting phase nobody is Guided', prof(br, e).skill, 4); setPhase('shooting'); const o = obsOf(e);
      eq('the weaker shooter observes for the stronger', o && o.name, 'Strike Team'); eq('Guided: +1 BS', prof(br, e).skill, 3); eq('the Observer itself is not Guided', prof(st, e).skill, 4); eq('Kroot are not Guided', prof(kr, e).skill, 4);
      eq('Markerlight: ignores cover', [profile(br, { name: 'T', range: 48, A: '1', skill: 4, S: 5, AP: 0, D: '1' }, e, true, true).cover, profile(st, { name: 'T', range: 48, A: '1', skill: 4, S: 5, AP: 0, D: '1' }, e, true, true).cover], [false, true]); eq('not in melee', prof(br, e, false).skill, 4);
      G.sel = br; const b = gwButtons().map(x => x.label); eq('a button for another Observer', b.some(l => /Make this unit an Observer/.test(l)), false); G.sel = st; const stop = gwButtons().find(x => /Stop observing/.test(x.label)); eq('stop button', !!stop, true); stop.fn(); eq('no longer Guided', prof(br, e).skill, 4); setPhase('charge'); eq('only that phase', tauSpotted(br, e), false);
    });
    T('Several Observers', () => {
      const [us, es] = start('auxiliary cadre', 1, [['Strike Team', 10, 10], ['Pathfinder Team', 10, 34], ['Broadside Battlesuits', 10, 16], ['Hammerhead Gunship', 10, 24]], [[26, 12], [26, 32]]); us[0].shocked = true; setPhase('shooting');
      eq('a battle-shocked unit does not observe', us[0].tauObs === G.phaseNo, false); const by = es.filter(e => tauSpotted(us[0], e)).map(e => e.spotBy); eq('each enemy is marked by its own Observer', new Set(by).size, by.length); eq('at least one mark', by.length >= 1, true);
      const e = es.find(e => e.spotBy === us[1].id); if (e) eq('Target Uploaded', prof(us[1], e).skill, 3);
    });
    T("Mont'ka", () => {
      const mk = r => { const [[st, br], [e]] = start('montka', r, [['Strike Team', 10, 20], ['Broadside Battlesuits', 10, 28]], [[26, 24]]); setPhase('shooting'); st.advanced = true; return [prof(br, e).lethal, prof(st, e).lethal, usableRanged(st).length > 0]; };
      eq('round 3: Guided Lethal Hits, Assault for all', mk(3), [true, false, true]); eq('round 4: over', mk(4), [false, false, false]);
      const [[st, br], [e]] = start('montka', 1, [['Strike Team', 10, 20], ['Broadside Battlesuits', 10, 28]], [[26, 24]]); st.abilities.push({ name: 'Enhancement: Coordinated Exploitation', text: '', fx: [] }); setPhase('shooting'); eq('Coordinated Exploitation', prof(br, e).sustained, obsOf(e) === st ? 1 : 0);
    });
    T('Kauyon', () => { const mk = r => { const [[st, br], [e]] = start('kauyon', r, [['Strike Team', 10, 20], ['Hammerhead Gunship', 10, 28]], [[26, 24]]); setPhase('shooting'); if (e.spotBy === br.id) { tauUnmark(e); tauMark(st, e); } br.cur = 1; return [prof(st, e).sustained, prof(br, e).sustained, prof(br, e).hitMod]; }; eq('round 2', mk(2), [0, 0, -1]); eq('round 3', mk(3), [1, 1, 0]); });
    T('Retaliation Cadre', () => { const [[c, st], [e]] = start('retaliation cadre', 1, [['Crisis Fireknife Battlesuits', 10, 20], ['Strike Team', 10, 32]], [[30, 20]]); const at = d => { e.x = c.x + d; const x = edge(c, e); return [x <= 8 ? 8 : x <= 12 ? 12 : 99, prof(c, e).S, prof(c, e).AP]; }; eq('far', at(20), [99, 5, 0]); eq('within 12"', at(14), [12, 6, 0]); eq('within 8"', at(10), [8, 6, 1]); eq('not Fire Warriors', (() => { e.x = 18; e.y = 32; return prof(st, e).S; })(), 5); });
    T('Kroot Hunting Pack', () => { const [[k, st], [e]] = start('kroot hunting pack', 1, [['Kroot Carnivores', 10, 20], ['Strike Team', 10, 32]], [[20, 20]]); eq('invulnerable save: 6+, 5+ against shooting', [k.inv, k.invR, st.invR || 0], [6, 5, 0]); eq('full strength', prof(k, e).hitMod, 0); e.models = e.start - 1; eq('below Starting Strength', [prof(k, e).hitMod, prof(k, e, false).hitMod, prof(st, e).hitMod], [1, 1, 0]); e.models = 1; eq('below half', prof(k, e).woundMod, 1); eq('Battleline', k.kw.includes('battleline'), true); });
    T('Experimental Prototype Cadre', () => { const [[c, k]] = start('experimental prototype cadre', 1, [['Commander In Coldstar Battlesuit', 10, 20], ['Crisis Fireknife Battlesuits', 10, 30]], [[30, 20]]); const r = u => u.ranged.map(w => +w.range), base = nm => LIB.find(u => u.name === nm).ranged.map(w => +w.range); eq('+6" for the Commander', r(c), base('Commander In Coldstar Battlesuit').map(x => x + 6)); eq('not for others', r(k), base('Crisis Fireknife Battlesuits')); });
    T('Advanced Acquisition Cadre', () => { const [[p, s]] = start('advanced acquisition cadre', 1, [['Pathfinder Team', 10, 20], ['Strike Team', 10, 30]], [[30, 20]]); eq('Expert Fieldcraft', [tauFieldcraft(p), tauFieldcraft(s)], [true, false]); });
    T('Combat Patrol is unchanged', () => { const [[st, br], [e]] = start('montka', 1, [['Strike Team', 10, 20], ['Broadside Battlesuits', 10, 28]], [[26, 24]]); G.cpMode = true; setPhase('shooting'); eq('no Observer from this code', st.tauObs || br.tauObs || 0, 0); G.cpMode = false; });
    return { out, n };
  });
  await browser.close(); for (const x of [...res.out, ...errs]) console.log('FAIL', x); console.log(`${res.n} checks, ${res.out.length + errs.length} failed`); process.exit(res.out.length + errs.length ? 1 : 0);
})();
