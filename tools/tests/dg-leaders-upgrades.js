/* Pete's Death Guard Incursion list (Contagion Engines + Flyblown Host): two 10-model Plague Marines squads, each led by a Malignant
   Plaguecaster AND a Biologus Putrifier, Insectile Murmuration (Upgrade) on both squads and Parasitic Woe-reaper (Upgrade) on the Bloat-drone.
   Usage: node tools/tests/dg-leaders-upgrades.js --lib lib.json --dets dets.json [--app index.html]
   Checks:
   1. builder leader rules: Plaguecaster + Biologus on one Plague Marines unit, never two Plaguecasters, never two Biologus;
   2. a library entry whose stored Leader list is short (Plaguecaster: Poxwalkers only; Biologus: none) still leads Plague Marines
      when its Leader ability text names them in any layout ("■ PLAGUE MARINES");
   3. New Recruit roster import: "■" leader text and the roster's own attachments give the leader lists; both leaders stay on the unit;
      re-importing a roster with a shorter list never removes units the library entry could already lead;
   4. Upgrades: two copies of Insectile Murmuration + Parasitic Woe-reaper = 2 Enhancement slots (legal at Incursion), each copy pays
      its points; the Bloat-drone counts as a CONTAGION ENGINE (granted by the detachment); a fourth copy or a third slot is illegal. */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1 });
  const r = await page.evaluate(() => {
    const fails = [], ok = (c, m) => { if (!c) fails.push(m); };
    const F = 'Death Guard', f = n => LIB.find(x => x.faction === F && x.name.toLowerCase() === n.toLowerCase());
    const reset = () => { Object.assign(B, { faction: F, chapter: '', roster: [], seq: 1, limit: 1000, enh: {}, warlord: null, dets: ['det-death-guard-contagion-engines', 'det-death-guard-flyblown-host'] }); syncDet(); };
    const add = (n, m, pts) => { const u = f(n); const e = { key: B.seq++, id: u.id, models: m || u.models, pts: pts || u.pts, leadTo: null }; B.roster.push(e); return e; };
    const army = () => {
      reset();
      const A = { bio1: add('Biologus Putrifier'), bio2: add('Biologus Putrifier'), pc1: add('Malignant Plaguecaster', 1, 75), pc2: add('Malignant Plaguecaster', 1, 75),
        pm1: add('Plague Marines', 10, 190), pm2: add('Plague Marines', 10, 190), ds: add('Deathshroud Terminators', 3, 150), bd: add('Foetid Bloat-drone with heavy blight launcher', 1, 125) };
      B.warlord = A.pc1.key; return A;
    };
    /* 1. leader rules */
    let A = army();
    ok(curDets().length === 2, 'both detachments found in dets.json');
    ok(canAttach(A.pc1, A.pm1), 'Plaguecaster can lead Plague Marines');
    ok(canAttach(A.bio1, A.pm1), 'Biologus can lead Plague Marines');
    A.pc1.leadTo = A.pm1.key;
    ok(canAttach(A.bio1, A.pm1), 'Biologus can join Plague Marines already led by a Plaguecaster');
    ok(!canAttach(A.pc2, A.pm1), 'a second Plaguecaster cannot join the same unit');
    A.bio1.leadTo = A.pm1.key;
    ok(!canAttach(A.bio2, A.pm1), 'a second Biologus cannot join the same unit');
    ok(canAttach(A.pc2, A.pm2) && canAttach(A.bio2, A.pm2), 'the other pair can lead the second squad');
    A.pc2.leadTo = A.pm2.key; A.bio2.leadTo = A.pm2.key;
    /* 4. Upgrades and slots */
    const d = curDet(), im = d && d.enh.find(x => /insectile/i.test(x.name)), wr = d && d.enh.find(x => /woe/i.test(x.name));
    ok(im && wr, 'Insectile Murmuration and Parasitic Woe-reaper in the merged detachments');
    if (im && wr) {
      ok(enhIsUpgrade(im) && enhIsUpgrade(wr), 'both are Upgrades');
      ok(enhEligible(wr.text, libOf(A.bd)), 'Bloat-drone is a CONTAGION ENGINE (detachment keyword) and can take Parasitic Woe-reaper');
      ok(!enhEligible(wr.text, libOf(A.pm1)), 'Plague Marines cannot take Parasitic Woe-reaper');
      ok(enhEligible(im.text, libOf(A.pm1)) && !enhEligible(im.text, libOf(A.bd)), 'Insectile Murmuration is for Plague Marines only');
      ok(enhAssign(im.name, A.pm1.key) && enhAssign(im.name, A.pm2.key) && enhAssign(wr.name, A.bd.key), 'assign two copies + Woe-reaper');
      ok(enhCount() === 2, `two Enhancement slots used (got ${enhCount()})`);
      ok(enhPts() === 45, `each copy pays its points: 45 (got ${enhPts()})`);
      const errs = checks().filter(c => c.e).map(c => c.t);
      ok(!errs.length, 'builder checks pass: ' + errs.join(' | '));
      ok(rosterPts() === 970, `points match the New Recruit list: 970 (got ${rosterPts()})`);
      const units = rosterToUnits(), b = { faction: F, limit: 1000, points: rosterPts(), units, detachments: curDets().map(x => ({ name: x.name, enh: x.enh })), detachment: curDet() };
      const pmU = units.filter(u => u.ds === 'Plague Marines');
      ok(pmU.length === 2 && pmU.every(u => (u.leaders || []).length === 2), 'saved army: each Plague Marines unit carries two leaders');
      ok(pmU.every(u => u.abilities.some(a => /Insectile/.test(a.name))), 'saved army: Insectile Murmuration on both squads');
      const leg = armyLegality(b).issues; ok(!leg.length, 'saved army is legal: ' + leg.join(' | '));
      /* step 6 UI: a third-copy select appears, and the copy selects are not disabled at the cap */
      B.step = 5; renderBuilder(); const sels = [...document.querySelectorAll('select[data-enh]')].filter(s => /insectile/i.test(s.dataset.enh));
      ok(sels.length === 3, `three copy selects for Insectile Murmuration (got ${sels.length})`);
      ok(sels.every(s => !s.disabled), 'copy selects stay enabled at the slot cap');
      /* reload into the builder: copies survive */
      ok(loadBuildIntoBuilder(Object.assign({ id: 'test', name: 'Test' }, b)), 'army loads back into the builder');
      ok(enhCount() === 2 && Object.keys(B.enh).filter(n => /insectile/i.test(n) && B.enh[n]).length === 2, 'both copies reload: ' + JSON.stringify(B.enh));
      ok(B.roster.filter(e => e.leadTo).length === 4, 'all four leaders reload attached');
      /* illegal: a fourth copy, or a third slot */
      const b4 = JSON.parse(JSON.stringify(b)); const extra = JSON.parse(JSON.stringify(pmU[0])); b4.units.push(extra, JSON.parse(JSON.stringify(pmU[0])));
      ok(armyLegality(b4).issues.some(t => /at most 3/.test(t)), 'four copies of an Upgrade are illegal');
      const b3 = JSON.parse(JSON.stringify(b)); const c = b3.units.find(u => u.ds === 'Deathshroud Terminators'); c.abilities.push({ name: 'Enhancement: Plagueveil', text: 'PLAGUE MARINES unit only.' });
      ok(armyLegality(b3).issues.some(t => /3 enhancements/.test(t)), 'a third different enhancement breaks the Incursion limit of 2');
      const bd2 = JSON.parse(JSON.stringify(b)); bd2.units.find(u => u.ds === 'Deathshroud Terminators').abilities.push({ name: 'Enhancement: Parasitic Woe‑Reaper', text: wr.text });
      ok(!armyLegality(bd2).issues.length, 'a second Woe-reaper copy is still legal (2 slots)');
    }
    /* 2. short stored Leader lists, text in "■" layout */
    const pc = JSON.parse(JSON.stringify(f('Malignant Plaguecaster'))), bio = JSON.parse(JSON.stringify(f('Biologus Putrifier')));
    pc.leads = ['Poxwalkers']; pc.abilities.find(a => a.name === 'Leader').text = 'This model can be attached to the following units: ■ POXWALKERS ■ PLAGUE MARINES';
    bio.leads = []; bio.abilities.find(a => a.name === 'Leader').text = 'This model can be attached to the following unit:\n■ PLAGUE MARINES\nYou can attach this model to a PLAGUE MARINES unit, even if one other Leader unit has already been attached to it.';
    ok(leadsOf(pc).includes('Plague Marines') && leadsOf(pc).includes('Poxwalkers'), 'Plaguecaster leads from text: ' + leadsOf(pc).join(', '));
    ok(leadsOf(bio).length === 1 && leadsOf(bio)[0] === 'Plague Marines', 'Biologus leads from text: ' + leadsOf(bio).join(', '));
    /* 2b. a damaged library (Pete's desktop app): Leader text names only Poxwalkers, Biologus has no Leader ability at all */
    { const P = LIB.find(x => x.id === f('Malignant Plaguecaster').id), Bi = LIB.find(x => x.id === f('Biologus Putrifier').id), sv = [JSON.stringify(P), JSON.stringify(Bi)];
      P.leads = ['Poxwalkers']; P.abilities.find(a => a.name === 'Leader').text = 'This model can be attached to the following units:\n- Poxwalkers';
      Bi.leads = []; Bi.abilities = Bi.abilities.filter(a => a.name !== 'Leader' && !/even if one other leader/i.test(a.text || ''));
      const A2 = army();
      ok(canAttach(A2.pc1, A2.pm1), 'damaged library: Plaguecaster can still lead Plague Marines (datasheet table)');
      A2.pc1.leadTo = A2.pm1.key;
      ok(canAttach(A2.bio1, A2.pm1), 'damaged library: Biologus can still join a led Plague Marines unit');
      B.step = 4; renderBuilder(); const txt = document.body.innerText;
      ok(!/Can lead: Poxwalkers \(/.test(txt), 'step 5 no longer says the Plaguecaster can only lead Poxwalkers');
      /* Unit School: Plaguecaster's bodyguard list offers Plague Marines, and a Biologus can be the second leader */
      if (typeof schCoLeaders === 'function') {
        const pm = LIB.find(x => x.id === f('Plague Marines').id);
        const bgs = leadsOf(P).filter(n => schLib(F, n));
        ok(bgs.includes('Plague Marines'), 'Unit School bodyguards for the Plaguecaster: ' + bgs.join(', '));
        const co = schCoLeaders(pm, P, null, () => true).map(l => l.name);
        ok(co.includes('Biologus Putrifier'), 'Unit School second leader with a Plaguecaster: ' + co.join(', '));
        ok(!co.includes('Malignant Plaguecaster'), 'Unit School never offers a second Plaguecaster');
      }
      Object.assign(P, JSON.parse(sv[0])); Object.assign(Bi, JSON.parse(sv[1])); }
    /* 2c. a saved army whose detachment list lost Flyblown Host and whose Upgrade text has no "unit only" (an import) */
    { const A3 = army(); A3.pc1.leadTo = A3.pm1.key; A3.bio1.leadTo = A3.pm1.key; A3.pc2.leadTo = A3.pm2.key; A3.bio2.leadTo = A3.pm2.key;
      const d3 = curDet(), im3 = d3.enh.find(x => /insectile/i.test(x.name)), wr3 = d3.enh.find(x => /woe/i.test(x.name));
      enhAssign(im3.name, A3.pm1.key); enhAssign(im3.name, A3.pm2.key); enhAssign(wr3.name, A3.bd.key);
      const units = rosterToUnits(); for (const u of units) for (const a of u.abilities) if (/insectile/i.test(a.name)) a.text = 'If this unit attacks an enemy within Contagion Range of a friendly unit, re-roll wound rolls of 1.';
      const ce = curDets().find(x => /contagion/i.test(x.name)), b5 = { faction: F, limit: 1000, units, detachment: { name: ce.name, enh: ce.enh } };
      const iss = armyLegality(b5).issues; ok(!iss.length, 'imported-style saved army is legal: ' + iss.join(' | ')); }
    /* 2d. Pete's saved army as stored on his desktop: 4 units, both squads led by Plaguecaster + Biologus, Insectile Murmuration on both,
          and a library whose detachment entries have no upgrade flag and no "unit only" text */
    { const A4 = army(); A4.pc1.leadTo = A4.pm1.key; A4.bio1.leadTo = A4.pm1.key; A4.pc2.leadTo = A4.pm2.key; A4.bio2.leadTo = A4.pm2.key;
      const d4 = curDet(), im4 = d4.enh.find(x => /insectile/i.test(x.name)), wr4 = d4.enh.find(x => /woe/i.test(x.name));
      enhAssign(im4.name, A4.pm1.key); enhAssign(im4.name, A4.pm2.key); enhAssign(wr4.name, A4.bd.key);
      const units = rosterToUnits();
      const plain = t => 'When this unit attacks an enemy within Contagion Range of a friendly unit, re-roll wound rolls of 1.';
      for (const u of units) for (const a of u.abilities) if (/^Enhancement:/.test(a.name)) a.text = plain();
      const dets = curDets().map(x => ({ name: x.name, enh: x.enh.map(e => ({ name: e.name, pts: e.pts, text: plain() })) }));
      const saved = { faction: F, limit: 1000, points: 970, units, detachments: dets, detachment: { name: dets.map(x => x.name).join(' + '), names: dets.map(x => x.name), enh: dets.flatMap(x => x.enh) } };
      /* hide the real detachment definitions too, as if the desktop library had the stripped ones */
      const realDets = DETS; DETS = DETS.map(x => x.faction === F ? Object.assign({}, x, { enh: (x.enh || []).map(e => ({ name: e.name, pts: e.pts, text: plain() })) }) : x);
      const iss = armyLegality(saved).issues; ok(!iss.length, "Pete's saved army (Upgrades with plain text) is legal: " + iss.join(' | '));
      const s2 = JSON.parse(JSON.stringify(saved)); const lone = s2.units.find(u => u.ds === 'Deathshroud Terminators'); lone.abilities.push({ name: 'Enhancement: ' + im4.name, text: plain() }); lone.abilities.push({ name: 'Enhancement: ' + im4.name, text: plain() });
      ok(armyLegality(s2).issues.some(t => /more than one enhancement|at most 3/.test(t)), 'still illegal: a unit with two enhancements / a 4th copy');
      DETS = realDets; }
    /* 3. roster import */
    const prof = (n, ch) => ({ typeName: 'Unit', name: n, characteristics: Object.entries(ch).map(([k, v]) => ({ name: k, $text: String(v) })) });
    const abil = (n, t) => ({ typeName: 'Abilities', name: n, characteristics: [{ name: 'Description', $text: t }] });
    const unit = (id, name, pts, n, ch, abs, cats, assoc) => ({ id, name, type: 'unit', number: 1, costs: [{ name: 'pts', value: pts }], categories: cats.map(c => ({ name: c })), profiles: [prof(name, ch), ...abs], associations: assoc || [], selections: n > 1 ? [{ id: id + 'm', name: name, type: 'model', number: n }] : [] });
    const chr = { M: '5"', T: 6, Sv: '3+', W: 4, LD: '6+', OC: 1 };
    const pcText = 'This model can be attached to the following units:\n■ POXWALKERS\n■ PLAGUE MARINES', bioText = 'This model can be attached to the following unit: ■ PLAGUE MARINES. You can attach this model to a PLAGUE MARINES unit, even if one other Leader unit has already been attached to it.';
    const roster = { roster: { name: 'New Death Guard Incursion', costLimits: [{ name: 'pts', value: 1000 }], costs: [{ name: 'pts', value: 970 }], forces: [{ catalogueName: 'Chaos - Death Guard', rules: [], selections: [
      unit('c1', 'Biologus Putrifier', 60, 1, chr, [abil('Leader', bioText)], ['Character', 'Infantry'], [{ name: 'Leader', to: 'u1' }]),
      unit('c3', 'Malignant Plaguecaster', 75, 1, chr, [abil('Leader', pcText)], ['Character', 'Infantry', 'Psyker'], [{ name: 'Leader', to: 'u1' }]),
      unit('u1', 'Plague Marines', 205, 10, { M: '5"', T: 6, Sv: '3+', W: 2, LD: '6+', OC: 2 }, [], ['Battleline', 'Infantry'])] }] } };
    const rb = rosterToBuild(roster), libPc = rb.lib.find(l => l.name === 'Malignant Plaguecaster'), libBio = rb.lib.find(l => l.name === 'Biologus Putrifier');
    ok(libPc && libPc.leads.includes('Plague Marines') && libPc.leads.includes('Poxwalkers'), 'import: Plaguecaster leads ' + (libPc && libPc.leads.join(', ')));
    ok(libBio && libBio.leads.length === 1 && libBio.leads[0] === 'Plague Marines', 'import: Biologus leads ' + (libBio && libBio.leads.join(', ')));
    const iu = rb.units.find(u => u.ds === 'Plague Marines');
    ok(iu && (iu.leaders || []).length === 2 && rb.units.length === 1, 'import: both leaders stay on the Plague Marines (' + rb.units.map(u => u.name).join('; ') + ')');
    /* re-import with no readable Leader text and no attachment: keep what the library could lead */
    const before = LIB.find(x => x.id === libPc.id); const keepLen = before ? leadsOf(before).length : 0;
    const r2 = JSON.parse(JSON.stringify(roster)); r2.roster.forces[0].selections = [unit('c3', 'Malignant Plaguecaster', 75, 1, chr, [abil('Leader', 'See datasheet.')], ['Character', 'Infantry'])];
    const rb2 = rosterToBuild(r2); return addToLibrary(rb2).then(() => {
      const after = LIB.find(x => x.id === libPc.id);
      ok(after && leadsOf(after).includes('Plague Marines') && leadsOf(after).length >= keepLen, 're-import keeps Plaguecaster leads: ' + (after && leadsOf(after).join(', ')));
      return { fails };
    });
  });
  await browser.close();
  if (r.fails.length) { console.log('FAIL\n' + r.fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
