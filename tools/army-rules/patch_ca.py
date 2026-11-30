#!/usr/bin/env python3
"""Combat Patrol army rules: python3 patch_ca.py app.html ca.js  (edits app.html in place)"""
import sys
p, modp = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read(); mod = open(modp, encoding='utf-8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    assert c == n, (c, old[:90])
    s = s.replace(old, new)
rep("const hasPacts = u => !!u && /^(chaos space marines|thousand sons|death guard|world eaters)$/i.test(u.faction || '')",
    "const hasPacts = u => !!u && /^(chaos space marines|heretic astartes)$/i.test(u.faction || '')")
rep("    if (t.tsFate && t.tsFate.ph === ph) { r.ap += t.tsFate.ap; N('Twist of Fate'); }\n  }\n",
    "    if (t.tsFate && t.tsFate.ph === ph) { r.ap += t.tsFate.ap; N('Twist of Fate'); }\n  }\n  try { caMods(u, w, t, shooting, r, N); } catch (e) { }\n")
rep("if (tm.forged) dgForged = true; if (tm.dev) dev = true;", "if (tm.forged) dgForged = true; if (tm.dev) dev = true; skillAdj += tm.skill || 0; dAdd += tm.d || 0;")
rep("  if (tsIs(t) && killed > 0) tsSplit(t, killed);\n", "  if (tsIs(t) && killed > 0) tsSplit(t, killed);\n  try { caAfterAttack(u, w, t, shooting, st); } catch (e) { }\n")
rep("  btAfterShot(u, t, used, before);\n", "  btAfterShot(u, t, used, before);\n  try { caAfterShot(u, t); } catch (e) { }\n")
rep("  asOnDestroyed(u); asQuarryLost(u);", "  asOnDestroyed(u); try { caOnDestroyed(u); } catch (e) { } asQuarryLost(u);")
rep("try { cpPhaseStart(ph); } catch (e) { }", "try { cpPhaseStart(ph); } catch (e) { } try { caPhaseStart(ph); } catch (e) { }")
rep("+ auraAC(u) + (asRelic(u, 'fiery-heart') ? 1 : 0);", "+ auraAC(u) + (asRelic(u, 'fiery-heart') ? 1 : 0) + (typeof caCharge === 'function' ? caCharge(u) : 0);")
rep("(u.pitiless || (u.dg && u.dg.devout) || hasFx(u, 'pile6'))", "(u.pitiless || (u.dg && u.dg.devout) || hasFx(u, 'pile6') || caPile6(u))", 4)
rep("  if (tsSnared(u)) m -= 2;\n", "  if (tsSnared(u)) m -= 2;\n  m += caMove(u);\n")
rep("  if (t.dg && t.dg.fightOn) take(t.dg.fightOn.thr, t.dg.fightOn.bonus, t.dg.fightOn.src);\n",
    "  if (t.dg && t.dg.fightOn) take(t.dg.fightOn.thr, t.dg.fightOn.bonus, t.dg.fightOn.src);\n  if (caCarnage(t)) take(4, 0, 'Total Carnage');\n")
# Binding Ritual (Cult Ritual mission)
rep("  { key: 'surge', name: 'Temporal Surge', wc: 6, txt: 'A friendly unit within 24\" that is not engaged makes a Normal move of up to D6\" (6\" on a 10+) and cannot charge.' }\n];",
    "  { key: 'surge', name: 'Temporal Surge', wc: 6, txt: 'A friendly unit within 24\" that is not engaged makes a Normal move of up to D6\" (6\" on a 10+) and cannot charge.' },\n  { key: 'bind', name: 'Binding Ritual', wc: 7, txt: 'Cult Ritual mission, round 2+: bind an objective this model is in range of (10 VP). Uses up Doombolt this turn.' }\n];")
rep("  if (key === 'doom') return foes.filter(e => !(isLone(e) && edge(u, e) > 12));",
    "  if (key === 'bind') return (u.kw || []).includes('prism of zadophon') ? OBJ.filter(o => objIn(u, o) && !caBound(u.side).includes(o.name)) : [];\n  if (key === 'doom') return foes.filter(e => !(isLone(e) && edge(u, e) > 12));")
rep("  st.used.push(key); st.tried[u.id]", "  st.used.push(key); if (key === 'bind') st.used.push('doom'); if (key === 'doom') st.used.push('bind'); st.tried[u.id]")
rep("async function tsRitEffect(u, key, total, isP) {\n", "async function tsRitEffect(u, key, total, isP) {\n  if (key === 'bind') { caBind(u); return; }\n")
rep("const tsRitAvail = side => { const st = tsRitState(side); return TS_RIT.filter(r => !st.used.includes(r.key)); };",
    "const tsRitAvail = side => { const st = tsRitState(side); return TS_RIT.filter(r => !st.used.includes(r.key) && (r.key !== 'bind' || caBindOk(side))); };")
rep("  const order = ['doom', 'ruin', 'fate'];", "  const order = ['bind', 'doom', 'ruin', 'fate'];")
rep("  'Cult Ritual': { c: [K('end', 1, 9, 'End of the battle: 5 VP for each objective you control. (Binding objectives with a Warp Charge 7+ Ritual, 10 VP each, is not simulated.)', c => c.held.length * 5)] },",
    "  'Cult Ritual': { c: [K('eot', 2, 9, 'Round 2+, once per turn: a PRISM OF ZADOPHON model in range of an objective you have not bound manifests a Warp Charge 7+ Ritual (Binding Ritual, at the start of your Shooting phase) to bind it: 10 VP.', c => { const st = stOf(c.side); return st.bindTurn === G.turnNo ? 10 * (st.bindN || 0) : 0; }), K('end', 1, 9, 'End of the battle: 5 VP for each objective you control.', c => c.held.length * 5)] },")
# the module goes after the Combat Patrol builds
anchor = "const findBuild = id => allBuilds().find(b => b.id === id) || CP_BUILDS.find(b => b.id === id) || (allBuilds().length ? null : SAMPLES.find(b => b.id === id));\n"
rep(anchor, anchor + mod)
open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
