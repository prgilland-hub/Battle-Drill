#!/usr/bin/env python3
"""The points history behind the app's History tab: tools/gw/points-history.json.

  python3 tools/gw/gw.py history       add GW's current version if the file does not have it yet (what the routine uses)
  python3 tools/gw/history.py backfill rebuild the whole file from GW's own old PDFs, the rules site and saved snapshots

`gw.py check` saves a snapshot of every new version it sees to <store>/history/, so a version GW replaces before anyone
applies it is still kept. The file holds names, prices, dates and headlines only, never rules text.

Layout. versions: [{e: edition, v, d: date, m: 1 when only the month is known, src, note, gap: 1 when a long stretch before it is missing}], oldest first. factions: slug > {name, u, d}.
  u: key > {n: name, s: {size: [version index, points, version index, points, ...]}, l: {size: label when "N models" does not say it}}
     Only changes are stored; 0 points means "no longer on the list". Size "10+3" is the price of the third and later such unit.
  d: key > {n: name, dp: [index, cost, ...], e: {key: {n, p: [index, points, ...]}}}
  log: version index > slug > {e: [headlines of rules changes], q: number of FAQ answers}
"""
import html, json, pathlib, re, subprocess, sys, tempfile, time, unicodedata, datetime

import gw

FILE = pathlib.Path(__file__).resolve().parent / 'points-history.json'
CHAPTERS = ('black-templars', 'blood-angels', 'dark-angels', 'deathwatch', 'space-wolves')

# Every 10th edition list still on GW's own server, found 2026-12-23. Not there: 1.0-1.12, 2.2, 2.8, 3.4 and 3.9;
# 3.0 and 3.1 only in Japanese. GW's date is in most file names. For those in
# MONTH_ONLY it is not, so the app shows the month alone; the day here only puts them in order.
PDFS = [
    ('1.13', '2024-10-16', 'warhammer40000_core&key_munitorumfieldmanual_eng_16.10.pdf'),
    ('1.14', '2024-12-05', 'eng_wh40k_core&key_munitorum_field_manual_dec2024-7nrluyjjjp-ati25utyka.pdf'),
    ('2.0', '2025-01-14', 'eng_wh40k_munitorum_field_manual_jan25-pza48nw1eg-on4gfo3w6f.pdf'),
    ('2.1', '2025-02-03', 'eng_wh40k_munitorum_field_manual_fev25-hanyzvdeqv-labwtlebbx.pdf'),
    ('2.3', '2025-03-12', 'eng_warhammer40000_munitorum_field_manual_march_2025-ueydgt3lgg-pw7d5pv486.pdf'),
    ('2.4', '2025-03-19', 'eng_warhammer40000_munitorum_field_manual_march_2025-cims9ya3sg-s8j9m2haae.pdf'),
    ('2.5', '2025-05-14', 'eng_14-b1jv4zrxoi-a9e39jdyng.pdf'),
    ('2.6', '2025-05-28', 'eng_28-05_warhammer_40000_core_rules_and_key_downloads_munitorum_field_manual-wkshq1cvst-odcm2rwh1h.pdf'),
    ('2.7', '2025-06-04', 'eng_4-zbpu5ror0b.pdf'),
    ('2.9', '2025-06-16', 'eng_jun25_wh40k_core&key_munitorum_field_manual-y0txrlwrql-tew4cikewu.pdf'),
    ('3.2', '2025-08-20', 'eng_2008_wh40k_corekey_munitorum_field_manual-hutfdvc8g8-5laz1qhea0.pdf'),
    ('3.3', '2025-09-17', 'eng_17-09_warhammer40000_core_rules_munitorum_field_manual-77pqwlym09-klc5vqn1rn.pdf'),
    ('3.5', '2025-10-22', 'eng_22-10_warhammer40000_munitorum_field_manual-aifnzbqjbb-6wp0h57upr.pdf'),
    ('3.6', '2025-11-12', 'eng_12-11_wh40k_munitorum_field_manual-oxvdqehej9-uocmdbsqid.pdf'),
    ('3.7', '2025-12-10', 'eng_10-12_wh40k_core&key_munitorum_field_manual-wpdwqnjjzs-gqqnw0mqqc.pdf'),
    ('3.8', '2026-01-07', 'eng_07-01_warhammer_40000_core_rules_munitorum_field_manual-foyrvzepji-l3iqvqilei.pdf'),
    ('4.0', '2026-03-04', 'eng_04-03_wh40k_core&key_munitorum_field_manual-wusmp8gbdw-poy2kdhoy0.pdf'),
    ('4.1', '2026-04-01', 'eng_01-04_wh40k_core&key_munitorum_field_manual-edzlo0khea-wiubxfn3nw.pdf'),
    ('4.2', '2026-04-22', 'eng_22-04_wh40k_core&key_munitorum_field_manual-pz8ducvfz8-rsapu3xmc9.pdf'),
    ('4.3', '2026-05-06', 'eng_06-05_wh40k_core&key_munitorum_field_manual-fgt8lqklvr-5bzc9woucs.pdf'),
]
ABOUT = ("Taken from Games Workshop's own points lists: 10th edition from October 2024 (v1.13) to May 2026, and 11th edition from v1.6 (October 2026). "
         "GW no longer has anything older online, nor 11th edition 1.0 to 1.5 (June to October 2026). A change made in a gap shows up in the next version listed. "
         "Legends units are left out. Rules changes are listed for 11th edition only.")
