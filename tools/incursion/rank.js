#!/usr/bin/env node
/* Ranking and per-feature attribution for Incursion self-play results.
   node tools/incursion/rank.js <out dir> [--md file] [--tags league,gauntlet,validate] [--min 20] [--boot 60] [--lambda 1]

   1. Army ratings: Bradley-Terry (Elo scale) over all games, with bootstrap 90% intervals.
   2. Feature attribution: L2-regularised logistic regression on the difference of the two armies' feature vectors,
      with controls for side (intercept), Attacker/Defender and first turn. Two models:
        A: faction, detachment, disposition (army-level choices);
        B: A plus datasheets (copies), leader pairings, enhancements and wargear options.
      Effects are shown as win-rate points against an even opponent (100 * (sigmoid(beta) - 0.5)), with bootstrap
      90% intervals (games resampled). Features seen in fewer than --min games are not ranked.
   3. Metrics per army, per datasheet and per detachment: VP margin and its spread, primary vs secondary VP, objective
      control, damage dealt / taken per 100 pts, kills, survival, first casualty, tabling, CP spent vs left, Stratagem use,
      rules that never show up in the game log; matchup matrix by faction; results by side, role, first turn, mission and
      layout; hang / timeout rate. */
const fs = require('fs'), path = require('path');
const argv = process.argv.slice(2), dir = argv[0] || 'incursion-out';
const opt = k => { const i = argv.indexOf('--' + k); return i > 0 ? argv[i + 1] : null; };
const MIN = +(opt('min') || 20), MINA = +(opt('minarmies') || 3), BOOT = +(opt('boot') || 60), LAMBDA = +(opt('lambda') || 1);
const TAGS = (opt('tags') || 'league,batch,probe,gauntlet,validate').split(',');
const armies = JSON.parse(fs.readFileSync(path.join(dir, 'armies.json'), 'utf8'));
const all = fs.readFileSync(path.join(dir, 'games.jsonl'), 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
const ok = g => ['p', 'a', 'draw'].includes(g.winner);
const flagged = Object.keys(armies).filter(n => armies[n].bug);   /* lists that broke a rule fixed later (see evo.js audit): left out */
const games = all.filter(g => TAGS.includes(g.tag) && g.p !== g.a && armies[g.p] && armies[g.a] && !armies[g.p].bug && !armies[g.a].bug && (ok(g) || !g.retry));
const done = games.filter(ok);
const yP = g => g.winner === 'p' ? 1 : g.winner === 'draw' ? .5 : 0;
const pct = x => (100 * x).toFixed(0) + '%';
const f1 = x => (x >= 0 ? '+' : '') + x.toFixed(1);
const sig = z => 1 / (1 + Math.exp(-z));
let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const q = (xs, p) => { const s = xs.slice().sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.max(0, Math.round(p * (s.length - 1))))]; };
const out = []; const P = s => out.push(s);
const fac = n => armies[n].d.faction.replace(/ \(.*\)$/, '');
const det = n => armies[n].d.detachment;

/* ---------------- 1. army ratings ---------------- */
function bt(gs, names) {
  const W = {}, N = {}; for (const n of names) { W[n] = .5; N[n] = {}; }
  for (const g of gs) { const s = yP(g); W[g.p] += s; W[g.a] += 1 - s; N[g.p][g.a] = (N[g.p][g.a] || 0) + 1; N[g.a][g.p] = (N[g.a][g.p] || 0) + 1; }
  let s = Object.fromEntries(names.map(n => [n, 1]));
  for (let it = 0; it < 150; it++) { const ns = {}; for (const n of names) { let d = 1 / (s[n] + 1); for (const m in N[n]) d += N[n][m] / (s[n] + s[m]); ns[n] = W[n] / d; } const gm = Math.exp(names.reduce((a, n) => a + Math.log(ns[n]), 0) / names.length); for (const n of names) s[n] = ns[n] / gm; }
  return Object.fromEntries(names.map(n => [n, 1500 + 400 * Math.log10(s[n])]));
}
const names = [...new Set(done.flatMap(g => [g.p, g.a]))];
const elo = bt(done, names), eloB = Object.fromEntries(names.map(n => [n, []]));
for (let b = 0; b < BOOT; b++) { const gs = done.map(() => done[Math.floor(rnd() * done.length)]); const e = bt(gs, names); for (const n of names) eloB[n].push(e[n]); }

