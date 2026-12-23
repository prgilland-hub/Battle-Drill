/* ===== BDHIST: the Points history tab. Data: window.BD_POINTS (tools/gw/points-history.json, layout described in tools/gw/history.py) ===== */
const BDHIST = (function () {
  const H = window.BD_POINTS, V = H.versions, NOW = V.length - 1, KEY = 'bd.hist';
  const CHAPTERS = ['black-templars', 'blood-angels', 'dark-angels', 'deathwatch', 'space-wolves'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const day = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const month = d => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
  const when = i => V[i].m ? month(V[i].d) : day(V[i].d);
  const vName = i => `${V[i].e}th ed. v${V[i].v}`, many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  let st = { fac: 'death-guard', from: 0, sort: 'up', gone: false }, open = null;
  try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage may be unavailable */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage may be unavailable */ } };

  /* a stored row is [version, points, version, points, ...]; 0 = not on the list */
  const at = (row, i) => { let p = 0; for (let k = 0; k < row.length && row[k] <= i; k += 2) p = row[k + 1]; return p; };
  const later = s => s.includes('+'), sizeNum = s => parseInt(s, 10);
  const sizes = u => Object.keys(u.s).filter(s => !later(s)).sort((a, b) => sizeNum(a) - sizeNum(b) || (a < b ? -1 : 1));
  function sizeName(u, s) {
    const nth = s.split('+')[1], n = sizeNum(s), t = (u.l && u.l[s]) || `${n} model${n === 1 ? '' : 's'}`;
    return nth ? `${t}, from the ${nth}${nth === '2' ? 'nd' : nth === '3' ? 'rd' : 'th'} unit` : t;
  }
  /* the size a unit is followed by: still sold (if any is), longest on the list, then smallest */
  function mainSize(u) {
    const on = s => V.reduce((n, v, i) => n + (at(u.s[s], i) ? 1 : 0), 0), all = sizes(u), cur = all.filter(s => at(u.s[s], NOW));
    return (cur.length ? cur : all).reduce((a, b) => on(b) > on(a) ? b : a);
  }
  function rowsOf(F, from) {
    return Object.entries(F.u).map(([k, u]) => {
      const s = mainSize(u), r = u.s[s]; let a = from; while (a <= NOW && !at(r, a)) a++;
      let z = NOW; while (z > from && !at(r, z)) z--;
      const p0 = a <= NOW ? at(r, a) : 0, p1 = at(r, z);
      return { k, u, s, r, a, z, p0, p1, on: !!at(r, NOW), d: p1 - p0, pc: p0 ? (p1 - p0) / p0 * 100 : 0 };
    }).filter(x => x.p0);
  }
  /* average unit price, chained version to version over the units on both lists, so new and dropped units do not move it */
  function trend(F, from) {
    const us = Object.values(F.u).map(u => ({ u, s: mainSize(u) })), out = Array(V.length).fill(0); let x = 0;
    for (let i = from; i <= NOW; i++) {
      let n = 0, sum = 0, any = 0;
      for (const { u, s } of us) { const q = at(u.s[s], i); if (q) any++; const p = i > from ? at(u.s[s], i - 1) : 0; if (p && q) { n++; sum += q / p; } }
      if (any) { x = !x ? 100 : n ? x * sum / n : x; out[i] = x; }
    }
    return out;
  }

  /* ---- charts: a price holds until the next version, so lines are stepped ---- */
  const T = V.map(v => Date.parse(v.d));
  function geo(vals, from, w, h, pad, span) {
    const on = vals.filter((v, i) => v && i >= from), mid = on.reduce((a, b) => a + b, 0) / on.length;
    let lo = Math.min(...on), hi = Math.max(...on); const need = mid * span; if (hi - lo < need) { const c = (hi + lo) / 2; lo = c - need / 2; hi = c + need / 2; }
    const t0 = T[from], t1 = Math.max(T[NOW] + (T[NOW] - t0) * .04, t0 + 1);
    return { lo, hi, end: t1, x: t => pad.l + (t - t0) / (t1 - t0) * (w - pad.l - pad.r), y: v => pad.t + (hi - v) / (hi - lo) * (h - pad.t - pad.b) };
  }
  /* solid path, and a dashed one across the stretch GW's lists do not cover */
  function paths(vals, from, g) {
    let d = '', dash = '', pen = false;
    for (let i = from; i <= NOW; i++) {
      const v = vals[i]; if (!v) { pen = false; continue; }
      const x = g.x(T[i]).toFixed(1), y = g.y(v).toFixed(1), x2 = g.x(i < NOW ? T[i + 1] : g.end).toFixed(1), hole = i < NOW && V[i + 1].gap;
      if (!pen) d += `M${x} ${y}`; else d += `V${y}`;
      pen = true;
      if (hole) { dash += `M${x} ${y}H${x2}`; if (vals[i + 1]) dash += `V${g.y(vals[i + 1]).toFixed(1)}`; pen = false; } else d += `H${x2}`;
    }
    return `<path class="ln" d="${d}"/>${dash ? `<path class="ln dash" d="${dash}"/>` : ''}`;
  }
  const spark = x => {
    const vals = V.map((v, i) => i < st.from ? 0 : at(x.r, i)), w = 150, h = 34;
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">${paths(vals, st.from, geo(vals, st.from, w, h, { l: 2, r: 2, t: 5, b: 5 }, .25))}</svg>`;
  };
  function chart(el, vals, o) {
    const from = st.from, w = Math.max(280, el.clientWidth || 600), h = o.h || 210, pad = { l: 42, r: 12, t: 20, b: 26 }, g = geo(vals, from, w, h, pad, o.span || .25);
    const raw = (g.hi - g.lo) / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map(k => k * mag).find(k => k >= raw) || raw;
    let s = ''; for (let v = Math.ceil(g.lo / step) * step; v <= g.hi + 1e-9; v += step) s += `<line class="gr" x1="${pad.l}" x2="${w - pad.r}" y1="${g.y(v)}" y2="${g.y(v)}"/><text x="${pad.l - 6}" y="${g.y(v) + 4}" text-anchor="end">${Math.round(v * 10) / 10}</text>`;
    let last = -99; for (let i = from; i <= NOW; i++) { const x = g.x(T[i]); if (x - last < 74 || x > w - 60) continue; last = x; s += `<text x="${x}" y="${h - 8}">${esc(month(V[i].d))}</text>`; }
    const ed = V.findIndex((v, i) => i > from && v.e !== V[i - 1].e);
    if (ed > 0) s += `<line class="ed" x1="${g.x(T[ed])}" x2="${g.x(T[ed])}" y1="${pad.t - 6}" y2="${h - pad.b}"/><text x="${g.x(T[ed]) - 5}" y="${pad.t - 8}" text-anchor="end">${V[ed].e}th edition</text>`;
    s += paths(vals, from, g);
    for (let i = from; i <= NOW; i++) if (vals[i] && (i === from || vals[i] !== vals[i - 1])) s += `<circle class="dot" cx="${g.x(T[i])}" cy="${g.y(vals[i])}" r="4"/>`;
    el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" tabindex="0" aria-label="${esc(o.label)}">${s}<line class="cur" y1="${pad.t}" y2="${h - pad.b}" visibility="hidden"/></svg><div class="tipbox" role="status" hidden></div>`;
    const svg = el.firstChild, cur = svg.querySelector('.cur'), tip = el.lastChild; let sel = NOW;
    const show = i => {
      sel = i; const x = g.x(T[i]); cur.setAttribute('x1', x); cur.setAttribute('x2', x); cur.setAttribute('visibility', 'visible');
      tip.innerHTML = `<b>${esc(vals[i] ? o.fmt(vals[i]) : 'Not on the list')}</b><span>${esc(vName(i))}, ${esc(when(i))}</span>`; tip.hidden = false;
      const k = svg.getBoundingClientRect().width / w; tip.style.left = Math.max(0, Math.min(x * k + 10, el.clientWidth - tip.offsetWidth)) + 'px';
    };
    const hide = () => { cur.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    svg.addEventListener('pointermove', e => {   /* the version in force at the pointer */
      const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * w; let i = from; while (i < NOW && g.x(T[i + 1]) <= x) i++; show(i);
    });
    svg.addEventListener('pointerleave', hide); svg.addEventListener('focus', () => show(sel)); svg.addEventListener('blur', hide);
    svg.addEventListener('keydown', e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); show(Math.max(from, Math.min(NOW, sel + k))); } });
  }

  /* ---- pieces ---- */
  const move = (d, pc) => d ? `<span class="mv ${d > 0 ? 'up' : 'dn'}"><i aria-hidden="true">${d > 0 ? '▲' : '▼'}</i> ${d > 0 ? '+' : '−'}${Math.abs(d)}${pc == null ? '' : ` <small>${d > 0 ? '+' : '−'}${Math.abs(pc) < 10 ? Math.abs(pc).toFixed(1) : Math.round(Math.abs(pc))}%</small>`}</span>` : '<span class="mv">no change</span>';
  function detail(x) {
    const u = x.u, all = Object.keys(u.s).sort((a, b) => later(a) - later(b) || sizeNum(a) - sizeNum(b) || (a < b ? -1 : 1));
    const vs = [...new Set(all.flatMap(s => u.s[s].filter((v, k) => k % 2 === 0)))].filter(i => i > st.from).sort((a, b) => a - b); vs.unshift(st.from);
    const cols = all.filter(s => vs.some(i => at(u.s[s], i)));
    return `<div class="det"><p class="muted">${esc(sizeName(u, x.s))}, points</p><div class="ch" data-ch></div><div class="scr"><table><thead><tr><th>Version</th>${cols.map(s => `<th>${esc(sizeName(u, s))}</th>`).join('')}</tr></thead><tbody>${vs.slice().reverse().map(i => `<tr><td>${esc(vName(i))}<small>${esc(when(i))}</small></td>${cols.map(s => { const p = at(u.s[s], i), q = i > st.from ? at(u.s[s], i - 1) : 0; return `<td>${p || '–'}${p && q && p !== q ? ' ' + move(p - q) : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  }
  /* what version i changed for a faction */
  function changes(F, i) {
    const c = { up: [], dn: [], mix: [], add: [], gone: [], rep: 0, other: [] };
    for (const u of Object.values(F.u)) {
      const all = Object.keys(u.s), was = all.some(s => at(u.s[s], i - 1)), is = all.some(s => at(u.s[s], i));
      if (!was && is) { c.add.push(`${esc(u.n)} <small>${sizes(u).filter(s => at(u.s[s], i)).map(s => at(u.s[s], i)).join(' / ')} pts</small>`); continue; }
      if (was && !is) { c.gone.push(esc(u.n)); continue; }
      if (!is) continue;
      if (all.some(s => later(s) && at(u.s[s], i)) && !all.some(s => later(s) && at(u.s[s], i - 1))) c.rep++;
      const base = [], tier = [];
      for (const s of all) { const p = at(u.s[s], i - 1), q = at(u.s[s], i); if (p && q && p !== q) (later(s) ? tier : base).push([s, p, q]); }
      const m = base.length ? base : tier; if (!m.length) continue;
      m.sort((a, b) => sizeNum(a[0]) - sizeNum(b[0]));
      const t = `${esc(u.n)} <small>${m.map(([s, p, q]) => `${m.length > 1 || later(s) || sizes(u).filter(z => at(u.s[z], i)).length > 1 ? esc(sizeName(u, s)) + ' ' : ''}${p} → ${q}`).join(', ')}</small>`;
      c[m.every(z => z[2] > z[1]) ? 'up' : m.every(z => z[2] < z[1]) ? 'dn' : 'mix'].push(t);
    }
    for (const d of Object.values(F.d)) {
      const es = Object.values(d.e), on = k => es.some(e => at(e.p, k)) || at(d.dp, k), dp0 = at(d.dp, i - 1), dp1 = at(d.dp, i);
      if (on(i) && !on(i - 1)) { c.other.push(`New detachment: ${esc(d.n)}`); continue; }
      if (!on(i) && on(i - 1)) { c.other.push(`Detachment removed: ${esc(d.n)}`); continue; }
      if (dp0 && dp1 && dp0 !== dp1) c.other.push(`${esc(d.n)}: ${dp0} → ${dp1} detachment points`);
      const m = es.filter(e => at(e.p, i) !== at(e.p, i - 1)).map(e => { const p = at(e.p, i - 1), q = at(e.p, i); return `${esc(e.n)} ${p && q ? `${p} → ${q}` : q ? `new, ${q} pts` : 'removed'}`; });
      if (m.length) c.other.push(`${esc(d.n)} enhancements: ${m.join(', ')}`);
    }
    return c;
  }
  const list = (t, a) => a.length ? `<h4>${t}</h4><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  function logHtml(F) {
    let first = true, quiet = [];
    const flush = () => { const q = quiet; quiet = []; return q.length ? `<p class="quiet muted">No change in ${q.map(i => `${esc(vName(i))} (${esc(when(i))})`).join(', ')}.</p>` : ''; };
    return V.map((v, i) => i).filter(i => i > st.from).reverse().map(i => {
      const v = V[i], c = changes(F, i), L = (H.log[i] || {})[st.fac] || {}, rules = L.e || [], price = c.up.length + c.dn.length + c.mix.length;
      const sum = [c.up.length && `${c.up.length} up`, c.dn.length && `${c.dn.length} down`, c.mix.length && `${c.mix.length} mixed`, c.add.length && `${c.add.length} new`, c.gone.length && `${c.gone.length} dropped`, c.other.length && many(c.other.length, 'detachment change'), rules.length && many(rules.length, 'rules change')].filter(Boolean).join(', ');
      if (!sum && !L.q) { quiet.push(i); return ''; }
      const o = first ? (first = false, ' open') : '';
      return flush() + `<details${o}><summary><b>${esc(vName(i))}</b> <span class="muted">${esc(when(i))}</span><span class="sum">${sum || many(L.q, 'FAQ answer')}</span></summary><div class="bd">${v.note ? `<p class="muted">${esc(v.note)}</p>` : ''}${list('Price up', c.up)}${list('Price down', c.dn)}${list('Up for some sizes, down for others', c.mix)}${list('New on the list', c.add)}${list('No longer on the list', c.gone)}${c.rep ? `<p>${many(c.rep, 'unit')} now cost${c.rep === 1 ? 's' : ''} more when you take several of the same.</p>` : ''}${list('Detachments and enhancements', c.other)}${list('Rules changes, by GW\'s headline', rules.map(esc))}${L.q ? `<p class="muted">${many(L.q, 'FAQ answer')} as well.</p>` : ''}<p><a href="${esc(v.src)}" target="_blank" rel="noopener">GW's document</a></p></div></details>`;
    }).join('') + flush() || '<p class="muted">Nothing after the version you start from.</p>';
  }

  const SORTS = { up: ['Biggest rise', (a, b) => b.d - a.d || b.pc - a.pc], dn: ['Biggest fall', (a, b) => a.d - b.d || a.pc - b.pc], pc: ['Biggest change in %', (a, b) => Math.abs(b.pc) - Math.abs(a.pc)], cost: ['Price now', (a, b) => b.p1 - a.p1], name: ['Name', () => 0] };
  function render() {
    const root = document.getElementById('hist-root'); if (!root) return;
    if (!H.factions[st.fac]) st.fac = 'death-guard'; if (!SORTS[st.sort]) st.sort = 'up'; if (!(st.from >= 0 && st.from < NOW)) st.from = 0;
    const F = H.factions[st.fac], all = rowsOf(F, st.from), byName = (a, b) => a.u.n.localeCompare(b.u.n), rows = all.filter(x => x.on || st.gone).sort((a, b) => SORTS[st.sort][1](a, b) || byName(a, b));
    const cur = all.filter(x => x.on), up = cur.filter(x => x.d > 0).length, dn = cur.filter(x => x.d < 0).length, tr = trend(F, st.from), start = tr.findIndex(Boolean), pc = start < 0 ? 0 : tr[NOW] - 100, gone = all.length - cur.length;
    if (!rows.some(x => x.k === open)) open = null;
    const opt = (v, t, s) => `<option value="${esc(v)}"${String(v) === String(s) ? ' selected' : ''}>${esc(t)}</option>`;
    root.innerHTML = `<div class="panel"><h2>Points history</h2><p class="muted">How ${esc(F.name)} prices have moved from one official points list to the next.</p>
      <div class="flt"><label>Faction<select data-h="fac">${Object.entries(H.factions).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([k, f]) => opt(k, f.name, st.fac)).join('')}</select></label>
      <label>Since<select data-h="from">${V.slice(0, -1).map((v, i) => opt(i, `${month(v.d)} (${vName(i)})`, st.from)).join('')}</select></label>
      <label>Sort by<select data-h="sort">${Object.entries(SORTS).map(([k, s]) => opt(k, s[0], st.sort)).join('')}</select></label></div>
      ${CHAPTERS.includes(st.fac) ? `<p class="muted">This Chapter's own units only. Shared units are under Space Marines.</p>` : st.fac === 'imperial-agents' ? '<p class="muted">Prices in an Imperial Agents army. Taken as allies, some cost more.</p>' : ''}
      <p class="big"><b>${Math.abs(pc) < .05 ? 'No change' : `${pc > 0 ? '+' : '−'}${Math.abs(pc).toFixed(1)}%`}</b> average unit price since ${esc(month(V[Math.max(start, 0)].d))}. ${up} up, ${dn} down, ${cur.length - up - dn} unchanged.</p>
      <p class="muted cap">Average unit price, start = 100. The dashed stretch has no list from GW.</p><div class="ch" data-tr></div></div>
      <div class="panel"><h3>Units</h3><p class="muted">Tap a unit for every size and version. Prices are for the size named under it.</p>
      <div class="rows">${rows.map(x => `<button type="button" class="row1" data-u="${esc(x.k)}" aria-expanded="${x.k === open}"><span class="nm">${esc(x.u.n)}<small>${esc(sizeName(x.u, x.s))}${x.a > st.from ? `, listed since ${esc(month(V[x.a].d))}` : ''}${x.on ? '' : `, last listed ${esc(month(V[x.z].d))}`}</small></span>${spark(x)}<span class="pr">${x.p0 === x.p1 ? x.p1 : `${x.p0} → ${x.p1}`}</span>${move(x.d, x.pc)}</button>${x.k === open ? detail(x) : ''}`).join('')}</div>
      ${gone ? `<label class="gone"><input type="checkbox" data-h="gone"${st.gone ? ' checked' : ''}> Show ${many(gone, 'unit')} no longer on the list</label>` : ''}</div>
      <div class="panel log"><h3>Changes by version</h3>${logHtml(F)}</div><p class="muted">${esc(H.about)}</p>`;
    const t = root.querySelector('[data-tr]'); if (start >= 0) chart(t, tr, { label: `${F.name}: average unit price, start = 100, now ${tr[NOW].toFixed(1)}`, fmt: v => v.toFixed(1), span: .06 });
    const c = root.querySelector('[data-ch]'), x = rows.find(r => r.k === open);
    if (c) chart(c, V.map((v, i) => at(x.r, i)), { label: `${x.u.n}: ${x.p0} to ${x.p1} points`, fmt: v => v + ' pts', h: 180 });
  }

  const css = `#hist-root .panel{margin-bottom:14px}#hist-root .flt{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}#hist-root .flt label{display:grid;gap:3px;font-size:.85rem;color:var(--muted);flex:1 1 170px;max-width:290px}
#hist-root select{background:var(--raised);border:1px solid var(--line);border-radius:4px;padding:7px 8px;color:var(--ink);font-size:1rem;width:100%}#hist-root p{margin:.4rem 0}#hist-root .big b{font-size:1.5rem;margin-right:4px}#hist-root .cap{font-size:.85rem;margin-bottom:0}
#hist-root .ch{position:relative;min-height:60px}#hist-root .ch svg{display:block;max-width:100%;touch-action:pan-y}#hist-root svg text{fill:var(--muted);font-size:12px;font-variant-numeric:tabular-nums}#hist-root .gr{stroke:var(--line);stroke-width:1}#hist-root .ed{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 3}#hist-root .cur{stroke:var(--ink);stroke-width:1}
#hist-root .ln{fill:none;stroke:var(--brass);stroke-width:2;stroke-linejoin:round}#hist-root .dash{stroke-dasharray:3 4;opacity:.75}#hist-root .dot{fill:var(--brass);stroke:var(--surface);stroke-width:2}
#hist-root .tipbox{position:absolute;top:18px;background:var(--raised);border:1px solid var(--line);border-radius:5px;padding:5px 9px;pointer-events:none;display:grid;font-size:.85rem;white-space:nowrap}#hist-root .tipbox[hidden]{display:none}#hist-root .tipbox b{font-size:1rem}#hist-root .tipbox span{color:var(--muted)}
#hist-root .row1{display:grid;grid-template-columns:minmax(0,1fr) 150px 100px 120px;gap:4px 14px;align-items:center;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--line);padding:7px 4px;cursor:pointer}#hist-root .row1:hover,#hist-root .row1[aria-expanded=true]{background:var(--raised)}#hist-root .nm{font-weight:600}#hist-root small{font-weight:400;color:var(--muted);font-size:.82rem}#hist-root .nm small,#hist-root td small{display:block}
#hist-root .spark{width:150px;height:34px}#hist-root .pr,#hist-root .mv{font-variant-numeric:tabular-nums;white-space:nowrap;text-align:right}#hist-root .mv i{font-style:normal;font-size:.75em}#hist-root .mv.up i{color:var(--bad)}#hist-root .mv.dn i{color:var(--good)}#hist-root .row1 .mv:not(.up):not(.dn){color:var(--muted)}
#hist-root .det{padding:8px 4px 16px;background:var(--raised)}#hist-root .scr{overflow-x:auto}#hist-root table{border-collapse:collapse;font-size:.9rem}#hist-root th,#hist-root td{padding:5px 12px 5px 6px;text-align:left;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}#hist-root th{font-weight:600;max-width:170px}
#hist-root .gone{display:flex;gap:8px;align-items:center;margin-top:12px}#hist-root details{border-top:1px solid var(--line)}#hist-root .quiet{border-top:1px solid var(--line);margin:0;padding:9px 2px;font-size:.9rem}#hist-root summary{cursor:pointer;padding:9px 2px}#hist-root .sum{display:block;padding-left:1.1em;font-size:.92rem}#hist-root .bd{padding:0 0 12px 1.1em}#hist-root h4{margin:.8rem 0 .2rem;font-size:.95rem}#hist-root ul{margin:0;padding-left:1.1em}#hist-root a{color:var(--brass)}
@media (min-width:900px){#hist-root .log ul{columns:2;column-gap:28px}}@media (max-width:640px){#hist-root .row1{grid-template-columns:minmax(0,1fr) auto}#hist-root .row1 .nm{grid-column:1}#hist-root .row1 .pr{grid-column:2}#hist-root .row1 .spark{grid-column:1;grid-row:2}#hist-root .row1 .mv{grid-column:2;grid-row:2}}`;
  document.addEventListener('click', e => {
    if (!e.target.closest) return;
    if (e.target.closest('.tabs button[data-tab="history"]')) { setTimeout(render, 0); return; }
    const b = e.target.closest('#hist-root [data-u]'); if (!b) return;
    const k = b.dataset.u, y = b.getBoundingClientRect().top; open = open === k ? null : k; render();
    const n = [...document.querySelectorAll('#hist-root [data-u]')].find(z => z.dataset.u === k); if (n) { n.focus({ preventScroll: true }); window.scrollBy(0, n.getBoundingClientRect().top - y); }
  });
  document.addEventListener('change', e => {
    const f = e.target.dataset && e.target.closest('#hist-root') && e.target.dataset.h; if (!f) return;
    st[f] = f === 'gone' ? e.target.checked : f === 'from' ? +e.target.value : e.target.value; if (f === 'fac') open = null; save(); render();
    const n = document.querySelector(`#hist-root [data-h="${f}"]`); if (n) n.focus({ preventScroll: true });
  });
  let wide = window.innerWidth; window.addEventListener('resize', () => { if (window.innerWidth !== wide && document.querySelector('#tab-history.on')) { wide = window.innerWidth; render(); } });
  document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); });
  return { render, at, changes, trend, rowsOf, mainSize };
})();