MONTH_ONLY = {'1.14', '2.0', '2.1', '2.3', '2.4', '2.9'}
MISSING = {'1.13': '1.0 to 1.12', '2.3': '2.2', '2.9': '2.8', '3.2': '3.0 and 3.1', '3.5': '3.4', '4.0': '3.9'}

# Same datasheet, new name. Faction prefixes ("World Eaters Rhino" > "Chaos Rhino") are handled by canon().
RENAMED = {
    'adeptus-custodes': {'prosecutors': 'prosecutor squad', 'vigilators': 'vigilator squad', 'witchseekers': 'witchseeker squad'},
    'aeldari': {'starfang': 'starfangs', 'war walker': 'war walkers'},
    'astra-militarum': {'death rider squadron': 'death riders', 'ratling snipers': 'ratlings', 'tank commander': 'leman russ commander',
                        'regimental enginseer': 'tech priest enginseer', 'regimental preacher': 'ministorum priest'},
    'black-templars': {'sword brethren squad': 'sword brethren'},
    'chaos-daemons': {'hellflayers': 'hellflayer'},
    'chaos-space-marines': {'warsmith kravek morne': 'kravek morne'},
    'orks': {'rukkatrukk squigbuggy': 'rukkatrukk squigbuggies'},
    'space-marines': {'invader atv': 'invader atvs'},
    'world-eaters': {'terminator squad': 'terminators'},
}
LOG_FACTIONS = {'adeptus-astartes': 'space-marines', 'iron-hands': 'space-marines', 'raven-guard': 'space-marines', 'ultramarines': 'space-marines',
                'imperial-fists': 'space-marines', 'salamanders': 'space-marines', 'white-scars': 'space-marines',
                'agents-of-the-imperium': 'imperial-agents', 'asuryani': 'aeldari', 'heretic-astartes': 'chaos-space-marines',
                'legiones-daemonica': 'chaos-daemons', 'titanicus-traitoris': 'chaos-titan-legions', 'adeptus-titanicus': 'titan-legions'}
NAMES = {'tau-empire': "T'au Empire", 'emperors-children': "Emperor's Children", 'leagues-of-votann': 'Leagues of Votann'}


def canon(fac, name):
    k = re.sub(r'^(the|primaris) ', '', gw.key(name))
    own = fac.replace('-', ' ')
    if k.startswith(own + ' ') and k != own:
        k = k[len(own) + 1:]
    k = re.sub(r'^chaos (?=(land raider|rhino|predator|spawn|terminators|vindicator)\b)', '', k)
    k = re.sub(r'^(daemon prince|spawn) of (khorne|nurgle|slaanesh|tzeentch)', r'\1', k)
    return RENAMED.get(fac, {}).get(k, k)


def title(t):
    """GW's site prints names in capitals"""
    if t != t.upper():
        return t
    small = {'of', 'the', 'with', 'and', 'in', 'on', 'to', 'a', 'for'}
    t = re.sub(r"[^\W\d_]+(?:'[^\W\d_]+)*", lambda m: m[0] if m[0] in ('ATV', 'ATVS', 'AFV', 'RSV', 'XV') else m[0].lower() if m[0].lower() in small else m[0].capitalize(), t)
    t = re.sub(r"\b(T|D|O|M|K)'([a-z])", lambda m: m[1] + "'" + m[2].lower(), t)
    return t[:1].upper() + t[1:]


