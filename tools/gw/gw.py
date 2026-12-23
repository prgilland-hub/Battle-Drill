#!/usr/bin/env python3
"""Pull Games Workshop's own 40k rules data and compare it with what Battle Drill was last checked against.

  python3 tools/gw/gw.py check            has GW published anything since the baseline? (two quick requests)
  python3 tools/gw/gw.py pull [--accept]  download what changed, diff it against the baseline, write the diffs
  python3 tools/gw/gw.py points [--faction "Death Guard"] [--out points.json]
                                          GW's current points against the app's library, unit by unit
  python3 tools/gw/gw.py embed app.html   put GW's current points into the app (the GW_PTS line), then rebuild with tools/build.py
  python3 tools/gw/gw.py fixes app.html   put the rule changes in tools/gw/changes/*.json into the app (the GW_FIX line), then rebuild
  python3 tools/gw/gw.py history          add GW's current points to the app's History tab (embed does this too)
  python3 tools/gw/gw.py diff NAME FILE   diff one document by hand (.pdf, .html, .txt or URL)
  python3 tools/gw/gw.py status           what the baseline is

Sources, both official:
  - downloads feed: the JSON search behind the Warhammer Community downloads page. Lists every PDF with its date.
  - rules site (40k-rules.warhammer-community.com): points per faction, core rules and the update log as plain HTML.

--accept makes what was just read the new baseline. Exit code: 0 no change, 1 changes found, 2 error.

sources.json (in git) holds only names, dates and hashes. The text itself is GW's copyright and this repository is
public, so it goes to --store, default $BD_GW_STORE or /mnt/project-files/data/gw-baseline.
PDFs need pdftotext (poppler) or pypdf; everything else is standard library.
"""
import argparse, datetime, difflib, hashlib, html.parser, json, os, pathlib, re, shutil, subprocess, sys, tempfile, time, unicodedata, urllib.parse, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
STATE = HERE / 'sources.json'
STORE = os.environ.get('BD_GW_STORE', '/mnt/project-files/data/gw-baseline')
FEED = 'https://www.warhammer-community.com/api/search/downloads/'
FEED_QUERY = {'index': 'downloads_v2', 'searchTerm': '', 'gameSystem': 'warhammer-40000', 'language': 'english'}
ASSETS = 'https://assets.warhammer-community.com/'
RULES = 'https://40k-rules.warhammer-community.com/en'
SKIP_CATEGORIES = {'terrain-area-footprints', 'miscellaneous'}   # printable templates: no rules text


def die(msg):
    print('error: ' + msg, file=sys.stderr)
    sys.exit(2)


def load_state():
    return json.loads(STATE.read_text(encoding='utf-8')) if STATE.exists() else {'rules_version': None, 'documents': {}}


def save_state(s):
    STATE.write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n', encoding='utf-8')


class Page(html.parser.HTMLParser):
    """Visible text, one block element per line, and links."""
    SKIP = {'script', 'style', 'noscript', 'svg', 'template'}
    INLINE = {'a', 'b', 'i', 'em', 'strong', 'span', 'sup', 'sub', 'u', 'small', 'abbr'}

    def __init__(self):
        super().__init__()
        self.out, self.links, self.skip = [], [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.SKIP:
            self.skip += 1
        if tag == 'a':
            self.links.append(dict(attrs).get('href') or '')
        if tag in ('td', 'th'):
            self.out.append(' ')
        elif tag not in self.INLINE:
            self.out.append('\n')

    def handle_endtag(self, tag):
        if tag in self.SKIP and self.skip:
            self.skip -= 1
        if tag not in self.INLINE and tag not in ('td', 'th'):
            self.out.append('\n')

    def handle_data(self, data):
        if not self.skip:
            self.out.append(re.sub(r'\s+', ' ', data))


def read_page(text):
    p = Page()
    p.feed(text)
    p.close()
    return ''.join(p.out), p.links


def fetch(src, body=None):
    if re.match(r'https?://', src):
        head = {'User-Agent': 'Mozilla/5.0 (compatible; rules-diff/1.0)'}
        if body is not None:
            head['Content-Type'] = 'application/json'
        req = urllib.request.Request(urllib.parse.quote(src, safe=':/?&=%#+,'), headers=head, data=json.dumps(body).encode() if body is not None else None)
        for attempt in (1, 2, 3):
            try:
                with urllib.request.urlopen(req, timeout=90) as r:
                    return r.read()
            except OSError as e:
                if attempt == 3 or getattr(e, 'code', 500) < 500:
                    die(f'could not fetch {src}: {e}')
                time.sleep(3 * attempt)
    try:
        return pathlib.Path(src).read_bytes()
    except OSError as e:
        die(str(e))


def pdf_text(raw):
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'in.pdf')
        pathlib.Path(f).write_bytes(raw)
        if shutil.which('pdftotext'):
            r = subprocess.run(['pdftotext', '-enc', 'UTF-8', f, '-'], capture_output=True)
            if r.returncode:
                die('pdftotext: ' + r.stderr.decode('utf-8', 'replace').strip())
            return r.stdout.decode('utf-8', 'replace')
        try:
            import pypdf
        except ImportError:
            die('install poppler-utils (pdftotext) or pypdf to read PDFs')
        return '\n'.join(p.extract_text() or '' for p in pypdf.PdfReader(f).pages)