/* ---------------- per-army metrics ---------------- */
const side = (g, n) => g.p === n ? 'p' : 'a', opp = s => s === 'p' ? 'a' : 'p';
const am = {};
for (const n of names) am[n] = { g: 0, w: 0, vpd: [], pri: 0, sec: 0, obj: 0, turns: 0, tabledBy: 0, tabled: 0, cp: 0, cpLeft: 0, dec: [], firstCas: [], strat: 0, m: 0 };
for (const g of done) for (const n of [g.p, g.a]) {
  const s = side(g, n), A = am[n], my = s === 'p' ? g.pv : g.av, th = s === 'p' ? g.av : g.pv;
  A.g++; A.w += s === 'p' ? yP(g) : 1 - yP(g); A.vpd.push(my - th);
  const m = g.m; if (!m || m.err || !m.vpSplit) continue; A.m++;
  A.pri += m.vpSplit[s].pri; A.sec += m.vpSplit[s].sec; A.obj += m.obj[s]; A.turns += Math.max(1, m.vp.length);
  A.tabledBy += m.tabled[opp(s)] ? 1 : 0; A.tabled += m.tabled[s] ? 1 : 0; A.cp += m.cp[s]; A.cpLeft += m.cpLeft[s];
  A.strat += Object.values(m.strat[s]).reduce((a, b) => a + b, 0);
  if (m.firstCas[s] != null) A.firstCas.push(m.firstCas[s]);
  /* decisive round: first round from which the final winner led (or tied, for a draw) at every later snapshot */
  const fin = Math.sign(my - th); if (fin !== 0 && m.vp.length) { let r = null; for (let i = m.vp.length - 1; i >= 0; i--) { const d = Math.sign((s === 'p' ? m.vp[i][1] - m.vp[i][2] : m.vp[i][2] - m.vp[i][1])); if (d === fin) r = m.vp[i][0]; else break; } A.dec.push(r || 6); }
}
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0, sd = xs => { const m = mean(xs); return Math.sqrt(mean(xs.map(x => (x - m) ** 2))); };

P(`# Incursion self-play ranking\n\nSource: \`${path.basename(path.resolve(dir))}\`, tags ${TAGS.join(', ')}. ${games.length} games between different armies, ${done.length} finished (${games.length - done.length} errors or timeouts, ${pct((games.length - done.length) / Math.max(1, games.length))}). ${names.length} armies (${flagged.length} flagged lists and their games left out). Bootstrap: ${BOOT} resamples, intervals are 90%.\n`);
P(`## Army ratings (Bradley-Terry, Elo scale)\n| # | Army | Faction · Detachment · Disposition | Elo (90% CI) | Games | Win | VP margin (SD) | Pri / Sec VP | Obj held / turn | Tabled them / us | CP spent / left | Decided by round |\n|---|---|---|---|---|---|---|---|---|---|---|---|`);
names.slice().sort((a, b) => elo[b] - elo[a]).slice(0, +(opt('armies') || 25)).forEach((n, i) => {
  const A = am[n], d = armies[n].d, mm = Math.max(1, A.m);
  P(`| ${i + 1} | ${n} | ${d.faction} · ${d.detachment} · ${d.disposition} | ${elo[n].toFixed(0)} (${q(eloB[n], .05).toFixed(0)}–${q(eloB[n], .95).toFixed(0)}) | ${A.g} | ${pct(A.w / A.g)} | ${f1(mean(A.vpd))} (${sd(A.vpd).toFixed(0)}) | ${(A.pri / mm).toFixed(1)} / ${(A.sec / mm).toFixed(1)} | ${(A.obj / Math.max(1, A.turns)).toFixed(1)} | ${pct(A.tabledBy / mm)} / ${pct(A.tabled / mm)} | ${(A.cp / mm).toFixed(1)} / ${(A.cpLeft / mm).toFixed(1)} | ${A.dec.length ? mean(A.dec).toFixed(1) : '-'} |`);
});

