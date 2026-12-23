"""Offline checks for tools/gw/gw.py: python3 tools/tests/gw_test.py"""
import json, pathlib, sys, tempfile, unittest
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / 'gw'))
import gw, history

PAGE = '''<html><body><h2>DETACHMENTS</h2><div><span>CHAMPIONS OF ROT</span><span>2DP</span></div><div>ENHANCEMENTS</div>
<ul><li><span>Old Horn</span><span>▼ (-15) 20 pts</span></li><li><span>Rusty Bell (Upgrade)</span><span>15 pts</span></li></ul><h2>UNITS</h2>
<div><span>BIG WALKERS</span><span>▲</span></div><div>YOUR 1ST TO 2ND UNITS COST</div><ul><li><span>3 models</span><span>115 pts</span></li>
<li><span>10 models</span><span>▲ (+20) 1,390 pts</span></li></ul><div>YOUR 3RD + UNIT COSTS</div><ul><li><span>3 models</span><span>145 pts</span></li></ul>
<div>WARGEAR OPTIONS</div><ul><li><span>per Big Gun</span><span>15 pts</span></li></ul>
<div>MIXED SQUAD</div><div>YOUR UNIT COSTS</div><ul><li><span>1 Sergeant, 4 Scouts, 5 Troopers</span><span>160 pts</span></li></ul></body></html>'''


class T(unittest.TestCase):
    def test_points(self):
        r = gw.parse_points(gw.normalise(gw.read_page(PAGE)[0]))
        self.assertEqual(r['dets'], {'CHAMPIONS OF ROT': {'dp': 2, 'enh': {'Old Horn': 20, 'Rusty Bell': 15}, 'was': {'Old Horn': 35, 'Rusty Bell': 15}}})
        self.assertEqual(sorted(r['units']), ['BIG WALKERS', 'MIXED SQUAD'])
        first, later = r['units']['BIG WALKERS']
        self.assertEqual((first['from'], first['to'], later['from'], later['to']), (1, 2, 3, None))
        self.assertEqual(first['sizes'][1], {'squad': '10 models', 'models': 10, 'pts': 1390, 'was': 1370})
        self.assertEqual(r['units']['MIXED SQUAD'][0]['sizes'][0]['models'], 10)
        self.assertEqual(r['gear'], {'BIG WALKERS': {'Big Gun': 15}})
        self.assertEqual(r['odd'], [])

    def test_history(self):
        pdf = """CODEX: DEATH GUARD
Plague Marines\n5 models\ufffd\ufffd\ufffd 90 pts\n10 models\ufffd\ufffd\ufffd(+10) 180 pts\nDeath Guard Rhino\n1 model\ufffd\ufffd 80 pts
Long Name\nOver Two Lines\n1 model\ufffd\ufffd 50 pts\nSide Gun\ufffd\ufffd +20 pts
DETACHMENT ENHANCEMENTS\nPlague Company\nThe Droning\ufffd\ufffd 10 pts\nLEGENDS FIELD MANUAL\nOld Thing\n1 model\ufffd\ufffd 10 pts"""
        a = history.parse_pdf(pdf)
        self.assertEqual(sorted(a['death-guard']['u']), ['Death Guard Rhino', 'Long Name Over Two Lines', 'Plague Marines'])
        h = {'versions': [], 'log': {}, 'factions': {}}
        history.add(h, {'e': 10, 'v': '4.3'}, a)
        sizes = lambda pts, was: [{'squad': '5 models', 'models': 5, 'pts': pts, 'was': was}]
        page = {'units': {'PLAGUE MARINES': [{'from': 1, 'to': 2, 'sizes': sizes(100, 90)}, {'from': 3, 'to': None, 'sizes': sizes(110, 100)}],
                          'CHAOS RHINO': [{'from': 1, 'to': None, 'sizes': [{'squad': '1 model', 'models': 1, 'pts': 75, 'was': 75}]}]}, 'dets': {}}
        read, history.read_log = history.read_log, lambda src: {}
        try:
            history.add_live(h, {'version': '1.7', 'date': '2026-12-09', 'older': {'1.6': '2026-10-23'}, 'pages': {'death-guard': page}, 'log': {}})
        finally:
            history.read_log = read
        u = h['factions']['death-guard']['u']
        self.assertEqual([v['v'] for v in h['versions']], ['4.3', '1.6', '1.7'])
        self.assertEqual(u['plague marines']['s'], {'5': [0, 90, 2, 100], '10': [0, 180, 1, 0], '5+3': [1, 100, 2, 110]})
        self.assertEqual((u['rhino']['n'], u['rhino']['s']), ('Chaos Rhino', {'1': [0, 80, 1, 75]}))
        self.assertEqual(u['long name over two lines']['s'], {'1': [0, 50, 1, 0]})
        self.assertEqual(h['factions']['death-guard']['d']['plague company']['e']['the droning']['p'], [0, 10, 1, 0])

    def test_compare(self):
        with tempfile.TemporaryDirectory() as d:
            s = {'documents': {}}
            self.assertTrue(gw.compare(s, 'x', 'a\nb\n', d)[0])
            gw.record(s, 'x', 'a\nb\n', d, '01/01/2026', 'src')
            self.assertFalse(gw.compare(s, 'x', 'a\nb\n', d)[0])
            changed, summary, diff = gw.compare(s, 'x', 'a\nc\n', d)
            self.assertTrue(changed and '-b' in diff and '+c' in diff, summary)

    def test_normalise(self):
        self.assertEqual(gw.normalise('It’s  here ...... 12\n\n 7 \nBloat‐drone\f'), "It's here 12\nBloat-drone\n")

    def test_leaders(self):
        log = ("ORKS - Warboss, Big Mek - Faction Abilities\nAdd 'Strategic Commander'.\n"
               "Lord of Rot - Old Trick Ability\nReplace with the following: 'Tactical Leader: ...'\n")
        self.assertEqual(gw.leaders_from_log(log), (sorted(map(gw.key, ['Warboss', 'Big Mek'])), [[[gw.key('Lord of Rot')], gw.key('Old Trick')]]))


    def test_fixes(self):
        ns = lambda a: type('A', (), {'app': str(a)})
        with tempfile.TemporaryDirectory() as d:
            app = pathlib.Path(d) / 'app.html'
            app.write_text('x\nconst GW_FIX = {};\ny\n', encoding='utf-8')
            gw.cmd_fixes(ns(app))
            line = app.read_text(encoding='utf-8').split('\n')[1]
            data = json.loads(line[len('const GW_FIX = '):-1])
            self.assertGreaterEqual(len(data), 19)
            self.assertEqual(data["space-marines"]['u']['outrider squad']['w']['twin bolt rifle']['s'], {'skill': 3})


unittest.main()