def normalise(text):
    """Drop layout noise so a re-export of the same rules does not show up as a change."""
    text = unicodedata.normalize('NFKC', text).translate(str.maketrans('‘’“”–—‑‐', '\'\'""----')).replace('\u00ad', '')
    lines = []
    for ln in text.replace('\f', '\n').split('\n'):
        ln = re.sub(r'\s+', ' ', re.sub(r'[.\ufffd]{3,}', ' ', ln)).strip()
        if ln and not re.fullmatch(r'\d{1,3}', ln):   # bare page numbers
            lines.append(ln)
    return '\n'.join(lines) + '\n'


def extract(src):
    raw = fetch(src)
    if raw[:5] == b'%PDF-':
        text = pdf_text(raw)
    else:
        text = raw.decode('utf-8', 'replace')
        if re.search(r'<(!doctype html|html|body)\b', text[:5000], re.I):
            text = read_page(text)[0]
    out = normalise(text)
    if len(out) < 200:
        die(f'only {len(out)} characters of text in {src}: a scan, or a page that needs JavaScript. Save the page from a browser and pass the file.')
    return out


def digest(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower().replace("'", '')).strip('-')


def feed():
    """{name: {date, source}} for every PDF with rules in it. Keyed by title: GW's own slugs repeat."""
    try:
        d = json.loads(fetch(FEED, FEED_QUERY))
        docs = {slug(h['id']['title']): {'date': h['id']['last_updated'], 'source': ASSETS + h['id']['file']}
                for h in d['hits'] if not SKIP_CATEGORIES & set(h.get('download_categories') or [])}
    except (ValueError, KeyError, TypeError) as e:
        die(f'the downloads feed no longer has the expected layout ({e!r}); look at its requests in a browser')
    if not docs or d.get('totalPages', 1) > 1:
        die(f"downloads feed returned {len(docs)} documents on {d.get('totalPages')} pages: check FEED_QUERY")
    return docs


def rules_home():
    """(site version, [faction page slugs])"""
    text, links = read_page(fetch(RULES).decode('utf-8', 'replace'))
    v = re.search(r'\bv(\d+\.\d+)\b', text)
    pages = sorted({l.split('/en/')[1] for l in links if re.fullmatch(r'/en/[a-z-]+', l)} - {'core-rules', 'update-log'})
    if not v or not pages:
        die('no version or faction pages found on the rules site: its layout changed')
    return v.group(1), pages


def compare(s, name, new, store, context=2):
    """(changed, summary, diff text)"""
    rec, f = s['documents'].get(name), pathlib.Path(store) / (name + '.txt')
    if not rec or not rec.get('sha256'):
        return True, f'new document, {len(new.splitlines())} lines', ''
    if rec['sha256'] == digest(new):
        return False, 'no change in the text', ''
    if not f.exists():
        return True, f'changed, but the baseline text is missing from {f}, so no line-by-line diff', ''
    old = f.read_text(encoding='utf-8')
    if digest(old) != rec['sha256']:
        print(f'warning: {f} is not the text recorded in sources.json', file=sys.stderr)
    d = list(difflib.unified_diff(old.splitlines(), new.splitlines(), 'baseline', 'new', lineterm='', n=context))
    return True, f"{sum(x[0] == '+' for x in d[2:])} lines added, {sum(x[0] == '-' for x in d[2:])} removed", '\n'.join(d) + '\n'


