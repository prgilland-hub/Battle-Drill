#!/usr/bin/env python3
"""What wins for Death Guard in self-play games (tools/incursion runs with metrics).
python3 -I tools/incursion/dg-analyse.py <run dir> [<run dir> ...] [--tags hard,rr] [--md out.md]
Reads <dir>/armies.json and <dir>/games.jsonl of each run. For every game a Death Guard army played (both sides of a DG-vs-DG game count),
it relates the army's choices and play to its result:
  datasheets, enhancements, wargear: win rate of the lists with it vs without (inclusion effect), and per-unit damage per 100 pts,
    survival and time on objectives;
  stratagems: uses per game in wins vs losses, and the win rate when used at least once vs never;
  play: objective time (own home / middle / enemy home), going first, Force Disposition, primary vs secondary VP, reserves.
Effects are correlations from self-play, not proof; the inclusion effects are most useful with many different lists (random or evolved)."""
import json, sys, collections, os, math

args = sys.argv[1:]
dirs = [a for a in args if not a.startswith('--') and os.path.isdir(a)]
opt = {args[i][2:]: args[i + 1] for i in range(len(args) - 1) if args[i].startswith('--')}
tags = set(opt['tags'].split(',')) if 'tags' in opt else None
armies, games = {}, []
for d in dirs:
    armies.update(json.load(open(os.path.join(d, 'armies.json'))))
    for l in open(os.path.join(d, 'games.jsonl')):
        g = json.loads(l)
        if g['winner'] in ('p', 'a', 'draw') and g.get('m') and (tags is None or g['tag'] in tags) and g['p'] != g['a']:
            games.append(g)
isdg = lambda n: n in armies and armies[n]['d']['faction'] == 'Death Guard'
res = lambda g, s: .5 if g['winner'] == 'draw' else 1.0 if g['winner'] == s else 0.0

rows = []   # one row per (game, DG side)
for g in games:
    for s in ('p', 'a'):
        n = g[s]
        if not isdg(n): continue
        m = g['m']; o = 'a' if s == 'p' else 'p'
        for u in m['units']: u['alive'] = bool(u.get('alive')) or (u.get('end') or 0) > 0   # games before 2026-12-05 marked units that arrived from Reserves as not alive
        us = [u for u in m['units'] if u['arm'] == s]
        rows.append(dict(g=g, s=s, n=n, w=res(g, s), us=us, opp=g[o], oppdg=isdg(g[o]), m=m, det=armies[n]['d']['detachment']))
out = []
P = lambda *a: out.append(' '.join(str(x) for x in a))
pct = lambda x: f'{100 * x:.0f}%'
base = sum(r['w'] for r in rows) / max(1, len(rows))
P(f'# Death Guard game analysis\n\n{len(rows)} Death Guard army-games from {len(games)} games ({", ".join(os.path.basename(d.rstrip("/")) for d in dirs)}{", tags " + ",".join(sorted(tags)) if tags else ""}). Overall DG win rate {pct(base)}.\n')

def incl(keyf, title, minlists=4, mingames=30):
    """win rate of army-games whose list has the key vs not, counting each list's games; also how many distinct lists had it"""
    has = collections.defaultdict(lambda: [0, 0, set()])
    tot = [0, 0]
    byd = collections.defaultdict(lambda: [0, 0]); hasd = collections.defaultdict(lambda: [0, 0])   # per detachment, to separate a unit's effect from its detachment's
    for r in rows:
        ks = set(keyf(r))
        tot[0] += r['w']; tot[1] += 1; byd[r['det']][0] += r['w']; byd[r['det']][1] += 1
        for k in ks: x = has[k]; x[0] += r['w']; x[1] += 1; x[2].add(r['n']); y = hasd[(k, r['det'])]; y[0] += r['w']; y[1] += 1
    lines = []
    for k, (w, c, ls) in has.items():
        if len(ls) < minlists or c < mingames or c == tot[1]: continue
        wo = (tot[0] - w) / (tot[1] - c)
        num = den = 0   # within-detachment effect: (with - without) in each detachment, weighted by games with it
        for (kk, d), (wd, cd) in hasd.items():
            if kk != k or cd == byd[d][1]: continue
            num += cd * (wd / cd - (byd[d][0] - wd) / (byd[d][1] - cd)); den += cd
        lines.append((num / den if den else float('nan'), k, w / c, wo, c, len(ls), w / c - wo))
    lines.sort(key=lambda x: -x[0] if x[0] == x[0] else 99)
    P(f'\n## {title}\n\n"Effect" compares lists of the same detachment with and without it (raw = all detachments pooled).\n\n| | with | without | effect | raw | games | lists |\n|---|---|---|---|---|---|---|')
    sg = lambda d: ("+" if d >= 0 else "") + f"{100 * d:.0f}" if d == d else "-"
    for d, k, a, b, c, nl, raw in lines: P(f'| {k} | {pct(a)} | {pct(b)} | {sg(d)} | {sg(raw)} | {c} | {nl} |')

