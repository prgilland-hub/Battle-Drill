#!/usr/bin/env node
/* Detachment test report: random lists of one faction (made by `evo.js probe`) against a fixed panel.
   node tools/incursion/dets-report.js <out> --tag dets [--prefix D] [--md file] [--cmp <out2> --cmptag cmp]
   Win % counts a draw as half. The interval is a 90% bootstrap over lists (resampling whole lists, then games), so a
   detachment that only wins with one lucky list gets a wide interval. --cmp prints the same table for a second run
   (for example the same lists on an older build) and the difference. */
const fs = require('fs'), path = require('path');
const A = { _: process.argv[2] }; for (let i = 3; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
function load(dir, tag, pre) {
  const armies = JSON.parse(fs.readFileSync(path.join(dir, 'armies.json'), 'utf8'));
  const games = fs.readFileSync(path.join(dir, 'games.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(g => g.tag === tag);
  const mine = n => n.startsWith(pre || '') && armies[n] && armies[n].d.faction === (A.faction || 'Death Guard');
  const rows = [];
  for (const g of games) {
    const side = mine(g.p) ? 'p' : mine(g.a) ? 'a' : null; if (!side) continue;
    const me = g[side], op = side === 'p' ? g.a : g.p, ok = ['p', 'a', 'draw'].includes(g.winner);
    const score = !ok ? null : g.winner === 'draw' ? .5 : g.winner === side ? 1 : 0;
    const vp = ok ? (side === 'p' ? g.pv - g.av : g.av - g.pv) : null;
    rows.push({ me, op, det: armies[me].d.detachment, score, vp, ok, first: g.first ? g.first === side : null, role: (g.roleP === 'attacker') === (side === 'p') ? 'attacker' : 'defender', strat: g.m && g.m.strat ? g.m.strat[side] || {} : {}, cp: g.m && g.m.cp ? g.m.cp[side] : null, err: g.err });
  }
  return { armies, rows };
}
let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
function boot(rows) {   /* resample lists, then games within each list */
  const by = {}; for (const r of rows) (by[r.me] = by[r.me] || []).push(r.score);
  const L = Object.values(by); if (!L.length) return [0, 0];
  const out = [];
  for (let b = 0; b < 1000; b++) { let s = 0, n = 0; for (let i = 0; i < L.length; i++) { const l = L[Math.floor(rnd() * L.length)]; for (let j = 0; j < l.length; j++) { s += l[Math.floor(rnd() * l.length)]; n++; } } out.push(s / n); }
  out.sort((a, b) => a - b); return [out[50], out[949]];
}
const pct = x => (100 * x).toFixed(0) + '%', f1 = x => (x >= 0 ? '+' : '') + x.toFixed(1);
function table(run) {
  const dets = {}; for (const r of run.rows) (dets[r.det] = dets[r.det] || []).push(r);
  return Object.entries(dets).map(([d, rs]) => {
    const ok = rs.filter(r => r.ok), w = ok.reduce((a, r) => a + r.score, 0) / Math.max(1, ok.length), ci = boot(ok);
    const lists = {}; for (const r of ok) { const l = lists[r.me] = lists[r.me] || { n: 0, s: 0, vp: 0 }; l.n++; l.s += r.score; l.vp += r.vp; }
    const lw = Object.entries(lists).map(([n, l]) => ({ n, w: l.s / l.n, g: l.n, vp: l.vp / l.n })).sort((a, b) => b.w - a.w || b.vp - a.vp);
    const st = {}; for (const r of ok) for (const [k, v] of Object.entries(r.strat)) st[k] = (st[k] || 0) + v;
    const stTxt = Object.entries(st).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k} ${(v / ok.length).toFixed(1)}`).join(', ');
    return { d, games: ok.length, bad: rs.length - ok.length, lists: lw.length, w, ci, vp: ok.reduce((a, r) => a + r.vp, 0) / Math.max(1, ok.length), lw, stTxt, rs: ok,
      first: ok.filter(r => r.first === true), second: ok.filter(r => r.first === false), att: ok.filter(r => r.role === 'attacker'), def: ok.filter(r => r.role === 'defender') };
  }).sort((a, b) => b.w - a.w);
}
const avg = rs => rs.length ? rs.reduce((a, r) => a + r.score, 0) / rs.length : 0;
const run = load(A._, A.tag || 'dets', A.prefix), T = table(run);
const L = [];
L.push(`| # | Detachment | Win % (90% CI) | Games | Lists | VP margin | Best list (win %, games) | Lists at 0% / 100% | Went first / second | Attacker / Defender |`);
L.push('|---|---|---|---|---|---|---|---|---|---|');
T.forEach((t, i) => L.push(`| ${i + 1} | ${t.d} | ${pct(t.w)} (${pct(t.ci[0])}–${pct(t.ci[1])}) | ${t.games}${t.bad ? ` (+${t.bad} err)` : ''} | ${t.lists} | ${f1(t.vp)} | ${t.lw[0].n} (${pct(t.lw[0].w)}, ${t.lw[0].g}) | ${t.lw.filter(l => l.w === 0).length} / ${t.lw.filter(l => l.w === 1).length} | ${pct(avg(t.first))} / ${pct(avg(t.second))} | ${pct(avg(t.att))} / ${pct(avg(t.def))} |`));
L.push('', '### Stratagems used per game (top 6)', '| Detachment | Stratagems |', '|---|---|');
for (const t of T) L.push(`| ${t.d} | ${t.stTxt} |`);
/* per opponent */
const ops = [...new Set(run.rows.map(r => r.op))];
const opName = o => `${o} ${run.armies[o].d.faction.replace(/ \(.*\)$/, '')}`;
L.push('', '### Win % against each panel army (games)', '| Opponent | ' + T.map(t => t.d).join(' | ') + ' | All |', '|---|' + T.map(() => '---|').join('') + '---|');
const opRows = ops.map(o => { const all = run.rows.filter(r => r.ok && r.op === o); return { o, all, w: avg(all) }; }).sort((a, b) => a.w - b.w);
for (const x of opRows) L.push(`| ${opName(x.o)} | ` + T.map(t => { const rs = t.rs.filter(r => r.op === x.o); return rs.length ? `${pct(avg(rs))} (${rs.length})` : '-'; }).join(' | ') + ` | ${pct(x.w)} (${x.all.length}) |`);
const flags = []; for (const t of T) for (const x of opRows) { const rs = t.rs.filter(r => r.op === x.o); if (rs.length >= 6 && (avg(rs) === 0 || avg(rs) === 1)) flags.push(`${t.d} vs ${opName(x.o)}: ${pct(avg(rs))} of ${rs.length}`); }
L.push('', `0% / 100% matchups with 6+ games: ${flags.length ? flags.join('; ') : 'none'}.`);
L.push('', '### Top 10 lists', '| List | Detachment | Win % | Games | VP margin | Units |', '|---|---|---|---|---|---|');
const allL = T.flatMap(t => t.lw.map(l => Object.assign({ d: t.d }, l))).filter(l => l.g >= 6).sort((a, b) => b.w - a.w || b.vp - a.vp).slice(0, 10);
for (const l of allL) { const d = run.armies[l.n].d; L.push(`| ${l.n} | ${l.d} | ${pct(l.w)} | ${l.g} | ${f1(l.vp)} | ${(d.units || []).map(u => typeof u === 'string' ? u : (u.name + (u.leader ? ' + ' + u.leader : ''))).join('; ').slice(0, 300)} |`); }
if (A.cmp) {
  const T2 = table(load(A.cmp, A.cmptag || 'cmp', A.prefix));
  L.push('', `### Same lists, other run (${A.cmp})`, '| Detachment | This run | Other run | Difference |', '|---|---|---|---|');
  for (const t of T) { const o = T2.find(x => x.d === t.d); L.push(`| ${t.d} | ${pct(t.w)} (${t.games}) | ${o ? `${pct(o.w)} (${o.games})` : '-'} | ${o ? f1(100 * (t.w - o.w)) : '-'} |`); }
  const all1 = avg(T.flatMap(t => t.rs)), all2 = avg(T2.flatMap(t => t.rs)); L.push(`| All | ${pct(all1)} | ${pct(all2)} | ${f1(100 * (all1 - all2))} |`);
}
const md = L.join('\n'); if (A.md) fs.writeFileSync(A.md, md + '\n'); console.log(md);