def record(s, name, text, store, date, source):
    f = pathlib.Path(store) / (name + '.txt')
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text, encoding='utf-8')
    s['documents'][name] = {'date': date, 'source': source, 'sha256': digest(text)}


def pending(s):
    """What GW has now that the baseline does not: (version, rules pages to read, {pdf name: entry}, [gone])"""
    docs, (version, pages) = feed(), rules_home()
    old = s['documents']
    pdfs = {k: d for k, d in docs.items() if k not in old or (old[k]['date'], old[k]['source']) != (d['date'], d['source'])}
    gone = [k for k, d in old.items() if d['source'].startswith(ASSETS) and k not in docs]
    names = ['core-rules', 'update-log'] + pages
    site = names if version != s.get('rules_version') else [n for n in names if 'site-' + n not in old]
    return version, site, pdfs, gone


def cmd_check(a):
    s = load_state()
    version, site, pdfs, gone = pending(s)
    if version != s.get('rules_version'):
        print(f"Rules site: v{s.get('rules_version')} -> v{version}")
    elif site:
        print('New pages on the rules site:', ', '.join(site))
    for k, d in sorted(pdfs.items()):
        print(f"{'Updated' if k in s['documents'] else 'New'} PDF: {k} ({d['date']})")
    for k in gone:
        print('Withdrawn PDF:', k)
    if version != s.get('rules_version'):
        import history
        try:
            print('Points history:', history.snapshot_live(a.store, version))
        except (SystemExit, Exception) as e:   # keeping a copy must never stop the alert
            print('Points history: could not save this version,', e, file=sys.stderr)
    if not (site or pdfs or gone):
        print(f"No change. Rules site v{version}, newest PDF {max((d['date'] for d in s['documents'].values() if d['source'].startswith(ASSETS)), key=lambda x: x[::-1])}")
        return 0
    return 1


def cmd_pull(a):
    s = load_state()
    version, site, pdfs, gone = pending(s)
    if a.all:
        site = ['core-rules', 'update-log'] + rules_home()[1]
    todo = [('site-' + n, {'date': 'v' + version, 'source': f'{RULES}/{n}'}) for n in site] + sorted(pdfs.items())
    out = pathlib.Path(a.store) / 'diffs' / datetime.date.today().isoformat()
    for name, d in todo:
        text = extract(d['source'])
        if name.startswith('site-'):
            text = re.sub(r'\s*[\u25b2\u25bc](?:\s*\([+-][\d,]+\))?', '', text)   # change arrows vanish at the next update
        changed, summary, diff = compare(s, name, text, a.store)
        print(f'{name}: {summary}')
        if diff:
            out.mkdir(parents=True, exist_ok=True)
            (out / (name + '.diff')).write_text(diff, encoding='utf-8')
        if a.accept:
            record(s, name, text, a.store, d['date'], d['source'])
        time.sleep(.3)
    for k in gone:
        print(f'{k}: withdrawn by GW')
        if a.accept:
            del s['documents'][k]
    if out.exists():
        print('diffs in', out)
    if a.accept:
        s['rules_version'], s['recorded'] = version, datetime.date.today().isoformat()
        save_state(s)
        print('baseline recorded: rules site v' + version)
    return int(bool(todo or gone))


def cmd_diff(a):
    changed, summary, diff = compare(load_state(), a.name, extract(a.source), a.store, a.context)
    print(diff + f'{a.name}: {summary}')
    return int(changed)


def key(name):
    return re.sub(r'[^a-z0-9]+', ' ', unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode().lower().replace("'", '')).strip()


CHANGE = r'(?:[\u25b2\u25bc]\s*)?(?:\(([+-][\d,]+)\)\s*)?([\d,]+) pts'


def num(t):
    return int(t.replace(',', ''))