def size_key(label, used):
    """How many models a price is for. A second price for the same number (Wolf Guard with or without wolves) gets a letter."""
    n = re.sub(r'\d+-(?=\d)', '', label)
    k = base = str(sum(map(int, re.findall(r'\d+', n))))
    while k in used:
        k = base + ('b' if k == base else chr(ord(k[-1]) + 1))
    return k


# ---- reading the old PDFs ----

def parse_pdf(text):
    """The Munitorum Field Manual as pdftotext prints it -> snapshot. Legends are left out."""
    out, sup, fac, unit, det, buf, size, allies = {}, False, None, None, None, [], '', False
    for ln in text.replace('\x08', '').replace('\f', '\n').split('\n'):
        ln = re.sub(r'\s+', ' ', re.sub(r'\ufffd+|\.{3,}|\u2026+', ' .. ', ln)).strip().replace('\u2011', '-').replace('\u2019', "'")
        if not ln or re.fullmatch(r'\d+', ln):
            continue
        if ln == 'LEGENDS FIELD MANUAL':
            break
        head = re.match(r'(INDEX|CODEX)(?: SUPPLEMENT)?:\s*(.*)$', ln)
        if head or sup:
            sup = bool(head) and not head[2]
            if not sup:
                fac = out.setdefault((gw.slug(head[2] if head else ln), head[1] if head else 'CODEX'), {'u': {}, 'd': {}})
            buf, size, unit, det, allies = [], '', None, None, False
            continue
        if fac is None:
            continue
        if ln == 'IMPERIUM KEYWORD':   # the second Imperial Agents list, for agents in other armies
            allies = True
        if re.fullmatch(r"[A-Z][A-Z :'&-]{4,}", ln):
            buf, size, unit = [], '', None
            continue
        p = re.fullmatch(r'(.*?) ?(?:\.\. ?)+(\+?)(?:\([+-]\d+\) )?([\d,]+) pts', ln)
        if p and p[2]:                 # an optional extra, not a unit
            buf = []
        elif p:
            label, pts = (size + ' ' + p[1]).strip(), gw.num(p[3])
            if re.match(r'\d', label):
                while len(buf) > 1 and len(' '.join(buf)) > 65:   # a paragraph above the first unit
                    buf.pop(0)
                unit = ' '.join(buf) or unit
                if not unit:
                    gw.die(f'no unit name for {ln!r}')
                if not allies:
                    u = fac['u'].setdefault(unit, {})
                    u[size_key(label, u)] = (pts, label)
            else:
                if len(buf) > 1:
                    gw.die(f'unclear detachment name {buf}')
                det = buf[0] if buf else det
                fac['d'].setdefault(det, {'dp': None, 'e': {}})['e'][p[1]] = pts
            buf, size = [], ''
        elif size or re.match(r'\d+ ', ln):
            size = (size + ' ' + ln).strip()
        else:
            buf.append(ln)
    # An Index next to a Codex is a preview of a codex that was not out yet: the Index is the list in force.
    return {'titan-legions' if f == 'adeptus-titanicus' else f: x for (f, book), x in out.items() if book == 'INDEX' or (f, 'INDEX') not in out}


# ---- reading the rules site ----

def from_site(pages, field='pts'):
    """{page: parse_points()} -> snapshot. field 'was' gives the prices of the version before."""
    out = {}
    for f, d in pages.items():
        s = out[f] = {'u': {}, 'd': {}}
        for n, tiers in d['units'].items():
            u = s['u'][n] = {}
            for t in tiers:
                if t['from'] == 1 and u:   # Imperial Agents: a second list, for agents in other armies
                    break
                part = {}
                for z in t['sizes']:
                    part[size_key(z['squad'], part)] = (z[field], z['squad'])
                u.update({k + (f"+{t['from']}" if t['from'] > 1 else ''): v for k, v in part.items()})
        for n, x in d['dets'].items():
            s['d'][n] = {'dp': x['dp'] if field == 'pts' else None, 'e': dict(x['enh'] if field == 'pts' else x['was'])}
    return out