incl(lambda r: [u['ig']['ds'] for u in r['us'] if u.get('ig')] + [l for u in r['us'] if u.get('ig') for l in u['ig']['lead']], 'Datasheets in the list')
incl(lambda r: [e for u in r['us'] if u.get('ig') for e in u['ig']['enh']], 'Enhancements', 3, 20)
incl(lambda r: [r['m']['meta']['fd'][r['s']]] if r['m'].get('meta') and r['m']['meta'].get('fd') else [], 'Force Disposition', 2, 20)
incl(lambda r: [w.split(': ', 1)[0] + ': ' + w.split(': ', 1)[1].split('x ', 1)[-1] for u in r['us'] if u.get('ig') for w in u['ig']['wg'] if w.startswith(('Plague Marines', 'Chaos Predator', 'Defiler', 'Helbrute', 'Chaos Land Raider', 'Blightlord', 'Deathshroud', 'Plagueburst'))], 'Wargear (Plague Marines and vehicles)', 4, 40)

# per-unit performance: damage per 100 pts, survival, objective time, in games won vs lost
P('\n## Unit performance (per unit fielded)\n\nDamage = wounds dealt per 100 pts of the unit (with its Leaders); alive = still on the table at the end; on obj = turn-starts it stood on an objective (home / middle / enemy home).\n\n| Datasheet | units | dmg/100pts | alive | on obj (home/mid/enemy) | dmg taken/100pts | win when fielded |\n|---|---|---|---|---|---|---|')
U = collections.defaultdict(lambda: dict(n=0, dmg=0, pts=0, alive=0, hit=0, oh=0, om=0, oe=0, w=0, objn=0))
for r in rows:
    for u in r['us']:
        if not u.get('ig'): continue
        k = u['ig']['ds'] + (' (led)' if u['ig']['lead'] else '')
        x = U[k]; x['n'] += 1; x['dmg'] += u['dmg']; x['pts'] += u['pts'] or 1; x['alive'] += 1 if u.get('alive') else 0; x['hit'] += u['hit']; x['w'] += r['w']
        if 'obj' in u or 'res' in u:
            x['objn'] += 1; ob = u.get('obj') or {}; x['oh'] += ob.get('home', 0); x['om'] += ob.get('mid', 0); x['oe'] += ob.get('enemy', 0)
for k, x in sorted(U.items(), key=lambda kv: -kv[1]['dmg'] / kv[1]['pts']):
    if x['n'] < 25: continue
    on = f"{x['oh'] / x['objn']:.1f} / {x['om'] / x['objn']:.1f} / {x['oe'] / x['objn']:.1f}" if x['objn'] else '-'
    P(f"| {k} | {x['n']} | {100 * x['dmg'] / x['pts']:.1f} | {pct(x['alive'] / x['n'])} | {on} | {100 * x['hit'] / x['pts']:.1f} | {pct(x['w'] / x['n'])} |")

# stratagems
P('\n## Stratagems (DG side)\n\n"Same list" compares games of the same list with and without the Stratagem (it controls for the list and detachment; a Stratagem used only when things go badly, like a re-roll or a defensive one, shows as negative).\n\n| Stratagem | games used | uses/game when used | win when used | win when not used | same list |\n|---|---|---|---|---|---|')
bylist = collections.defaultdict(list)
for r in rows: bylist[r['n']].append(r)
def samelist(k):
    num = den = 0
    for n, rs in bylist.items():
        u = [r['w'] for r in rs if k in ((r['m'].get('strat') or {}).get(r['s'], {}))]; nu = [r['w'] for r in rs if k not in ((r['m'].get('strat') or {}).get(r['s'], {}))]
        if len(u) >= 3 and len(nu) >= 3: wgt = min(len(u), len(nu)); num += wgt * (sum(u) / len(u) - sum(nu) / len(nu)); den += wgt
    return f'{"+" if num >= 0 else ""}{100 * num / den:.0f}' if den >= 20 else '-'
st = collections.defaultdict(lambda: [0, 0, 0])
for r in rows:
    for k, c in (r['m'].get('strat') or {}).get(r['s'], {}).items(): x = st[k]; x[0] += 1; x[1] += c; x[2] += r['w']
for k, (gn, c, w) in sorted(st.items(), key=lambda kv: -kv[1][0]):
    if gn < 20: continue
    no = [r['w'] for r in rows if k not in ((r['m'].get('strat') or {}).get(r['s'], {}))]
    P(f'| {k} | {gn} ({pct(gn / len(rows))}) | {c / gn:.1f} | {pct(w / gn)} | {pct(sum(no) / len(no)) if no else "-"} | {samelist(k)} |')
cpw = [r['m'].get('cp', {}).get(r['s'], 0) for r in rows if r['w'] == 1]; cpl = [r['m'].get('cp', {}).get(r['s'], 0) for r in rows if r['w'] == 0]
if cpw and cpl: P(f'\nCP spent per game: {sum(cpw) / len(cpw):.1f} in wins, {sum(cpl) / len(cpl):.1f} in losses.')

