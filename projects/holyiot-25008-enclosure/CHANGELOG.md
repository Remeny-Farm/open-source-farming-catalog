# Changelog: holyiot-25008-enclosure

Dates follow the lab notes and commits in `source/`.

## rev-d (label set 2026-12-12)

- 2026-12-12: the release label is `rev-d` (owner decision 2026-12-06, issue #11). Revision D is the 2026-09-24 geometry change: the bearing faces and the lower flank of the O-ring groove became pure 50° cones, so none of the four parts needs slicer support (`source/DESIGN.md`, section on the bayonet). The bayonet itself is revision C; the later entries below (the 2026-10 cap plates and the rest-angle change) describe revision D bodies and caps, although they stay under the rev-c heading.
- 2026-12-15: the line above names only part of revision D. The same 2026-09-24 change (commit acd4278) also took the board geometry from the manufacturer STEP instead of caliper measurements (`source/DESIGN.md`, Status and the board section), and the 2026-09-29 and 2026-09-30 cap-plate entries below describe revision D caps too.

## rev-c (2026-09-10 onwards)

- Thread replaced by a three-lug bayonet after revision B caps tore along the thread in print (`source/docs/lab/2026-09-10-thread-print-failure.md`).
- Revision C coupon pair printed once; dimensions good. Full sealed assembly untested.
- 36-cap batch plate sliced for the per-hen cap generator (`source/docs/lab/2026-09-14-cap-batch-plate.md`).
- 2026-09-26: source imported into this catalogue with full git history from `Remeny-Farm/hen-tag-enclosure`; that repository is archived.
- 2026-09-29: batch plates open with the four filament slots assigned (base, clear, a, b) instead of every part on slot 1; Textured PEI plate, 0.16 mm layers (`source/docs/lab/2026-09-29-cap-plate-filament-slots.md`).
- 2026-09-30: every cap on a batch plate starts on the bed; caps with no base colour on their face had sunk 1.1 mm and lifted the rest of the first production plate into the air. The batch generator is now part of the body cache key (`source/docs/lab/2026-09-30-cap-plate-floating-caps.md`).
- 2026-10-04: cap plates print as sliced. The settings template is Bambu's own P1S / 0.16mm Optimal / PETG Basic export (it had been libslic3r's defaults: no AMS filament change, a bare `G28` start); first layer 0.2 mm in 0.5 mm lines at 1.05 flow, a prime tower beside the grid, purge volumes from the scheme colours, and the slice check writes the print-ready `.gcode.3mf`. The cap face edge has a 0.3 mm chamfer; motifs are checked against a 1.0 mm face rule, 12 wait for a redraw (`source/docs/lab/2026-10-04-cap-face-first-layer.md`).
- 2026-10-09: the caps rest on the channel end walls, not at nominal ramp contact, so the number sat 35° off 6 o'clock. The body's lugs are turned 25° and the number now lands at 6 o'clock; caps unchanged (`source/docs/lab/2026-10-09-cap-rest-angle.md`).
- 2026-10-12: the four-cap test plate of 2026-10-04 accepted; cap plates are now sliced for the Engineering Plate (glued, 70 °C) instead of the Textured PEI Plate (`source/docs/lab/2026-10-12-cap-plate-engineering-plate.md`).
- 2026-10-12: the cap face's first layer keeps three walls (`only_one_wall_first_layer` stays at Bambu's 0); the one-wall plate was not printed and was deleted (same lab note).
- 2026-10-12: cap plates back on the Textured PEI Plate with the settings of the accepted 2026-10-04 plate; the operator finds its faces nicer (same lab note).
- 2026-10-12: a body printed with the turned lugs puts a test cap's number at 6 o'clock (`source/docs/lab/2026-10-09-cap-rest-angle.md`).

## rev-b (2026-08-30)

- Body printed and accepted the board; LED position measured for the cap window (`source/docs/lab/2026-08-30-enclosure-led-window.md`).
- Harness moved to in-plane side tabs; assembled height 11.50 mm to 8.70 mm.

## rev-a (2026-08-28)

- Board measured on the bench (`source/docs/lab/2026-08-28-enclosure-board-measurements.md`).
- First print and fit on a Bambu Lab P1S; dimensions good, thread mated on that pair (`source/docs/lab/2026-08-28-enclosure-print-trial.md`).
