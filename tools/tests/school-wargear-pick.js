/* Unit School wargear dropdowns keep what you pick.
   Usage: node tools/tests/school-wargear-pick.js --lib lib.json --dets dets.json [--app index.html]
   Checks: the Assault Intercessor Sergeant can take a Power Fist (the first choice in its dropdown) and go back to the Chainsword;
   and every choice of every wargear dropdown on every datasheet in the library stays selected after the panel redraws. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const errs = []; page.on('pageerror', e => errs.push('page error: ' + e.message));
  const r = await page.evaluate(() => {
    const fails = [], root = document.createElement('div'); let sheets = 0, picks = 0;
    const set = (el, v) => { el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
    showTab('school'); DSC.mode = 'unit';
    Object.assign(SCH.sel, { fac: 'Space Marines', chap: 'Ultramarines', unit: 'Assault Intercessor Squad', leader: '', leader2: '', models: 0 }); SCH.wg = {}; schRender();
    const l = LIB.find(x => x.id === 'space-marines-assault-intercessor-squad'), rule = l.wgOpts.find(o => o.choices.some(c => /Power Fist/.test(c.name)));
    const sgt = () => document.querySelector(`.sch-wg [data-wg-opt="${l.id}|${rule.id}"]`), fist = String(rule.choices.findIndex(c => /Power Fist/.test(c.name)));
    const melee = () => schHero(l, null).melee.map(w => w.name + ' x' + (w.count || 'all')).join(', ');
    set(sgt(), fist); if (sgt().value !== fist) fails.push('the Power Fist is not kept');
    if (melee() !== 'Chainsword x4, Power Fist x1') fails.push('with the Power Fist the unit has ' + melee());
    set(sgt(), ''); if (sgt().value !== '' || /Power Fist/.test(melee())) fails.push('going back to the Chainsword: ' + melee());
    /* every dropdown, through the same panel and change handler */
    const real = schRender; document.body.appendChild(root);
    for (const u of LIB) {
      const sel = (u.wgOpts || []).filter(o => !o.perN); if (!sel.length) continue; sheets++;
      const draw = () => { root.innerHTML = ''; schWargearPanel(root, u); };
      schRender = draw; SCH.sel.models = 0; SCH.sel.leader = SCH.sel.leader2 = SCH.sel.bg = '';
      for (const o of sel) for (let i = 0; i < o.choices.length; i++) {
        SCH.wg = {}; draw(); const q = () => [...root.querySelectorAll('[data-wg-opt]')].find(e => e.dataset.wgOpt === u.id + '|' + o.id);
        if (!q()) { fails.push('no dropdown: ' + u.name + ' ' + o.id); break; } if (q().disabled) continue;
        set(q(), String(i)); picks++; if (q().value !== String(i)) fails.push(`${u.faction} ${u.name}: "${o.choices[i].name}" is not kept`);
      }
    }
    schRender = real; root.remove(); SCH.wg = {};
    return { fails, sheets, picks };
  });
  await browser.close();
  const fails = [...errs, ...r.fails];
  console.log(`${r.sheets} datasheets, ${r.picks} dropdown choices, ${fails.length} failures`); fails.slice(0, 20).forEach(f => console.log('  FAIL ' + f));
  process.exit(fails.length ? 1 : 0);
})();
