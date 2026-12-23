/* Leader abilities that add to Move count once. Unit School: 20 Poxwalkers with Typhus and/or a Noxious Blightbringer.
   Usage: node tools/tests/leader-move.js --lib lib.json --dets dets.json [--app index.html]
   Sickening Vitality is +1" (5" -> 6"), it stops when the Blightbringer dies, and it still works when the ability text
   is missing or worded differently in the user's library. Also: the other leaders that change the Move of the unit they lead,
   The Silent King's aura, and abilities that slow an enemy unit (each from its library datasheet text). */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const r = await page.evaluate(() => {
    const fails = [], info = {}; window.alert = m => fails.push('alert: ' + m);
    const eq = (k, got, want) => { info[k] = got; if (got !== want) fails.push(`${k}: ${got}, expected ${want}`); };
    const setUp = (fac, unit, leader, leader2, models) => {
      showTab('school'); DSC.mode = 'unit'; Object.assign(SCH.sel, { fac, unit, leader, leader2, models }); schRender();
      document.getElementById('sch-go').click(); return G.units.find(x => x.lessonRole === 'hero');
    };
    const TY = 'Typhus', NB = 'Noxious Blightbringer', pox = (a, b) => setUp('Death Guard', 'Poxwalkers', a, b, 20);
    eq('Poxwalkers alone', moveOf(pox('', '')), 5);
    eq('with Typhus', moveOf(pox(TY, '')), 5);
    eq('with Blightbringer', moveOf(pox(NB, '')), 6);
    const u = pox(TY, NB);
    eq('unit', u.name, 'Poxwalkers with Typhus and Noxious Blightbringer'); eq('models', u.models, 20);
    eq('with both', moveOf(u), 6);
    leadersOf(u).find(l => l.name === NB).alive = false;
    eq('Blightbringer dead', moveOf(u), 5);
    const ab = LIB.find(l => l.faction === 'Death Guard' && l.name === NB).abilities.find(a => /^sickening vitality/i.test(a.name)), txt = ab.text;
    ab.text = 'See datasheet.'; eq('unreadable ability text', moveOf(pox(NB, '')), 6); ab.text = txt;
    eq('Necron Warriors with Lord', moveOf(setUp('Necrons', 'Necron Warriors', 'Lord', '', 10)), 6);
    /* other leaders: bodyguard, leader, expected Move */
    for (const [f, un, l, base, want] of [['Chaos Daemons', 'Plaguebearers', 'Sloppity Bilepiper', 5, 6], ['World Eaters', 'Khorne Berzerkers', 'Lord on Juggernaut', 8, 10],
      ['World Eaters', 'Eightbound', 'Lord on Juggernaut', 10, 10], ['Chaos Space Marines', 'Chaos Bikers', 'Sorcerer On Steed Of Slaanesh', 12, 14],
      ["T'au Empire", 'Crisis Fireknife Battlesuits', 'Commander In Coldstar Battlesuit', 10, 12]]) {
      const v = setUp(f, un, l, '', 0); eq(`${un} with ${l}: datasheet`, v.M, base); eq(`${un} with ${l}`, moveOf(v), want);
      v.pinnedUntil = G.turnNo + 1; eq(`${un} with ${l}, pinned`, moveOf(v), want - 2); delete v.pinnedUntil;
      v.leader.alive = false; eq(`${un}, ${l} dead`, moveOf(v), base);
    }
    { const cd = LIB.find(l => l.faction === 'Chaos Daemons' && l.name === 'Sorcerer On Steed Of Slaanesh'); const f = cd.abilities.filter(a => a.name === 'Infernal Speed').flatMap(a => autoMods(a.name, a.text)); eq('Daemons Sorcerer on Steed', f.join(), 'move-set-led 14'); }
    /* The Silent King: +2" for Necrons within 6", not for Monsters */
    { const w = setUp('Necrons', 'Necron Warriors', '', '', 10); const sk = schUnitFor('Necrons', 'The Silent King'); const k = Object.assign({}, w, { id: 'sk', name: sk.name, abilities: G.units.find(x => x === w).abilities.concat([]), leader: null, leaders: null });
      k.abilities = sk.abilities.map(a => Object.assign({}, a, { fx: (a.fx || []).concat(autoMods(a.name, a.text)) })); k.x = w.x + 5; G.units.push(k);
      eq('Warriors near The Silent King', moveOf(w), 7); w.kw = w.kw.concat('monster'); eq('Monster near The Silent King', moveOf(w), 5); }
    /* abilities that slow the enemy: shoot at a unit, then check its Move and its Charge and Advance bonus */
    const slow = (f, un, l, wpn, adv, over) => {
      let u = setUp(f, un, l || '', '', 0); const t = G.units.find(x => x.side === 'ai'); G.active = 'player'; G.phase = 'shooting';
      if (!u.name.startsWith(un)) { const o = u; u = schUnitFor(f, un); u.side = 'player'; u.id = o.id; u.abilities.forEach(a => { a.fx = (a.fx || []).concat(autoMods(a.name, a.text)); }); }   /* Legends datasheets are not offered in the School */
      const key = l || un, w = u.ranged.find(x => new RegExp(wpn, 'i').test(x.name) && (!l || x.leader)); if (!w) { fails.push(`${key}: no weapon ${wpn}`); return; }
      const b = [moveOf(t), chargeBonus(t), advBonus(t)], d = GR; GR = () => .99;
      slowAfterAttack(u, l ? Object.assign({}, w, { leader: false }) : Object.assign({}, w, { name: 'Other' }), t, true, { hits: 1 });
      if (l || over) eq(`${key}: only its own weapon`, moveOf(t), b[0]);
      delete u.slowPh; delete t.pinnedUntil; delete t.shakenTurn;
      slowAfterAttack(u, w, t, true, { hits: 0 }); eq(`${key}: a miss does nothing`, moveOf(t), b[0]);
      slowAfterAttack(u, w, t, true, { hits: 1 }); GR = d;
      eq(`${key}: Move, Charge, Advance`, [moveOf(t) - b[0], chargeBonus(t) - b[1], advBonus(t) - b[2]].join(), `-2,-2,${adv ? -2 : 0}`);
      G.turnNo += 1; eq(`${key}: opponent's turn`, moveOf(t), b[0] - 2); G.turnNo += 1; eq(`${key}: worn off`, moveOf(t), b[0]);
    };
    slow("Emperor's Children", 'Tormentors', 'Sorcerer', 'agonising', false); slow('Chaos Daemons', 'Flamers', 'Exalted Flamer', 'fire of', true);
    slow('Adeptus Mechanicus', 'Corpuscarii Electro-priests', '', 'gauntlets', true); slow('Imperial Knights', 'Questoris Knight Styrix', '', 'graviton', false, true);
    slow('Chaos Knights', 'Chaos Questoris Knight Styrix', '', 'graviton', false, true); slow('Space Marines', 'Thunderfire Cannon', '', 'thunderfire', true, true);
    slow("T'au Empire", 'Xv9 Hazard Battlesuits', '', 'burst', true); slow('Tyranids', 'Barbgaunts', '', 'barblauncher', true);
    /* Exalted Flamer: nothing on a 3 */
    { const u = setUp('Chaos Daemons', 'Flamers', 'Exalted Flamer', '', 0), t = G.units.find(x => x.side === 'ai'), d = GR; G.active = 'player'; GR = () => .4; slowAfterAttack(u, u.ranged.find(w => w.leader), t, true, { hits: 1 }); GR = d; eq('Flames of Change on a 3', moveOf(t), t.M); }
    /* Geomancer: pins a visible enemy within 18" at the end of its Movement phase */
    { const u = setUp('Necrons', 'Immortals', 'Geomancer', '', 0), t = G.units.find(x => x.side === 'ai'); G.active = 'player'; G.phase = 'movement'; TERRAIN = [];
      t.x = u.x + 30; setPhase('shooting'); eq('Geomancer out of range', moveOf(t), t.M);
      G.phase = 'movement'; t.x = u.x + 14; t.y = u.y; setPhase('shooting'); eq('Geomancer in range', moveOf(t), t.M - 2); }
    return { fails, info };
  });
  await browser.close();
  console.log(JSON.stringify(r.info, null, 1));
  if (r.fails.length) { console.log('FAIL\n' + r.fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