def parse_points(text):
    """One faction page -> {'units': {name: [{'from': 1, 'to': 2, 'sizes': [{'squad', 'models', 'pts', 'was'}]}]},
    'dets': {name: {'dp', 'enh': {name: pts}, 'was': {name: pts}}}, 'gear': {unit: {weapon: pts each}}, 'odd': [price lines not understood]}. 'was' undoes the change GW shows next to a price."""
    r = {'units': {}, 'dets': {}, 'gear': {}, 'odd': []}
    unit = det = prev = name_of = None
    for ln in text.split('\n'):
        name = ln.rstrip('\u25b2\u25bc ')
        tier = re.fullmatch(r'YOUR (?:(\d+)(?:ST|ND|RD|TH) )?(?:TO (\d+)(?:ST|ND|RD|TH) |(\+) )?UNITS? COSTS?', ln)
        dp = re.fullmatch(r'(.+?)\s*(\d)DP', name)
        size = re.fullmatch(r'(\d+ \D+?(?:, \d+ \D+?)*)\s*' + CHANGE, ln)
        price = re.fullmatch(r'(.+?)\s*' + CHANGE, ln)
        if tier:
            if tier.group(1) in (None, '1'):
                unit = r['units'].setdefault(prev, [])
                name_of = prev
            lo = int(tier.group(1) or 1)
            hi = int(tier.group(2)) if tier.group(2) else None if tier.group(3) or not tier.group(1) else lo
            if unit is not None:
                unit.append({'from': lo, 'to': hi, 'sizes': []})
            det = None
        elif dp:
            det = r['dets'].setdefault(dp.group(1), {'dp': int(dp.group(2)), 'enh': {}, 'was': {}})
        elif size and unit:
            pts = num(size.group(3))
            unit[-1]['sizes'].append({'squad': size.group(1), 'models': sum(map(int, re.findall(r'\d+', size.group(1)))),
                                      'pts': pts, 'was': pts - num(size.group(2) or '0')})
        elif price and det is not None:
            e, pts = re.sub(r'\s*\(Upgrade\)$', '', price.group(1)), num(price.group(3))
            det['enh'][e], det['was'][e] = pts, pts - num(price.group(2) or '0')
        elif price and ln.startswith('per ') and unit:
            r['gear'].setdefault(name_of, {})[price.group(1)[4:]] = num(price.group(3))
        elif price:
            r['odd'].append(ln)
        prev = name
    return r


def cmd_points(a):
    lib = [x.get('data', x) for x in json.loads(pathlib.Path(a.lib).read_text(encoding='utf-8'))]
    dets = json.loads(pathlib.Path(a.dets).read_text(encoding='utf-8')) if a.dets else []
    version, pages = rules_home()
    chapters = [p for p in pages if p in ('black-templars', 'blood-angels', 'dark-angels', 'deathwatch', 'space-marines', 'space-wolves')]
    facs = sorted({u['faction'] for u in lib if not a.faction or u['faction'].lower() == a.faction.lower()})
    if not facs:
        die(f'no datasheets for faction {a.faction!r}')
    gw, total = {}, [0, 0, 0]

    def page(p):
        if p not in gw:
            gw[p] = parse_points(extract(f'{RULES}/{p}'))
            if not gw[p]['units'] or not all(z['sizes'] for t in gw[p]['units'].values() for z in t):
                die(f'no points found on {RULES}/{p}: its layout changed')
            for x in gw[p]['odd']:
                print(f'warning: {p}: price line not understood: {x}', file=sys.stderr)
            time.sleep(.3)
        return gw[p]
    for fac in facs:
        own = slug(fac)
        use = ([own] if own in pages else []) + ([c for c in chapters if c != own] if own in chapters or fac in ('Salamanders',) else [])
        if not use:
            print(f'{fac}: no page on the rules site')
            continue
        units, enh = {}, {}
        for p in use:
            for n, t in page(p)['units'].items():
                units.setdefault(key(n), t)
            for n, d in page(p)['dets'].items():
                enh.setdefault(key(n), d)
        rows, missing = [], []
        for u in sorted((u for u in lib if u['faction'] == fac), key=lambda u: u['name']):
            t = units.get(key(u['name']))
            if not t:
                if not u.get('legends'):
                    missing.append(u['name'])
                continue
            total[1] += 1
            z = next((z for z in t[0]['sizes'] if z['models'] == u.get('models')), t[0]['sizes'][0])
            if z['pts'] != u.get('pts'):
                total[0] += 1
                total[2] += z['was'] == u.get('pts')
                rows.append(f"  {u['name']} ({z['squad']}): {u.get('pts')} -> {z['pts']}")
        for d in dets:
            g = enh.get(key(d['name'])) if d['faction'] == fac else None
            if g:
                if d.get('dp') != g['dp']:
                    rows.append(f"  {d['name']}: {d.get('dp')} DP -> {g['dp']} DP")
                e = {key(n): p for n, p in g['enh'].items()}
                rows += [f"  {d['name']} / {x['name']}: {x.get('pts')} -> {e[key(x['name'])]}" for x in d.get('enh', []) if key(x['name']) in e and e[key(x['name'])] != x.get('pts')]
        print(f"{fac}: {len(rows)} different" + (f"; {len(missing)} not on GW's page" if missing else ''))
        print('\n'.join(rows + (['  not on page: ' + ', '.join(missing)] if missing and a.missing else [])))
    print(f'\nRules site v{version}: {total[0]} of {total[1]} matched datasheets differ ({total[2]} of them hold the price from before this update)')
    if a.out:
        pathlib.Path(a.out).write_text(json.dumps({'version': version, 'factions': gw}, indent=1, ensure_ascii=False), encoding='utf-8')
        print('wrote', a.out)
    return int(total[0] > 0)


