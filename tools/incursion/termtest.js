#!/usr/bin/env node
/* Controlled test of how a Death Guard list uses its Deep Strike units (Terminators): the same list and the same games
   (same opponents, seeds, sides and roles) played under several policies, so the differences come from the policy alone.
   node tools/incursion/termtest.js --lib lib.json --dets dets.json --armies rank/armies.json --opps a,b,... --out tt
        --variants 'NAME:army:policy,...'  policy = ds (AI default: Deep Strike, arrives in its own Movement phase),
                                            table (deployed on the table), ingress (Deep Strike + Rapid Ingress whenever possible); add 'fix' (dsfix, ingressfix) to clear u.reserve on arrival
        [--reps 2] [--workers 4] [--seed 61]
   Writes <out>/games.jsonl (tag = variant name) and prints win rate, VP margin and Terminator stats per variant. */
const fs = require('fs'), path = require('path');
const { openPages } = require('./page.js');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
fs.mkdirSync(A.out, { recursive: true });
const GAMES = path.join(A.out, 'games.jsonl');
const armies = JSON.parse(fs.readFileSync(A.armies, 'utf8'));
if (A.extra) Object.assign(armies, JSON.parse(fs.readFileSync(A.extra, 'utf8')));
const opps = A.opps.split(','), reps = +(A.reps || 2), variants = A.variants.split(',').map(v => { const [name, army, pol] = v.split(':'); return { name, army, pol }; });
const done = new Set(fs.existsSync(GAMES) ? fs.readFileSync(GAMES, 'utf8').trim().split('\n').filter(Boolean).map(l => { const g = JSON.parse(l); return g.tag + '|' + g.key; }) : []);
const jobs = [];
let s0 = +(A.seed || 61) * 100000;
for (const o of opps) for (let r = 0; r < reps; r++) {
  const seed = s0 += 7, roleX = r % 2 ? 'attacker' : 'defender';
  for (const side of ['p', 'a']) for (const v of variants) {   /* each variant plays the same 2 x reps games against each opponent */
    const key = `${o}|${r}|${side}`; if (done.has(v.name + '|' + key)) continue;
    jobs.push({ v, o, key, side, seed: seed + (side === 'a' ? 50000 : 0), roleP: side === 'p' ? roleX : (roleX === 'attacker' ? 'defender' : 'attacker') });
  }
}
(async () => {
  const P = await openPages({ app: A.app || 'index.html', lib: A.lib, dets: A.dets, workers: +(A.workers || 4) });
  let n = 0; const t0 = Date.now();
  await Promise.all(P.pages.map(async page => { while (jobs.length) {
    const j = jobs.shift(), me = j.v.army, pn = j.side === 'p' ? me : j.o, an = j.side === 'p' ? j.o : me;
    const pol = j.v.pol, opts = { resv: pol === 'table' ? { [j.side]: 'table' } : null, ingress: /ingress/.test(pol) ? { [j.side]: true } : null, fixResv: /fix/.test(pol) };   /* dsfix / ingressfix: also clear the Reserves flag on arrival */
    const r = await page.evaluate(([gp, ga, np, na, roleP, seed, opts]) => { const pb = IG.build(gp, np).b, ab = IG.build(ga, na).b;
      return SP.play(pb, ab, roleP, Object.assign({ seed, maxMs: 150000, full: true, metrics: true, defReact: true, fd: { player: pb.detachment.dispositions[0], ai: ab.detachment.dispositions[0] } }, opts)); },
      [armies[pn].g, armies[an].g, pn, an, j.roleP, j.seed, opts]).catch(e => ({ err: String(e), winner: 'error' }));
    fs.appendFileSync(GAMES, JSON.stringify({ tag: j.v.name, key: j.key, me: j.side, p: pn, a: an, roleP: j.roleP, seed: j.seed, pv: r.p, av: r.a, winner: r.winner, rounds: r.rounds, err: r.err ? String(r.err).slice(0, 300) : null, first: r.first, m: r.m }) + '\n');
    if (++n % 40 === 0) process.stderr.write(`  ${n} games [${((Date.now() - t0) / 60000).toFixed(0)} min]\n`);
  } }));
  await P.browser.close();
  const gs = fs.readFileSync(GAMES, 'utf8').trim().split('\n').map(l => JSON.parse(l)).filter(g => ['p', 'a', 'draw'].includes(g.winner));
  for (const v of variants) {
    const m = gs.filter(g => g.tag === v.name); if (!m.length) continue;
    const w = m.reduce((a, g) => a + (g.winner === 'draw' ? .5 : g.winner === g.me ? 1 : 0), 0), vp = m.reduce((a, g) => a + (g.me === 'p' ? g.pv - g.av : g.av - g.pv), 0);
    const T = m.flatMap(g => (g.m ? g.m.units : []).filter(u => u.arm === g.me && u.ig && /Terminators/.test(u.ig.ds)));
    const ing = m.filter(g => g.m && (g.m.strat[g.me] || {}).ingress).length;
    const tl = T.length ? `Terminators: ${(T.reduce((a, u) => a + u.dmg, 0) / T.length).toFixed(1)} dmg, ${(100 * T.filter(u => (u.end || 0) > 0).length / T.length).toFixed(0)}% alive, ${(T.reduce((a, u) => a + (u.obj ? u.obj.home + u.obj.mid + u.obj.enemy : 0), 0) / T.length).toFixed(1)} obj turn-starts, ${(100 * T.filter(u => u.res).length / T.length).toFixed(0)}% started in Reserves` : '';
    console.log(`${v.name} (${v.army}, ${v.pol}): ${(100 * w / m.length).toFixed(0)}% of ${m.length}, VP margin ${(vp / m.length).toFixed(1)}, Rapid Ingress used in ${ing} games | ${tl}`);
  }
})().catch(e => { console.error(e); process.exit(1); });
