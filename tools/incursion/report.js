#!/usr/bin/env node
/* Summarise an evo.js output folder: node tools/incursion/report.js <out dir> [--md file]
   Prints league ratings, faction and detachment averages, evolved armies, validation, and warnings
   (errors/timeouts, armies at 0% or 100%, games where one side scored 0 VP). */
const fs = require('fs'), path = require('path');
const dir = process.argv[2] || 'incursion-out';
const armies = JSON.parse(fs.readFileSync(path.join(dir, 'armies.json'), 'utf8'));
const games = fs.readFileSync(path.join(dir, 'games.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
const ok = g => ['p', 'a', 'draw'].includes(g.winner);
const sc = (g, n) => g.winner === 'draw' ? .5 : (g.winner === 'p') === (g.p === n) ? 1 : 0;
const pct = x => (100 * x).toFixed(0) + '%';
function bt(gs, names) {
  const W = {}, N = {}; for (const n of names) { W[n] = .5; N[n] = {}; }
  for (const g of gs.filter(ok)) { if (!(g.p in W && g.a in W) || g.p === g.a) continue; const s = sc(g, g.p); W[g.p] += s; W[g.a] += 1 - s; N[g.p][g.a] = (N[g.p][g.a] || 0) + 1; N[g.a][g.p] = (N[g.a][g.p] || 0) + 1; }
  let s = Object.fromEntries(names.map(n => [n, 1]));
  for (let it = 0; it < 300; it++) { const ns = {}; for (const n of names) { let d = 1 / (s[n] + 1); for (const [m, c] of Object.entries(N[n])) d += c / (s[n] + s[m]); ns[n] = W[n] / d; } const gm = Math.exp(names.reduce((a, n) => a + Math.log(ns[n]), 0) / names.length); for (const n of names) s[n] = ns[n] / gm; }
  return Object.fromEntries(names.map(n => [n, Math.round(1500 + 400 * Math.log10(s[n]))]));
}
function rows(gs, names) {
  const e = bt(gs, names);
  return names.map(n => { const m = gs.filter(g => ok(g) && g.p !== g.a && (g.p === n || g.a === n)); const w = m.reduce((a, g) => a + sc(g, n), 0); const vp = m.reduce((a, g) => a + (g.p === n ? g.pv - g.av : g.av - g.pv), 0); return { n, elo: e[n], g: m.length, win: m.length ? w / m.length : 0, vp: m.length ? vp / m.length : 0 }; }).sort((a, b) => b.elo - a.elo);
}
const out = []; const P = s => out.push(s);
const desc = n => { const d = armies[n].d; return `${d.faction} · ${d.detachment} · ${d.disposition} · ${d.pts} pts`; };
const listOf = n => armies[n].d.units.map(u => '  - ' + u).join('\n');
const mir = games.filter(g => g.tag === 'mirror' && ok(g));
if (mir.length) { const pw = mir.reduce((a, g) => a + sc(g, '__p__') * 0 + (g.winner === 'p' ? 1 : g.winner === 'draw' ? .5 : 0), 0); const at = mir.reduce((a, g) => a + (g.winner === 'draw' ? .5 : ((g.winner === 'p') === (g.roleP === 'attacker') ? 1 : 0)), 0); P(`## Bias check (same army both sides)\n${mir.length} games: 'player' side ${pct(pw / mir.length)}, Attacker ${pct(at / mir.length)} (50% expected; ±${(100 / Math.sqrt(mir.length)).toFixed(0)} pts is noise).\n`); }
const lg = games.filter(g => g.tag === 'league'), L = Object.keys(armies).filter(n => n[0] === 'L');
if (lg.length) {
  const t = rows(lg, L);
  P(`## League: ${L.length} random armies, ${lg.filter(ok).length} games\n| # | Elo | Win | Games | VP margin | Army |\n|---|---|---|---|---|---|`);
  t.forEach((x, i) => P(`| ${i + 1} | ${x.elo} | ${pct(x.win)} | ${x.g} | ${x.vp >= 0 ? '+' : ''}${x.vp.toFixed(1)} | ${x.n}: ${desc(x.n)} |`));
  const agg = key => { const m = {}; for (const x of t) { const k = key(x.n); (m[k] = m[k] || []).push(x); } return Object.entries(m).map(([k, xs]) => ({ k, n: xs.length, elo: Math.round(xs.reduce((a, x) => a + x.elo, 0) / xs.length), win: xs.reduce((a, x) => a + x.win * x.g, 0) / Math.max(1, xs.reduce((a, x) => a + x.g, 0)) })).sort((a, b) => b.elo - a.elo); };
  P(`\n### By faction (league)\n| Faction | Armies | Avg Elo | Win |\n|---|---|---|---|`); for (const r of agg(n => armies[n].d.faction.replace(/ \(.*\)$/, ''))) P(`| ${r.k} | ${r.n} | ${r.elo} | ${pct(r.win)} |`);
  P(`\n### By Force Disposition (league)\n| Disposition | Armies | Avg Elo | Win |\n|---|---|---|---|`); for (const r of agg(n => armies[n].d.disposition)) P(`| ${r.k} | ${r.n} | ${r.elo} | ${pct(r.win)} |`);
}
const ga = games.filter(g => g.tag === 'gauntlet');
if (ga.length) {
  const gaunt = JSON.parse(fs.readFileSync(path.join(dir, 'gauntlet.json'), 'utf8'));
  const cand = [...new Set(ga.flatMap(g => [g.p, g.a]))].filter(n => !gaunt.includes(n));
  const r = cand.map(n => { const m = ga.filter(g => ok(g) && (g.p === n || g.a === n)); const w = m.reduce((a, g) => a + sc(g, n), 0); return { n, g: m.length, win: m.length ? w / m.length : 0 }; }).filter(x => x.g >= gaunt.length * 2 - 2).sort((a, b) => b.win - a.win);
  P(`\n## Evolution: score against the fixed gauntlet (${gaunt.length} armies, 2 games each)\n${cand.filter(n => n[0] === 'E').length} mutated armies tried. Best 10:\n| Win | Games | Army | Parent |\n|---|---|---|---|`);
  for (const x of r.slice(0, 10)) P(`| ${pct(x.win)} | ${x.g} | ${x.n}: ${desc(x.n)} | ${armies[x.n].parent || '-'} |`);
}
const va = games.filter(g => g.tag === 'validate');
if (va.length) {
  const tops = [...new Set(va.map(g => g.p).concat(va.map(g => g.a)))].filter(n => n[0] !== 'V');
  const r = tops.map(n => { const m = va.filter(g => ok(g) && (g.p === n || g.a === n)); const w = m.reduce((a, g) => a + sc(g, n), 0); const se = Math.sqrt(.25 / Math.max(1, m.length)); return { n, g: m.length, win: m.length ? w / m.length : 0, se }; }).sort((a, b) => b.win - a.win);
  P(`\n## Validation against ${[...new Set(va.flatMap(g => [g.p, g.a]))].filter(n => n[0] === 'V').length} fresh random armies (never seen in training)\n| Win | ±SE | Games | Army |\n|---|---|---|---|`);
  for (const x of r) P(`| ${pct(x.win)} | ${(100 * x.se).toFixed(0)} | ${x.g} | ${x.n}: ${desc(x.n)} |`);
  P(`\n### Lists of the top 5 (validation)`); for (const x of r.slice(0, 5)) P(`\n**${x.n}** (${pct(x.win)}): ${desc(x.n)}\n${listOf(x.n)}`);
}
/* warnings */
const bad = games.filter(g => !ok(g)), zero = games.filter(g => ok(g) && (g.pv === 0 || g.av === 0));
const per = {}; for (const g of games.filter(g => ok(g) && g.p !== g.a)) for (const n of [g.p, g.a]) { (per[n] = per[n] || []).push(sc(g, n)); }
const extreme = Object.entries(per).filter(([, s]) => s.length >= 10 && (s.every(x => x === 1) || s.every(x => x === 0)));
P(`\n## Warnings\n- ${games.length} games logged, ${bad.length} errors or timeouts${bad.length ? ' (' + [...new Set(bad.map(g => String(g.err || g.winner).slice(0, 80)))].slice(0, 4).join(' / ') + ')' : ''}.\n- ${zero.length} games (${pct(zero.length / Math.max(1, games.length))}) where one side scored 0 VP.\n- Armies at 0% or 100% over 10+ games: ${extreme.length ? extreme.map(([n, s]) => `${n} (${pct(s.reduce((a, b) => a + b, 0) / s.length)} of ${s.length}, ${desc(n)})`).join('; ') : 'none'}.`);
const txt = out.join('\n'); console.log(txt);
const md = process.argv.indexOf('--md'); if (md > 0) fs.writeFileSync(process.argv[md + 1], txt + '\n');
