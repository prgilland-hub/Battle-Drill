/* Aircraft and reserves in full games: arrivals leave reserves, no Rapid Ingress for Aircraft, no Plunging Fire, AI placement, bombs and other plane abilities.
   Usage: node tools/tests/aircraft-rules.js --lib lib.json --dets dets.json [--app index.html] */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 300)));
  const res = await page.evaluate(async () => {
    let seed = 7; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    Math.random = rnd; gwApplyLib(); gwApplyDets(); diceMode = 'off';
    const out = []; let n = 0; const ok = (what, v, got) => { n++; if (!v) out.push(what + (got === undefined ? '' : ': got ' + JSON.stringify(got))); };
    const army = f => { for (let s = 1; s < 60; s++) { const r = IG.build(IG.random(s, { faction: f }), 'x'); if (r.b.units.length > 2) return r.b; } };
    const A = army('Orks'), B = army('Death Guard');
    const start = () => { NEXT_B = { p: B, a: A }; NEXT_CP = null; newGame(); NEXT_B = null; G.stage = 'battle'; G.round = 2; G.turnNo = 4; G.first = 'player'; G.units.splice(0); G.cp = { player: 6, ai: 6 }; G.prompt = null; TERRAIN.splice(0); };
    let id = 900;
    const put = (side, fac, name, x, y) => { const L = LIB.find(u => u.faction === fac && u.name === name && !u.legends); if (!L) throw Error('no ' + name); const u = MK_UNIT(side, unitFromLib(L)); Object.assign(u, { id: id++, side, alive: true, start: u.models, cur: u.W, shocked: false, x, y, placed: x != null, reserve: x == null }); if (x == null) { u.x = -50; u.y = -50; } G.units.push(u); return u; };
    const logs = re => G.log.map(x => String(x.html || x.t || '').replace(/<[^>]+>/g, '')).filter(t => re.test(t));
    const hp = u => u.alive ? (totalModels(u) - 1) * u.W + u.cur : 0;
    /* arrivals: AI and player, plane and Deep Striker */
    start(); G.active = 'ai'; setPhase('movement'); put('player', 'Death Guard', 'Plague Marines', 30, 22);
    const dj = put('ai', 'Orks', 'Dakkajet'), ds = put('ai', 'Orks', 'Stormboyz');
    ok('AI plane arrives', aiArrive(dj) && dj.placed); ok('AI plane is out of reserves', dj.reserve === false);
    ok('AI plane sees and reaches its target', shootTargets(dj).length > 0);
    ok('AI Deep Strikers are out of reserves', aiArrive(ds) && ds.reserve === false && secOk(ds));
    aircraftReturn('ai'); ok('plane goes back', !dj.placed && dj.reserve); ok('Deep Strikers stay', ds.placed && !ds.reserve);
    start(); G.active = 'player'; setPhase('movement'); const mine = put('player', "T'au Empire", 'Sun Shark Bomber'); G.sel = mine; { let done = false; for (let x = 3; x < 6 && !done; x += .05) if (arriveOk(mine, x, 22)) done = tryArrive(x, 22); ok('player plane arrives and leaves reserves', done && mine.placed && !mine.reserve); }
    /* Rapid Ingress */
    start(); G.active = 'player'; setPhase('movement'); put('player', 'Death Guard', 'Plague Marines', 30, 22); const d2 = put('ai', 'Orks', 'Dakkajet'); Math.random = () => .1; await aiIngress();
    ok('AI does not Rapid Ingress a plane', !d2.placed && G.cp.ai === 6, G.cp.ai); const sb = put('ai', 'Orks', 'Stormboyz'); await aiIngress(); ok('AI can still Rapid Ingress others', sb.placed && !d2.placed); Math.random = rnd;
    start(); G.active = 'ai'; setPhase('movement'); const p2 = put('player', "T'au Empire", 'Sun Shark Bomber'); ok('player: not for a plane', !canStrat('player', 'ingress', 1, p2)); let asked = 0; const ap = askPlayer; askPlayer = async P => { asked++; return 'skip'; }; await playerEndOfMovementReactions(); ok('player: no prompt when only planes wait', asked === 0, asked); askPlayer = ap;
    /* Plunging Fire */
    start(); G.active = 'player'; setPhase('shooting'); const pm = put('player', 'Death Guard', 'Plague Marines', 30, 22), pl = put('ai', 'Orks', 'Dakkajet', 30, 34), bz = put('ai', 'Orks', 'Boyz', 20, 34);
    TERRAIN.push({ x: 24, y: 16, w: 12, h: 12, kind: 'ruin', floors: [3] }); pm.elev = 3; const fl = typeof floorAt === 'function' && elevOf(pm);
    if (fl >= 3) { const w = pm.ranged[0]; ok('Plunging Fire on the ground target', profile(pm, w, bz, true, false).notes.includes('Plunging Fire')); ok('no Plunging Fire on a plane', !profile(pm, w, pl, true, false).notes.includes('Plunging Fire')); } else out.push('Plunging Fire not exercised: elev ' + fl);
    /* bombs */
    const bomb = (fac, name, foeFac, foe, tries, x) => { start(); G.active = 'player'; setPhase('fight'); const u = put('ai', fac, name, 30, 20), t = put('player', foeFac, foe, 30, x || 32); let i = 0; for (; i < (tries || 1) && t.alive; i++) orkFightEnd(); return { u, t, i }; };
    for (const [f, nm, re] of [['Orks', 'Blitza-bommer', /^Boom Bomb/], ['Orks', 'Burna-bommer', /^Burna Bomb/], ["T'au Empire", 'Sun Shark Bomber', /^Pulse Bombs/], ['Adeptus Mechanicus', 'Archaeopter Fusilave', /^Pulse Bombs/], ['Tyranids', 'Harpy', /^Spore Mine Cysts/], ['Adeptus Custodes', 'Ares Gunship', /^Infernus Firebombs/], ['Drukhari', 'Voidraven Bomber', /^Void Mine/]]) {
      const r = bomb(f, nm, 'Death Guard', 'Poxwalkers', 6), l = logs(re); ok(nm + ' drops its bomb', l.length > 0, l); ok(nm + ' does damage in 6 drops', hp(r.t) < r.t.start * r.t.W, hp(r.t)); }
    { const r = bomb('Adeptus Custodes', 'Ares Gunship', 'Death Guard', 'Plague Marines', 1); ok('Firebombs: ignores cover until end of next turn', r.t.burnedUntil === G.turnNo + 1 && profile(r.u, r.u.ranged[0], r.t, true, true).notes.includes('Infernus Firebombs')); }
    { const r = bomb('Tyranids', 'Harpy', 'Death Guard', 'Plague Marines', 2, 57); const m = G.units.filter(u => /spore mines/i.test(u.name)); ok('Harpy with no target drops one unit of Spore Mines', m.length === 1 && m[0].models >= 1 && m[0].models <= 3, m.map(x => x.models)); }
    /* Stasis Bomb */
    { const r = bomb('Space Marines', 'Ravenwing Dark Talon', 'Death Guard', 'Plague Marines', 1), t = r.t; ok('Stasis Bomb slows', t.slowUntil === G.turnNo + 2); const m0 = moveOf(t), h0 = hp(t); ok('no effect before its next turn', !slowPending(t));
      G.turnNo += 2; G.active = 'player'; setPhase('movement'); G.sel = t; await beginMove('stay'); ok('stationary: no roll', hp(t) === h0 && !t.slowT); t.moved = false; t.stayed = false; G.sel = t; await beginMove('normal'); ok('moving: mortal wounds and less Move', hp(t) < h0 && moveOf(t) <= m0 - 2, [h0, hp(t), m0, moveOf(t)]); const h1 = hp(t); G.sel = t; await beginMove('normal'); ok('rolls once', hp(t) === h1); G.turnNo++; ok('Move is back next turn', moveOf(t) === m0); }
    /* Atavistic Instigation */
    { start(); G.active = 'ai'; setPhase('shooting'); const u = put('ai', 'Necrons', 'Doom Scythe', 30, 20); let t = put('player', 'Death Guard', 'Plague Marines', 30, 32); const rays = u.ranged.filter(w => /heavy death ray/i.test(w.name)), other = u.ranged.filter(w => !/heavy death ray/i.test(w.name)); askPlayer = async P => 'duck'; await doShoot(u, t, other); ok('only the death ray triggers it', !t.duckUntil && !logs(/^Atavistic/).length); G.units = G.units.filter(x => x !== t); t = put('player', 'Death Guard', 'Typhus', 30, 32); await doShoot(u, t, rays); ok('duck: -1 to hit', t.duckUntil === G.turnNo + 1 && (!t.alive || profile(t, t.ranged[0], u, true, false).notes.includes('Ducked for cover')), [t.duckUntil, G.turnNo, t.alive, t.alive && profile(t, t.ranged[0], u, true, false).notes, t.models]);
      const t2 = put('player', 'Death Guard', 'Typhus', 33, 32); askPlayer = async P => 'firm'; await doShoot(u, t2, rays); ok('firm: Critical Hits on 5+', profile(u, other[0], t2, true, false).critAt === 5, profile(u, other[0], t2, true, false).critAt); askPlayer = ap; }
    /* Fiery Vengeance */
    { start(); G.active = 'player'; setPhase('shooting'); const v = put('ai', 'Astra Militarum', 'Avenger Strike Fighter', 30, 20), g = put('ai', 'Astra Militarum', 'Cadian Shock Troops', 30, 25), a = put('player', 'Aeldari', 'Crimson Hunter', 30, 38); g.models = 1; g.cur = 1; const s0 = doShoot; let h0 = hp(a), i = 0; while (g.alive && i++ < 30) { a.shot = false; await doShoot(a, g, usableRanged(a).filter(w => edge(a, g) <= w.range)); } ok('Fiery Vengeance fires', !g.alive && logs(/^Fiery Vengeance/).length === 1, [g.alive, logs(/^Fiery/), a.alive, usableRanged(a).map(w => [w.name, w.range]), edge(a, g), i]); }
    /* Skyhunter */
    { start(); G.active = 'ai'; setPhase('shooting'); const u = put('ai', 'Aeldari', 'Crimson Hunter', 30, 20), f = put('player', 'Death Guard', 'Foetid Bloat-drone', 30, 32), m = put('player', 'Death Guard', 'Plague Marines', 24, 32); const P = profile(u, u.ranged[0], f, true, false), Q = profile(u, u.ranged[0], m, true, false); ok('Skyhunter +1 to hit and wound vs Fly', P.hitMod === Q.hitMod + 1 && P.woundMod === Q.woundMod + 1, [P.hitMod, P.woundMod, Q.hitMod, Q.woundMod]); }
    return { n, out };
  }).catch(e => ({ n: 0, out: [String(e)] }));
  await browser.close();
  console.log(`${res.n} checks, ${res.out.length} failed`); for (const o of [...res.out, ...errs]) console.log('  ' + o);
  process.exit(res.out.length || errs.length ? 1 : 0);
})();
