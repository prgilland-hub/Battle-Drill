/* Unit School: set up a full unit (bodyguard + two leaders + per-model wargear) and take it to the sandbox against several enemies.
   Usage: node tools/tests/school-full-unit.js --lib lib.json --dets dets.json [--app index.html]
   Checks: Plague Marines can take a Biologus Putrifier and a Malignant Plaguecaster together (the Putrifier's "even if one other Leader" rule),
   two plain Leaders cannot pair unless "Ignore attach limits" is ticked, the wargear choices reach the battle unit, the builder's
   rosterToUnits still makes the same two-leader unit, and the sandbox starts with every enemy picked (a preset plus a library unit). */
const { openPages } = require('../incursion/page.js');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
(async () => {
  const { browser, pages: [page] } = await openPages({ app: arg('app') || 'index.html', lib: arg('lib'), dets: arg('dets'), workers: 1, render: true });
  const r = await page.evaluate(() => {
    const fails = [], info = {};
    window.alert = m => fails.push('alert: ' + m);
    fixLibSizes(); fixLibStats(); gwApplyLib();
    showTab('school'); DSC.mode = 'unit';
    Object.assign(SCH.sel, { fac: 'Death Guard', unit: 'Plague Marines', leader: 'Biologus Putrifier', leader2: '', models: 7 });
    schRender();
    const opts = id => [...document.querySelectorAll('#' + id + ' option')].map(o => o.value).filter(Boolean);
    info.second = opts('sch-lead2');
    if (!info.second.includes('Malignant Plaguecaster')) fails.push('Plaguecaster not offered next to the Putrifier: ' + info.second.join(', '));
    /* a plain Leader without the dual rule: only the Putrifier may join */
    SCH.sel.leader = 'Malignant Plaguecaster'; schRender();
    info.secondPc = opts('sch-lead2');
    /* 11th-ed datasheets: Biologus, Blightspawn, Icon Bearer, Plague Surgeon, Tallyman and Blightbringer may join a led unit; plain Leaders may not */
    if (!info.secondPc.includes('Biologus Putrifier') || info.secondPc.some(n => /Plaguecaster|Lord|Typhus/.test(n))) fails.push('plain leaders offered as a pair: ' + info.secondPc.join(', '));
    SCH.anyLead = true; schRender(); info.secondAny = opts('sch-lead2'); SCH.anyLead = false;
    if (info.secondAny.length <= info.secondPc.length) fails.push('Ignore attach limits does not widen the choice');
    SCH.sel.leader = 'Biologus Putrifier'; SCH.sel.leader2 = 'Malignant Plaguecaster'; schRender();
    info.line = (document.querySelector('.sch-setup') || {}).textContent || '';
    if (!/7 Plague Marines led by Biologus Putrifier and Malignant Plaguecaster/.test(info.line)) fails.push('setup line: ' + info.line);
    /* wargear: the panel lists all three datasheets; pick a power fist for the Champion and a plasma gun */
    const wgUnits = [...document.querySelectorAll('.sch-wg-unit b')].map(b => b.textContent);
    info.wgUnits = wgUnits;
    for (const n of ['Plague Marines', 'Biologus Putrifier', 'Malignant Plaguecaster']) if (!wgUnits.includes(n) && LIB.find(l => l.name === n && (l.wgOpts || []).length)) fails.push('no wargear block for ' + n);
    const pm = LIB.find(l => l.faction === 'Death Guard' && l.name === 'Plague Marines');
    const o1 = pm.wgOpts.find(o => o.choices.some(c => /power fist/i.test(c.name)));
    if (o1) { SCH.wg[pm.id] = { opt: { [o1.id]: o1.choices.findIndex(c => /power fist/i.test(c.name)) } }; schRender(); }
    /* one meltagun and two plague spewers from the option rules, then fine-tune: leave the meltagun off, one plague spewer */
    const oid = re => pm.wgOpts.find(o => o.perN && re.test(o.choices[0].name)).id; SCH.sel.models = 10; Object.assign(SCH.wg[pm.id].opt, { [oid(/meltagun/i)]: 1, [oid(/plague spewer/i)]: 2 }); schRender();
    const fire = (sel, v) => { const el = document.querySelector(sel); if (!el) { fails.push('missing ' + sel); return; } if (el.type === 'checkbox') el.checked = v; else el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); };
    fire(`[data-wgx-off="${pm.id}|Meltagun"]`, false);
    fire(`[data-wgx-cnt="${pm.id}|Plague spewer"]`, '1');
    SCH.sel.models = 7; const u = schHero(pm, null);
    if (u.ranged.some(w => w.name === 'Meltagun')) fails.push('meltagun still carried');
    const sp = u.ranged.find(w => w.name === 'Plague spewer'); if (!sp || sp.count !== 1) fails.push('plague spewer count ' + (sp && sp.count));
    info.loadout = [...u.ranged, ...u.melee].filter(w => !w.leader).map(w => w.name + (w.count ? ' x' + w.count : '')).join(', ');
    info.unit = u && u.name; info.leaders = u ? leadersOf(u).map(l => l.name) : [];
    if (!u || info.leaders.join('|') !== 'Biologus Putrifier|Malignant Plaguecaster') fails.push('battle unit leaders: ' + info.leaders.join(', '));
    if (u && u.models !== 7) fails.push('models ' + (u && u.models));
    if (o1 && !u.melee.some(w => /power fist/i.test(w.name))) fails.push('power fist not on the unit');
    if (u && !u.ranged.some(w => w.leader && w.lid === 1 && /plague wind/i.test(w.name))) fails.push('Plaguecaster weapons not tagged lid 1');
    /* builder path still makes the same unit */
    const save = JSON.stringify({ roster: B.roster, enh: B.enh, warlord: B.warlord });
    const id = n => LIB.find(l => l.faction === 'Death Guard' && l.name === n).id;
    B.roster = [{ key: 'a', id: id('Plague Marines'), models: 5, pts: 90 }, { key: 'b', id: id('Biologus Putrifier'), models: 1, pts: 60, leadTo: 'a' }, { key: 'c', id: id('Malignant Plaguecaster'), models: 1, pts: 60, leadTo: 'a' }]; B.enh = {}; B.warlord = 'c';
    let bu; try { bu = rosterToUnits()[0]; } catch (e) { fails.push('rosterToUnits: ' + e.message); }
    Object.assign(B, JSON.parse(save));
    if (bu) { info.builder = bu.name; if (leadersOf(bu).length !== 2 || bu.pts !== 210 || !leadersOf(bu)[1].abilities.some(a => a.name === 'Warlord')) fails.push('builder unit: ' + bu.name + ' ' + bu.pts); }
    /* sandbox: a preset plus a library unit */
    SCH.foes = [{ id: 'marines' }, { id: 'custom', fac: 'Necrons', name: '', models: 0 }]; schFoeCustomDefault(SCH.foes[1]);
    SCH.dist = 30; schRender();
    info.foeRows = document.querySelectorAll('#sch-foes .sch-foe').length;
    if (info.foeRows !== 2) fails.push('enemy rows: ' + info.foeRows);
    document.getElementById('sch-go').click();
    const me = G.units.find(x => x.lessonRole === 'hero'), foes = G.units.filter(x => x.side === 'ai');
    info.me = me && me.name; info.foes = foes.map(f => `${f.name} x${f.models} @${f.x.toFixed(1)},${f.y.toFixed(1)}`);
    if (!me || leadersOf(me).length !== 2) fails.push('sandbox unit leaders: ' + (me ? leadersOf(me).length : 'none'));
    if (foes.length !== 2) fails.push('sandbox enemies: ' + foes.length);
    if (foes.some(f => f.x < 0 || f.x > BW || f.y < 0 || f.y > BH)) fails.push('enemy off the board');
    return { fails, info };
  });
  await browser.close();
  console.log(JSON.stringify(r.info, null, 1));
  if (r.fails.length) { console.log('FAIL\n' + r.fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
