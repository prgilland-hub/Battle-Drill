#!/usr/bin/env python3
"""Combat Patrol rules gaps: python3 patch_rg.py app.html rg.js  (edits app.html in place; apply after tools/army-rules/patch_ca.py)"""
import sys
p, modp = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read(); mod = open(modp, encoding='utf-8').read()
def rep(old, new, n=1):
    global s
    c = s.count(old)
    assert c == n, (c, old[:90])
    s = s.replace(old, new)
# attack modifiers, defence profile, detection range, Leadership, permissions, Advance roll
rep("  try { caMods(u, w, t, shooting, r, N); } catch (e) { }\n", "  try { caMods(u, w, t, shooting, r, N); } catch (e) { }\n  try { rgMods(u, w, t, shooting, r, N); } catch (e) { }\n")
rep("  if (t.cdefs && t.cls) {\n", "  try { rgDefProfile(t, R); } catch (e) { }\n  if (t.cdefs && t.cls) {\n")
rep("+ (b.condemned ? 3 : 0);", "+ (b.condemned ? 3 : 0) + rgDet(b);")
rep("const ldOf = u => hasFx(u, 'ld-ignore')", "const ldOf = u => ldOf0(u) + rgLd(u);\nconst ldOf0 = u => hasFx(u, 'ld-ignore')")
rep("const permHas = (u, k) => fxGet(u, 'perm').some(x => x.t.includes(k)) ||", "const permHas = (u, k) => fxGet(u, 'perm').some(x => x.t.includes(k)) || rgPermHas(u, k) ||")
rep("  if (hasFx(u, 'advance6')) r = 6;", "  if (hasFx(u, 'advance6') || (G && u.rgAdv6 === G.turnNo)) r = 6;")
# after attacks, after shooting, destroyed, phase start, charge
rep("  try { caAfterAttack(u, w, t, shooting, st); } catch (e) { }\n", "  try { caAfterAttack(u, w, t, shooting, st); } catch (e) { }\n  try { rgAfterAttack(u, w, t, shooting, st); } catch (e) { }\n")
rep("  try { caAfterShot(u, t); } catch (e) { }\n", "  try { caAfterShot(u, t); } catch (e) { }\n  try { await rgAfterShot(u, t); } catch (e) { }\n  try { await rgReactAfterShot(u, t); } catch (e) { }\n")
rep("try { caOnDestroyed(u); } catch (e) { }", "try { caOnDestroyed(u); } catch (e) { } try { rgOnDestroyed(u); } catch (e) { }")
rep("try { caPhaseStart(ph); } catch (e) { }", "try { caPhaseStart(ph); } catch (e) { } try { rgPhaseStart(ph); } catch (e) { }")
rep("await chargeEffectsHoW(u, t); await chargeEffectsTable(u, t); }", "await chargeEffectsHoW(u, t); await chargeEffectsTable(u, t); try { await rgCharge(u, t); } catch (e) { } }")
# fall back: Desperate Escape forced by Show No Mercy / Daemonic Frenzy (player units) and by any of them for the AI
rep("const baneOn = (kind === 'retreat' || kind === 'desperate') && !isMV(u) && engagedWith(u).some(e => hasFx(e, 'bane-cowards'));",
    "const baneOn = (kind === 'retreat' || kind === 'desperate') && !isMV(u) && (engagedWith(u).some(e => hasFx(e, 'bane-cowards')) || (kind === 'retreat' && !!rgBaneStrat(u)));")
rep("  if (!plan || plan.len < 1) return false;\n  const ids = foes.map(e => e.id), ax0 = u.x, ay0 = u.y; G.fbEng = ids;",
    "  if (!plan || plan.len < 1) return false;\n  if (rgAiDesperate(u) && !u.alive) { checkEnd(); return true; }\n  const ids = foes.map(e => e.id), ax0 = u.x, ay0 = u.y; G.fbEng = ids;")
# the module goes right after findBuild (before the army-rules module)
anchor = "const findBuild = id => allBuilds().find(b => b.id === id) || CP_BUILDS.find(b => b.id === id) || (allBuilds().length ? null : SAMPLES.find(b => b.id === id));\n"
rep(anchor, anchor + mod)
open(p, 'w', encoding='utf-8').write(s)
print('patched', len(s))
