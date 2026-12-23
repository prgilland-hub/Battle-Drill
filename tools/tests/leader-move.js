/* Leader abilities that add to Move count once. Unit School: 20 Poxwalkers with Typhus and/or a Noxious Blightbringer.
   Usage: node tools/tests/leader-move.js --lib lib.json --dets dets.json [--app index.html]
   Sickening Vitality is +1" (5" -> 6"), it stops when the Blightbringer dies, and it still works when the ability text
   is missing or worded differently in the user's library. */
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
    return { fails, info };
  });
  await browser.close();
  console.log(JSON.stringify(r.info, null, 1));
  if (r.fails.length) { console.log('FAIL\n' + r.fails.join('\n')); process.exit(1); }
  console.log('PASS');
})();