def read_log(src):
    """slug > {e: [headlines of errata], q: number of FAQ answers} from one update-log page"""
    raw = gw.fetch(src).decode('utf-8', 'replace')
    txt = lambda h: re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', html.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'<button.*?</button>', '', h, flags=re.S))))).replace('\u2019', "'").strip()
    item = r'<div id="[^"]+" class="print:break-inside-avoid-page">'
    out, fac, sec = {}, None, None
    for m in re.finditer(rf'<h([123]) class="font-header([^"]*)"[^>]*>(.*?)</h\1>|{item}(.*?)(?={item}|<h[123] class="font-header|\Z)', raw, re.S):
        if m[1]:
            if 'text-4xl' in m[2]:
                fac = gw.slug(txt(m[3]))
                fac = LOG_FACTIONS.get(fac, fac)
            elif 'text-3xl' not in m[2]:
                sec = txt(m[3])
            continue
        x = out.setdefault(fac, {'e': [], 'q': 0})
        if sec == 'FAQs':
            x['q'] += 1
        else:
            t = re.sub(r"^[A-Z' ]{4,} - ", '', txt(m[4][:m[4].find('</div></span>')]))
            if t and len(t) > 110:
                t = t[:108].rsplit(' ', 1)[0].rstrip(',') + ' \u2026'
            if t and t not in x['e']:
                x['e'].append(t)
    if not out:
        gw.die(f'no entries found in {src}: its layout changed')
    return out


def live(version):
    """GW's current version, with last version's prices next to it"""
    pages = {}
    for p in gw.rules_home()[1]:
        pages[p] = gw.parse_points(gw.extract(f'{gw.RULES}/{p}'))
        if not pages[p]['units'] and 'titan' not in p:
            gw.die(f'no points found on {gw.RULES}/{p}: its layout changed')
        time.sleep(.3)
    text = gw.extract(f'{gw.RULES}/update-log')
    m = re.search(rf'^v{re.escape(version)} - (\w+ \d+, \d{{4}})$', text, re.M)
    if not m:
        gw.die(f'the update log has no date for v{version}')
    day = lambda t: datetime.datetime.strptime(t, '%B %d, %Y').date().isoformat()
    old = {v: day(d) for v, d in re.findall(r'^v([\d.]+) - (\w+ \d+, \d{4})$', text, re.M) if v != version}
    return {'version': version, 'date': day(m[1]), 'older': old, 'pages': pages, 'log': read_log(f'{gw.RULES}/update-log')}


def snapshot_live(store, version):
    f = pathlib.Path(store) / 'history' / f'v{version}.json'
    if f.exists():
        return f'v{version} already saved in {f}'
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(json.dumps(live(version), ensure_ascii=False), encoding='utf-8')
    return f'v{version} saved to {f}'


def snapshots(store):
    files = (pathlib.Path(store) / 'history').glob('v*.json')
    return sorted((json.loads(f.read_text(encoding='utf-8')) for f in files), key=lambda x: vnum(x['version']))


# ---- the history file ----

def vnum(v):
    return [int(x) for x in v.split('.')]


def put(row, i, value):
    """append a change; 0 = gone"""
    if (row[-1] if row else 0) != (value or 0):
        row += [i, value or 0]


def add(h, meta, snap, log=None):
    i = len(h['versions'])
    h['versions'].append(meta)
    for f, x in snap.items():
        if f in CHAPTERS and meta['e'] > 10:   # on the site, chapter pages repeat the whole Space Marines list
            main, had = snap['space-marines'], h['factions'].get(f, {'u': {}, 'd': {}})
            own = {gw.key(u['n']) for u in had['u'].values()}
            x = {'u': {n: s for n, s in x['u'].items() if gw.key(n) in own or s != main['u'].get(n)},
                 'd': {n: d for n, d in x['d'].items() if gw.key(n) in had['d'] or d != main['d'].get(n)}}
        if not x['u'] and f not in h['factions']:
            continue
        F = h['factions'].setdefault(f, {'name': NAMES.get(f) or title(f.replace('-', ' ').upper()), 'u': {}, 'd': {}})
        seen, raw = {}, {gw.key(n) for n in x['u']}
        for n, sizes in x['u'].items():
            k = canon(f, n)
            if k != gw.key(n) and k in raw:   # both names on one list: two datasheets
                k = gw.key(n)
            if k in seen:
                gw.die(f"{f} v{meta['v']}: {n!r} and {seen[k]!r} both read as {k!r}")
            seen[k] = n
            U = F['u'].setdefault(k, {'n': title(n), 's': {}})
            if gw.key(U['n']) != gw.key(n):
                U['n'] = title(n)
            for s, (pts, label) in sizes.items():
                put(U['s'].setdefault(s, []), i, pts)
                if not re.fullmatch(r'[\d-]+ models?', label):
                    U.setdefault('l', {})[s] = label
            for s, row in U['s'].items():
                if s not in sizes:
                    put(row, i, 0)
        for k, U in F['u'].items():
            if k not in seen:
                for row in U['s'].values():
                    put(row, i, 0)
        dets = {gw.key(n): (n, d) for n, d in x['d'].items()}
        for k, (n, d) in dets.items():
            D = F['d'].setdefault(k, {'n': title(n), 'dp': [], 'e': {}})
            if d['dp']:
                put(D['dp'], i, d['dp'])
            for en, pts in d['e'].items():
                put(D['e'].setdefault(gw.key(en), {'n': title(en), 'p': []})['p'], i, pts)
        for k, D in F['d'].items():
            now = {gw.key(e) for e in dets[k][1]['e']} if k in dets else set()
            if k not in dets and D['dp']:
                put(D['dp'], i, 0)
            for ek, E in D['e'].items():
                if ek not in now:
                    put(E['p'], i, 0)
    if log:
        h['log'][str(i)] = log


