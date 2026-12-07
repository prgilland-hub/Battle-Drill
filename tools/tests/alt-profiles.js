/* Weapon profiles ("Plague Wind – witchfire" / "Plague Wind – focused witchfire") must share an alt group so a unit fires only one of them.
   Usage: node tools/tests/alt-profiles.js --lib lib.json --dets dets.json [--app index.html]
   Checks: every library datasheet, once made into a battle unit, groups its multi-profile weapons; and a Death Guard Malignant Plaguecaster
   in a real game cannot fire the second Plague Wind profile after the first has fired (player UI) and the AI shoots one profile. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const r = await page.evaluate(() => {
    const fails = [];
    let b = null;
    for (let s = 1; s < 400 && !b; s++) { const g = IG.random(s, { faction: 'Death Guard' }); const x = IG.build(g, 't' + s).b; if (x.units.some(u => /Malignant Plaguecaster/.test(u.name))) b = x; }
    if (!b) return { fails: ['no Death Guard army with a Malignant Plaguecaster generated'] };
    NEXT_B = { p: b, a: b }; NEXT_CP = null; newGame(); NEXT_B = null;
    /* 1. every datasheet: profiles of one weapon (same bearer) share an alt group */
    const split = /\s+[-–—]\s+/; let checked = 0;
    for (const l of LIB) {
      let u; try { u = MK_UNIT('player', unitFromLib(l)); } catch (e) { continue; }
      for (const key of ['ranged', 'melee']) {
        const by = {}; for (const w of u[key]) { const p = w.name.split(split); if (p.length > 1) (by[p[0]] = by[p[0]] || []).push(w); }
        for (const [base, ws] of Object.entries(by)) if (ws.length > 1) { checked++; if (!ws.every(w => w.alt && w.alt === ws[0].alt)) fails.push(`${l.faction} ${l.name}: ${base} profiles not grouped (${ws.map(w => w.alt || '-').join(', ')})`); }
      }
    }
    /* 2. the Plaguecaster in the game */
    const pc = G.units.find(u => u.side === 'player' && u.ranged.some(w => /plague wind/i.test(w.name) && /focused/i.test(w.name)));
    const pw = pc ? pc.ranged.filter(w => /plague wind/i.test(w.name)) : [];
    if (pw.length !== 2) fails.push('Plaguecaster Plague Wind profiles: ' + pw.length);
    else {
      if (!pw[0].alt || pw[0].alt !== pw[1].alt) fails.push('Plague Wind profiles have different alt groups: ' + pw.map(w => w.alt).join(' / '));
      if (defaultChosen(pc).filter(w => pw.includes(w)).length > 1) fails.push('both Plague Wind profiles ticked by default');
      G.stage = 'battle'; G.active = 'player'; G.phase = 'shooting'; G.mode = null; G.busy = false; G.sel = pc; pc.advanced = false; pc.shot = false; G.shoot = null;
      const S = shootState(pc); S.chosen = pw.map(w => pc.ranged.indexOf(w)); S.fired = [pc.ranged.indexOf(pw[0])];
      if (unfiredChosen(pc).includes(pw[1])) fails.push('focused Plague Wind can still fire after witchfire fired');
      if (typeof altSpent !== 'function' || !altSpent(pc, S, pw[1])) fails.push('altSpent false for the other profile');
      S.chosen = [pc.ranged.indexOf(pw[0]), pc.ranged.indexOf(pw[1])]; S.fired = [];
      if (unfiredChosen(pc).filter(w => pw.includes(w)).length !== 1) fails.push('both profiles fire in one volley when both are ticked');
    }
    return { fails, checked, army: b.name, unit: pc && pc.name };
  });
  await browser.close();
  console.log(`checked ${r.checked} multi-profile weapons; Plaguecaster unit: ${r.unit}`);
  if (r.fails.length) { console.log('FAIL\n' + r.fails.slice(0, 40).join('\n') + (r.fails.length > 40 ? `\n... ${r.fails.length} in all` : '')); process.exit(1); }
  console.log('PASS');
})();
