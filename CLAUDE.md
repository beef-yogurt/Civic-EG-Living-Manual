# Project notes for AI sessions

Read this first. It saves rediscovering the project.

## What it is
Static page, no build step, no libraries. `index.html` loads the scripts in order. Own WebGL2 renderer. Users are beginners: plain words, few buttons, one action per step, works on a phone.

## Map
- `g.js` shape kit (`G.box/cyl/tube/ring/sheet/merge/T/R`). `parts.js`, `more.js` part list (`LIB`), one line per part.
- `cars.js` car list, `MINE` (the real car), `MY` (its part facts). `mycar.js` is the settings file for other people's cars.
- `shell.js` draws the outside of every simple car. All panels are cut from one body shape (`P()` ends, `side()` sides), so they always meet. Change the shape there, not panel by panel.
- `refit.js` (`Refit()`) corrects the real car from photos, just before `Fit()`: 4-2-1 header, gearbox plugs, pedal position, horn buttons, oxygen sensor wire. World coordinates.
- `Refit2()` in the same file adds line clips, seat brackets and plug wire numbers. `lines.js` holds line paths already measured against the body, so `fit.js` must not shift those ids.
- `Refit3()`: lip, spoiler and hatch glass hardware, tow hook, clock wires, pipe openings, the headliner's front cover, and the last block, which moves brakes, hubs and knuckles out to the wheel spacers and stretches the arms, axles, tie rods and hoses to reach. Positions in `build.js` for those parts are from before that move. Its rear tow loop is also the rear jack point, and the jack in `app.js` (`JX`) aims at it.
- The spare tire well (`tub` in `body.js`) is squarish on a real EG hatch, not round. It has to clear the rails, the arm brackets and the exhaust pipe.
- `engine.js`: `starter()`, `twoStep()` and the engine buttons.
- `build.js` builds every car. For the real car it also merges `body doors cabin hoses details extras plugs`, then `Fit()` applies `fit.js`.
- `app.js` screens, camera, lessons player, walkthroughs (`Walk`), log (`Garage`). `render.js` drawing.
- `voice/index.js` maps each line (`Talk.key`) to a sound file, `m*.js` Mike and `f*.js` Sara. If any wording changes, that line falls back to the browser voice until it's recorded again (Kokoro, voices am_michael and af_heart).
- `engine.js` engine sound. `makeEngineSynth` makes short loops at ten speeds (runs in Node too), `EngineSound` plays them and draws the Start engine button. It reads the page through `EngineSound.hook` in `app.js`. All loops stay locked to one crank position, so keep every playback rate equal to rpm / loop rpm.
- Pull apart: `mat()` in `app.js` opens the doors, hood and hatch through the `pull` value of `Motion.move`.
- The dash face is one section curve, `sec(z, v)` in `build.js`. Side vents and trim are placed on it, so move the curve and they follow. Shape is from photos of a 1993 VX.
- Walkthrough steps: `OFF` in `tree.js` lists what comes off first. `:part` removes it, `:part~` takes it off with its hose still connected, `@name` is a macro. `BEF`, `AFT`, `safe`, `airOut` and `lastly` in `app.js` add the steps around refitting (bleeding, tension, alignment). The part page parses `OFF` too, so test both when adding a marker.
- `SPECS_AND_BOM.md` holds the published sizes, the CAD axis system (+X passenger, +Y front, +Z up, mm) and the CAD plan with what is guessed. `exports/` holds the CAD parts (`.step`, `.stl`, pictures). They come from a separate 3D Builds artifact, so the page doesn't load them, and changing the page doesn't change them.
- Front end shape in `body.js`: `LIP`, `BUMP`, `TIP`, `yl`, `bt` set the headlight outline and hood edge, `SEAM` the height of the bumper line, `HW` the hood width, `GO` and `DU` the bumper openings. Measured from a straight-on EG photo.
- Lamps in `body.js`: `LK` samples the body surface once (`base`) and cuts layers from it along exact outlines (`layer`). `TL` is the tail lights, `FL_` the headlight and corner light. `FL_.trim` also cuts the fender and bumper, so the gap stays even. Change the outline, never one layer.
- Door mirror in `body.js`: `MR`, one blended solid (`mirF`) turned into a mesh by `net`. `tri` is the painted triangle, `CT` the line of the foot, `part` the fold seam. The sticker finds its own place on it.
- `solid.js` (`Solids.fit`) runs last, after `Settle(Fit(...))`, on the real car only. It swaps the block, head, valve train, pumps, clutch, flywheel and gearbox for CAD shapes from `soliddata.js`, and moves the parts that touch them (belt, cam bolts, axles, lower arm pivots, booster). Edits to those shapes in `build.js` don't show. `Solids.roll` gives each rocker's angle from the real lobe shape, `rig()` in `app.js` uses it, and `RUN.hi` means VTEC is on (lesson steps set it with `hi: 1`).
- `trunk.js` (`Trunk`) runs after everything else on the real car, in world coordinates. It draws the gate and lining, cargo sides and floor, spare, hatch latch, rear belts, shift linkage, gearbox ground cable, inside door handles, the door's top and back edges, the rear spindles and the lower shock nut, and turns gold hardware silver. Older versions of those parts in other files get dropped there, so edit them in `trunk.js`. It reads the body surface from `EGS`, set in `body.js`.
- `reach.js`: `Reach` samples the surfaces near a bolt so `seat`, `lean` and `wayIn` in `app.js` can find a tool angle, extension and way in that touch nothing. Results are kept per step. `Bat` moves the battery clamps, bends their wires (`geo`), flips the red cover and puts the wrench on the nut (`spin`). Change parking spots in `Bat.B`.
- Lug nuts: you lift the handle every time. Seen from outside the car, lifting on the right (3 o'clock) turns left and loosens, lifting on the left (9 o'clock) turns right and tightens. Never swap them. `LUG` in `demo3.js` does the lessons (`LUGOFF`, `LUGON` in `guide.js`), `lugT` in `app.js` the walkthroughs.
- `settle.js` runs after `Fit()` and moves small floating pieces onto what holds them.
- In `render.js`, `studio()` lights rough surfaces and `gloss()` is what clear coat and glass mirror.
- `gfx.js` (`Gfx`): picture settings `S` (saved as `cp-gfx`), quality levels `Q`, lighting moods `MOODS`, the surroundings as shader code `ENV`, the .hdr reader and the tuning panel. `render.js` paints the surroundings onto a cube once per mood (`envMap`), blurs copies for duller surfaces, and `studio()` and `gloss()` read it when `EN` is above 0. Mood `studio` uses the old formulas. `v.plain` forces it for the wind tunnel and the night light lessons. A material's seventh number makes it glow.
- Every color name in `LOOK` needs a line in `MATS` (`render.js`), or it's drawn as dull metal. The sixth number picks the surface grain. `grain()` returns height and exact slope, and `oc()` fades each bump size once it's smaller than a pixel, so use it for new grains. Grain 2 and 11 are brushed and lathe-turned (stretched shine, 11 turns around the piece's own center).
- `model.js` (`Model`): opens a .glb file and stands it by the driver's side. `parse` runs in Node. Its pictures use texture units 6 and 7 (`GM` is 1 when they're on). No Draco, Meshopt or KTX2.
- Air and light in `render.js`: `air()` in the shading pass (`PA`) works out five light shafts and only shows them behind the car. The same pass picks up color from nearby surfaces and writes both to `T.a2`. `PD` draws the dust, which only drifts while something else moves (`dustT` in `app.js`), so a still page costs nothing. Background blur shifts the eye a little on each refining frame, so it needs a still picture. `v.plain` turns all of it off.
- Testing pictures: `__v.cam_` and `Gfx.set` queue a redraw that replaces a finished `__v.snap(n)`. Wait for it, then snap.
- Springy movement: `SPR`, `swing` and `settle` in `motion.js` (doors, hood, hatch, gate). Anything that follows one of them must read `Motion.pos(key)`, not `st.v`. `ez: 1` on an entry skips it (lessons that drive a part directly). `Motion.brk` is a tight bolt giving, used by `lugQ`, `IO` and `giveT` in `app.js` and `LUG` in `demo3.js`. `bob` in `Walk` is the body settling at the end of the lowering step. The seats of the owner's Recaros are cloth, red and black.
- Shift boots bend: `boot()` in `grab.js` reshapes them (`s.geo`) from the shifter's angle, which comes from `Grab.H` (by hand) plus `Motion.gears` (the run through the gears). `Motion.lever` is the shifter's pivot. Don't give the boots a plain rotation.
- Window cranks (owner's wish, both doors, seen from the seat): clockwise is down, counterclockwise is up, for the handle and the cursor. `lin: 1` on a `Motion.st` entry means a hand is on it, so it isn't eased.
- Opening the gas door must not move the camera.
- Speed: `geo()` in `render.js` stores shared corners once, `lod()` makes lighter triangle lists for far away (picked by pixel size in `lvl`). After loading, `g.n` is an `Int16Array` (`trim` in `app.js`), so divide by 32767 when reading it.
- `unseen.js` lists pieces that can't be seen from outside while the car is shut. `sceneKey` in `app.js` must match, or the list is ignored and everything is drawn (slower, never wrong). After moving any shape run `python3 tests/unseen.py` again (about 15 minutes).
- `ring()` in `grab.js` follows the pointer for anything turned by hand (steering wheel, cranks): line of sight (`X.ray`) onto the flat circle the grabbed spot (`X.hit`) travels, with the door where it really is. `past()` handles the end stops. Don't go back to a fixed axis or a screen angle.
- `hand: 1` on a `Motion.st` entry means a hand put it there, so `step` leaves it alone. Without it, one-time moves at or past 1 (steering is stored as 10 plus or minus the turn) are deleted on the next frame. Clear it when the hand lets go of anything that springs back.
- `ih-1`, `ih1` (inside door handles) and `hpull` (hood release flap, `s.flap`) are spring levers: `yank()` in `grab.js` pulls them, fires the door or hood, and lets them back.
- Moving picture: `LITE` in `app.js` is how far a slow device may go down, and it never goes below 87% resolution. It steps back up if a step didn't help. `blend()` and `PT` in `render.js` mix each moving frame with the last one, slid to the new view by depth. `window.__mv = 1` turns that on in tests (2 to 4 also picks a lower step).
- Car lamps: `Lamp` in `app.js` gives each bulb a place, direction, color and level (`LT`, `Motion.st`), and marks the lens and bowl pieces it lights (`s.lmp`, `lm` on an item is a bit per bulb). `render.js` does the light: `bowl()` and the block with `LM` inside the lamp, the `LN` loops for the car and the floor, `beamI()` the headlight pattern. No visible beams in the air: the owner said they look like spraying water. Lows are white and highs yellow (owner's bulbs). Don't tint those pieces in `Motion.tint`. `window.__bl = true` holds the blinker on in tests.
- `holds.js` (`HOLDS`): what each fastener presses on (`seat`) and which parts come free when all of that kind are out (`frees`). `graph.js` (`Graph`) joins it with `OFF` in `tree.js` into one removal graph: `need`, `frees`, `left(id, gone)`, `order(id)`, `loops()`. A new fastener id needs a line in `holds.js`, a size in `SOCK` (`care.js`, star = worked out from the thread) and, if a real source has it, a torque in `MY`. `Walk.plan` adds a step for each fastener kind before its part, and `tests/check.py` fails if the order breaks.
- `bolts.js` (`Bolts`) runs near the end of the build. `BSEAT` slides single fasteners along their own axis by index, after everything else. `python3 tests/bolts.py` measures them all and prints what floats, is buried or touches something.
- `layers.js`: `Layers` (six systems, `isolate(test)`), `Strip` (take it apart yourself, piece by piece) and `Check` (bolt list). It can't see inside `app.js`, so it gets what it needs through `LX`. Ghosts (`gh` on an item) are drawn depth first in `render.js`, so only the nearest layer shows at 15%.
- Tightening order: `patt()` in `Walk` says ring, face or even, `inOrder()` gives the order, `S.seq` is the practice where you tap the bolts. `tags()` draws the numbers.
- Instancing: `share()` in `app.js` points pieces of the same shape at one geometry (`g.sh` counts them) and `batch()`/`drawN()` in `render.js` draw them in one call, with place, color, glow and pick number per copy. Never edit `g.p` of a finished piece in place. `window.__noinst = 1` turns it off for comparing pictures.
- `clear.js` (`Clear`) runs after `Bolts` and is now the very last shape step, in world coordinates. It dents, moves or trims single parts where two of them cut into each other. Add a line there instead of editing older files. `python3 tests/pairs.py` lists parts that cut into each other beyond `tests/pairs_ok.txt`, which holds the real joints (plugs in sockets, hubs in knuckles).
- `keep.js` (`Keep`): saves the points of every curved surface (`G.sheet`, `skin` and the three body lookups) on the device and plays them back in the same order on the next visit. `stamp.js` holds a code made from the shape files. Run `python3 tests/stamp.py` after changing any of them, or returning visitors see the old shapes. `python3 tests/saved.py` checks that a saved visit gives the same car, number for number. Nothing inside a `sheet()` function may change something outside it, because that function doesn't run on a saved visit. `start.js` starts `app.js` once the saved copy is read.
- Tools in walkthroughs: `fits()` in `app.js` swaps a ratchet or torque wrench for a flat wrench where there's no room above the bolt. `window.__tool`, when set, gets each tool as it's drawn (used by `tests/tools.py`). Parts on an open door, hood or hatch are worked out shut, then carried by how far it's open (`open_`, `lmOf`, and `pose` around `pose_`).
- Backup camera: `Rear` in `app.js` adds the lit picture to the mirror in reverse, `RD.shoot` in `render.js` draws the scene from the camera above the plate into it (shader `PR`), only when something in the scene changed. `EYE`, `DN` and `TV` are the camera's spot, tilt and view height. The lines are placed in cm behind the bumper.
- Body side: `plan()` in `body.js` is one curve from the widest point to nose (`XF`) and tail (`XB`), so don't add a second curve that meets it at an angle, it shows as a bulge. The rear shoulder (`shoulder()`) is a curve (`ramp`) from a bottom line on the body to a top line along window corner, pillar and glass (`foot()`), and the gate uses the same curve (`gateRay`), so they meet. `wide()` is how much the cabin spreads toward the lower corners of the hatch glass. Parts behind the gate read its skin from `EGS.gateX` or the quick table `EGS.gateI`, not `EGS.backX`. `EGS.drop` tells how far the shoulder sits inside the plain surface.
- Floor: `tile()` in `render.js` draws the garage tiles from math, no picture. Lines are averaged over each pixel (`gap`), so they don't shimmer far away. `FT` is 1 when they're on. The switch is `TILES` in `app.js` (`#settings`), off by itself in the wind tunnel and road lessons (`Learn.S.road`). A typo in shader text only shows as a black stage, `node --check` doesn't see it.
- `sw.js`, `manifest.webmanifest` make the github.io version installable. Raise `BOX` in `sw.js` when old copies must be dropped.
- `guide.js`, `lessons2.js` lesson text. `demo*.js` lesson animations. `motion.js`, `grab.js` things that move. `sounds.js` clips.
- `pace.js` (`Pace`) makes the recorded voice the clock for a lesson's animation. Captions (`say`) are matched to the sentence that shares their words. When that can't work, pin the caption in `PIN`. If a lesson's wording changes, check its pins.
- Lesson scenes play once (`Demo.end`). `Demo.see` lists the points that must stay on screen and `stepBack` in `app.js` moves the camera to fit them (only for cameras 150 or more away). Hands that hold a bar or knob use `{ ax }` in `ANCH` so the grip wraps around it. `o.pump` ties the car's height to the jack handle.
- `Side` in `app.js` hides, shows and grows the text panel (`body.noside`, `main.tall`).
- `car.mine` is true only for the detailed Civic. `car.owned` is true for a car from `mycar.js`. Other cars are simple models.

## Coordinates
Centimeters. x forward (front axle 0, rear -257), y up, z passenger side +. In `body.js`, `more.js`, `build.js` local y = world y + 4.8.

## Traps
- No `Math.round` on u or v inside a `sheet()` function. Its normals come from small differences, so it goes black.
- Fastener shifts in `fit.js` are by index within a part id. Adding or reordering bolts shifts them.
- Never draw the real plate, VIN or the Honda "H" emblem. The badge (`egBadge` in `body.js`) is our own block H on a six-sided plate. Keep it that way.
- The engine is a Japanese Type R B18C, the gearbox is GS-R. Don't mix their part numbers. `VT` in `engine.js` is the VTEC point. The engine computer is a chipped P28 (no knock sensor input), probably a general tune, so real VTEC and rev limit numbers come from the chip.
- In a walkthrough the whole car is tilted by the jack (`Walk.lifted`). Anything drawn at a part's place must use it too.
- `lcabolt` (40 lb-ft) and `hub` (134) hold rear numbers only. `torque()` in `app.js` leaves them out of front jobs. The front lower arm bolt, radius rod and subframe bolts have no confirmed number.
- 1994 to 1995 fuses: 31 (ECU, 15 A, under the hood) feeds the main relay. 24 under the dash (12 without airbags) feeds the alternator. The alternator drops to about 12.5 V with no load, so charging tests need the headlights on.
- State uncertain facts as uncertain. Don't invent torque values or part numbers.

## Before every push
0. More than one chat works on this project. `git fetch` first and merge `origin/main`. Never copy whole files from an older working folder over the repo: `app.js`, `build.js`, `render.js`, `index.html` and `app.css` hold changes from several chats. The claude.ai page must get the merged files too.
1. `node --check` each changed file.
2. `python3 tests/check.py` and, if a bolt or its part moved, `python3 tests/bolts.py` (needs Playwright with Chromium, about 5 minutes without a graphics card).
3. If a shape file changed, `python3 tests/stamp.py`. If a shape moved, `python3 tests/pairs.py` and `python3 tests/lint.py` (1 minute). It lists pieces that touch nothing. Keys, heater doors and lock faces are fine, they only show in use.
   Then `python3 tests/unseen.py`, or the page falls back to drawing everything.
4. Look at a picture of whatever changed, at desktop and phone size.
5. Add a plain entry at the top of `CHANGELOG.md`.

The repo's `mycar.js` keeps `use: false, chooser: true`. The claude.ai copy uses `chooser: false`.

## Open tasks
- `tests/lint.py` should list only keys, the key lock and the heater doors. Anything else is new and needs fixing.
- Behind the dash, wires only meet parts where they plug in, clip on or pass through a hole. In the engine bay a few small ones still touch a neighbor near their plugs.
- Simple cars share one generic face per body style. They aren't a likeness of each model.
- The wheel offset (45 mm), steering joint angles and differential position are guesses. Check them against photos or measurements.
- `publish.bat` has not been run on Windows.