def leaders_from_log(log):
    """(names with Strategic Commander, [[unit names], old ability]) for the abilities the update log replaces with Tactical Leader"""
    lines, sc, tl = log.split('\n'), set(), []
    for a, b in zip(lines, lines[1:]):
        a = re.sub(r"^[A-Z' ]+ - ", '', a)
        if b.startswith("Add 'Strategic Commander'") and a.endswith(' - Faction Abilities'):
            sc |= {key(n) for n in a[:-len(' - Faction Abilities')].split(', ')}
        elif b.startswith("Replace with the following: 'Tactical Leader") and a.endswith(' Ability'):
            *names, last = re.sub(r' - (?=[^-]*$)', ', ', a[:-len(' Ability')]).split(', ')
            tl.append([sorted(key(n) for n in names), key(last)])
    return sorted(sc), tl


CHANGES = HERE / 'changes'
WEAPON_KEY = {'A': 'A', 'BS': 'skill', 'WS': 'skill', 'S': 'S', 'AP': 'AP', 'D': 'D', 'R': 'range'}
WEAPON_FLAG = {'torrent': 'torrent', 'blast': 'blast', 'heavy': 'heavy', 'assault': 'assault', 'ignores cover': 'ignoresCover', 'twin-linked': 'twin',
               'devastating wounds': 'dev', 'lethal hits': 'lethal', 'lance': 'lance'}
WEAPON_NUMBER = {'rapid fire': 'rapid', 'sustained hits': 'sustained', 'melta': 'melta'}


def weapon_keyword(k):
    """'melta 2' -> {'melta': 2}, 'torrent' -> {'torrent': True}, anything else -> an extra keyword kept as text"""
    m = re.match(r'^(.+?) (\d+)$', k)
    if m and m.group(1) in WEAPON_NUMBER:
        return {WEAPON_NUMBER[m.group(1)]: int(m.group(2))}
    if k in WEAPON_FLAG:
        return {WEAPON_FLAG[k]: True}
    if k == 'extra attacks':
        return {'extra': True, 'xkw': ['Extra Attacks']}
    if not re.match(r'^(hazardous|pistol|close-quarters|psychic|precision|(blast|cleave) \d|anti-[a-z]+ \d\+)$', k):
        die(f'weapon keyword not understood: {k}')
    return {'xkw': [k.upper() if re.match(r'^(blast|cleave) ', k) else k]}


def weapon_stats(text):
    out = {}
    for t in text.split():
        k, _, v = t.partition('=')
        if k not in WEAPON_KEY or not v:
            die(f'weapon value not understood: {t}')
        out[WEAPON_KEY[k]] = v if k in ('A', 'D') else int(v)
    return out


