/* Datasheet loadouts in the library and the Unit School wargear panel.
   Usage: node tools/tests/plain-loadouts.js --lib lib.json --dets dets.json [--app index.html] [--shot out.png]
   Checks: a Plague Marines entry overwritten by a roster import (3 plasma guns, 2 plague spewers... as the standard squad, no options) goes back to
   boltguns and plague knives with its option rules; a new import leaves the datasheet alone while the army keeps its weapons; a Wahapedia update
   does not carry the list's weapons over; firing modes are one row; the option rules and the "carried by" boxes stop at the datasheet's limits;
   and no datasheet in the library starts with more of a weapon than it has models or with a listed option weapon it should not have. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const errs = []; page.on('pageerror', e => errs.push('page error: ' + e.message));
  const r = await page.evaluate(async () => {
    const fails = [], info = {}, ok = (c, m) => { if (!c) fails.push(m); }, clone = x => JSON.parse(JSON.stringify(x));
    const names = u => [...u.ranged, ...u.melee].map(w => w.name + (w.count ? ' x' + w.count : '')).join(', ');
    const fix = () => { fixLibSizes(); fixLibStats(); gwApplyLib(); }, find = n => LIB.find(l => l.faction === 'Death Guard' && l.name === n);
    const PLAIN = 'Boltgun, Plague knives';
    fix(); let pm = find('Plague Marines'); info.artifact = names(pm);
    ok(info.artifact === PLAIN, 'stored library entry not repaired: ' + info.artifact);
    /* the desktop library entry from the screenshot: ten models, no options */
    const g = n => pm.wgOpts.flatMap(o => o.choices).flatMap(c => c.add).find(a => a.w.name === n).w, w = (n, c) => Object.assign(clone(g(n)), { count: c });
    const bad = clone(pm); for (const k of ['options', 'wgOpts', 'wgNote']) delete bad[k];
    Object.assign(bad, { models: 10, baseModels: 10, pts: 190,
      ranged: [w('Plasma gun – standard', 3), w('Plasma gun – supercharge', 3), w('Plague spewer', 2), w('Blight launcher', 2)],
      melee: [w('Power fist', 1), Object.assign(clone(pm.melee[0]), { count: 9 }), w('Heavy plague weapon', 3)] });
    const clean = clone(pm);
    LIB[LIB.indexOf(pm)] = clone(bad); fix(); pm = find('Plague Marines');
    ok(names(pm) === PLAIN && pm.models === 5 && pm.baseModels === 5 && (pm.wgOpts || []).length === 9, 'screenshot entry not repaired: ' + names(pm) + ' / ' + pm.models);
    ok(pm.pts === clean.pts, 'points after repair ' + pm.pts + ' vs ' + clean.pts);
    ok(fixLibLoadouts() === 0, 'repair is not stable');
    /* a new roster import */
    const st = await addToLibrary({ faction: 'Death Guard', lib: [Object.assign(clone(bad), { fromRoster: 1 })] }); pm = find('Plague Marines');
    ok(st.updated === 1 && names(pm) === PLAIN && pm.models === 5 && !pm.fromRoster, 'import overwrote the datasheet: ' + names(pm));
    /* a unit of another faction */
    const rx = LIB.find(l => l.faction === 'Chaos Space Marines' && l.name === 'Chaos Terminator Squad'), was = names(rx), rb = clone(rx); rb.ranged[0].count = 2; rb.ranged.push(Object.assign(clone(rx.wgOpts[0].choices[0].add[0].w), { count: 1 })); delete rb.wgOpts; delete rb.options; rb.fromRoster = 1;
    await addToLibrary({ faction: rx.faction, lib: [rb] }); ok(names(LIB.find(l => l.id === rx.id)) === was, 'import overwrote ' + rx.name);
    /* a Wahapedia update over an overwritten entry, and over a clean one with a hand-set count */
    const N = clone(rx); N._pool = { ranged: [...clone(rx.ranged), clone(rx.wgOpts[0].choices[0].add[0].w)], melee: clone(rx.melee) }; N._opt = 1;
    const old = clone(rb); delete old.fromRoster; ok(names(whMerge(old, N)) === was, 'update kept the list weapons: ' + names(whMerge(old, N)));
    const hand = clone(rx); hand.melee[0].count = 4; ok(whMerge(hand, N).melee[0].count === 4, 'update lost a hand-set count');
    /* panel */
    showTab('school'); DSC.mode = 'unit'; Object.assign(SCH.sel, { fac: 'Death Guard', unit: 'Plague Marines', leader: 'Biologus Putrifier', leader2: '', models: 10 }); schRender();
    const box = () => [...document.querySelectorAll('.sch-wg-unit')].find(d => d.querySelector('b').textContent === 'Plague Marines'), load = () => /Loadout: (.*?)Weapons carried/.exec(box().textContent)[1];
    info.standard = load(); ok(info.standard === 'Boltgun x10, Plague knives x10', 'standard loadout: ' + info.standard);
    ok(!/no wargear options/.test(box().textContent), 'says no wargear options');
    const set = (sel, v) => { const el = document.querySelector(sel); if (!el) return fails.push('missing ' + sel); if (el.type === 'checkbox') el.checked = v; else el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
    const opt = re => `[data-wg-opt="${pm.id}|${pm.wgOpts.find(o => o.perN ? re.test(o.choices[0].name) : false).id}"]`;
    const champ = pm.wgOpts.find(o => o.choices.some(c => /plasma gun/.test(c.name)) && !o.perN), fist = pm.wgOpts.find(o => o.choices.some(c => /power fist/.test(c.name)));
    const pick = (o, re) => set(`[data-wg-opt="${pm.id}|${o.id}"]`, String(o.choices.findIndex(c => re.test(c.name))));
    pick(champ, /plasma gun/); pick(fist, /power fist/); set(opt(/plasma gun/), '9'); set(opt(/plague spewer/), '9'); set(opt(/blight launcher/), '9'); set(opt(/heavy plague weapon/), '9');
    info.maxed = load();   /* 1 + 2 plasma, 2 spewers, 2 launchers, and only 3 boltguns left to swap for heavy plague weapons */
    ok(/Plasma gun \([^)]*\) x3/.test(info.maxed) && /Plague spewer x2/.test(info.maxed) && /Blight launcher x2/.test(info.maxed), 'maxed loadout: ' + info.maxed);
    info.boxes = [...box().querySelectorAll('[data-wg-opt]')].filter(e => e.type === 'number').map(e => e.value).join(); ok(info.boxes === '2,2,0,0,2,0,3', 'option boxes not held at the limits: ' + info.boxes);
    ok(/Heavy plague weapon x3/.test(info.maxed) && !/Boltgun/.test(info.maxed) && /Plague knives x9/.test(info.maxed) && /Power fist x1/.test(info.maxed), 'more weapons than models: ' + info.maxed);
    const plasma = document.querySelectorAll(`[data-wgx-cnt="${pm.id}|Plasma gun"]`); ok(plasma.length === 1 && plasma[0].max === '3', 'plasma gun rows ' + plasma.length);
    set(`[data-wgx-cnt="${pm.id}|Plasma gun"]`, '8'); let u = schHero(pm, null); ok(u.ranged.filter(x => /^Plasma gun/.test(x.name)).every(x => x.count === 3), 'plasma count above the limit');
    set(`[data-wgx-cnt="${pm.id}|Plasma gun"]`, '2'); u = schHero(pm, null); ok(u.ranged.filter(x => /^Plasma gun/.test(x.name)).map(x => x.count).join() === '2,2', 'lowering the count');
    set(`[data-wgx-off="${pm.id}|Plasma gun"]`, false); u = schHero(pm, null); ok(!u.ranged.some(x => /^Plasma gun/.test(x.name)), 'untick removes both modes');
    set(`[data-wgx-off="${pm.id}|Plasma gun"]`, true); set(`[data-wgx-cnt="${pm.id}|Plasma gun"]`, '3');
    /* every datasheet */
    const over = [], listed = []; let sheets = 0;
    for (const l of LIB) { sheets++;
      if (l.models > 1) for (const x of [...l.ranged, ...l.melee]) if (x.count > l.models && !x.per) over.push(l.faction + ' ' + l.name + ': ' + x.name + ' x' + x.count);
      for (const f of DS_LOADOUT_FIX) if (f.faction === l.faction && f.name === l.name && wpnKeys(l).has(wpnKey(f.drop))) listed.push(l.name);
      try { const t = schApplyWg(unitFromLib(l, l.models), l); schWeaponRows(t); schCarryHtml(l, l.models); } catch (e) { fails.push(l.name + ': ' + e.message); } }
    info.sheets = sheets; ok(!over.length, 'over: ' + over.join('; ')); ok(!listed.length, 'option listed as standard: ' + listed.join('; '));
    SCH_OPEN.add('Wargear options'); SCH_OPEN.add('carry:' + pm.id); schRender();
    return { fails, info };
  });
  if (arg('shot')) { await page.setViewportSize({ width: 1250, height: 1000 }); await (await page.$('.sch-wg')).screenshot({ path: arg('shot') }); await page.evaluate(() => document.querySelector('[data-wg-reset]').click()); await (await page.$('.sch-wg')).screenshot({ path: arg('shot').replace('.png', '-standard.png') }); }
  await browser.close(); r.fails.push(...errs);
  console.log(JSON.stringify(r.info, null, 1));
  if (r.fails.length) { console.log('FAIL\n' + r.fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
