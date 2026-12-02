#!/usr/bin/env node
/* Find strong Incursion (1000 pt) armies by self-play.
   node tools/incursion/evo.js <cmd> --lib lib.json --dets dets.json [--app index.html] [--out dir] [--workers 4] [--seed 1]
   cmds:
     mirror   --n 40                         same random army on both sides: checks side / role / home-objective bias (expect ~50%)
     league   --armies 48 --rounds 8          random legal armies, random pairings (2 games per pairing, sides and roles swapped), Bradley-Terry ratings
     evolve   --gens 8 --pop 12 --kids 12 --gauntlet 12   hill-climb: children are mutations of the best; fitness = score vs a fixed gauntlet of league armies
     validate --top 8 --fresh 24              best evolved + best league armies vs a fresh set of random armies they never trained on
   Everything is appended to <out>/games.jsonl and <out>/armies.json, so runs can be stopped and summarised (report.js). */
const fs = require('fs'), path = require('path');
const { openPages, playGame } = require('./page.js');
const A = { _: process.argv[2] }; for (let i = 3; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const OUT = A.out || 'incursion-out'; fs.mkdirSync(OUT, { recursive: true });
const ARM = path.join(OUT, 'armies.json'), GAMES = path.join(OUT, 'games.jsonl');
const armies = fs.existsSync(ARM) ? JSON.parse(fs.readFileSync(ARM, 'utf8')) : {};
const saveArmies = () => fs.writeFileSync(ARM, JSON.stringify(armies, null, 1));
let seedCtr = +(A.seed || 1) * 100000;
const nextSeed = () => ++seedCtr;
const rng = (() => { let s = +(A.seed || 1) * 7919 >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let P;   /* { browser, pages } */

async function pool(jobs, fn) {   /* run jobs over the open pages, one at a time per page */
  const q = jobs.slice(), res = []; let done = 0;
  await Promise.all(P.pages.map(async page => { while (q.length) { const j = q.shift(); res.push(await fn(page, j)); if (++done % 20 === 0) process.stderr.write(`  ${done}/${jobs.length}\n`); } }));
  return res;
}
async function newArmy(name, mkFn) {
  for (let t = 0; t < 20; t++) {
    const s = nextSeed();
    const r = await P.pages[0].evaluate(([s, src]) => { const g = new Function('s', 'return (' + src + ')(s)')(s); const b = IG.build(g, 'x'); return { g, d: IG.describe(g), issues: b.issues }; }, [s, mkFn.toString()]);
    if (!r.issues.length && r.d.pts >= 900) { armies[name] = { name, g: r.g, d: r.d }; return armies[name]; }
  }
  throw new Error('could not make a legal army for ' + name);
}
async function buildOf(page, name) { return page.evaluate(([g, n]) => IG.build(g, n).b, [armies[name].g, name]); }
async function playPairs(pairs, tag) {
  /* game 1: X is the first side ('p') with role r; game 2: Y is 'p' with the same role r. Each army plays each side once and each role once,
     and r is random per pairing so side and role are not confounded across games. */
  const jobs = []; for (const [x, y] of pairs) { const s = nextSeed(), r = rng() < .5 ? 'attacker' : 'defender'; jobs.push({ p: x, a: y, roleP: r, seed: s, tag }); jobs.push({ p: y, a: x, roleP: r, seed: s + 50000, tag }); }
  return pool(jobs, async (page, j) => {
    const pb = await buildOf(page, j.p), ab = await buildOf(page, j.a);
    const r = await playGame(page, pb, ab, j.roleP, j.seed, +(A.maxms || 240000));
    const row = { tag: j.tag, p: j.p, a: j.a, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms, first: r.first, m: r.m };
    fs.appendFileSync(GAMES, JSON.stringify(row) + '\n'); return row;
  });
}
/* Bradley-Terry strengths (draw = half a win), MM algorithm, a weak prior of one draw against a virtual average army */
function bradleyTerry(games, names) {
  const W = {}, N = {}; for (const n of names) { W[n] = 0.5; N[n] = {}; }
  const ok = games.filter(g => ['p', 'a', 'draw'].includes(g.winner) && g.p in W && g.a in W);
  for (const g of ok) { const sp = g.winner === 'p' ? 1 : g.winner === 'draw' ? .5 : 0; W[g.p] += sp; W[g.a] += 1 - sp; N[g.p][g.a] = (N[g.p][g.a] || 0) + 1; N[g.a][g.p] = (N[g.a][g.p] || 0) + 1; }
  let s = Object.fromEntries(names.map(n => [n, 1]));
  for (let it = 0; it < 200; it++) {
    const ns = {}; for (const n of names) { let d = 1 / (s[n] + 1); for (const [m, c] of Object.entries(N[n])) d += c / (s[n] + s[m]); ns[n] = W[n] / d; }
    const gm = Math.exp(names.reduce((a, n) => a + Math.log(ns[n]), 0) / names.length); for (const n of names) s[n] = ns[n] / gm;
  }
  return Object.fromEntries(names.map(n => [n, Math.round(1500 + 400 * Math.log10(s[n]))]));
}
function table(names, games) {
  const elo = bradleyTerry(games, names);
  return names.map(n => { const mine = games.filter(g => (g.p === n || g.a === n) && ['p', 'a', 'draw'].includes(g.winner)); const sc = mine.reduce((a, g) => a + (g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0), 0); return { n, elo: elo[n], games: mine.length, win: mine.length ? sc / mine.length : 0 }; }).sort((a, b) => b.elo - a.elo);
}
const loadGames = () => fs.existsSync(GAMES) ? fs.readFileSync(GAMES, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const pct = x => (100 * x).toFixed(0) + '%';

(async () => {
  P = await openPages({ app: A.app || 'index.html', lib: A.lib, dets: A.dets, workers: +(A.workers || 4) });
  const t0 = Date.now();
  if (A._ === 'mirror') {
    const n = +(A.n || 40), rows = [];
    for (let i = 0; i < n / 2; i++) { const nm = 'M' + i; if (!armies[nm]) await newArmy(nm, s => IG.random(s)); }
    saveArmies();
    const jobs = []; for (let i = 0; i < n; i++) jobs.push({ nm: 'M' + Math.floor(i / 2), roleP: i % 2 ? 'defender' : 'attacker', seed: nextSeed() });
    const res = await pool(jobs, async (page, j) => { const b = await buildOf(page, j.nm); const r = await playGame(page, b, b, j.roleP, j.seed); const row = { tag: 'mirror', p: j.nm, a: j.nm, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms }; fs.appendFileSync(GAMES, JSON.stringify(row) + '\n'); return row; });
    const ok = res.filter(r => ['p', 'a', 'draw'].includes(r.winner)), pw = ok.filter(r => r.winner === 'p').length + ok.filter(r => r.winner === 'draw').length / 2;
    const att = ok.reduce((a, r) => a + ((r.winner === 'p') === (r.roleP === 'attacker') ? (r.winner === 'draw' ? .5 : 1) : (r.winner === 'draw' ? .5 : 0)), 0);
    console.log(`mirror: ${ok.length} games, 'player' side won ${pct(pw / ok.length)}, Attacker won ${pct(att / ok.length)}, errors/timeouts ${res.length - ok.length}`);
  }
  if (A._ === 'league') {
    const n = +(A.armies || 48), R = +(A.rounds || 8), names = [];
    for (let i = 0; i < n; i++) { const nm = 'L' + i; if (!armies[nm]) await newArmy(nm, s => IG.random(s)); names.push(nm); }
    saveArmies();
    for (let r = 0; r < R; r++) {   /* random pairings each round (Swiss-like after round 2: pair neighbours by current rating) */
      let order = shuffle(names.slice());
      if (r >= 2) { const t = table(names, loadGames().filter(g => g.tag === 'league')); order = t.map(x => x.n); for (let i = 0; i + 3 < order.length; i += 4) if (rng() < .5) [order[i + 1], order[i + 2]] = [order[i + 2], order[i + 1]]; }
      const pairs = []; for (let i = 0; i + 1 < order.length; i += 2) pairs.push([order[i], order[i + 1]]);
      await playPairs(pairs, 'league'); process.stderr.write(`round ${r + 1}/${R} done, ${((Date.now() - t0) / 60000).toFixed(1)} min\n`);
    }
    const t = table(names, loadGames().filter(g => g.tag === 'league'));
    for (const x of t.slice(0, 15)) console.log(x.elo, pct(x.win), x.games, x.n, armies[x.n].d.faction, '|', armies[x.n].d.detachment);
  }
  if (A._ === 'evolve') {
    const league = table(Object.keys(armies).filter(n => n[0] === 'L'), loadGames().filter(g => g.tag === 'league'));
    if (!league.length) throw new Error('run league first');
    /* gauntlet: a fixed spread of league armies (every 4th by rating), so fitness is comparable between generations */
    const G = +(A.gauntlet || 12), step = Math.max(1, Math.floor(league.length / G)), gaunt = league.filter((_, i) => i % step === 1).slice(0, G).map(x => x.n);
    fs.writeFileSync(path.join(OUT, 'gauntlet.json'), JSON.stringify(gaunt));
    const fit = names => { const gs = loadGames().filter(g => g.tag === 'gauntlet'); return Object.fromEntries(names.map(n => { const mine = gs.filter(g => (g.p === n && gaunt.includes(g.a)) || (g.a === n && gaunt.includes(g.p))).filter(g => ['p', 'a', 'draw'].includes(g.winner)); const sc = mine.reduce((a, g) => a + (g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0), 0); return [n, { win: mine.length ? sc / mine.length : 0, games: mine.length, vp: mine.reduce((a, g) => a + (g.p === n ? g.pv - g.av : g.av - g.pv), 0) / Math.max(1, mine.length) }]; })); };
    const score = f => f.win + f.vp / 400;   /* VP margin breaks ties between equal win rates */
    let pop = league.filter(x => !gaunt.includes(x.n)).slice(0, +(A.pop || 12)).map(x => x.n);
    const evalArmies = async ns => { const pairs = []; for (const n of ns) for (const o of gaunt) { const have = loadGames().some(g => g.tag === 'gauntlet' && ((g.p === n && g.a === o) || (g.a === n && g.p === o))); if (!have) pairs.push([n, o]); } if (pairs.length) await playPairs(pairs, 'gauntlet'); };
    await evalArmies(pop);
    const gens = +(A.gens || 8), kids = +(A.kids || 12);
    const gen0 = Object.keys(armies).filter(n => /^E\d+_/.test(n)).reduce((a, n) => Math.max(a, +n.slice(1).split('_')[0] + 1), 0);
    if (gen0 > 0) { const f = fit(Object.keys(armies)); pop = Object.keys(armies).filter(n => !gaunt.includes(n) && f[n].games >= gaunt.length * 2).sort((a, b) => score(f[b]) - score(f[a])).slice(0, +(A.pop || 12)); }
    for (let gi = gen0; gi < gen0 + gens; gi++) {
      const f = fit(pop), ranked = pop.slice().sort((a, b) => score(f[b]) - score(f[a])), parents = ranked.slice(0, Math.max(2, Math.ceil(ranked.length / 2))), kidsN = [];
      for (let k = 0; k < kids; k++) {
        const par = parents[k % parents.length], nm = `E${gi}_${k}`, s = nextSeed(), steps = 1 + Math.floor(rng() * 3);
        const r = await P.pages[0].evaluate(([g, s, steps]) => { let x = g; for (let i = 0; i < steps; i++) x = IG.mutate(x, s + i * 7); const b = IG.build(x, 'k'); return { g: x, d: IG.describe(x), issues: b.issues }; }, [armies[par].g, s, steps]);
        if (r.issues.length || r.d.pts < 850) continue;
        r.g.parent = par; armies[nm] = { name: nm, g: r.g, d: r.d, parent: par }; kidsN.push(nm);
      }
      saveArmies(); await evalArmies(kidsN);
      const f2 = fit([...pop, ...kidsN]); pop = [...pop, ...kidsN].sort((a, b) => score(f2[b]) - score(f2[a])).slice(0, +(A.pop || 12));
      console.log(`gen ${gi}: best ${pop.slice(0, 3).map(n => `${n} ${pct(f2[n].win)} (${armies[n].d.faction} / ${armies[n].d.detachment})`).join('; ')}  [${((Date.now() - t0) / 60000).toFixed(0)} min]`);
      fs.writeFileSync(path.join(OUT, 'pop.json'), JSON.stringify(pop));
    }
  }
  if (A._ === 'validate') {
    const gaunt = JSON.parse(fs.readFileSync(path.join(OUT, 'gauntlet.json'), 'utf8')), pop = JSON.parse(fs.readFileSync(path.join(OUT, 'pop.json'), 'utf8'));
    const league = table(Object.keys(armies).filter(n => n[0] === 'L'), loadGames().filter(g => g.tag === 'league'));
    const top = [...new Set([...pop.slice(0, +(A.top || 8)), ...league.slice(0, 4).map(x => x.n)])];
    const fresh = []; for (let i = 0; i < +(A.fresh || 24); i++) { const nm = 'V' + i; if (!armies[nm]) await newArmy(nm, s => IG.random(s)); fresh.push(nm); }
    saveArmies();
    const pairs = []; for (const n of top) for (const o of fresh) if (!loadGames().some(g => g.tag === 'validate' && ((g.p === n && g.a === o) || (g.a === n && g.p === o)))) pairs.push([n, o]);
    await playPairs(pairs, 'validate');
    const gs = loadGames().filter(g => g.tag === 'validate');
    for (const x of table([...top, ...fresh], gs).filter(x => top.includes(x.n))) console.log(x.elo, pct(x.win), x.games, x.n, armies[x.n].d.faction, '|', armies[x.n].d.detachment);
  }
  await P.browser.close();
})().catch(e => { console.error(e); process.exit(1); });