def save(h):
    FILE.write_text(json.dumps(h, separators=(',', ':'), ensure_ascii=False).replace('"factions":', '\n"factions":\n').replace('},"', '},\n"') + '\n', encoding='utf-8')


def add_live(h, d):
    have = {v['v'] for v in h['versions'] if v['e'] == 11}
    last = [v for v in h['versions'] if v['e'] == 11][-1:]
    gap = last and vnum(d['version'])[-1] - vnum(last[0]['v'])[-1] > 1
    before = next(iter(sorted(d['older'], key=vnum, reverse=True)), None)
    if before and before not in have and (not last or vnum(before) > vnum(last[0]['v'])):   # the version just replaced can be worked out from the changes printed on the site
        add(h, {'e': 11, 'v': before, 'd': d['older'][before], 'src': f'{gw.RULES}/update-log/{before}',
                'note': 'Worked out from the price changes GW printed next to the following version.' + ('' if last else ' GW does not keep 11th edition 1.0 to 1.5 (June to October 2026) online.')},
            from_site(d['pages'], 'was'), read_log(f'{gw.RULES}/update-log/{before}'))
        if not last:
            h['versions'][-1]['gap'] = 1
        gap = False
    meta = {'e': 11, 'v': d['version'], 'd': d['date'], 'src': gw.RULES}
    if gap:
        meta['note'] = f"Versions between {last[0]['v']} and {d['version']} were not recorded."
        meta['gap'] = 1
    add(h, meta, from_site(d['pages']), d['log'])


def append(store):
    h = json.loads(FILE.read_text(encoding='utf-8'))
    version = gw.rules_home()[0]
    last = h['versions'][-1]['v']
    if vnum(version) <= vnum(last):
        return f'nothing to add, v{last} is already in the file'
    snapshot_live(store, version)
    for d in snapshots(store):
        if vnum(d['version']) > vnum(last):
            add_live(h, d)
    save(h)
    return f"added up to v{version}, {len(h['versions'])} versions in {FILE.name}"


def backfill(store):
    h = {'about': ABOUT, 'versions': [], 'log': {}, 'factions': {}}
    for v, date, name in PDFS:
        with tempfile.NamedTemporaryFile(suffix='.pdf') as t:
            t.write(gw.fetch(gw.ASSETS + name))
            t.flush()
            text = subprocess.run(['pdftotext', '-enc', 'UTF-8', t.name, '-'], capture_output=True, check=True).stdout.decode('utf-8', 'replace')
        if f'VERSION {v}' not in text[:3000]:
            gw.die(f'{name} is not version {v}')
        meta = {'e': 10, 'v': v, 'd': date, 'src': gw.ASSETS + name.replace('&', '%26')}
        if v in MONTH_ONLY:
            meta['m'] = 1
        if v in MISSING:
            meta['note'] = f'GW no longer has {MISSING[v]} online in English' + ('.' if v == '1.13' else ', so their changes show up here.')
        snap = parse_pdf(text)
        print(v, sum(len(x['u']) for x in snap.values()), 'units')
        add(h, meta, snap)
    snapshot_live(store, gw.rules_home()[0])
    for d in snapshots(store):
        add_live(h, d)
    save(h)
    return f"{len(h['versions'])} versions, {len(FILE.read_bytes()) // 1024} KB"


if __name__ == '__main__':
    if sys.argv[1:] != ['backfill']:
        sys.exit(__doc__)
    print(backfill(gw.STORE))