/* ---------------- 2. feature attribution ---------------- */
function armyFeats(n, g, s, full) {
  const d = armies[n].d, f = {};
  const add = (k, v) => { f[k] = (f[k] || 0) + (v == null ? 1 : v); };
  add('Faction: ' + fac(n)); for (const x of String(d.detachment).split(' + ')) add('Detachment: ' + x + ' (' + fac(n) + ')'); add('Disposition: ' + d.disposition);
  if (full && g.m && g.m.units) for (const u of g.m.units) {
    if (u.arm !== s || !u.ig) continue; const F = fac(n);
    add(`Unit: ${u.ig.ds} (${F})`); for (const l of u.ig.lead) { add(`Unit: ${l} (${F})`); add(`Leader: ${l} → ${u.ig.ds}`); }
    for (const e of u.ig.enh) add(`Enhancement: ${e} (${F})`); for (const w of u.ig.wg) add(`Wargear: ${w}`);
  }
  return f;
}
function design(gs, full) {
  const rows = gs.filter(g => !full || (g.m && g.m.units)).map(g => {
    const fp = armyFeats(g.p, g, 'p', full), fa = armyFeats(g.a, g, 'a', full), x = {};
    for (const k in fp) x[k] = (x[k] || 0) + fp[k]; for (const k in fa) x[k] = (x[k] || 0) - fa[k];
    for (const k in x) if (!x[k]) delete x[k];
    const ctrl = { '~side p': 1, '~p is Attacker': g.roleP === 'attacker' ? 1 : -1, '~p went first': g.first === 'p' ? 1 : g.first === 'a' ? -1 : 0 };
    return { g, x, ctrl, seen: new Set([...Object.keys(fp), ...Object.keys(fa)]), y: yP(g) };
  });
  const cnt = {}, arm = {}; for (const r of rows) for (const k of r.seen) cnt[k] = (cnt[k] || 0) + 1;
  for (const r of rows) for (const [n, s] of [[r.g.p, 'p'], [r.g.a, 'a']]) for (const k in armyFeats(n, r.g, s, full)) (arm[k] = arm[k] || new Set()).add(n);
  return { rows, cnt, arm };
}
function fit(rows, keep) {
  const idx = new Map(keep.map((k, i) => [k, i])), C = ['~side p', '~p is Attacker', '~p went first'], nF = keep.length, nC = C.length;
  const X = rows.map(r => { const xs = []; for (const k in r.x) if (idx.has(k)) xs.push([idx.get(k), r.x[k]]); return { xs, c: C.map(k => r.ctrl[k]), y: r.y }; });
  const b = new Float64Array(nF), c = new Float64Array(nC), gb = new Float64Array(nF), gc = new Float64Array(nC), hb = new Float64Array(nF).fill(1e-8), hc = new Float64Array(nC).fill(1e-8);
  for (let it = 0; it < 400; it++) {
    gb.fill(0); gc.fill(0);
    for (const r of X) { let z = 0; for (const [j, v] of r.xs) z += b[j] * v; for (let j = 0; j < nC; j++) z += c[j] * r.c[j]; const e = sig(z) - r.y; for (const [j, v] of r.xs) gb[j] += e * v; for (let j = 0; j < nC; j++) gc[j] += e * r.c[j]; }
    for (let j = 0; j < nF; j++) { const g = gb[j] + LAMBDA * b[j]; hb[j] += g * g; b[j] -= .5 * g / Math.sqrt(hb[j]); }
    for (let j = 0; j < nC; j++) { const g = gc[j]; hc[j] += g * g; c[j] -= .5 * g / Math.sqrt(hc[j]); }
  }
  return { b, c, C };
}
function attribution(full, label) {
  /* attribution uses only games between randomly generated lists: evolved lists (E*) are near-copies of one family and would count as many 'armies' */
  const { rows, cnt, arm } = design(done.filter(g => !/^E\d/.test(g.p) && !/^E\d/.test(g.a)), full);
  /* a feature is ranked only with MIN+ games AND MINA+ different armies: with fewer armies its effect can't be told apart from the rest of that army */
  const keep = Object.keys(cnt).filter(k => cnt[k] >= MIN && arm[k].size >= MINA).sort();
  const base = fit(rows, keep), boots = keep.map(() => []), cb = [[], [], []];
  for (let i = 0; i < BOOT; i++) { const rs = rows.map(() => rows[Math.floor(rnd() * rows.length)]); const r = fit(rs, keep); keep.forEach((k, j) => boots[j].push(r.b[j])); r.c.forEach((v, j) => cb[j].push(v)); }
  const eff = v => 100 * (sig(v) - .5);
  /* raw stats per feature: games with it, its win rate */
  const raw = {}; for (const r of rows) { const fp = armyFeats(r.g.p, r.g, 'p', full), fa = armyFeats(r.g.a, r.g, 'a', full); for (const [f, y] of [[fp, r.y], [fa, 1 - r.y]]) for (const k in f) { const R = raw[k] = raw[k] || { g: 0, w: 0 }; R.g++; R.w += y; } }
  const res = keep.map((k, j) => ({ k, n: cnt[k], eff: eff(base.b[j]), lo: eff(q(boots[j], .05)), hi: eff(q(boots[j], .95)), raw: raw[k] ? raw[k].w / raw[k].g : 0, na: arm[k].size }));
  const ctl = base.C.map((k, j) => `${k.slice(1)} ${f1(eff(base.c[j]))} pts (${f1(eff(q(cb[j], .05)))} to ${f1(eff(q(cb[j], .95)))})`);
  return { res, rows: rows.length, ctl, dropped: Object.keys(cnt).length - keep.length, label };
}
function featTable(A, prefix, top, title) {
  const r = A.res.filter(x => x.k.startsWith(prefix)).sort((a, b) => b.eff - a.eff);
  if (!r.length) return;
  P(`\n### ${title} (${r.length} with ${MIN}+ games in ${MINA}+ armies)\nEffect = win-rate points from having it, against an even opponent, after controlling for everything else in model ${A.label}. ★ = the 90% interval excludes zero.\n| # | ${prefix.replace(/: $/, '')} | Effect (90% CI) | Games | Armies | Raw win |\n|---|---|---|---|---|---|`);
  const show = r.length > 2 * top ? [...r.slice(0, top), null, ...r.slice(-top)] : r;
  show.forEach((x, i) => P(x ? `| ${r.indexOf(x) + 1} | ${x.k.slice(prefix.length)} | ${f1(x.eff)} (${f1(x.lo)} to ${f1(x.hi)})${x.lo > 0 || x.hi < 0 ? ' ★' : ''} | ${x.n} | ${x.na} | ${pct(x.raw)} |` : `| … | | | | | |`));
}
const A1 = attribution(false, 'A'), A2 = attribution(true, 'B');
P(`\n## What wins: feature attribution\nModel A (army-level choices) uses ${A1.rows} games; model B (army choices plus units, leaders, enhancements, wargear) uses ${A2.rows} games with unit data. Ridge λ=${LAMBDA}. Features with fewer than ${MIN} games or fewer than ${MINA} different armies are left out (${A1.dropped} in A, ${A2.dropped} in B). The intervals resample games, not armies, so they are optimistic for features carried by few armies; treat the Armies column as part of the confidence.\n\nControls (model A): ${A1.ctl.join('; ')}.`);
featTable(A1, 'Faction: ', 12, 'Factions (model A)');
featTable(A1, 'Detachment: ', 12, 'Detachments (model A)');
featTable(A1, 'Disposition: ', 5, 'Force Dispositions (model A)');
featTable(A2, 'Unit: ', 15, 'Datasheets (model B, effect per copy)');
featTable(A2, 'Leader: ', 10, 'Leader pairings (model B)');
featTable(A2, 'Enhancement: ', 10, 'Enhancements (model B)');
featTable(A2, 'Wargear: ', 10, 'Wargear options (model B)');

