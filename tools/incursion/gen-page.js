/* Battle Drill: random legal Incursion army generator. Injected into the app page after the datasheet library (LIB) and
   detachments (DETS) are loaded. Drives the army builder's own state (B) and helpers (capFor, canAttach, enhEligible,
   rosterToUnits, armyLegality), so an army it makes is one the builder would also let you save.
   Genome: { f, ch, dets: [detId], fd, ros: [{ id, m, lead }], wl, enh: { name: rosterIndex } }
     ros[i].lead = index of the bodyguard unit this character is attached to (or null); wl = roster index of the Warlord.
   IG.random(seed, opts) -> genome, IG.mutate(genome, seed) -> genome, IG.build(genome) -> { b, issues, pts } */
(function () {
  const IG = window.IG = {};
  const LIMIT = 1000;
  const dOk = w => { try { return !!(parseDice(w.A == null ? '1' : w.A) && parseDice(w.D == null ? '1' : w.D)); } catch (e) { return false; } };
  const mk = s => { s >>>= 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  let R = Math.random;
  const pk = a => a[Math.floor(R() * a.length)];
  /* synergy bias (opts.want = { datasheet name: weight }, default weight 1): weighted pick of datasheets; pkOut picks what to drop (low weight first) */
  let WANT = null, ENHP = null;
  const wOf = u => WANT && u && WANT[u.name] != null ? +WANT[u.name] : 1;
  const pkW = (a, f) => { const t = a.reduce((x, v) => x + f(v), 0); if (t <= 0) return pk(a); let r = R() * t; for (const v of a) { r -= f(v); if (r <= 0) return v; } return a[a.length - 1]; };
  const pkU = a => WANT ? pkW(a, wOf) : pk(a);
  const pkOut = es => WANT ? pkW(es, e => 1 / Math.max(.05, wOf(libOf(e)))) : pk(es);
  const clone = x => JSON.parse(JSON.stringify(x));
  const libById = new Map();
  IG.load = function (lib, dets) {
    /* weapons whose Attacks or Damage the engine can't parse (Spore Mines' placeholder '-' profile) crash the AI's damage estimate,
       even when the unit is only created during the game (Biovores' spore mines), so drop those placeholder profiles */
    IG.dropped = [];
    for (const u of lib) for (const k of ['ranged', 'melee']) if (Array.isArray(u[k])) { const keep = u[k].filter(w => dOk(w)); if (keep.length < u[k].length) IG.dropped.push(u.faction + ': ' + u.name); u[k] = keep; }
    LIB = lib; DETS = dets; libById.clear(); for (const u of LIB) libById.set(u.id, u); IG._pool = new Map(); return { lib: LIB.length, dets: DETS.length }; };
  const lu = id => libById.get(id);
  /* datasheets whose weapon profiles the engine can't read (an Attacks or Damage value parseDice rejects) crash a game, so they are left out */
  const wpnOk = u => [...(u.ranged || []), ...(u.melee || []), ...(u.wgOpts || []).flatMap(r => r.choices.flatMap(c => (c.add || []).map(a => a.w)))].every(dOk);
  const okUnit = u => u && !u.legends && +u.pts > 0 && u.role !== 'Fortification' && !(u.kw || []).includes('titanic') && +u.pts <= LIMIT - 40 && wpnOk(u);
  IG.badWeapons = () => LIB.filter(u => !u.legends && +u.pts > 0 && !wpnOk(u)).map(u => u.faction + ': ' + u.name);

  /* set the builder state for faction + chapter */
  function setFac(f, ch) { B.faction = f; B.chapter = ch || ''; B.limit = LIMIT; B.legends = false; B.roster = []; B.dets = []; B.enh = {}; B.warlord = null; B.seq = 1; }
  function pool(f, ch) {
    const k = f + '|' + (ch || ''); if (IG._pool.has(k)) return IG._pool.get(k);
    setFac(f, ch);
    const units = LIB.filter(u => u.faction === f && okUnit(u) && chapterOk(u));
    const dets = detsFor(f).filter(d => (+d.dp || 0) <= 3);
    const p = { units, chars: units.filter(u => isChar(u)), troops: units.filter(u => !isChar(u)), dets };
    IG._pool.set(k, p); return p;
  }
  IG.factions = function () {
    const fs = [...new Set(LIB.map(u => u.faction))].sort();
    return fs.filter(f => { const p = pool(f, ''); return p.dets.length && p.chars.length && p.troops.length >= 2; });
  };
  /* every (faction, detachment) pair the generator can use, for stratified sampling (league --by detachment) */
  IG.allDets = function () { const out = []; for (const f of IG.factions()) for (const d of pool(f, '').dets) out.push({ f, id: d.id, name: d.name, dp: +d.dp || 0 }); return out; };
  const chaptersFor = f => f === 'Space Marines' ? ['', ...SM_CHAPS.map(c => c[0]).filter(c => !['Black Templars', 'Salamanders'].includes(c))] : [''];
  /* a legal detachment set for Incursion: one detachment of up to 3 DP (a 3 DP one only alone), or two whose DP add up to 2 or less */
  function randomDets(p) {
    const ds = p.dets; if (!ds.length) return [];
    const one = pk(ds);
    if ((+one.dp || 0) <= 1 && R() < .35) { const two = ds.filter(d => d !== one && (+d.dp || 0) + (+one.dp || 0) <= 2 && !(d.unique && d.unique === one.unique)); if (two.length) return [one.id, pk(two).id]; }
    return [one.id];
  }
  /* write a genome into the builder state B */
  function apply(g) {
    setFac(g.f, g.ch); B.dets = g.dets.slice(); syncDet();
    B.roster = g.ros.map((r, i) => ({ key: i + 1, id: r.id, models: r.m, pts: r.m === (lu(r.id) || {}).models ? +(lu(r.id) || {}).pts : estPts(lu(r.id), r.m), leadTo: null, wpn: r.w && Object.keys(r.w).length && lu(r.id) ? clampW(lu(r.id), { opt: Object.assign({}, r.w) }, r.m) : null }));
    B.seq = B.roster.length + 1;
    g.ros.forEach((r, i) => { if (r.lead != null && B.roster[r.lead]) { const l = B.roster[i], o = B.roster[r.lead]; if (canAttach(l, o)) l.leadTo = o.key; } });
    B.warlord = g.wl != null && B.roster[g.wl] ? B.roster[g.wl].key : null;
    B.enh = {}; for (const [n, i] of Object.entries(g.enh || {})) if (B.roster[i]) B.enh[n] = B.roster[i].key;
  }
  /* read the (possibly repaired) builder state back into a genome */
  function read(g) {
    const idx = new Map(B.roster.map((e, i) => [e.key, i]));
    return { f: g.f, ch: g.ch, dets: B.dets.slice(), fd: g.fd, ros: B.roster.map(e => ({ id: e.id, m: e.models, lead: e.leadTo ? idx.get(e.leadTo) : null, w: e.wpn && e.wpn.opt ? Object.assign({}, e.wpn.opt) : undefined })), wl: B.warlord ? idx.get(B.warlord) : null, enh: Object.fromEntries(Object.entries(B.enh).map(([n, k]) => [n, idx.get(k)])) };
  }
  const roomFor = (u, size, det) => B.roster.filter(e => e.id === u.id).length < capFor(u, size, det);
  const ptsOf = (u, m) => m === u.models ? +u.pts : estPts(u, m);
  /* random wargear: each option rule of the datasheet is left at the default loadout half the time, otherwise a random choice (or count) */
  /* How many of the weapons a "swap N of them" rule takes the unit actually has. Builds before PR #10 capped these rules by
     model count only ("any number of Gun Servitors can replace their heavy bolter" allowed 6 plasma cannons on Inquisitorial
     Agents, which have 1 heavy bolter). optMax(r, models, u) now caps them; this stays as a guard shared across a rule group. */
  function takeCap(u, r, models) {
    if (!(r.take || []).length) return Infinity;
    const ws = [...(u.ranged || []), ...(u.melee || [])];
    return Math.min(...r.take.map(t => { const w = ws.find(x => optHas(x, t)); return w ? (w.count != null ? +w.count : models) : models; }));
  }
  function clampW(u, W, models) {   /* trim perN choices to takeCap, rule groups sharing one pool; returns null when nothing is left */
    if (!W || !W.opt) return W || null;
    const rules = u.wgOpts || [], sel = Object.assign({}, W.opt), used = {};
    for (const r of rules) { if (!r.perN || sel[r.id] == null) continue; const key = r.grp || r.id, cap = takeCap(u, r, models), n = Math.max(0, Math.min(Math.floor(+sel[r.id]) || 0, cap - (used[key] || 0))); used[key] = (used[key] || 0) + n; if (n) sel[r.id] = n; else delete sel[r.id]; }
    return Object.keys(sel).length ? { opt: sel } : null;
  }
  IG.clampW = (id, w, models) => { const c = clampW(lu(id), w ? { opt: w } : null, models); return c ? c.opt : undefined; };
  function randW(u, models) {
    const rules = u.wgOpts || [], sel = {};
    for (const r of rules) { if (R() < .5 || !optGate(r, models)) continue; if (r.perN) { const n = Math.floor(R() * (Math.min(optMax(r, models, u), takeCap(u, r, models)) + 1)); if (n) sel[r.id] = n; } else sel[r.id] = Math.floor(R() * r.choices.length); }
    return clampW(u, Object.keys(sel).length ? { opt: sel } : null, models);
  }
  /* readable wargear choices actually in effect, e.g. "Plague Marines: 2x 1 plague spewer" */
  function wgLabels(u, e) {
    const rules = u.wgOpts || [], sel = (e.wpn && e.wpn.opt) || {}, out = [];
    for (const r of rules) { const v = sel[r.id]; if (v === undefined || v === '' || v === null || !optGate(r, e.models) || !optRuleOk(rules, sel, r)) continue; if (r.perN) { const n = Math.min(optMax(r, e.models, u), Math.floor(+v) || 0); if (n > 0) out.push(`${u.name}: ${n > 1 ? n + 'x ' : ''}${r.choices[0].name}`); } else { const c = r.choices[+v]; if (c) out.push(`${u.name}: ${c.name}`); } }
    return out;
  }
  IG.wgLabels = (u, e) => wgLabels(u, e);
  function addUnit(u, m) { const e = { key: B.seq++, id: u.id, models: m, pts: ptsOf(u, m), leadTo: null, wpn: randW(u, m) }; B.roster.push(e); return e; }
  const unitsCount = () => B.roster.filter(e => !e.leadTo).length;
  /* the legality fixes a mutation may need: points, datasheet caps, warlord, leaders, enhancements, at most 12 units */
  function repair(g) {
    apply(g);
    const size = curSize(), det = curDet();
    /* datasheet caps */
    for (const e of B.roster.slice()) { const u = libOf(e); if (!u || !okUnit(u) || !chapterOk(u)) { removeFromRosterQuiet(e.key); continue; } if (B.roster.filter(x => x.id === e.id).indexOf(e) >= capFor(u, size, det)) removeFromRosterQuiet(e.key); }
    /* enhancements: on characters (not Epic Heroes), eligible, one per model, at most size.enh */
    const d = curDet(), seen = new Set();
    for (const [n, k] of Object.entries(B.enh)) {
      const e = B.roster.find(x => x.key === k), x = d && d.enh.find(z => z.name === n), u = e && libOf(e);
      /* Upgrades ("PLAGUE MARINES unit only", e.g. Flyblown Host) go on any eligible unit, as the builder allows; other enhancements on characters */
      if (!e || !x || !u || (!isChar(u) && !enhIsUpgrade(x)) || u.role === 'Epic Hero' || !enhEligible(x.text, u) || seen.has(k) || seen.size >= size.enh) { delete B.enh[n]; continue; }
      seen.add(k);
    }
    /* points: drop random non-warlord units until it fits */
    let guard = 0;
    while ((rosterPts() > LIMIT || unitsCount() > 12) && guard++ < 50) {
      const c = B.roster.filter(e => e.key !== B.warlord); if (!c.length) break;
      removeFromRosterQuiet(pk(c).key);
    }
    if (!B.warlord || !B.roster.some(e => e.key === B.warlord && isChar(libOf(e)))) { const c = B.roster.filter(e => isChar(libOf(e))); B.warlord = c.length ? pk(c).key : null; }
    return read(g);
  }
  function removeFromRosterQuiet(k) {
    B.roster = B.roster.filter(e => e.key !== k); B.roster.forEach(e => { if (e.leadTo === k) e.leadTo = null; });
    if (B.warlord === k) B.warlord = null; for (const n in B.enh) if (B.enh[n] === k) delete B.enh[n];
  }
  /* fill spare points with random units, then attach leaders and hand out enhancements */
  function fill(p, opts) {
    const size = curSize();
    for (let tries = 0; tries < 200; tries++) {
      const left = LIMIT - rosterPts(); if (left < 40 || unitsCount() >= 12) break;
      const det = curDet(), wantChar = B.roster.filter(e => isChar(libOf(e))).length < (opts.chars || 2) && R() < .35;
      const cands = (wantChar ? p.chars : p.troops).filter(u => roomFor(u, size, det) && +u.pts <= left);
      if (!cands.length) { if (wantChar) continue; break; }
      const u = pkU(cands), mx = maxModelsOf(u), m = (u.models > 1 && mx > u.models && R() < .4 && ptsOf(u, mx) <= left) ? mx : u.models;
      addUnit(u, m);
    }
  }
  function leaders() {
    for (const l of B.roster) { const u = libOf(l); if (!isChar(u) || l.leadTo) continue; if (R() < .15) continue; const bg = B.roster.filter(o => canAttach(l, o)); if (bg.length) l.leadTo = pk(bg).key; }
  }
  function enhance() {
    const size = curSize(), d = curDet(); if (!d || !d.enh || !d.enh.length) return;
    const n = Object.keys(B.enh).length; let room = size.enh - n;
    /* characters take enhancements; any unit (character or not) may take an Upgrade it is eligible for */
    const holders = B.roster.filter(e => { const u = libOf(e); return u.role !== 'Epic Hero' && !Object.values(B.enh).includes(e.key) && (isChar(u) || d.enh.some(x => enhIsUpgrade(x) && enhEligible(x.text, u))); });
    for (const e of holders.sort(() => R() - .5)) {
      if (room <= 0) break; if (R() < .25) continue;
      const ok = d.enh.filter(x => !(x.name in B.enh) && (isChar(libOf(e)) || enhIsUpgrade(x)) && enhEligible(x.text, libOf(e)) && rosterPts() + (+x.pts || 0) <= LIMIT);
      if (!ok.length) continue; const pref = ok.filter(x => (ENHP || []).includes(x.name)); B.enh[(pref.length && R() < .8 ? pk(pref) : pk(ok)).name] = e.key; room--;
    }
  }
  const fdOpts = g => { setFac(g.f, g.ch); B.dets = g.dets.slice(); syncDet(); const d = curDet(); const ds = String((d && (d.dispositions && d.dispositions.join(',') || d.disposition)) || '').toLowerCase().split(/\s*,\s*/).filter(x => FD_ORDER.includes(x)); return ds.length ? ds : ['take and hold']; };
  IG.random = function (seed, opts) {
    R = mk(seed); opts = opts || {};
    const fs = opts.factions || IG.factions(), f = opts.faction || pk(fs), ch = opts.chapter != null ? opts.chapter : opts.dets ? '' : pk(chaptersFor(f)), p = pool(f, ch);
    setFac(f, ch); B.dets = opts.dets || randomDets(p); syncDet();
    WANT = opts.want || null; ENHP = opts.enh || null;
    if (opts.seedUnits && opts.seedUnits.length) {   /* synergy seed: [{ n: datasheet, max: bool, lead: index of the seed unit it leads, enh: name, wl: bool }] */
      const keys = [];
      for (const su of opts.seedUnits) { const u = p.units.find(x => x.name === su.n); if (!u) { keys.push(null); continue; } const m = su.max ? maxModelsOf(u) : u.models; if (rosterPts() + ptsOf(u, m) > LIMIT) { keys.push(null); continue; } keys.push(addUnit(u, m).key); }
      opts.seedUnits.forEach((su, i) => { const k = keys[i]; if (!k) return; const e = B.roster.find(x => x.key === k);
        if (su.lead != null && keys[su.lead]) { const o = B.roster.find(x => x.key === keys[su.lead]); if (canAttach(e, o)) e.leadTo = o.key; }
        if (su.enh) { const d = curDet(), x = d && d.enh.find(z => z.name === su.enh); if (x && enhEligible(x.text, libOf(e)) && (isChar(libOf(e)) || enhIsUpgrade(x))) B.enh[su.enh] = e.key; }
        if (su.wl) B.warlord = e.key; });
      if (!B.warlord) { const c = B.roster.find(e => isChar(libOf(e))); if (c) B.warlord = c.key; }
      if (!B.warlord) { const c = pk(p.chars.filter(u => +u.pts <= 150)); B.warlord = addUnit(c, c.models).key; }
    } else { const c = pk(p.chars.filter(u => +u.pts <= 300) .length ? p.chars.filter(u => +u.pts <= 300) : p.chars); B.warlord = addUnit(c, c.models).key; }
    fill(p, opts); leaders(); enhance(); WANT = null; ENHP = null;
    let g = read({ f, ch, fd: null });
    g.fd = pk(fdOpts(g));
    g = repair(g); g.seed = seed;
    return g;
  };
  /* one random change: swap / add / drop a unit, change a unit's size, re-attach a leader, re-roll enhancements, change detachment or disposition */
  IG.mutate = function (g0, seed, mo) {   /* mo: { want, enh, fixDet } bias the change toward synergy units / enhancements and keep the detachment */
    mo = mo || {}; R = mk(seed); const p = pool(g0.f, g0.ch); apply(g0); WANT = mo.want || null; ENHP = mo.enh || null;
    const size = curSize(), kind = pk(['swap', 'swap', 'swap', 'add', 'drop', 'size', 'lead', 'enh', mo.fixDet ? 'wargear' : 'det', 'fd', 'warlord', 'wargear', 'wargear']);
    const nonWl = B.roster.filter(e => e.key !== B.warlord);
    if (kind === 'swap' && nonWl.length) { const e = pkOut(nonWl), u = libOf(e), same = (isChar(u) ? p.chars : p.troops).filter(x => x.id !== e.id); if (same.length) { const nu = pkU(same); e.id = nu.id; e.models = nu.models; e.pts = +nu.pts; e.wpn = randW(nu, nu.models); e.leadTo = null; B.roster.forEach(x => { if (x.leadTo === e.key) x.leadTo = null; }); for (const n in B.enh) if (B.enh[n] === e.key) delete B.enh[n]; } }
    else if (kind === 'drop' && nonWl.length > 1) removeFromRosterQuiet(pkOut(nonWl).key);
    else if (kind === 'size') { const c = B.roster.filter(e => { const u = libOf(e); return u.models > 1 && maxModelsOf(u) > u.models; }); if (c.length) { const e = pk(c), u = libOf(e); e.models = e.models === u.models ? maxModelsOf(u) : u.models; e.pts = ptsOf(u, e.models); e.wpn = randW(u, e.models); } }
    else if (kind === 'lead') { const c = B.roster.filter(e => isChar(libOf(e)) && leadsOf(libOf(e)).length); if (c.length) { const l = pk(c); l.leadTo = null; const bg = B.roster.filter(o => canAttach(l, o)); l.leadTo = R() < .2 || !bg.length ? null : pk(bg).key; } }
    else if (kind === 'enh') { B.enh = {}; enhance(); }
    else if (kind === 'wargear') { const c = B.roster.filter(e => (libOf(e).wgOpts || []).length); if (c.length) { const e = pk(c); e.wpn = randW(libOf(e), e.models); } }
    else if (kind === 'det') { B.dets = randomDets(p); syncDet(); B.enh = {}; enhance(); }
    else if (kind === 'warlord') { const c = B.roster.filter(e => isChar(libOf(e))); if (c.length) B.warlord = pk(c).key; }
    let g = read(g0);
    if (kind === 'det' || kind === 'fd' || !fdOpts(g).includes(g.fd)) g.fd = pk(fdOpts(g));
    g = repair(g); apply(g);
    fill(p, {}); if (kind !== 'lead') for (const l of B.roster) if (isChar(libOf(l)) && !l.leadTo && R() < .5) { const bg = B.roster.filter(o => canAttach(l, o)); if (bg.length) l.leadTo = pk(bg).key; }
    if (kind !== 'enh') enhance();
    g = repair(read(g)); g.seed = seed; g.parent = g0.name || null; WANT = null; ENHP = null;
    return g;
  };
  /* genome -> saved-army object, the same shape saveRoster() writes, plus its legality check */
  IG.build = function (g, name) {
    apply(g);
    const units = rosterToUnits(), d = curDet();
    const bodies = B.roster.filter(e => !e.leadTo);
    units.forEach((u, i) => { const e = bodies[i]; if (!e) return; const Ls = B.roster.filter(x => x.leadTo === e.key), enhOf = k => Object.entries(B.enh).filter(([, kk]) => kk === k).map(([n]) => n);
      u.ig = { ds: libOf(e).name, lead: Ls.map(x => libOf(x).name), enh: [...enhOf(e.key), ...Ls.flatMap(x => enhOf(x.key))], wg: [...wgLabels(libOf(e), e), ...Ls.flatMap(x => wgLabels(libOf(x), x))], models: e.models, warlord: B.warlord === e.key || Ls.some(x => x.key === B.warlord) }; });
    const b = { id: 'ig-' + (name || 'x'), faction: g.f, chapter: g.ch || undefined, name: name || 'Incursion army', rules: [], units, points: rosterPts(), limit: LIMIT, updated: 0,
      detachment: d ? snapDet(d) : null, detachments: curDets().length > 1 ? curDets().map(snapDet) : undefined };
    if (b.detachment && g.fd) b.detachment.dispositions = [g.fd];
    const l = armyLegality(b), issues = l.issues.slice();
    if (!B.warlord) issues.push('No Warlord.');
    if (!units.length) issues.push('No units.');
    return { b, issues, pts: b.points };
  };
  /* a short readable list for reports */
  IG.describe = function (g) {
    apply(g); const d = curDet();
    const lines = B.roster.filter(e => !e.leadTo).map(e => { const u = libOf(e), ls = B.roster.filter(x => x.leadTo === e.key).map(x => libOf(x).name + (Object.entries(B.enh).filter(([, k]) => k === x.key).map(([n]) => ` [${n}]`).join(''))); const wg = [...wgLabels(u, e), ...B.roster.filter(x => x.leadTo === e.key).flatMap(x => wgLabels(libOf(x), x))].map(x => x.replace(/^[^:]+:\s*/, '')); return `${e.models > 1 ? e.models + ' ' : ''}${u.name}${wg.length ? ' {' + wg.join(', ') + '}' : ''}${Object.entries(B.enh).filter(([, k]) => k === e.key).map(([n]) => ` [${n}]`).join('')}${ls.length ? ' + ' + ls.join(' + ') : ''}${B.warlord === e.key || B.roster.some(x => x.leadTo === e.key && x.key === B.warlord) ? ' (Warlord)' : ''}`; });
    return { faction: g.f + (g.ch ? ' (' + g.ch + ')' : ''), detachment: d ? (d.names || [d.name]).join(' + ') : '-', disposition: g.fd, pts: rosterPts(), units: lines };
  };
})();
