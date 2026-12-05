#!/usr/bin/env node
/* Rank and keep evolving the best Death Guard lists against a harder test than synevo.js's gauntlet (where the top lists saturate at 96-100%).
   node tools/incursion/dgrank.js <cmd> --lib lib.json --dets dets.json --out rank [--workers 4] [--seed 41] [--maxms 150000]
   Setup (once): --src a/armies.json,b/armies.json --contenders c.json --hard h.json
     contenders.json: Death Guard list names (from any --src), hard.json: the strongest non-Death Guard armies.
   cmds:
     rank                      every contender plays every hard opponent (2 games, tag 'hard') and every other contender (2 games, tag 'rr')
     evolve --only "Det A,Det B" --gens 3 --kids 6 --pop 6 --elite 6
                               per detachment: children of the better half (synergy-biased mutations, detachment kept) play the hard set and
                               a FIXED elite (the --elite best contenders by round-robin rating when evolution first starts, elite.json);
                               fitness = win rate over those games (+ VP margin / 400); the best --pop survive
     final --top 16            the best lists (by fitness) plus every contender play a round robin among themselves (tag 'rr'), then a table
     table                     Bradley-Terry table over 'rr' + 'elite' games (DG vs DG) with hard-set win rates
   Each pairing is 2 games: each army plays each side once with the same role (as in evo.js). Resumable: played pairs are skipped. */