/* ---------------- 3. unit performance ---------------- */
const um = {};
for (const g of done) { if (!g.m || !g.m.units) continue; for (const u of g.m.units) { if (!u.ig) continue; const F = fac(u.arm === 'p' ? g.p : g.a), k = `${u.ig.ds}${u.ig.lead.length ? ' + ' + u.ig.lead.join(' + ') : ''} (${F})`; const U = um[k] = um[k] || { n: 0, pts: 0, dmg: 0, hit: 0, kills: 0, surv: 0, died: [], win: 0 }; U.n++; U.pts += u.pts; U.dmg += u.dmg; U.hit += u.hit; U.kills += u.kills; if (u.died == null) U.surv++; else U.died.push(u.died); const s = u.arm; U.win += s === 'p' ? yP(g) : 1 - yP(g); } }
const ur = Object.entries(um).filter(([, U]) => U.n >= Math.max(8, MIN / 2)).map(([k, U]) => ({ k, ...U, dpp: 100 * U.dmg / U.pts, tpp: 100 * U.hit / U.pts }));
P(`\n## Unit performance (units incl. attached leaders, ${Math.max(8, MIN / 2)}+ appearances)\nDamage = wounds removed by the unit's attacks (mortal wounds from abilities outside an attack are not credited). Survived = still on the table at the end.\n\n### Most damage per 100 pts\n| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |\n|---|---|---|---|---|---|---|---|---|`);
const urow = x => `| ${x.k} | ${x.n} | ${(x.pts / x.n).toFixed(0)} | ${x.dpp.toFixed(1)} | ${x.tpp.toFixed(1)} | ${(x.kills / x.n).toFixed(2)} | ${pct(x.surv / x.n)} | ${x.died.length ? mean(x.died).toFixed(1) : '-'} | ${pct(x.win / x.n)} |`;
ur.sort((a, b) => b.dpp - a.dpp).slice(0, 15).forEach(x => P(urow(x)));
P(`\n### Toughest (least damage taken per 100 pts, most often alive at the end)\n| Unit | Games | Pts | Dmg / 100 pts | Taken / 100 pts | Kills / game | Survived | Died in round | Win |\n|---|---|---|---|---|---|---|---|---|`);
ur.sort((a, b) => b.surv / b.n - a.surv / a.n || a.tpp - b.tpp).slice(0, 12).forEach(x => P(urow(x)));

