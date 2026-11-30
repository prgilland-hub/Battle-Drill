const { chromium } = require('playwright');
const fs = require('fs');
const INIT = `(() => {
  const ost = window.setTimeout.bind(window); window.setTimeout = (f, ms, ...a) => ost(f, Math.min(ms || 0, 1), ...a);
  const pn = performance.now.bind(performance), t00 = pn(); performance.now = () => t00 + (pn() - t00) * 40; window.requestAnimationFrame = f => ost(() => f(performance.now()), 1);
  window.SP = {};
})()`;
const DRIVER = `
window.SP = (() => {
  const S = { flipped: false, err: null, steps: 0 };
  S.errs = []; window.addEventListener('unhandledrejection', e => S.errs.push('UR:' + String(e.reason && (e.reason.stack || e.reason)).slice(0, 400))); window.addEventListener('error', e => S.errs.push('ER:' + e.message + ' @' + e.lineno));
  try { soundOn = false; Mus.on = false; } catch (e) { }
  const swap = () => { const old = G.hot; G.hot = { names: ['A', 'B'], flip: S.flipped }; try { hotSwapState(); } finally { G.hot = old; delete G.hot; }
    S.flipped = !S.flipped; };   /* hotSwapState flips the 'AI home' / 'Your home' names itself since the PR #2 fix */
  window.render = () => {}; window.flash = () => {}; window.hotView = () => {};
  window.askPlayer = p => Promise.resolve(p.kind === 'yesno' ? 'no' : p.kind === 'choice' ? (p.options[0] && p.options[0].value) : (p.kind === 'overwatch' || p.kind === 'counter') ? 'skip' : null);
  window.rollOffShow = async () => {}; diceMode = 'off';
  const bt0 = window.beginTurn;
  window.beginTurn = function () { if (G.active === 'player') swap(); return bt0.apply(this, arguments); };
  const PEND = new Map(); let pid = 0; S.PEND = PEND;
  for (const k of Object.getOwnPropertyNames(window)) { let f; try { f = window[k]; } catch (e) { continue; } if (typeof f === 'function' && f.constructor && f.constructor.name === 'AsyncFunction' && !/^(SP)$/.test(k)) { const orig = f; const w = function () { const id = ++pid; PEND.set(id, [k, Date.now()]); let r; try { r = orig.apply(this, arguments); } catch (e) { PEND.delete(id); throw e; } return Promise.resolve(r).finally(() => PEND.delete(id)); }; try { window[k] = w; } catch (e) { } } }
  if (!S.noReact) { window.playerEndOfMovementReactions = async () => { swap(); try { await aiOverwatch(); } catch (e) { console.error('ow', e); } finally { swap(); } };
    window.smokeScreenAsk = async () => { swap(); try { aiSmokeScreen(); } catch (e) { console.error('sm', e); } finally { swap(); } };
    window.playerHeroic = async () => { swap(); try { await aiHeroic(); } catch (e) { console.error('he', e); } finally { swap(); } };
    { const rt0 = window.reactTargeted, fo0 = window.foPlayerOffer, ra0 = window.reactAfterAttack;
      window.reactTargeted = async function (att, t) { if (!S.defReact) return rt0.apply(this, arguments); swap(); try { await aiReactTargeted(att, t); } catch (e) { console.error('rt', e); } finally { swap(); } };
      window.foPlayerOffer = async function (att, t) { if (!S.defReact) return fo0.apply(this, arguments); swap(); try { foAiUse(att, t); } catch (e) { console.error('fo', e); } finally { swap(); } };
      window.reactAfterAttack = async function (att, t, b, ph) { if (!S.defReact) return ra0.apply(this, arguments); swap(); try { await cpReactAfterShot(att, t, ph); } catch (e) { console.error('ra', e); } finally { swap(); } }; } }
  let hf = false;
  const humanFight = async () => { if (hf) return; hf = true; try { const F = G.fight; swap(); G.fight.awaiting = false; const pool = fightPool('ai'); const pk = pool.length ? aiPickFight(pool) : null; if (pk && pk.u) { try { await resolveFight(pk.u, pk.t); } catch (e) { console.error('hf', e); pk.u.fought = true; } } G.fight.turn = 'player'; swap(); advanceFight(); } finally { hf = false; } };
  const plagueFix = () => { const pl = inArmy('player'); };
  S.play = async (pid, aid, roleP, maxMs) => {
    S.flipped = false; S.err = null;
    if (S.seed != null) { const mb = (x => () => { x |= 0; x = x + 0x6D2B79F5 | 0; let t = Math.imul(x ^ x >>> 15, 1 | x); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }); GR = mb(S.seed); Math.random = mb(S.seed ^ 0x5bd1e995); }
    const pb = CP_BUILDS.find(b => b.id === pid), ab = CP_BUILDS.find(b => b.id === aid);
    NEXT_B = { p: pb, a: ab }; NEXT_CP = {}; NEXT_FD = null; try { newGame(); } finally { NEXT_B = null; NEXT_CP = null; }
    if (S.post) S.post();
    if (S.oldSide) G.units.forEach(u => { if ((S.oldSide === 'p' && u.side === 'player') || (S.oldSide === 'a' && u.side === 'ai')) u.ai2 = false; });
    G.units.filter(u => u.side === 'player').forEach(u => { if (u.role !== 'assault' && u.role !== 'hold') u.role = inferRole(u); });
    nextStep(); chooseRole(roleP); nextStep();
    if (G.step !== 'formations') throw new Error('step ' + G.step);
    /* formations: the player side gets the same treatment the AI side does */
    if (dgFaction('player')) { const pl = G.units.filter(u => u.side === 'ai'), ranged = pl.filter(u => u.role === 'hold').length; G.plague.player = ranged > pl.length / 2 ? 'skullsquirm' : 'rattlejoint'; G.plagueChosen = true; }
    const side2 = () => { aiLoadTransports(); const r = inArmy('ai').filter(u => dstrike(u) && !forcedReserve(u)).filter((u, i, arr) => arr.slice(0, i + 1).reduce((a, x) => a + unitPts(x), 0) + inArmy('ai').filter(x => forcedReserve(x)).reduce((a, x) => a + unitPts(x), 0) <= reservePtsCap('ai')).slice(0, G.cpMode ? Math.max(0, maxReserves('ai') - inArmy('ai').filter(x => x.reserve).length) : 99); r.forEach(u => u.reserve = true); };
    swap(); side2(); swap();
    await confirmFormations();       /* does the AI side, then moves on to deployment */
    let guard = 0;
    while (G.step === 'deploy' && guard++ < 80) {
      if (G.deployTurn === 'player' && toDeploy('player').length) { swap(); const u = toDeploy('ai')[0]; aiPlace(u); swap(); G.deployTurn = 'ai'; await continueDeploy(); }
      else if (!toDeploy('player').length && !toDeploy('ai').length) break; else await new Promise(r => setTimeout(r, 5));
    }
    if (G.step === 'deploy') { await continueDeploy(); }
    if (G.step !== 'first') throw new Error('after deploy: ' + G.step);
    await rollFirstTurn(); if (G.first !== 'ai') chooseFirst('player');
    nextStep();                       /* scouts */
    await new Promise(r => setTimeout(r, 20));
    if (G.step === 'scouts' && G.scoutPhase) { swap(); for (const u of scoutUnits('ai')) { const o = OBJ.filter(o => controller(o) !== 'ai').sort((a, b) => Math.hypot(u.x - a.x, u.y - a.y) - Math.hypot(u.x - b.x, u.y - b.y))[0] || OBJ[0]; moveToward(u, o.x, o.y, u.scouts, (o.R || OBJ_R) + u.r - 1, false, (x, y) => !nearEnemy(u, x, y, 8), { free: true }); u.scouted = true; } swap(); G.scoutPhase = false; if (G.scoutDone) G.scoutDone(); }
    await new Promise(r => setTimeout(r, 20));
    if (G.first === 'player') swap();
    nextStep();                       /* battle begins; beginTurn is wrapped so the active side is always "ai" */
    const t0 = Date.now();
    MODELS.manualClose = false; let sig = '', sigT = Date.now(), stall = null;
    const tp0 = () => S.flipped ? 'ai' : 'player', ta0 = () => S.flipped ? 'player' : 'ai';
    const SNAPS = []; let lastPh = ''; S.snaps = SNAPS;
    while (G.stage !== 'over' && Date.now() - t0 < maxMs) { if (S.collect) { const key = G.turnNo + '|' + G.phase; if (key !== lastPh && G.stage === 'battle') { lastPh = key; try { SNAPS.push({ turn: G.turnNo, round: G.round, phase: G.phase, active: G.active, fp: evalFeat(tp0()), fa: evalFeat(ta0()) }); } catch (e) { } } } const sg = G.turnNo + '|' + G.phase + '|' + G.log.length; if (sg !== sig) { sig = sg; sigT = Date.now(); } else if (Date.now() - sigT > 4000) { stall = { pend: [...PEND.values()].sort((a, b) => a[1] - b[1]).map(x => x[0] + ':' + (Date.now() - x[1])).slice(0, 8), prompt: G.prompt && { kind: G.prompt.kind, text: String(G.prompt.text).slice(0, 120) }, busy: G.busy, tray: G.trayOpen, mm: !!G.mm, mode: G.mode && G.mode.type, fight: G.fight && { turn: G.fight.turn, aw: G.fight.awaiting, done: G.fight.done, fin: G.fight.finishing }, log: G.log.slice(0, 3).map(x => x.html.replace(/<[^>]+>/g, '').slice(0, 130)) }; break; } if (G.fight && G.fight.awaiting && G.fight.turn === 'player' && G.phase === 'fight') await humanFight(); await new Promise(r => setTimeout(r, 10)); }
    const tp = S.flipped ? 'ai' : 'player', ta = S.flipped ? 'player' : 'ai';
    return { errs: S.errs.slice(0, 4), stall, over: G.stage === 'over', round: G.round, vpP: vpTotal(tp), vpA: vpTotal(ta), alP: inArmy(tp).length, alA: inArmy(ta).length, mP: inArmy(tp).reduce((a, u) => a + (u.models || 0), 0), mA: inArmy(ta).reduce((a, u) => a + (u.models || 0), 0), res: String(G.result || '').replace(/<[^>]+>/g, '').slice(0, 200), snaps: S.collect ? SNAPS : undefined, turns: G.turnNo, stage: G.stage, phase: G.phase, active: G.active };
  };
  return S;
})();`;
module.exports = { INIT, DRIVER };
if (require.main === module) (async () => {
  const [pid, aid, role] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1000, height: 700 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 200)));
  await p.addInitScript(INIT);
  await p.goto('file://' + (process.env.APP || require('path').resolve(__dirname, '../../app.html'))); await p.waitForTimeout(1500);
  await p.evaluate(DRIVER);
  const r = await p.evaluate(async ([a, c, d]) => { try { return await SP.play(a, c, d, 120000); } catch (e) { return { err: String(e.stack || e).slice(0, 600) }; } }, [pid, aid, role || 'attacker']);
  console.log(JSON.stringify(r)); console.log('errs', errs.slice(0, 5)); await b.close();
})();
