# Self-play harness (headless, Playwright)
Needs `npm i playwright` and a Chromium. Scripts expect `app.html` at /home/claude/w2/app.html (set APP=... for bal2.js; others hard-code the path, edit as needed). `app.html` is `index.html` with the first `<script>` shim and manifest link (inserted right after `<head>` by tools/build.py) removed.
- sp.js: SP.play(playerPatrol, aiPatrol, role, maxMs); SP.seed; SP.defReact (defenders use reaction stratagems).
- bal2.js: `OPPS=a,b DEF=1 node bal2.js w W R out lo hi` plays Maggot Lords vs each patrol (4*R games each). balan2.py <prefix> summarises. smoke.js: one game per patrol, reports errors.
- audit.js / audit3.js: list stratagems and abilities that are not simulated. patch_cp2.py / patch_cp3.py: the exact edits applied to app.html for the Frenzied Reavers/Callous Blades rules and the bulk rules patch.
- RESULTS-bulk-patch-defReact.txt: Death Guard win % vs each patrol with the bulk patch (1840 games, 0 bad).
- RESULTS-bulk-vs-dc57506.txt: old (dc57506) vs new (bulk patch) win rates side by side. Largest swing 9 points, about 1.5 standard errors; no patrol newly at 0% or 100%.
- To recreate app.html from a built index.html: strip the `<link rel="manifest"...>`, `<meta name="theme-color"...>` and the two `<script>` blocks (bd-local.js, bd-models.js) that tools/build.py inserts right after `<head>`.
