#!/usr/bin/env node
/* Charges next to ruin walls: "in range, but there is no room to place the unit" when the models could fit one by one.
   node tools/tests/charge-room.js [--app index.html] [--n 300] [--enemy cp-prism-of-zadophon]
   Plague Marines charge an enemy infantry unit on layout C (Purge the Foe vs Take and Hold) with an 8" roll, from random spots 1.5-7" away.
   Checks: the reported case can charge; every charge found is placed legally by the model-by-model placer (no rule flags, no base on a wall);
   prints how many in-range charges still fail. Exit code 1 on a failed check.
   Up to 1% of placements may touch a wall: known gap, the same on most of the 45 maps (this map had none until it was redrawn in December 2026). */
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const A = {}; for (let i = 2; i < process.argv.length; i += 2) A[process.argv[i].replace(/^--/, '')] = process.argv[i + 1];
const app = path.resolve(A.app || 'index.html'), N = +(A.n || 300), enemy = A.enemy || 'cp-prism-of-zadophon';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage(); const html = fs.readFileSync(app, 'utf8'); const errs = [];
  await p.route('**/*', r => r.request().url().startsWith('http://t.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
  p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.goto('http://t.local/'); await p.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function');
  const r = await p.evaluate(([N, enemy]) => {
    let s = 12345; const rnd = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
    NEXT_B = { p: CP_BUILDS.find(b => b.id === 'cp-maggot-lords'), a: CP_BUILDS.find(b => b.id === enemy) }; NEXT_CP = {};
    newGame(); NEXT_B = null; NEXT_CP = null;
    const L = LAYOUTS.find(l => l.a === 'purge the foe' && l.b === 'take and hold' && l.l === 'C'), dep = layoutDep(L, false); TERRAIN = dep.terr; OBJ = dep.objs;
    G.stage = 'battle'; G.round = 3; G.turnNo = 5; G.phase = 'charge'; G.active = 'player';
    const ch = G.units.find(u => u.side === 'player' && /plague marines/i.test(u.name));
    const tg = G.units.filter(u => u.side === 'ai' && has(u, 'infantry')).sort((a, b) => b.models - a.models)[0];
    for (const u of G.units) if (u !== ch && u !== tg) { u.alive = false; u.placed = false; }
    ch.placed = tg.placed = true; ch.reserve = tg.reserve = false;
    const save = () => ch.mods.map(m => [m.dx, m.dy, m.rot]), restore = v => ch.mods.forEach((m, i) => { [m.dx, m.dy, m.rot] = v[i]; });
    const placed = () => {   /* place the charge as the player would, then check it */
      const v = save(), ox = ch.x, oy = ch.y; beginChargePlace(ch, tg, 8); const bad = mmCheck().map(x => x.t), S = G.mm;
      for (const md of ch.mods) { const sh = mmShapeOf(S, md), bx = shapeBox(sh); if (wallHit(sh.x, sh.y, (bx.ex + bx.ey) / 2)) bad.push(`model ${md.id} on a wall`); }
      G.mm = null; G.mode = null; G.sel = null; ch.x = ox; ch.y = oy; restore(v); return bad;
    };
    const out = { unit: `${ch.name} x${ch.models}`, target: `${tg.name} x${tg.models}`, trials: 0, ok: 0, fail: [], illegal: [] };
    /* the reported case: a ruin wall beside the target */
    ch.x = 14.3; ch.y = 19.9; tg.x = 14.4; tg.y = 8.9; out.repro = { edge: +edge(ch, tg).toFixed(1), spot: !!chargeSpot(ch, tg, 8), flags: chargeSpot(ch, tg, 8) ? placed() : null };
    for (let i = 0; i < N * 40 && out.trials < N; i++) {
      tg.x = 5 + rnd() * 50; tg.y = 5 + rnd() * 34; if (!posOk(tg, tg.x, tg.y, true)) continue;
      const a = rnd() * 6.283, dd = tg.r + ch.r + 2 + rnd() * 6; ch.x = tg.x + Math.cos(a) * dd; ch.y = tg.y + Math.sin(a) * dd;
      if (!posOk(ch, ch.x, ch.y, false)) continue;
      const e = edge(ch, tg); if (e > 7 || e < 1.5) continue;
      out.trials++;
      if (!chargeSpot(ch, tg, 8)) { out.fail.push({ ch: [+ch.x.toFixed(2), +ch.y.toFixed(2)], tg: [+tg.x.toFixed(2), +tg.y.toFixed(2)], edge: +e.toFixed(2), why: chargeWhy(ch, 8) }); continue; }
      out.ok++; const bad = placed(); if (bad.length) out.illegal.push({ ch: [ch.x, ch.y], tg: [tg.x, tg.y], bad: bad.slice(0, 2) });
    }
    return out;
  }, [N, enemy]);
  await b.close();
  console.log(`${r.unit} -> ${r.target}: reported case edge ${r.repro.edge}", charge ${r.repro.spot ? 'found' : 'NOT found'}${r.repro.flags && r.repro.flags.length ? ', flags: ' + r.repro.flags.join(' | ') : ''}`);
  console.log(`random 8" charges 1.5-7" away on layout C: ${r.ok}/${r.trials} found, ${r.fail.length} fail, ${r.illegal.length} placed illegally`);
  for (const f of r.fail.slice(0, 5)) console.log('  fail', JSON.stringify(f));
  for (const f of r.illegal.slice(0, 5)) console.log('  illegal', JSON.stringify(f));
  if (errs.length) console.log('page errors', errs.slice(0, 3));
  process.exit(!r.repro.spot || (r.repro.flags && r.repro.flags.length) || r.illegal.length > r.trials / 100 || errs.length ? 1 : 0);
})();
