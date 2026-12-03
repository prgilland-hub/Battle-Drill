#!/usr/bin/env node
/* Find strong Incursion (1000 pt) armies by self-play.
   node tools/incursion/evo.js <cmd> --lib lib.json --dets dets.json [--app index.html] [--out dir] [--workers 4] [--seed 1]
   cmds:
     mirror   --n 40                         same random army on both sides: checks side / role / home-objective bias (expect ~50%)
     league   --armies 48 --rounds 8          random legal armies, random pairings (2 games per pairing, sides and roles swapped), Bradley-Terry ratings
     evolve   --gens 5 --pop 8 --kids 8 --gauntlet 10    hill-climb: children are mutations of the best; fitness = score vs a fixed gauntlet of league armies (half strong, half spread)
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
  for (let t = 0; t < 60; t++) {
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
    const res = await pool(jobs, async (page, j) => { const b = await buildOf(page, j.nm); const r = await playGame(page, b, b, j.roleP, j.seed); const row = { tag: 'mirror', p: j.nm, a: j.nm, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms, first: r.first, m: r.m }; fs.appendFileSync(GAMES, JSON.stringify(row) + '\n'); return row; });
    const ok = res.filter(r => ['p', 'a', 'draw'].includes(r.winner)), pw = ok.filter(r => r.winner === 'p').length + ok.filter(r => r.winner === 'draw').length / 2;
    const att = ok.reduce((a, r) => a + ((r.winner === 'p') === (r.roleP === 'attacker') ? (r.winner === 'draw' ? .5 : 1) : (r.winner === 'draw' ? .5 : 0)), 0);
    console.log(`mirror: ${ok.length} games, 'player' side won ${pct(pw / ok.length)}, Attacker won ${pct(att / ok.length)}, errors/timeouts ${res.length - ok.length}`);
  }
  if (A._ === 'league') {
    const n = +(A.armies || 48), R = +(A.rounds || 8), names = [], pre = A.prefix || 'L';
    /* --by detachment: army i gets detachment i of a shuffled list of every (faction, detachment) pair, cycling, so each detachment gets several armies */
    const dl = A.by === 'detachment' ? shuffle(await P.pages[0].evaluate(() => IG.allDets())) : null;
    for (let i = 0; i < n; i++) { const nm = pre + i; if (!armies[nm]) { if (dl) { const d = dl[i % dl.length]; await newArmy(nm, new Function('s', `return IG.random(s, { faction: ${JSON.stringify(d.f)}, dets: [${JSON.stringify(d.id)}] })`)); } else await newArmy(nm, s => IG.random(s)); } names.push(nm); }
    saveArmies();
    for (let r = 0; r < R; r++) {   /* random pairings each round (Swiss-like after round 2: pair neighbours by current rating) */
      let order = shuffle(names.slice());
      if (r >= 2) { const t = table(names, loadGames().filter(g => g.tag === (A.tag || 'league'))); order = t.map(x => x.n); for (let i = 0; i + 3 < order.length; i += 4) if (rng() < .5) [order[i + 1], order[i + 2]] = [order[i + 2], order[i + 1]]; }
      const pairs = []; for (let i = 0; i + 1 < order.length; i += 2) pairs.push([order[i], order[i + 1]]);
      await playPairs(pairs, A.tag || 'league'); process.stderr.write(`round ${r + 1}/${R} done, ${((Date.now() - t0) / 60000).toFixed(1)} min\n`);
    }
    const t = table(names, loadGames().filter(g => g.tag === (A.tag || 'league')));
    for (const x of t.slice(0, 15)) console.log(x.elo, pct(x.win), x.games, x.n, armies[x.n].d.faction, '|', armies[x.n].d.detachment);
  }
  if (A._ === 'batch') {   /* one batch: --n fresh random armies plus --anchors earlier clean armies, --rounds Swiss rounds among them (tag 'batch').
                              Anchors link the new ratings to the old ones; rank.js pools every batch. */
    const k = Object.keys(armies).filter(n => /^B\d+_/.test(n)).reduce((a, n) => Math.max(a, +n.slice(1).split('_')[0] + 1), 0);
    const fresh = []; for (let i = 0; i < +(A.n || 60); i++) { const nm = `B${k}_${i}`; await newArmy(nm, s => IG.random(s)); fresh.push(nm); }
    saveArmies();
    const gs0 = loadGames().filter(g => ['p', 'a', 'draw'].includes(g.winner)), cnt = {}; for (const g of gs0) { cnt[g.p] = (cnt[g.p] || 0) + 1; cnt[g.a] = (cnt[g.a] || 0) + 1; }
    const anchors = shuffle(Object.keys(armies).filter(n => !armies[n].bug && !fresh.includes(n) && (cnt[n] || 0) >= 8 && /^[LB]/.test(n))).slice(0, +(A.anchors || 20));
    const names = [...fresh, ...anchors], R = +(A.rounds || 6);
    for (let r = 0; r < R; r++) {
      let order = shuffle(names.slice());
      if (r >= 2) { const t = table(names, loadGames().filter(g => g.tag === 'batch' && names.includes(g.p) && names.includes(g.a))); order = t.map(x => x.n); for (let i = 0; i + 3 < order.length; i += 4) if (rng() < .5) [order[i + 1], order[i + 2]] = [order[i + 2], order[i + 1]]; }
      const pairs = []; for (let i = 0; i + 1 < order.length; i += 2) pairs.push([order[i], order[i + 1]]);
      await playPairs(pairs, 'batch'); process.stderr.write(`batch ${k} round ${r + 1}/${R} done, ${((Date.now() - t0) / 60000).toFixed(1)} min\n`);
    }
    console.log(`batch ${k}: ${fresh.length} new armies, ${anchors.length} anchors, ${R} rounds`);
  }
  if (A._ === 'probe') {   /* --per N random lists for every detachment (optionally of one --faction), each played against the evolve gauntlet (2 games per opponent).
                              --panel file: a fixed list of opponent army names instead of gauntlet.json; --split K: list k plays only panel members i with i % K == k % K
                              (so a big panel is shared out evenly between a detachment's lists); --only a,b: just these detachment ids */
    const gaunt = JSON.parse(fs.readFileSync(A.panel || path.join(OUT, 'gauntlet.json'), 'utf8')), per = +(A.per || 3), pre = A.prefix || 'P', tag = A.tag || 'probe', split = +(A.split || 1);
    const dl = (await P.pages[0].evaluate(() => IG.allDets())).filter(d => (!A.faction || d.f === A.faction) && (!A.only || A.only.split(',').includes(d.id))), ns = [];
    for (const d of dl) for (let k = 0; k < per; k++) { const nm = `${pre}${dl.indexOf(d)}_${k}`; if (!armies[nm]) { try { await newArmy(nm, new Function('s', `return IG.random(s, { faction: ${JSON.stringify(d.f)}, dets: [${JSON.stringify(d.id)}] })`)); } catch (e) { console.error(String(e)); continue; } } ns.push(nm); }
    saveArmies();
    const have = new Set(loadGames().map(g => g.p + '|' + g.a)), pairs = [];
    for (const n of ns) { const k = +n.split('_').pop() || 0; for (const o of gaunt.filter((_, i) => i % split === k % split)) if (!have.has(n + '|' + o) && !have.has(o + '|' + n)) pairs.push([n, o]); }
    process.stderr.write(`probe: ${ns.length} armies, ${pairs.length * 2} games\n`);
    await playPairs(pairs, tag);
    const gs = loadGames().filter(g => g.tag === tag && ['p', 'a', 'draw'].includes(g.winner));
    const rows = ns.map(n => { const m = gs.filter(g => g.p === n || g.a === n); const w = m.reduce((a, g) => a + (g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0), 0); return { n, g: m.length, win: m.length ? w / m.length : 0 }; }).sort((a, b) => b.win - a.win);
    for (const x of rows) console.log(pct(x.win), x.g, x.n, armies[x.n].d.faction, '|', armies[x.n].d.detachment, '|', armies[x.n].d.disposition);
  }
  if (A._ === 'audit') {   /* flag armies whose saved list breaks a generator rule added later (wargear swaps above the number of weapons taken); flagged armies are left out of rankings */
    let nb = 0;
    for (const [n, a] of Object.entries(armies)) {
      const ch = await P.pages[0].evaluate(g => g.ros.some(r => JSON.stringify(IG.clampW(r.id, r.w, r.m) || null) !== JSON.stringify(r.w && Object.keys(r.w).length ? r.w : null)), a.g);
      if (ch) { a.bug = 'wargear-cap'; nb++; } else delete a.bug;
    }
    saveArmies(); console.log(`audit: ${nb} of ${Object.keys(armies).length} armies flagged (wargear swaps above the weapons taken)`);
  }
  if (A._ === 'retry') {   /* re-play games that errored or timed out (same armies, sides, role and seed); the new rows are marked retry */
    const gs = loadGames(), okKeys = new Set(gs.filter(g => ['p', 'a', 'draw'].includes(g.winner)).map(g => g.p + '|' + g.a + '|' + g.seed));
    const jobs = gs.filter(g => !['p', 'a', 'draw'].includes(g.winner) && g.p !== g.a && !okKeys.has(g.p + '|' + g.a + '|' + g.seed));
    const res = await pool(jobs, async (page, j) => {
      const pb = await buildOf(page, j.p), ab = await buildOf(page, j.a), r = await playGame(page, pb, ab, j.roleP, j.seed, +(A.maxms || 240000));
      const row = { tag: j.tag, retry: true, p: j.p, a: j.a, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, ms: r.ms, first: r.first, m: r.m };
      fs.appendFileSync(GAMES, JSON.stringify(row) + '\n'); return row;
    });
    console.log(`retried ${jobs.length}: ${res.filter(r => ['p', 'a', 'draw'].includes(r.winner)).length} finished`);
  }
  if (A._ === 'evolve') {
    const clean = n => !armies[n].bug, cleanG = g => clean(g.p) && clean(g.a);
    const league = table(Object.keys(armies).filter(n => n[0] === 'L' && clean(n)), loadGames().filter(g => g.tag === 'league' && cleanG(g)));
    if (!league.length) throw new Error('run league first');
    /* gauntlet: fixed league armies, so fitness is comparable between generations. Half are strong (league ranks 2, 4, 6, ...),
       half are spread over the rest of the table, so a list must beat good armies and not just farm weak ones. */
    const G = +(A.gauntlet || 10), nS = Math.ceil(G / 2), strong = league.filter((_, i) => i % 2 === 1).slice(0, nS), rest = league.slice(2 * nS), step = rest.length / (G - nS);
    const gaunt = [...strong, ...Array.from({ length: G - nS }, (_, i) => rest[Math.floor(i * step + step / 2)])].filter(Boolean).map(x => x.n);
    fs.writeFileSync(path.join(OUT, 'gauntlet.json'), JSON.stringify(gaunt));
    const fit = names => { const gs = loadGames().filter(g => g.tag === 'gauntlet'); return Object.fromEntries(names.map(n => { const mine = gs.filter(g => (g.p === n && gaunt.includes(g.a)) || (g.a === n && gaunt.includes(g.p))).filter(g => ['p', 'a', 'draw'].includes(g.winner)); const sc = mine.reduce((a, g) => a + (g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0), 0); return [n, { win: mine.length ? sc / mine.length : 0, games: mine.length, vp: mine.reduce((a, g) => a + (g.p === n ? g.pv - g.av : g.av - g.pv), 0) / Math.max(1, mine.length) }]; })); };
    const score = f => f.win + f.vp / 400;   /* VP margin breaks ties between equal win rates */
    let pop = league.filter(x => !gaunt.includes(x.n)).slice(0, +(A.pop || 12)).map(x => x.n);
    const evalArmies = async ns => { const pairs = []; for (const n of ns) for (const o of gaunt) { const have = loadGames().some(g => g.tag === 'gauntlet' && ((g.p === n && g.a === o) || (g.a === n && g.p === o))); if (!have) pairs.push([n, o]); } if (pairs.length) await playPairs(pairs, 'gauntlet'); };
    await evalArmies(pop);
    const gens = +(A.gens || 8), kids = +(A.kids || 12);
    const gen0 = Object.keys(armies).filter(n => /^E\d+_/.test(n)).reduce((a, n) => Math.max(a, +n.slice(1).split('_')[0] + 1), 0);
    if (gen0 > 0) {   /* resume: best clean armies tried so far (on the games they have), topped up to the full gauntlet */
      const cand = Object.keys(armies).filter(n => clean(n) && !gaunt.includes(n) && (n[0] === 'E' || pop.includes(n))), f = fit(cand);
      pop = cand.filter(n => f[n].games > 0).sort((a, b) => score(f[b]) - score(f[a])).slice(0, +(A.pop || 12)); await evalArmies(pop);
      const f2 = fit(pop); pop.sort((a, b) => score(f2[b]) - score(f2[a]));
    }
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
    const clean = n => !armies[n].bug, cleanG = g => clean(g.p) && clean(g.a);
    const league = table(Object.keys(armies).filter(n => n[0] === 'L' && clean(n)), loadGames().filter(g => g.tag === 'league' && cleanG(g)));
    /* the best evolved lists plus the best league army of each of the top factions, so the final ranking is not one faction's family */
    const facOf = n => armies[n].d.faction.replace(/ \(.*\)$/, ''), seenF = new Set(), lead = [];
    for (const x of league) { const f = facOf(x.n); if (seenF.has(f)) continue; seenF.add(f); lead.push(x.n); if (lead.length >= +(A.leaguetop || 8)) break; }
    const top = [...new Set([...pop.slice(0, +(A.top || 4)), ...lead])];
    const fresh = []; for (let i = 0; i < +(A.fresh || 24); i++) { const nm = 'V' + i; if (!armies[nm]) await newArmy(nm, s => IG.random(s)); fresh.push(nm); }
    saveArmies();
    const pairs = []; for (const n of top) for (const o of fresh) if (!loadGames().some(g => g.tag === 'validate' && ((g.p === n && g.a === o) || (g.a === n && g.p === o)))) pairs.push([n, o]);
    await playPairs(pairs, 'validate');
    const gs = loadGames().filter(g => g.tag === 'validate');
    for (const x of table([...top, ...fresh], gs).filter(x => top.includes(x.n))) console.log(x.elo, pct(x.win), x.games, x.n, armies[x.n].d.faction, '|', armies[x.n].d.detachment);
  }
  await P.browser.close();
})().catch(e => { console.error(e); process.exit(1); });