/* ---------------- detachment rules and Stratagems ---------------- */
const dm = {};
for (const g of done) { if (!g.m || !g.m.mentions) continue; for (const s of ['p', 'a']) { const n = s === 'p' ? g.p : g.a, k = `${det(n)} (${fac(n)})`, D = dm[k] = dm[k] || { n: 0, cp: 0, left: 0, strat: {}, ment: {} }; D.n++; D.cp += g.m.cp[s]; D.left += g.m.cpLeft[s]; for (const [st, c] of Object.entries(g.m.strat[s])) D.strat[st] = (D.strat[st] || 0) + c; for (const [nm, c] of Object.entries(g.m.mentions[s])) { if (!/^(Rule|Strat|Enh): /.test(nm)) continue; const M = D.ment[nm] = D.ment[nm] || { seen: 0, games: 0 }; M.games++; if (c > 0) M.seen++; } } }
P(`\n## Detachments: CP, Stratagems and rules that never show up\nStratagem keys are the engine's internal names. "Never seen" = the rule, Stratagem or enhancement name never appears in the game log in any game with that detachment (a strong hint it is not simulated or the AI never uses it).\n| Detachment | Armies x games | CP spent / left per game | Stratagems used (per game) | Never seen in the log |\n|---|---|---|---|---|`);
for (const [k, D] of Object.entries(dm).sort((a, b) => b[1].n - a[1].n)) { if (D.n < 6) continue; const st = Object.entries(D.strat).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([s, c]) => `${s} ${(c / D.n).toFixed(1)}`).join(', ') || '-'; const never = Object.entries(D.ment).filter(([, M]) => M.games >= 4 && M.seen === 0).map(([nm]) => nm); P(`| ${k} | ${D.n} | ${(D.cp / D.n).toFixed(1)} / ${(D.left / D.n).toFixed(1)} | ${st} | ${never.length ? never.slice(0, 6).join('; ') + (never.length > 6 ? `; +${never.length - 6} more` : '') : '-'} |`); }