def weapon_change(spec):
    """'A=5 WS=3 S=14 AP=4 D=6 | lance' is a whole profile; '~S=7' changes only that value; '+assault -melta' only keywords"""
    if spec[0] in '+-':
        out = {}
        for sign, k in re.findall(r'([+-])((?:[^+\s-]|-(?=\w)|\s(?![+-]))+)', spec):
            if sign == '-':
                out.setdefault('r', []).append(WEAPON_NUMBER.get(k) or WEAPON_FLAG.get(k, k))
                continue
            for f, v in weapon_keyword(k).items():
                if f == 'xkw':
                    out.setdefault('a', []).extend(v)
                else:
                    out.setdefault('s', {})[f] = v
        return out
    if spec[0] == '~':
        return {'s': weapon_stats(spec[1:])}
    if '|' not in spec:
        die(f'write a whole weapon profile as "values | keywords": {spec}')
    stats, _, kws = spec.partition('|')
    out = weapon_stats(stats)
    if not {'A', 'skill', 'S', 'AP', 'D'} <= set(out):
        die(f'weapon profile is missing a value: {spec}')
    for k in filter(None, (x.strip() for x in kws.split(','))):
        for f, v in weapon_keyword(k).items():
            out[f] = out.get(f, []) + v if f == 'xkw' else v
    return {'z': 1, 's': out}


def new_weapon(name, spec):
    return {'name': name, **weapon_change(spec)['s']}


def short(o, names):
    """rename the readable field names of a change file to the short ones in GW_FIX; an unknown field is an error, not a silent skip"""
    if o is None:
        return None
    for k in o:
        if k not in names:
            die(f'unknown field in a change file: {k}')
    return {names[k]: v for k, v in o.items()}


def cmd_fixes(a):
    """Write one line, const GW_FIX = {...}, into the app from tools/gw/changes/*.json."""
    out = {}
    for f in sorted(CHANGES.glob('*.json')):
        d = json.loads(f.read_text(encoding='utf-8'))
        units, dets = {}, {}
        for n, u in d.get('units', {}).items():
            x = {}
            for k, v in u.items():
                if k == 'weapons':
                    x['w'] = {key(w): weapon_change(s) for w, s in v.items()}
                elif k == 'swap':
                    x['sw'] = [{'from': [key(w) for w in z['from']], 'to': [new_weapon(w, s) for w, s in z['to'].items()]} for z in v]
                elif k == 'options':
                    x['o'] = {key(c): [{'melee': 'range' not in new_weapon(w, s), 'w': new_weapon(w, s)} for w, s in ws.items()] for c, ws in v.items()}
                elif k == 'abilities':
                    x['ab'] = {key(b): short(t, {'name': 'n', 'text': 't', 'fx': 'x', 'sub': 'sub'}) for b, t in v.items()}
                elif k == 'add_abilities':
                    x['add'] = [short(t, {'name': 'n', 'text': 't', 'fx': 'x'}) for t in v]
                elif k in ('keywords', 'remove_keywords', 'inv'):
                    x[{'keywords': 'kw', 'remove_keywords': 'kwx', 'inv': 'inv'}[k]] = v
                else:
                    die(f'{f.name}: {n}: unknown field {k}')
            units[n if n[0] == '*' else key(n)] = x
        for n, t in d.get('detachments', {}).items():
            x = short(t, {'rule': 'r', 'effects': 'e', 'stratagems': 's', 'enhancements': 'h', 'note': 'note'})
            if 'r' in x:
                x['r'] = short(x['r'], {'text': 't', 'sub': 'sub', 'add': 'add'})
            if 's' in x:
                x['s'] = {key(b): short(v, {'name': 'n', 'cp': 'cp', 'when': 'when', 'text': 't', 'sub': 'sub'}) for b, v in x['s'].items()}
            if 'h' in x:
                x['h'] = {key(b): {'k': b, **short(v, {'name': 'n', 'text': 't', 'sub': 'sub', 'fx': 'x', 'upgrade': 'up'})} for b, v in x['h'].items()}
            dets[key(n)] = x
        out[f.stem] = {k: v for k, v in (('u', units), ('d', dets)) if v}
        for o in units.values():
            for ab in list(o.get('ab', {}).values()) + o.get('add', []):
                if ab and not (ab.get('t') or ab.get('sub') or ab.get('n') or ab.get('x')):
                    die(f'{f.name}: an ability change says nothing')
    line = 'const GW_FIX = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';'
    app = pathlib.Path(a.app)
    s = app.read_text(encoding='utf-8')
    s2, n = re.subn(r'^const GW_FIX = .*;$', lambda m: line, s, flags=re.M)
    if n != 1:
        die('the GW_FIX line was not found exactly once in the app')
    app.write_text(s2, encoding='utf-8')
    print(f'wrote rule changes for {len(out)} factions, {len(line) // 1024} KB. Now run: python3 tools/build.py {a.app}')


