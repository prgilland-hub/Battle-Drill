# Terrain layouts: accuracy check (2026-12-06)

Checked against the 11th-edition footprint set (Large 11.5x7 x4, Large triangle/half-square 11.5x8 x2, Medium 6x4 x4,
Long line 10x2.5 x2, Short line 6x2 x4) and the 11th-edition terrain rules (obscuring areas, 2" rule for vehicles).

## What matches the official layouts
- All 45 Event Companion layouts hold the 16 standard footprints at the published sizes (measured within 0.1").
- Every layout is point-symmetric about the centre (footprint centroids match their 180-degree partner within 0.1-1.5").
- Combat Patrol maps A-C (44x30) are point-symmetric too.

## Liberties the app takes (the layout data gives outlines only)
- Line footprints are light terrain (barricade, 1" high); rectangles and triangles are dense ruins (large 5" with a floor at 3",
  medium 3"). Assumption from the footprint sizes.
- Ruin walls inside each dense footprint are generated: 3-6.5" sections, 2.6-5" gaps, about 18% are 1.8" (vehicle-crossable),
  set 0.35" inside the footprint edge; long walls may get a window (cosmetic only).
- 3D adds corner pillars and clutter (crates, rubble, trees) that are visual only: no rules effect, but they make lanes look
  narrower than they play.
- Sight: an area holding a light or dense feature is obscuring for its whole footprint (rules as written), so windows and
  1" barricades still block a line that crosses the area unless one of the two models is in it.

## Fixed in PR (branch claude/project-thread-7ecjvz)
- Walls were generated independently per footprint, so mirrored ruins had different openings (e.g. Purge the Foe vs Take
  and Hold C: one side's expansion ruin opened to the board edge, the other's to the centre). Walls are now copied, turned
  180 degrees, onto each partner footprint (all 45 layouts fully mirrored; CP map C keeps 2 of 6 ruins unmirrored because
  the digitised footprints differ in width).
- Vehicles needed lanes sized by their circle (Rhino radius 2.54" -> a 5.7" gap) to path between tall ruin walls and
  through ruin openings, and their end position was tested with a circle too. Paths now use a single hull's half-width
  (Rhino 2.76" wide -> 3.4" gap, Land Raider 3.54" -> 4.1") and the end position uses the real hull shape.
  Random 4-14" moves on 7 layouts: Rhino path found 57% -> 81%, average detour 1.34x -> 1.19x; Land Raider 46% -> 74%.
- Win rates unchanged within noise (DG vs Vengeful Brethren 8% -> 3%, n=60; vs Amonhotekh's Guard 54% -> 56%, n=80).

Narrowest tall-wall lanes in Purge the Foe vs Take and Hold C: 3.4" between the central triangles, then 3.9", 3.9", 4.5".