/* ---------------- matchups and splits ---------------- */
const fm = {}, fg = {};
for (const g of done) { const a = fac(g.p), b = fac(g.a); if (a === b) continue; const y = yP(g); (fm[a] = fm[a] || {})[b] = (fm[a][b] || [0, 0]); fm[a][b][0] += y; fm[a][b][1]++; (fm[b] = fm[b] || {})[a] = (fm[b][a] || [0, 0]); fm[b][a][0] += 1 - y; fm[b][a][1]++; fg[a] = (fg[a] || 0) + 1; fg[b] = (fg[b] || 0) + 1; }
const tf = Object.keys(fg).sort((a, b) => fg[b] - fg[a]).slice(0, 12), ab = s => s.split(' ').map(w => w[0]).join('').slice(0, 4);
P(`\n## Matchups by faction (row's win rate vs column; cells with fewer than 4 games show ·)\n| | ${tf.map(ab).join(' | ')} |\n|---|${tf.map(() => '---').join('|')}|`);
for (const a of tf) P(`| **${a}** | ${tf.map(b => a === b ? '' : fm[a] && fm[a][b] && fm[a][b][1] >= 4 ? pct(fm[a][b][0] / fm[a][b][1]) : '·').join(' | ')} |`);
P(`\nKey: ${tf.map(f => ab(f) + ' = ' + f).join(', ')}.`);
const split = (lab, key) => { const m = {}; for (const g of done) { const k = key(g); if (k == null) continue; const M = m[k] = m[k] || [0, 0]; M[0] += yP(g); M[1]++; } return `${lab}: ` + Object.entries(m).sort((a, b) => b[1][1] - a[1][1]).map(([k, [w, n]]) => `${k} ${pct(w / n)} (${n})`).join(', '); };
P(`\n## Results by situation (first army's win rate; 50% means no bias)`);
P(`- ${split('First army as', g => g.roleP)}\n- ${split('First army went first', g => g.first === 'p' ? 'yes' : g.first === 'a' ? 'no' : null)}\n- ${split('Layout', g => g.m && g.m.meta ? g.m.meta.map : null)}`);
const pm = {}; for (const g of done) { if (!g.m || !g.m.meta) continue; for (const s of ['p', 'a']) { const k = g.m.meta.pri[s]; if (!k) continue; const M = pm[k] = pm[k] || [0, 0]; M[0] += s === 'p' ? yP(g) : 1 - yP(g); M[1]++; } }
P(`- Win rate by the army's own Primary Mission: ${Object.entries(pm).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]).map(([k, [w, n]]) => `${k} ${pct(w / n)} (${n})`).join(', ')}`);
const allT = all.filter(g => TAGS.includes(g.tag) && !g.retry), okKey = new Set(all.filter(ok).map(g => g.p + '|' + g.a + '|' + g.seed)), bad = allT.filter(g => !ok(g)), fixed = bad.filter(g => okKey.has(g.p + '|' + g.a + '|' + g.seed));
const zero = done.filter(g => g.pv === 0 || g.av === 0), ext = names.filter(n => am[n].g >= 10 && (am[n].w === 0 || am[n].w === am[n].g));
P(`\n## Health checks\n- Errors / timeouts: ${bad.length} of ${allT.length} games (${pct(bad.length / Math.max(1, allT.length))}), ${fixed.length} of them finished when re-played after a harness fix${bad.length ? ': ' + [...new Set(bad.map(g => String(g.err || g.winner).replace(/\s+at .*/s, '').slice(0, 90)))].slice(0, 5).join(' / ') : ''}.\n- Games where a side scored 0 VP: ${zero.length} (${pct(zero.length / Math.max(1, done.length))}).\n- Armies at 0% or 100% over 10+ games: ${ext.length ? ext.map(n => `${n} ${pct(am[n].w / am[n].g)} of ${am[n].g} (${armies[n].d.faction}, ${armies[n].d.detachment})`).join('; ') : 'none'}.\n- Tabling: ${pct(done.filter(g => g.m && g.m.tabled && (g.m.tabled.p || g.m.tabled.a)).length / Math.max(1, done.length))} of games ended with a side wiped out.`);
/* --summary: a short top / bottom digest for chat */
if (opt('summary')) {
  const S = [], tb = (A, pre, n) => { const r = A.res.filter(x => x.k.startsWith(pre)).sort((a, b) => b.eff - a.eff); return { top: r.slice(0, n), bot: r.slice(-n).reverse() }; };
  const fmt = x => `${x.k.replace(/^\w+: /, '')} ${f1(x.eff)} (${x.na} armies)`;
  S.push(`${done.length} games, ${names.length} armies. Going first: ${A1.ctl[2]}.`);
  for (const [lab, A, pre, n] of [['Factions', A1, 'Faction: ', 3], ['Detachments', A1, 'Detachment: ', 3], ['Dispositions', A1, 'Disposition: ', 1], ['Units', A2, 'Unit: ', 5], ['Wargear', A2, 'Wargear: ', 3]]) { const t = tb(A, pre, n); if (t.top.length) S.push(`${lab}: top ${t.top.map(fmt).join('; ')} | bottom ${t.bot.map(fmt).join('; ')}`); }
  S.push('Best armies: ' + names.slice().sort((a, b) => elo[b] - elo[a]).slice(0, 5).map(n => `${n} ${armies[n].d.faction} / ${armies[n].d.detachment} ${pct(am[n].w / am[n].g)} of ${am[n].g}`).join('; '));
  fs.writeFileSync(opt('summary'), S.join('\n') + '\n');
}
const txt = out.join('\n'); console.log(txt);
const md = opt('md'); if (md) fs.writeFileSync(md, txt + '\n');