def cmd_embed(a):
    """Write one line, const GW_PTS = {...}, into the app: prices by faction page, unit size and how many of the unit you already have."""
    version, pages = rules_home()
    log = extract(f'{RULES}/update-log')
    m = re.search(rf'^v{re.escape(version)} - (\w+ \d+, \d{{4}})$', log, re.M)
    if not m:
        die(f'the update log has no date for v{version}')
    date = datetime.datetime.strptime(m.group(1), '%B %d, %Y').date().isoformat()
    sc, tl = leaders_from_log(log)
    if not sc:
        die('no Strategic Commander units found in the update log: its wording changed')
    units, dets, gear = {}, {}, {}
    for p in pages:
        d = parse_points(extract(f'{RULES}/{p}'))
        if not d['units'] and p not in ('titan-legions', 'chaos-titan-legions'):
            die(f'no points found on {RULES}/{p}: its layout changed')
        for x in d['odd']:
            print(f'warning: {p}: price line not understood: {x}', file=sys.stderr)
        u = units[p] = {}
        for n, tiers in d['units'].items():
            if not tiers or not all(t['sizes'] for t in tiers):
                die(f'{p}: no price read for {n}')
            row = []
            for t in tiers:
                sizes = {}
                for z in t['sizes']:
                    sizes.setdefault(z['models'], z['pts'])
                row.append([t['from'], [x for kv in sorted(sizes.items()) for x in kv]])
            u[key(n)] = row
        if d['gear']:
            gear[p] = {key(n): {key(w): c for w, c in x.items()} for n, x in d['gear'].items()}
        dets[p] = {key(n): [x['dp'], {key(e): c for e, c in x['enh'].items()}] for n, x in d['dets'].items()}
        time.sleep(.3)
    line = 'const GW_PTS = ' + json.dumps({'v': version, 'date': date, 'u': units, 'd': dets, 'w': gear, 'sc': sc, 'tl': tl}, separators=(',', ':'), ensure_ascii=True) + ';'
    f = pathlib.Path(a.app)
    old = f.read_text(encoding='utf-8')
    new, n = re.subn(r'^const GW_PTS = .*$', lambda _: line, old, flags=re.M)
    if n != 1:
        die(f'{f} has {n} "const GW_PTS = " lines, expected 1')
    f.write_text(new, encoding='utf-8')
    import history
    print('Points history:', history.append(a.store))
    print(f'v{version} ({date}): {sum(map(len, units.values()))} units and {sum(len(x) for g in gear.values() for x in g.values())} wargear prices in {f}. Now run python3 tools/build.py {f}')
    return 0


def cmd_history(a):
    import history
    print(history.append(a.store))
    return 0


def cmd_status(a):
    s = load_state()
    print(f"rules site v{s.get('rules_version')}, recorded {s.get('recorded')}")
    for k, d in sorted(s['documents'].items()):
        print(f"{k}: {d['date']}")
    return 0


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest='cmd', required=True)
    sub.add_parser('check')
    c = sub.add_parser('pull')
    c.add_argument('--accept', action='store_true', help='make what was read the new baseline')
    c.add_argument('--all', action='store_true', help='read every rules-site page even if the version is unchanged')
    c = sub.add_parser('diff')
    c.add_argument('name')
    c.add_argument('source')
    c.add_argument('--context', type=int, default=2)
    c = sub.add_parser('points')
    c.add_argument('--lib', default='/mnt/project-files/data/lib.json')
    c.add_argument('--dets', default='/mnt/project-files/data/dets.json')
    c.add_argument('--faction')
    c.add_argument('--missing', action='store_true', help="list library units GW's page does not have")
    c.add_argument('--out', help='also save every price, all unit sizes and repeat-unit tiers, as JSON')
    c = sub.add_parser('embed')
    c.add_argument('app')
    c = sub.add_parser('fixes')
    c.add_argument('app')
    sub.add_parser('history')
    sub.add_parser('status')
    for c in sub.choices.values():
        c.add_argument('--store', default=STORE)
    a = p.parse_args()
    sys.exit(globals()['cmd_' + a.cmd](a))


if __name__ == '__main__':
    main()