# play patterns: wins vs losses
def avg(f, sel):
    v = [f(r) for r in rows if sel(r)]; v = [x for x in v if x is not None]
    return sum(v) / len(v) if v else float('nan')
def objsum(r, k): return sum((u.get('obj') or {}).get(k, 0) for u in r['us']) if any('obj' in u or 'res' in u for u in r['us']) else None
W, L = (lambda r: r['w'] == 1), (lambda r: r['w'] == 0)
P('\n## How winning games differ from losing ones (DG side)\n\n| | wins | losses |\n|---|---|---|')
P(f"| objectives controlled (turn-starts, all objectives) | {avg(lambda r: r['m']['obj'][r['s']], W):.1f} | {avg(lambda r: r['m']['obj'][r['s']], L):.1f} |")
for k, lab in (('home', 'own home'), ('mid', 'middle objectives'), ('enemy', 'enemy home')):
    P(f"| unit turn-starts on {lab} | {avg(lambda r: objsum(r, k), W):.1f} | {avg(lambda r: objsum(r, k), L):.1f} |")
P(f"| primary VP | {avg(lambda r: r['m']['vpSplit'][r['s']]['pri'], W):.1f} | {avg(lambda r: r['m']['vpSplit'][r['s']]['pri'], L):.1f} |")
P(f"| secondary VP | {avg(lambda r: r['m']['vpSplit'][r['s']]['sec'], W):.1f} | {avg(lambda r: r['m']['vpSplit'][r['s']]['sec'], L):.1f} |")
P(f"| units lost | {avg(lambda r: sum(1 for u in r['us'] if not u.get('alive')), W):.1f} | {avg(lambda r: sum(1 for u in r['us'] if not u.get('alive')), L):.1f} |")
P(f"| enemy units destroyed | {avg(lambda r: sum(1 for u in r['m']['units'] if u['arm'] != r['s'] and not u.get('alive')), W):.1f} | {avg(lambda r: sum(1 for u in r['m']['units'] if u['arm'] != r['s'] and not u.get('alive')), L):.1f} |")
P(f"| units starting in Reserves | {avg(lambda r: sum(1 for u in r['us'] if u.get('res')) if any('res' in u for u in r['us']) else None, W):.1f} | {avg(lambda r: sum(1 for u in r['us'] if u.get('res')) if any('res' in u for u in r['us']) else None, L):.1f} |")
def dep(r, k):
    v = [u['dep'][k] for u in r['us'] if u.get('dep') and u['dep'].get(k) is not None]
    return sum(v) / len(v) if v else None
P(f"| deployed: average distance to own home objective (\") | {avg(lambda r: dep(r, 'home'), W):.1f} | {avg(lambda r: dep(r, 'home'), L):.1f} |")
P(f"| deployed: average distance to nearest enemy (\") | {avg(lambda r: dep(r, 'enemy'), W):.1f} | {avg(lambda r: dep(r, 'enemy'), L):.1f} |")
fw = [r['w'] for r in rows if r['g'].get('first') == r['s']]; sw = [r['w'] for r in rows if r['g'].get('first') and r['g'].get('first') != r['s']]
if fw and sw: P(f'\nGoing first: {pct(sum(fw) / len(fw))} ({len(fw)} games); going second: {pct(sum(sw) / len(sw))} ({len(sw)}).')
att = [r['w'] for r in rows if (r['g']['roleP'] == 'attacker') == (r['s'] == 'p')]; dfn = [r['w'] for r in rows if (r['g']['roleP'] == 'attacker') != (r['s'] == 'p')]
if att and dfn: P(f'Attacker: {pct(sum(att) / len(att))}; Defender: {pct(sum(dfn) / len(dfn))}.')
dgdg = [r for r in rows if r['oppdg']]
if dgdg:
    P('\n## Detachment vs detachment (DG-vs-DG games, row = this side)\n')
    dets = sorted({r['det'] for r in dgdg}); M = collections.defaultdict(lambda: [0, 0])
    for r in dgdg:
        od = armies[r['opp']]['d']['detachment']; M[(r['det'], od)][0] += r['w']; M[(r['det'], od)][1] += 1
    ab = lambda d: ''.join(w[0] for w in d.replace("'s", '').split())
    P('| | ' + ' | '.join(ab(d) for d in dets) + ' | all |\n|' + '---|' * (len(dets) + 2))
    for d in dets:
        tw = sum(M[(d, e)][0] for e in dets); tc = sum(M[(d, e)][1] for e in dets)
        P(f'| {d} | ' + ' | '.join((pct(M[(d, e)][0] / M[(d, e)][1]) if M[(d, e)][1] else '-') for e in dets) + f' | {pct(tw / tc) if tc else "-"} |')
txt = '\n'.join(out)
if 'md' in opt: open(opt['md'], 'w').write(txt + '\n')
print(txt)
