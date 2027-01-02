/* Wargear sentences that list their choices inline ("replaced with one of the following: 1 Power Fist, 1 Relic Weapon").
   Usage: node tools/tests/inline-options.js --lib lib.json --dets dets.json [--app index.html] [--list 1]
   Checks: stored datasheets are split into one choice per weapon, the Blood Angels Captain can take a Power Fist and an Inferno Pistol,
   the datasheet importer reads such a sentence the same way, and a Relic Shield Captain can't also swap the power weapon. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const errs = []; page.on('pageerror', e => errs.push('page error: ' + e.message));
  const r = await page.evaluate(() => {
    const fails = [], list = [], eq = (a, b, m) => { a = JSON.stringify(a); b = JSON.stringify(b); if (a !== b) fails.push(`${m}: got ${a}, wanted ${b}`); };
    const was = new Map(LIB.map(u => [u.id, JSON.parse(JSON.stringify(u.wgOpts || []))]));
    const fixed = fixLibInlineOpts(); eq(fixLibInlineOpts(), 0, 'a second run changes nothing');
    for (const u of LIB) for (const o of u.wgOpts || []) {
      if (o.choices.some(c => /^one of the following/i.test(c.name))) fails.push('still one lump: ' + u.name + ' ' + o.text);
      if (!was.get(u.id).some(q => JSON.stringify(q) === JSON.stringify(o))) for (const c of o.choices) list.push(`${u.name} | ${o.id} | ${c.name} | ${c.add.map(a => `${a.w.name} A${a.w.A} ${a.w.skill}+ S${a.w.S} AP${a.w.AP} D${a.w.D}${a.w.per ? ' x' + a.w.per : ''}`).join('; ') || 'equip ' + c.equip}`);
      if (new Set(u.wgOpts.map(q => q.id)).size !== u.wgOpts.length) fails.push('double rule id: ' + u.name);
    }
    const noted = LIB.filter(u => was.get(u.id).some(o => o.choices.length === 1 && inlineChoices(o.choices[0].name)) && u.wgNote).map(u => u.name + ': ' + u.wgNote.slice(0, 40));
    const kit = (id, opt) => { const u = JSON.parse(JSON.stringify(LIB.find(x => x.id === id))); applyWargear(u, { opt }, u.models); return [...u.ranged, ...u.melee].map(w => w.name); };
    const ba = 'space-marines-blood-angels-captain';
    eq(kit(ba, {}), ['Heavy Bolt Pistol', 'Master-crafted Chainsword'], 'standard kit');
    eq(kit(ba, { o0: 0, o1: 0 }), ['Inferno Pistol', 'Power Fist'], 'fist and inferno pistol');
    eq(kit(ba, { o0: 1 }), ['Heavy Bolt Pistol', 'Relic Weapon'], 'relic weapon');
    /* through the Unit School panel */
    const set = (q, v) => { const el = document.querySelector(`.sch-wg [data-wg-opt="${q}"]`); el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
    showTab('school'); DSC.mode = 'unit'; Object.assign(SCH.sel, { fac: 'Space Marines', chap: 'Blood Angels', unit: 'Blood Angels Captain', leader: '', leader2: '', models: 0 }); SCH.wg = {}; schRender();
    set(ba + '|o0', '0'); set(ba + '|o1', '0'); { const m = schHero(LIB.find(x => x.id === ba), null).melee.filter(w => w.leader).map(w => w.name); eq(m, ['Power Fist'], 'Unit School fist'); }
    /* generic Captain */
    const cap = LIB.find(x => x.id === 'space-marines-captain'), R = cap.wgOpts;
    eq(optRuleOk(R, { o1: 0 }, R[2]), false, 'no Power Fist with the Relic Shield'); eq(optChoiceOk(R, { o2: 0 }, R[1], R[1].choices[0]), false, 'no Relic Shield with the Power Fist');
    eq(optRuleOk(R, { o0: 1 }, R[2]), true, 'Power Fist with the Plasma Pistol');
    /* importer */
    const W = (name, skill) => ({ name, A: '5', S: 8, AP: 2, D: '2', skill }), u = { models: 1, ranged: [], melee: [W('Chainsword', 2)], _pool: { ranged: [], melee: [W('Chainsword', 2), W('Power Fist', 2), W('Relic Weapon', 2)] } };
    const t = "can be replaced with one of the following: 1 Power Fist, 1 Relic Weapon", names = q => q.rules.map(o => [o.id, o.choices.map(c => c.name + '=' + c.add.map(a => a.w.name))]);
    eq(names(whOptRules([{ description: "This model's Chainsword " + t }], u)), [['o0', ['1 Power Fist=Power Fist', '1 Relic Weapon=Relic Weapon']]], 'import, single model'); u.models = 5;
    eq(names(whOptRules([{ description: 'Any number of models can each have their Chainsword replaced with one of the following: 1 Power Fist, 1 Relic Weapon' }, { description: 'Any number of models can each have their Chainsword replaced with 1 Power Fist' }], u)), [['o0', ['1 Power Fist=Power Fist']], ['o0.1', ['1 Relic Weapon=Relic Weapon']], ['o1', ['1 Power Fist=Power Fist']]], 'import, squad');
    return { fails, fixed, list, noted, shield: [kit('space-marines-captain', { o1: 0 }), schHero(cap, null).W] };
  });
  if (arg('list')) { r.list.forEach(x => console.log(x)); console.log(r.noted, r.shield); }
  await browser.close();
  const fails = [...errs, ...r.fails]; console.log(`${r.fixed} datasheets split, ${r.list.length} choices, ${fails.length} failures`); fails.slice(0, 20).forEach(f => console.log('  FAIL ' + f));
  process.exit(fails.length ? 1 : 0);
})();
