#!/usr/bin/env node
/* Synergy-seeded evolution of Death Guard lists for chosen detachments.
   node tools/incursion/synevo.js --lib lib.json --dets dets.json --out syn --src <detachment-test out dir> --panel panel.json
        [--only "Virulent Vectorium,Mortarion's Hammer,Flyblown Host"] [--gaunt 12] [--top 4] [--vars 2] [--gens 4] [--kids 8] [--pop 8]
        [--fresh 20] [--validate 3] [--app index.html] [--workers 4] [--seed 21] [--maxms 150000]
   For each detachment:
     1. seed lists from tools/incursion/dg-synergy.js (hand-built synergy cores, rest filled with synergy-weighted picks), --vars per seed;
     2. the --top best random lists of that detachment from the detachment test (--src);
     3. all of them play a fixed gauntlet: the --gaunt strongest armies of the panel, 2 games each (tag 'syn');
     4. --gens generations: --kids children of the better half, 1-3 mutations each, biased toward the synergy datasheets and
        enhancements, detachment kept; the best --pop survive;
     5. finally the --validate best lists of each detachment play --fresh new random armies from every faction (tag 'synval').
   Resumable: armies and games are appended to <out>/armies.json and <out>/games.jsonl and played pairs are skipped. */
const fs = require('fs'), path = require('path');
const { openPages, playGame } = require('./page.js');
const SYN = require('./dg-synergy.js');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const OUT = A.out || 'syn-out'; fs.mkdirSync(OUT, { recursive: true });
const ARM = path.join(OUT, 'armies.json'), GAMES = path.join(OUT, 'games.jsonl');
const armies = fs.existsSync(ARM) ? JSON.parse(fs.readFileSync(ARM, 'utf8')) : {};
const save = () => fs.writeFileSync(ARM, JSON.stringify(armies, null, 1));
const src = JSON.parse(fs.readFileSync(path.join(A.src, 'armies.json'), 'utf8'));
const srcGames = fs.readFileSync(path.join(A.src, 'games.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l));
const panel = JSON.parse(fs.readFileSync(A.panel, 'utf8'));
for (const n of panel) if (!armies[n]) armies[n] = src[n];
const gaunt = panel.slice(0, +(A.gaunt || 12));
let seedCtr = +(A.seed || 21) * 100000; const nextSeed = () => ++seedCtr;
const rng = (() => { let s = +(A.seed || 21) * 7919 >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const loadGames = () => fs.existsSync(GAMES) ? fs.readFileSync(GAMES, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const OK = g => ['p', 'a', 'draw'].includes(g.winner);
let P;
async function pool(jobs, fn) { const q = jobs.slice(); let done = 0; await Promise.all(P.pages.map(async page => { while (q.length) { const j = q.shift(); await fn(page, j); if (++done % 24 === 0) process.stderr.write(`  ${done}/${jobs.length}\n`); } })); }
async function play(pairs, tag) {
  const jobs = []; for (const [x, y] of pairs) { const s = nextSeed(), r = rng() < .5 ? 'attacker' : 'defender'; jobs.push({ p: x, a: y, roleP: r, seed: s, tag }); jobs.push({ p: y, a: x, roleP: r, seed: s + 50000, tag }); }
  await pool(jobs, async (page, j) => {
    const [pb, ab] = await page.evaluate(([gp, ga, np, na]) => [IG.build(gp, np).b, IG.build(ga, na).b], [armies[j.p].g, armies[j.a].g, j.p, j.a]);
    const r = await playGame(page, pb, ab, j.roleP, j.seed, +(A.maxms || 150000));
    fs.appendFileSync(GAMES, JSON.stringify({ tag: j.tag, p: j.p, a: j.a, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms, first: r.first, m: r.m }) + '\n');
  });
}
async function evalVs(names, opps, tag) {
  const have = new Set(loadGames().filter(g => g.tag === tag).map(g => g.p + '|' + g.a));
  const pairs = []; for (const n of names) for (const o of opps) if (!have.has(n + '|' + o) && !have.has(o + '|' + n)) pairs.push([n, o]);
  if (pairs.length) await play(pairs, tag);
}
function fit(names, opps, tag) {
  const gs = loadGames().filter(g => g.tag === tag && OK(g));
  return Object.fromEntries(names.map(n => { const m = gs.filter(g => (g.p === n && opps.includes(g.a)) || (g.a === n && opps.includes(g.p))); const w = m.reduce((a, g) => a + (g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0), 0), vp = m.reduce((a, g) => a + (g.p === n ? g.pv - g.av : g.av - g.pv), 0); return [n, { games: m.length, win: m.length ? w / m.length : 0, vp: m.length ? vp / m.length : 0 }]; }));
}
const score = f => f.win + f.vp / 400;
async function make(name, fn, extra) {
  for (let t = 0; t < 40; t++) {
    const s = nextSeed();
    const r = await P.pages[0].evaluate(([s, src]) => { const g = new Function('s', 'return (' + src + ')(s)')(s); const b = IG.build(g, 'x'); return { g, d: IG.describe(g), issues: b.issues }; }, [s, fn]);
    if (!r.issues.length && r.d.pts >= 850) { armies[name] = Object.assign({ name, g: r.g, d: r.d }, extra || {}); return true; }
  }
  return false;
}
(async () => {
  P = await openPages({ app: A.app || 'index.html', lib: A.lib, dets: A.dets, workers: +(A.workers || 4) });
  const t0 = Date.now(), dets = (A.only || 'Virulent Vectorium,Mortarion\'s Hammer,Flyblown Host').split(',');
  const summary = {};
  for (const [di, det] of dets.entries()) {
    const S = SYN[det]; if (!S) { console.error('no synergy entry for ' + det); continue; }
    const want = JSON.stringify(S.want), enh = JSON.stringify(S.enh), pre = (A.pre || 'Y') + di + '_';
    /* 1. synergy seeds */
    for (const [ti, tpl] of S.seeds.entries()) for (let v = 0; v < +(A.vars || 2); v++) {
      const nm = `${pre}S${ti}_${v}`; if (armies[nm]) continue;
      const fn = `s => { const g = IG.random(s, { faction: 'Death Guard', dets: [${JSON.stringify(S.id)}], seedUnits: ${JSON.stringify(tpl.seedUnits)}, want: ${want}, enh: ${enh} }); ${tpl.fd ? `g.fd = ${JSON.stringify(tpl.fd)};` : ''} return g; }`;
      if (!(await make(nm, fn, { origin: 'seed: ' + tpl.name, root: nm }))) console.error('could not build seed ' + nm);
    }
    /* 2. best random lists from the detachment test */
    const sc = {}; for (const g of srcGames) { if (g.tag !== 'dets' || !OK(g)) continue; for (const s of ['p', 'a']) { const n = g[s]; if (!/^D/.test(n) || src[n].d.detachment !== det) continue; const x = sc[n] = sc[n] || { w: 0, n: 0 }; x.n++; x.w += g.winner === 'draw' ? .5 : g.winner === s ? 1 : 0; } }
    const best = Object.entries(sc).filter(([, x]) => x.n >= 12).sort((a, b) => b[1].w / b[1].n - a[1].w / a[1].n).slice(0, +(A.top || 4)).map(([n]) => n);
    for (const n of best) if (!armies[n]) armies[n] = Object.assign({}, src[n], { origin: 'random (detachment test)', root: n });
    /* --also a,b: earlier lists (already in <out>/armies.json) that join this detachment's population, e.g. the best of a previous run */
    for (const n of (A.also || '').split(',').filter(Boolean)) if (armies[n] && armies[n].d.detachment === det && !best.includes(n)) best.push(n);
    save();
    let pop = Object.keys(armies).filter(n => (n.startsWith(pre + 'S') || best.includes(n)));
    await evalVs(pop, gaunt, 'syn');
    /* 3. evolution */
    const mine = () => Object.keys(armies).filter(n => n.startsWith(pre) || best.includes(n));
    const gen0 = mine().filter(n => n.startsWith(pre + 'X')).reduce((a, n) => Math.max(a, +n.split('_')[1].slice(1) + 1), 0);
    { const f = fit(mine(), gaunt, 'syn'); pop = mine().filter(n => f[n].games >= gaunt.length).sort((a, b) => score(f[b]) - score(f[a])).slice(0, +(A.pop || 8)); }
    for (let gi = gen0; gi < +(A.gens || 4); gi++) {
      const f = fit(pop, gaunt, 'syn'), parents = pop.slice().sort((a, b) => score(f[b]) - score(f[a])).slice(0, Math.max(2, Math.ceil(pop.length / 2))), kids = [];
      for (let k = 0; k < +(A.kids || 8); k++) {
        const par = parents[k % parents.length], nm = `${pre}X${gi}_${k}`, s = nextSeed(), steps = 1 + Math.floor(rng() * 3);
        const r = await P.pages[0].evaluate(([g, s, steps, want, enh]) => { let x = g; for (let i = 0; i < steps; i++) x = IG.mutate(x, s + i * 7, { want, enh, fixDet: true }); const b = IG.build(x, 'k'); return { g: x, d: IG.describe(x), issues: b.issues }; }, [armies[par].g, s, steps, S.want, S.enh]);
        if (r.issues.length || r.d.pts < 850 || r.d.detachment !== det) continue;
        armies[nm] = { name: nm, g: r.g, d: r.d, parent: par, origin: armies[par].origin, root: armies[par].root || par }; kids.push(nm);
      }
      save(); await evalVs(kids, gaunt, 'syn');
      const f2 = fit([...pop, ...kids], gaunt, 'syn'); pop = [...pop, ...kids].sort((a, b) => score(f2[b]) - score(f2[a])).slice(0, +(A.pop || 8));
      console.log(`${det} gen ${gi}: ${pop.slice(0, 3).map(n => `${n} ${(100 * f2[n].win).toFixed(0)}% (${armies[n].origin})`).join('; ')}  [${((Date.now() - t0) / 60000).toFixed(0)} min]`);
      fs.writeFileSync(path.join(OUT, `pop-${di}.json`), JSON.stringify(pop));
    }
    summary[det] = pop;
  }
  /* 4. validation against fresh random armies of every faction */
  const fresh = []; for (let i = 0; i < +(A.fresh || 20); i++) { const nm = 'F' + i; if (!armies[nm] && !(await make(nm, 's => IG.random(s)', { origin: 'fresh' }))) continue; fresh.push(nm); }
  save();
  const top = Object.values(summary).flatMap(p => p.slice(0, +(A.validate || 3)));
  await evalVs(top, fresh, 'synval');
  const fv = fit(top, fresh, 'synval'), fg = fit(top, gaunt, 'syn');
  for (const n of top) console.log(`${n} | ${armies[n].d.detachment} | gauntlet ${(100 * fg[n].win).toFixed(0)}% (${fg[n].games}) | fresh ${(100 * fv[n].win).toFixed(0)}% (${fv[n].games}) | ${armies[n].origin}`);
  await P.browser.close();
})().catch(e => { console.error(e); process.exit(1); });
