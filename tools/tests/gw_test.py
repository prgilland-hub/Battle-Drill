"""Offline checks for tools/gw/gw.py: python3 tools/tests/gw_test.py"""
import json, pathlib, sys, tempfile, unittest
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / 'gw'))
import gw

PAGE = '''<html><body><h2>DETACHMENTS</h2><div><span>CHAMPIONS OF ROT</span><span>2DP</span></div><div>ENHANCEMENTS</div>
<ul><li><span>Old Horn</span><span>▼ (-15) 20 pts</span></li><li><span>Rusty Bell (Upgrade)</span><span>15 pts</span></li></ul><h2>UNITS</h2>
<div><span>BIG WALKERS</span><span>▲</span></div><div>YOUR 1ST TO 2ND UNITS COST</div><ul><li><span>3 models</span><span>115 pts</span></li>
<li><span>10 models</span><span>▲ (+20) 1,390 pts</span></li></ul><div>YOUR 3RD + UNIT COSTS</div><ul><li><span>3 models</span><span>145 pts</span></li></ul>
<div>WARGEAR OPTIONS</div><ul><li><span>per Big Gun</span><span>15 pts</span></li></ul>
<div>MIXED SQUAD</div><div>YOUR UNIT COSTS</div><ul><li><span>1 Sergeant, 4 Scouts, 5 Troopers</span><span>160 pts</span></li></ul></body></html>'''


class T(unittest.TestCase):
    def test_points(self):
        r = gw.parse_points(gw.normalise(gw.read_page(PAGE)[0]))
        self.assertEqual(r['dets'], {'CHAMPIONS OF ROT': {'dp': 2, 'enh': {'Old Horn': 20, 'Rusty Bell': 15}}})
        self.assertEqual(sorted(r['units']), ['BIG WALKERS', 'MIXED SQUAD'])
        first, later = r['units']['BIG WALKERS']
        self.assertEqual((first['from'], first['to'], later['from'], later['to']), (1, 2, 3, None))
        self.assertEqual(first['sizes'][1], {'squad': '10 models', 'models': 10, 'pts': 1390, 'was': 1370})
        self.assertEqual(r['units']['MIXED SQUAD'][0]['sizes'][0]['models'], 10)
        self.assertEqual(r['gear'], {'BIG WALKERS': {'Big Gun': 15}})
        self.assertEqual(r['odd'], [])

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
