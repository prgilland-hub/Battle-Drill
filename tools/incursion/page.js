/* Shared Playwright setup: opens the app in headless Chromium with the datasheet library, the generator and the self-play driver loaded. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
async function openPages(o) {
  const html = fs.readFileSync(path.resolve(o.app || 'index.html'), 'utf8');
  const lib = fs.readFileSync(o.lib, 'utf8'), dets = fs.readFileSync(o.dets, 'utf8');
  const gen = fs.readFileSync(path.join(__dirname, 'gen-page.js'), 'utf8'), drv = fs.readFileSync(path.join(__dirname, '..', 'sp', 'sp-page.js'), 'utf8');
  const browser = await chromium.launch();
  const pages = [];
  for (let i = 0; i < (o.workers || 4); i++) {
    const ctx = await browser.newContext(); const page = await ctx.newPage();
    await page.route('**/*', r => r.request().url().startsWith('http://sp.local/') ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort());
    await page.addInitScript(() => { const st = window.setTimeout; window.setTimeout = (f, ms, ...a) => st(f, 0, ...a); window.requestAnimationFrame = f => st(() => f(performance.now()), 16); try { localStorage.clear(); } catch (e) { } });
    await page.goto('http://sp.local/'); await page.waitForFunction(() => typeof CP_BUILDS !== 'undefined' && typeof newGame === 'function' && typeof rosterToUnits === 'function');
    /* MINI.on = false: draw plain model discs instead of the painted miniatures. Cosmetic only, and it avoids a renderer crash
       (modelsGroupSvg: 'poses' is null when only an attached Leader has a pose family, e.g. Infernus Squad + Adrax Agatone) that hangs deployment. */
    await page.evaluate(() => { if (typeof MINI !== 'undefined') MINI.on = false; });
    /* Build 2026.12.02-2112: fightStartAll (Black Templars Hammer Aflame / High Marshal) calls an undefined d3(), which ends
       the game whenever such a unit starts a Fight phase engaged. Supply the missing helper until the app defines it. */
    await page.evaluate(() => { if (typeof d3 === 'undefined') window.d3 = () => Math.ceil(d6() / 2); });
    /* no board drawing: the same seed gives the same game with or without it (checked on 3 seeds), about 15% faster */
    if (!o.render) await page.evaluate(() => { render = function () { }; });
    await page.evaluate(drv); await page.evaluate(gen);
    await page.evaluate(([l, d]) => IG.load(JSON.parse(l), JSON.parse(d)), [lib, dets]);
    pages.push(page);
  }
  return { browser, pages };
}
/* play one full-rules game between two saved-army objects; roleP = 'attacker' | 'defender' for army p.
   The defending side reacts (Stratagems in the opponent's turn) unless NO_DEFREACT is set; before 2026-12-03 it never did. */
function playGame(page, pb, ab, roleP, seed, maxMs) {
  return page.evaluate(([pb, ab, roleP, seed, maxMs, defReact]) => SP.play(pb, ab, roleP, { seed, maxMs, full: true, metrics: true, defReact, fd: { player: pb.detachment.dispositions[0], ai: ab.detachment.dispositions[0] } }), [pb, ab, roleP, seed, maxMs || 240000, !process.env.NO_DEFREACT]).catch(e => ({ err: String(e), winner: 'error' }));
}
module.exports = { openPages, playGame };
