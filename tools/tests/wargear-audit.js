/* Wargear options of every datasheet: each choice that swaps a weapon hands over every weapon it names, in the printed number.
   Usage: node tools/tests/wargear-audit.js --lib lib.json --dets dets.json [--app index.html] [--list 1]
   --list 1 prints the option sentences that still can't be picked. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const errs = []; page.on('pageerror', e => errs.push('page error: ' + e.message));
  const r = await page.evaluate(() => {
    const fails = [], none = [], eq = (a, b, m) => { a = JSON.stringify(a); b = JSON.stringify(b); if (a !== b) fails.push(`${m}: got ${a}, wanted ${b}`); };
    const was = new Map(LIB.map(u => [u.id, JSON.parse(JSON.stringify(u.wgOpts || []))]));
    fixLibSizes(); fixLibStats(); eq(fixLibOptions(), 0, 'a second run changes nothing'); gwApplyLib();
    let rules = 0, choices = 0;
    for (const u of LIB) {
      const R = u.wgOpts || [], id = new Set(R.map(o => o.id)); if (id.size !== R.length) fails.push('double rule id: ' + u.name);
      for (const o of was.get(u.id)) { const q = R.find(x => x.id === o.id); if (q && !q.perN) o.choices.forEach((c, i) => { if (!/^one of the following/i.test(c.name) && (!q.choices[i] || q.choices[i].name !== c.name)) fails.push(`saved pick moved: ${u.name} ${o.id} ${c.name}`); }); }
      for (const o of R) { rules++;
        for (const c of o.choices) { choices++;
          if (c.none) { none.push(u.name + ': ' + c.name); continue; }
          if (!/replace/.test(o.text) && !c.add.length) continue;
          for (const part of optWpnNm(c.name).split(/\s*(?:,|;|\band\b)\s*(?=\d+\s)/)) {
            const m = /^(\d+)\s+(.*)$/.exec(part), q = m ? +m[1] : 1, nm = whBase(m ? m[2] : part), hit = c.add.filter(a => whBase(a.w.name) === nm);
            if (!hit.length) { if (!OPT_GEAR.test(part)) fails.push(`${u.faction} ${u.name} ${o.id} "${c.name}" has no ${part}`); } else if (hit.some(a => (a.w.per || 1) !== q)) fails.push(`${u.faction} ${u.name} ${o.id} "${c.name}" gives ${hit[0].w.per || 1} of ${part}`);
          } } }
    }
    /* weapons a unit fires, counted one by one */
    const kit = (fac, name, models, opt) => { const l = LIB.find(x => x.faction === fac && x.name === name), u = unitFromLib(l, models), o = {};
      for (const [q, v, t] of opt || []) { const h = (l.wgOpts || []).find(x => x.choices.some(c => q.test(c.name)) && (!t || t.test(x.take.join()))); if (!h) { fails.push(`${name}: no option ${q}`); continue; } o[h.id] = h.perN ? v : h.choices.findIndex(c => q.test(c.name)); }
      applyWargear(u, { opt: o }, u.models); return Object.fromEntries([...u.ranged, ...u.melee].map(w => [w.name, wpnTotal(w, u.models)])); };
    const has = (k, want, m) => { for (const n in want) eq(k[n] || 0, want[n], m + ', ' + n); }, SM = 'Space Marines';
    has(kit(SM, 'Predator Annihilator', 1), { Lascannon: 2 }, 'Predator');
    has(kit(SM, 'Predator Annihilator', 1, [[/Heavy Bolters/]]), { Lascannon: 0, 'Heavy Bolter': 2 }, 'Predator with bolters');
    has(kit('Death Guard', 'Plagueburst Crawler', 1), { 'Entropy cannon': 2 }, 'Plagueburst Crawler');
    has(kit('Drukhari', 'Ravager', 1, [[/disintegrator/, 1]]), { 'Dark lance': 2, 'Disintegrator cannon': 1 }, 'Ravager');
    has(kit('Drukhari', 'Ravager', 1, [[/disintegrator/, 9]]), { 'Dark lance': 0, 'Disintegrator cannon': 3 }, 'Ravager, all');
    has(kit('Aeldari', 'War Walkers', 2, [[/bright lance/, 3]]), { 'Shuriken cannon': 1, 'Bright lance': 3 }, 'two War Walkers');
    has(kit('Adepta Sororitas', 'Seraphim Squad', 5, [[/2 inferno pistols/, 1, /olt pistol/]]), { 'Bolt pistol': 8, 'Inferno pistol': 2 }, 'Seraphim');
    has(kit(SM, 'Terminator Squad', 5, [[/Cyclone/, 1]]), { 'Storm Bolter': 5, 'Cyclone Missile Launcher - Krak': 1 }, 'Terminators with a Cyclone');
    has(kit(SM, 'Intercessor Squad', 5, [[/Power Fist/, 1]]), { 'Knives and Fists': 4, 'Power Fist': 1 }, 'Intercessor Sergeant');
    has(kit(SM, 'Deathwatch Veterans', 5, [[/Frag Cannon/, 1]]), { 'Frag Cannon': 1, 'Knives and Fists': 1 }, 'Deathwatch Veterans');
    has(kit(SM, 'Death Company Captain with Jump Pack', 1, [[/Power Fist/]]), { Chainsword: 0, 'Power Fist': 1 }, 'Death Company Captain');
    has(kit('Orks', 'Battlewagon', 1, [[/^3 Big/]]), { 'Big Shoota': 3 }, 'Battlewagon');
    { const d = LIB.find(x => x.faction === 'Death Guard' && x.name === 'Defiler'), [a, b] = d.wgOpts.filter(o => o.choices.some(c => /electroscourge/.test(c.name))), i = a.choices.findIndex(c => /electroscourge/.test(c.name)); eq(optChoiceOk(d.wgOpts, { [a.id]: i }, b, b.choices.find(c => /electroscourge/.test(c.name))), false, 'one electroscourge per Defiler'); }
    has(kit('Death Guard', 'Defiler', 1, [[/electroscourge/]]), { Electroscourge: 1 }, 'Defiler');
    { const u = LIB.find(x => x.id === 'space-marines-rapier-carrier'), o = u.wgOpts.find(q => q.choices.some(c => c.none)), c = JSON.parse(JSON.stringify(u)); applyWargear(c, { opt: { [o.id]: o.choices.findIndex(x => x.none) } }, 1); eq(c.ranged.some(w => w.name === 'Quad Heavy Bolter'), true, 'a weapon without stats never costs the standard one'); }
    /* a pick made before a datasheet update still means the same afterwards */
    { const T = (t, c) => ({ id: '', text: t, take: [], choices: c.map(n => ({ name: n, add: [] })) }), k = optKeepIds([Object.assign(T('A can be replaced with one of the following: 1 X; 1 Y', ['1 X', '1 Y']), { id: 'o0' })], [Object.assign(T('New', ['1 Z']), { id: 'o0' }), Object.assign(T('A can be replaced with one of the following: 1 Q; 1 X; 1 Y', ['1 Q', '1 X', '1 Y']), { id: 'o1' })]).rules;
      eq([k[1].id, k[1].choices.map(c => c.name), k[0].id !== 'o0'], ['o0', ['1 X', '1 Y', '1 Q'], true], 'rule numbers are kept'); }
    /* a datasheet export: "2 lascannons" on one tank is two guns, with and without a stored copy, and the swap gives two */
    { const id = 'd1', gun = (n, l) => ({ datasheet_id: id, line: l, line_in_wargear: 1, name: n, range: '48', type: 'Ranged', A: '1', BS_WS: '3', S: '12', AP: '-3', D: 'D6+1', description: '' });
      const T = { Factions: [{ id: 'SM', name: 'Space Marines' }], Datasheets: [{ id, name: 'Test Tank', faction_id: 'SM', loadout: '<b>This model is equipped with:</b> turret gun; 2 lascannons.' }], Datasheets_models: [{ datasheet_id: id, line: 1, name: 'Test Tank', M: '10"', T: '10', Sv: '3+', W: '11', Ld: '6+', OC: '3', inv_sv: '-' }], Datasheets_wargear: [gun('Turret gun', 1), gun('Lascannon', 2), gun('Heavy bolter', 3)], Datasheets_models_cost: [{ datasheet_id: id, line: 1, description: '1 model', cost: '130' }], Datasheets_unit_composition: [{ datasheet_id: id, line: 1, description: '1 Test Tank' }], Datasheets_options: [{ datasheet_id: id, line: 1, description: 'This model\u2019s 2 lascannons can be replaced with 2 heavy bolters.' }], Datasheets_keywords: [], Datasheets_abilities: [], Abilities: [], Datasheets_leader: [], Source: [] };
      const N = whBuild(T).units[0], old = JSON.parse(JSON.stringify(N)); for (const w of old.ranged) delete w.per;
      for (const [u, m] of [[N, 'import'], [whMerge(old, N), 'update']]) { const g = o => { const c = JSON.parse(JSON.stringify(u)); applyWargear(c, { opt: o }, 1); return c.ranged.map(w => w.name + ' ' + wpnTotal(w, 1)); }; eq(g({}), ['Turret gun 1', 'Lascannon 2'], m); eq(g({ o0: 0 }), ['Turret gun 1', 'Heavy bolter 2'], m + ', swapped'); } }
    return { fails, none, rules, choices, notes: LIB.filter(u => u.wgNote).map(u => u.faction + ' ' + u.name + ': ' + u.wgNote) };
  });
  if (arg('list')) { r.none.forEach(x => console.log('no stats: ' + x)); r.notes.forEach(x => console.log(x)); }
  await browser.close();
  const fails = [...errs, ...r.fails]; console.log(`${r.rules} options, ${r.choices} choices, ${r.none.length} without stats, ${r.notes.length} datasheets with a note, ${fails.length} failures`); fails.slice(0, 40).forEach(f => console.log('  FAIL ' + f));
  process.exit(fails.length ? 1 : 0);
})();
