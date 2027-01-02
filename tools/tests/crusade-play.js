/* Crusade campaigns: check that every chapter of a campaign sets up with the real library, then let the AI play both sides to compare difficulty.
   Usage: node tools/tests/crusade-play.js --lib lib.json --dets dets.json [--app index.html] [--camps ba,bt] [--games 10] [--ch 1,2,3]
   --games 0 only runs the set-up checks. The AI is not a clever player: read its win rate against another campaign's, not as a player's odds. */
const { openPages } = require('../incursion/page.js');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
(async () => {
  const W = 4, { browser, pages } = await openPages({ app: arg('app', 'index.html'), lib: arg('lib'), dets: arg('dets'), workers: W });
  const camps = arg('camps', 'ba').split(','), games = +arg('games', 0); let bad = 0;
  for (const p of pages) await p.evaluate(() => { window.alert = m => { window.__al = m; }; fixLibSizes(); fixLibStats(); gwApplyLib(); try { localStorage.setItem('bd.camp3d', '0'); } catch (e) { } });
  for (const id of camps) {
    const r = await pages[0].evaluate(id => {
      const out = { fails: [], rows: [] }; campUse(id); const det = crDetActive(); out.det = det && det.name;
      for (const k in CAMPAIGNS[id].roster) if (!crLib(k)) out.fails.push('not in library: ' + CAMPAIGNS[id].roster[k].name);
      for (const ch of CAMP) {
        CAMP_STATE.ch = ch.n; const s = campBuildSpec(ch); if (!s) { out.fails.push(`chapter ${ch.n}: ${CAMP_MISS.join(', ')}`); continue; }
        if (s.missing.length) out.fails.push(`chapter ${ch.n}: ${s.missing.join('; ')}`);
        const mine = [s.hero.unit, ...s.allies.map(a => a.unit)], sum = a => a.reduce((t, u) => t + (+u.pts || 0), 0);
        for (const f of campForce(ch)) { const u = mine.find(x => x.campId === f.id); if (!u) out.fails.push(`chapter ${ch.n}: ${f.name} missing`); else if (f.leader && !(u.leader && (u.leader.ds || u.leader.name).toLowerCase() === f.leader.toLowerCase())) out.fails.push(`chapter ${ch.n}: ${f.leader} does not lead ${f.name}`); else if (f.leader) { const l = schLib(f.fac, f.leader), b = schLib(f.fac, f.name); if (!leadsOf(l).some(n => n.toLowerCase() === b.name.toLowerCase())) out.fails.push(`chapter ${ch.n}: ${f.leader} cannot legally lead ${f.name}`); } if (f.embarkIn && !crCanRide(f, crLib(f.id), crTcap(crLib(f.embarkIn)))) out.fails.push(`chapter ${ch.n}: ${f.name} cannot ride`); if (f.reserve && u && !dstrike(u)) out.fails.push(`chapter ${ch.n}: ${f.name} has no Deep Strike`); }
        if (ch.win.kind === 'boss' && !ch.foes.some(f => f.name === ch.win.foe)) out.fails.push(`chapter ${ch.n}: boss not in the enemy list`);
        out.rows.push([ch.n, ch.title, sum(mine), sum(s.foes.map(f => f.unit))]);
      }
      if (CAMPAIGNS[id].captain) { const cap = crCapName(); if (!cap || /\{(cap|nm)\}/.test(JSON.stringify(CAMP))) out.fails.push('captain name not filled in'); for (const ch of CAMP) { const u = [campBuildSpec(ch)].flatMap(s => [s.hero.unit, ...s.allies.map(a => a.unit)]).find(x => x.leader && x.leader.name === cap); if (!u) out.fails.push(`chapter ${ch.n}: ${cap} is missing`); } out.cap = cap + ', ' + CAMP_STATE.cap.g; }
      return out;
    }, id);
    bad += r.fails.length; console.log(`\n${id} (${r.det}${r.cap ? '; ' + r.cap : ''})`, r.fails.length ? 'FAILS\n  ' + r.fails.join('\n  ') : 'set-up ok');
    const chs = arg('ch') ? arg('ch').split(',').map(Number) : r.rows.map(x => x[0]), jobs = [];
    for (const n of chs) for (let g = 0; g < games; g++) jobs.push([n, g]);
    const res = {}; await Promise.all(pages.map(async p => { for (let j; (j = jobs.shift());) {
      const o = await p.evaluate(async ([id, n, seed]) => {
        campUse(id); CAMP_STATE.ch = n; CAMP_UI.opts = {}; const ch = CAMP[n - 1], ng = newGame, cc = campCheck, tick = schTick; let end = '', rd = 0;
        campCheck = () => ''; schTick = () => { };
        newGame = function () { newGame = ng; campStart(n); };   /* schBegin calls the real newGame itself */
        const iv = setInterval(() => {
          if (end || !G || !G.school) return; const foes = G.units.filter(u => u.lessonRole === 'foe'), me = G.units.filter(u => u.lessonRole !== 'foe'), my = me[0].side; rd = G.round;
          const dead = foes.every(u => !u.alive), boss = ch.win.kind === 'boss' && foes.some(u => u.campFoe === ch.win.foe && !u.alive), c = OBJ.find(o => o.kind === 'central');
          if (dead || boss || (ch.win.kind === 'holdOrKill' && G.round >= ch.win.round && controller(c) === my)) end = 'win'; else if (me.every(u => !u.alive)) end = 'lose'; else if (G.round > ch.maxRound) end = 'time';
          if (end) G.stage = 'over';
        }, 1);
        const r = await SP.play({ id: 'x', units: [] }, { id: 'y', units: [] }, 'attacker', { seed, maxMs: 90000, full: true, defReact: true });
        clearInterval(iv); campCheck = cc; schTick = tick; newGame = ng;
        return { end: end || (r.winner === 'timeout' ? 'stuck' : 'time'), rd, err: r.err, al: window.__al };
      }, [id, j[0], 1000 + j[1]]).catch(e => ({ end: 'crash', err: String(e).slice(0, 300) }));
      (res[j[0]] = res[j[0]] || []).push(o); } }));
    for (const x of r.rows) { const a = res[x[0]] || [], c = {}; a.forEach(o => c[o.end] = (c[o.end] || 0) + 1); const e = [...new Set(a.map(o => o.err).filter(Boolean))]; if (e.length) bad++; console.log(`  ${x[0]} ${x[1].padEnd(28)} ${x[2]} pts v ${x[3]}  ${a.length ? JSON.stringify(c) + ' avg round ' + (a.reduce((t, o) => t + (o.rd || 0), 0) / a.length).toFixed(1) : ''} ${e.slice(0, 2).join(' | ').slice(0, 400)}`); }
  }
  await browser.close(); process.exit(bad ? 1 : 0);
})();