const fs = require('fs'), path = require('path');
const { openPages, playGame } = require('./page.js');
const SYN = require('./dg-synergy.js');
const A = { _: process.argv[2] }; for (let i = 3; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const OUT = A.out || 'dgrank'; fs.mkdirSync(OUT, { recursive: true });
const ARM = path.join(OUT, 'armies.json'), GAMES = path.join(OUT, 'games.jsonl');
const armies = fs.existsSync(ARM) ? JSON.parse(fs.readFileSync(ARM, 'utf8')) : {};
const save = () => fs.writeFileSync(ARM, JSON.stringify(armies, null, 1));
const J = f => JSON.parse(fs.readFileSync(f, 'utf8'));
if (A.src) {   /* setup: copy the named armies in */
  const srcs = A.src.split(',').map(J), want = [...J(A.contenders), ...J(A.hard)];
  for (const n of want) if (!armies[n]) { const s = srcs.find(x => x[n]); if (!s) throw new Error('no army ' + n); armies[n] = s[n]; }
  fs.copyFileSync(A.contenders, path.join(OUT, 'contenders.json')); fs.copyFileSync(A.hard, path.join(OUT, 'hard.json')); save();
}
const contenders = J(path.join(OUT, 'contenders.json')), hard = J(path.join(OUT, 'hard.json'));
let seedCtr = +(A.seed || 41) * 100000 + Object.keys(armies).length * 997; const nextSeed = () => ++seedCtr;
const rng = (() => { let s = (+(A.seed || 41) * 7919 + Object.keys(armies).length) >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const loadGames = () => fs.existsSync(GAMES) ? fs.readFileSync(GAMES, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const OK = g => ['p', 'a', 'draw'].includes(g.winner);
const pts = (g, n) => g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0;
let P, t0 = Date.now();
async function pool(jobs, fn) { const q = jobs.slice(); let done = 0; await Promise.all(P.pages.map(async page => { while (q.length) { const j = q.shift(); await fn(page, j); if (++done % 40 === 0) process.stderr.write(`  ${done}/${jobs.length} [${((Date.now() - t0) / 60000).toFixed(0)} min]\n`); } })); }
async function play(pairs, tagOf) {
  const jobs = []; for (const [x, y] of pairs) { const s = nextSeed(), r = rng() < .5 ? 'attacker' : 'defender', tag = tagOf(x, y); jobs.push({ p: x, a: y, roleP: r, seed: s, tag }); jobs.push({ p: y, a: x, roleP: r, seed: s + 50000, tag }); }
  await pool(jobs, async (page, j) => {
    const [pb, ab] = await page.evaluate(([gp, ga, np, na]) => [IG.build(gp, np).b, IG.build(ga, na).b], [armies[j.p].g, armies[j.a].g, j.p, j.a]);
    const r = await playGame(page, pb, ab, j.roleP, j.seed, +(A.maxms || 150000));
    fs.appendFileSync(GAMES, JSON.stringify({ tag: j.tag, p: j.p, a: j.a, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms, first: r.first, m: r.m }) + '\n');
  });
}
/* pairs not yet played (either order) */
function todo(names, opps) {
  const have = new Set(loadGames().map(g => g.p + '|' + g.a)), out = [], seen = new Set();
  for (const n of names) for (const o of opps) { if (n === o) continue; const k = [n, o].sort().join('|'); if (seen.has(k) || have.has(n + '|' + o) || have.has(o + '|' + n)) continue; seen.add(k); out.push([n, o]); }
  return out;
}
const isDG = n => armies[n] && armies[n].d.faction === 'Death Guard';
const tagOf = (x, y) => isDG(x) && isDG(y) ? 'rr' : 'hard';
function fit(names, opps) {
  const gs = loadGames().filter(OK);
  return Object.fromEntries(names.map(n => { const m = gs.filter(g => (g.p === n && opps.includes(g.a)) || (g.a === n && opps.includes(g.p))); const w = m.reduce((a, g) => a + pts(g, n), 0), vp = m.reduce((a, g) => a + (g.p === n ? g.pv - g.av : g.av - g.pv), 0); return [n, { games: m.length, win: m.length ? w / m.length : 0, vp: m.length ? vp / m.length : 0 }]; }));
}
const score = f => f.win + f.vp / 400;
function bradleyTerry(games, names) {
  const W = {}, N = {}; for (const n of names) { W[n] = 0.5; N[n] = {}; }
  for (const g of games) { if (!(g.p in W) || !(g.a in W)) continue; const sp = pts(g, g.p); W[g.p] += sp; W[g.a] += 1 - sp; N[g.p][g.a] = (N[g.p][g.a] || 0) + 1; N[g.a][g.p] = (N[g.a][g.p] || 0) + 1; }
  let s = Object.fromEntries(names.map(n => [n, 1]));
  for (let it = 0; it < 300; it++) { const ns = {}; for (const n of names) { let d = 1 / (s[n] + 1); for (const [m, c] of Object.entries(N[n])) d += c / (s[n] + s[m]); ns[n] = W[n] / d; } const gm = Math.exp(names.reduce((a, n) => a + Math.log(ns[n]), 0) / names.length); for (const n of names) s[n] = ns[n] / gm; }
  return Object.fromEntries(names.map(n => [n, Math.round(1500 + 400 * Math.log10(s[n]))]));
}
function table(names) {
  const gs = loadGames().filter(OK), dg = gs.filter(g => isDG(g.p) && isDG(g.a) && names.includes(g.p) && names.includes(g.a)), elo = bradleyTerry(dg, names), fh = fit(names, hard);
  return names.map(n => { const m = dg.filter(g => g.p === n || g.a === n); return { n, elo: elo[n], rr: m.length ? m.reduce((a, g) => a + pts(g, n), 0) / m.length : 0, rrN: m.length, hard: fh[n].win, hardN: fh[n].games, det: armies[n].d.detachment, origin: armies[n].origin || '' }; }).sort((a, b) => b.elo - a.elo);
}
const pct = x => (100 * x).toFixed(0) + '%';
const allDG = () => Object.keys(armies).filter(isDG);
(async () => {
  P = await openPages({ app: A.app || 'index.html', lib: A.lib, dets: A.dets, workers: +(A.workers || 4) });
  if (A._ === 'rank') {
    const pairs = [...todo(contenders, hard), ...todo(contenders, contenders)];
    process.stderr.write(`rank: ${pairs.length * 2} games\n`); await play(pairs, tagOf);
  }
  if (A._ === 'evolve') {
    const EL = path.join(OUT, 'elite.json');
    if (!fs.existsSync(EL)) fs.writeFileSync(EL, JSON.stringify(table(contenders).slice(0, +(A.elite || 6)).map(x => x.n)));
    /* --hardn N: only the N hard-set armies that scored best against the contenders (saves time; fitness stays comparable within the run) */
    const HN = path.join(OUT, 'hardn.json');
    if (!fs.existsSync(HN)) { const fh = fit(hard, contenders); fs.writeFileSync(HN, JSON.stringify(hard.slice().sort((a, b) => fh[b].win - fh[a].win).slice(0, +(A.hardn || hard.length)))); }
    const elite = J(EL), opps = [...J(HN), ...elite];
    for (const det of A.only.split(',')) {
      const S = SYN[det] || { want: null, enh: null }, di = det.replace(/[^A-Za-z]/g, '').slice(0, 4), pre = `R${di}_`;
      const mine = () => allDG().filter(n => armies[n].d.detachment === det && (contenders.includes(n) || n.startsWith(pre)));
      await play(todo(mine(), opps), tagOf);
      let pop; { const f = fit(mine(), opps); pop = mine().sort((a, b) => score(f[b]) - score(f[a])).slice(0, +(A.pop || 6)); }
      const gen0 = mine().filter(n => n.startsWith(pre)).reduce((a, n) => Math.max(a, +n.split('_')[1].slice(1) + 1), 0);
      for (let gi = gen0; gi < +(A.gens || 3); gi++) {
        const f = fit(pop, opps), parents = pop.slice().sort((a, b) => score(f[b]) - score(f[a])).slice(0, Math.max(2, Math.ceil(pop.length / 2))), kids = [];
        for (let k = 0; k < +(A.kids || 6); k++) {
          const par = parents[k % parents.length], nm = `${pre}G${gi}_${k}`, s = nextSeed(), steps = 1 + Math.floor(rng() * 3);
          const r = await P.pages[0].evaluate(([g, s, steps, want, enh]) => { let x = g; for (let i = 0; i < steps; i++) x = IG.mutate(x, s + i * 7, { want, enh, fixDet: true }); const b = IG.build(x, 'k'); return { g: x, d: IG.describe(x), issues: b.issues }; }, [armies[par].g, s, steps, S.want, S.enh]);
          if (r.issues.length || r.d.pts < 850 || r.d.detachment !== det) continue;
          armies[nm] = { name: nm, g: r.g, d: r.d, parent: par, origin: armies[par].origin, root: armies[par].root || par }; kids.push(nm);
        }
        save(); await play(todo(kids, opps), tagOf);
        const f2 = fit([...pop, ...kids], opps); pop = [...pop, ...kids].sort((a, b) => score(f2[b]) - score(f2[a])).slice(0, +(A.pop || 6));
        console.log(`${det} gen ${gi}: ${pop.slice(0, 3).map(n => `${n} ${pct(f2[n].win)} of ${f2[n].games}`).join('; ')}  [${((Date.now() - t0) / 60000).toFixed(0)} min]`);
        fs.writeFileSync(path.join(OUT, `pop-${pre}.json`), JSON.stringify(pop));
      }
    }
  }
  if (A._ === 'final') {   /* best evolved lists of each detachment join the contenders in a round robin, plus the hard set */
    const pops = fs.readdirSync(OUT).filter(f => /^pop-R/.test(f)).flatMap(f => J(path.join(OUT, f)).slice(0, +(A.per || 2)));
    const fin = [...new Set([...contenders, ...pops])];
    fs.writeFileSync(path.join(OUT, 'final.json'), JSON.stringify(fin));
    const pairs = [...todo(pops, hard), ...todo(fin, fin)];
    process.stderr.write(`final: ${fin.length} lists, ${pairs.length * 2} games\n`); await play(pairs, tagOf);
  }
  if (A._ === 'table' || A._ === 'rank' || A._ === 'final') {
    const names = fs.existsSync(path.join(OUT, 'final.json')) && A._ !== 'rank' ? J(path.join(OUT, 'final.json')) : contenders;
    for (const x of table(names)) console.log(`${x.elo} | DG-vs-DG ${pct(x.rr)} of ${x.rrN} | hard ${pct(x.hard)} of ${x.hardN} | ${x.n} | ${x.det} | ${x.origin}`);
  }
  await P.browser.close();
})().catch(e => { console.error(e); process.exit(1); });
