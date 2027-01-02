# Changes

Newest first.

## January 1, 2027: no more mist from the headlights
- Took out the visible beams in the air. They looked like water spraying from the lamps, and clean air doesn't show a beam anyway. The light still shines through the glass and lands on the floor.
- The glare around the lamps is smaller and even on both sides.

## January 1, 2027: lights that really shine
- Headlights: a bulb behind the glass lights up the silver bowl, and the ribbed lens breaks it into bright stripes. How much you see changes with where you stand, like a real bowl. Lows are white, highs are yellow, like the owner's car.
- The beam lands on the floor with a flat cutoff on low and a far bright spot on high. At night you can see it in the air.
- Tail lights: two bulbs glow as hot spots behind the red lens, dim when driving and much brighter on the brake. Turn signals glow amber and the backup lights white. They color the floor and bumper near them.
- Bulbs take a moment to warm up and fade out.
- The size and spread of the beam are typical for this kind of headlight, not measured on the owner's car.

## January 1, 2027: steering wheel, window cranks, door handles, hood lever, sharp picture
- Steering wheel: grab it and turn it. It follows your hand, stays where you leave it, and the front wheels turn with it. It works through a window too when you're close to the car.
- Window cranks: the handle stays under the cursor all the way around, on both doors, with the door open or shut.
- Inside door handles: click one and it pulls, springs back and the door opens. You can also drag it. If the door is locked, it tells you to slide the LOCK tab first.
- Hood release: rebuilt from photos of the real part, a flat flap with a hood picture in a black housing. It now bolts to the left side wall, under the corner of the dash. Click it and the hood opens. The owner's manual gives the spot in words, so the exact height is a close guess.
- Picture: moving the camera no longer makes it blocky. Resolution stays at or close to full, and moving pictures are as smooth as still ones.

## January 1, 2027: lights, mirrors and the back corner
- Tail lights rebuilt from close photos of a real 1994 EG hatch: one smooth lens per light, a dark red rim, the amber or clear window set into the top, fine molded squares, and a thin even seal. No more loose blocks or black gaps.
- Front corner light: a rounded end with a thin black outline, a slanted joint to the headlight, clear in front and amber at the end like the owner's car. The line between bumper and fender now meets it partway up, as on the real car.
- Back corner: the hatch glass is wider at the bottom, so its rounded corner sits past the gate seam. The paint runs smoothly from the side to the pillar, the glass and the gate. The gate's lower corners are rounded.
- Door mirrors: lower and wider housing, a short foot growing out of a painted triangle, and the slanted fold seam. The ring around the housing is gone.
- The gas door, gate lining and mirror adjusters were moved to fit the new shapes.

## December 31, 2026: backup camera in the mirror, smoother body

- **Backup camera.** In reverse, the mirror shows what the camera above the plate sees in the scene right now, flipped like a mirror, with green, yellow and red lines on the ground. Shift by hand, or open the mirror or shifter and press Put it in reverse. Open the gate and the picture tips with it. The line distances (about 4, 6 and 10 feet) are ours, not from the real camera.
- **Front fenders.** The bulge over the front wheels is gone. The side now runs in one curve from the widest point to the nose, and the same at the back to the tail.
- **Rear corners.** The dent and hard edge under the rear pillar are gone. The side flows into the pillar and around to the gate, and the gap beside the gate is even.
- The mirror's two cables no longer poke through its screen.

## December 31, 2026: parts stop cutting into each other, better tools, faster return visits

- **Overlaps.** Measured every pair of parts on the car. 59 pairs that cut into each other are now clear, mostly under the hood and in the suspension: front upper arms and coils, brake rotor and caliper bracket, radiator and frame rail, washer bottle, coolant bottle, timing covers, rear arch lips, fuel filler pipe, and more. What's left are real joints, like plugs in sockets, or small touches on hidden pieces. `tests/pairs.py` watches for new ones.
- **Bolts.** All the bolts, nuts and screws the bolt test checks now sit right or have a reason they don't look like a plain bolt (cone seats on lug nuts, nuts under the carpet). The front brake hose fitting was rebuilt: caliper, copper washer, hose eye, copper washer, bolt. The starter's bolts moved out from behind its body.
- **Brake and fuel lines** under the floor go through the crossmembers in rubber strips.
- **Tools.** Checked the tools in every walkthrough. A ratchet or torque wrench that had no room becomes a flat wrench, a screwdriver leans away from what's beside it, and bolts don't back out through the body. Fixed: on an open door, the tools and hands worked where the door would be if it were shut. Fixed: loosening the axle nut showed no breaker bar. Now the center cap comes off and the bar goes on.
- **Faster return visits.** The car's curved shapes are saved on your device the first time (about 30 MB) and read back after that. Measured on the owner's PC, the wait dropped from about 16 seconds to 7 or 8. A new version of the car clears the old copy by itself.

## December 31, 2026: every bolt accounted for

- **Removal order.** Every part and bolt now sits in one map of what holds what (`graph.js`). Walkthroughs are built from it, so a part never comes off before its bolts, and nothing comes off before what covers it.
- **Take it apart yourself** (More, Work on it). Tap any bolt or part. It only comes off when nothing holds it. If it can't, you're told which bolts and parts are in the way, and they light up.
- **Walkthroughs.** Each bolt step shows the size, the torque and how many there are, with small numbers on the bolts in the order to turn them. The picture moves in closer and leans toward the bolt being turned. Tap a part out of order and it says why it can't move yet.
- **Practice.** When you put things back, you tap the bolts yourself, and only an even order is accepted: a star for wheels and round parts, middle to ends for covers and the head.
- **Layers** (More menu). Six systems you can keep solid, ghost to 15% or hide. **Isolate** in a walkthrough ghosts everything the job doesn't touch.
- **Bolt check** (More menu). All 472 fasteners with size and torque. The ones with no confirmed torque glow. New numbers with a source: exhaust spring bolts, airbag bolts, shift detent bolts.
- **Clearance pass.** All pieces share one scale and one origin. Measured the bolts, nuts and screws against the parts they hold and moved 134 that floated or were buried. Some still touch a neighbor (`tests/bolts.py` lists them), and some larger parts still overlap a little. Also fixed: the hole in the driver's shock tower beside the timing cover, the engine mount plates and their bolts, the rear shock towers, the starter bolts, the frame rail where it cut the A/C belt pulley, and the exhaust pipe where it went through the rear crossmember. The wiper motor and driver's horn moved clear of their neighbors.
- **Speed.** Bolts, nuts, washers and clips of the same shape are drawn together. Each can still be tapped by itself.

## December 30, 2026: faster, and window cranks

- The car takes far less graphics memory, loads quicker, and each frame draws far fewer pieces. The picture looks the same.
- From outside with everything shut, pieces nobody can see aren't drawn.
- Labels and distant shapes are prepared a little at a time, so the first moments don't stall.
- Fixed: with a door open, the window crank could turn against your cursor, depending on where you looked from. Now it follows from every side.

## December 30, 2026: window cranks, steering wheel, gas door

- Window cranks turn clockwise for down and counterclockwise for up, seen from the seat, on both doors. Your cursor has to go around the same way, and the handle follows it exactly.
- The whole steering wheel can be grabbed and turned: rim, spokes and center pad. A press on a horn button still honks, a drag turns the wheel.
- The camera stays where it is when you open the gas door or take the cap off.
- Fixed: the rubber boot under the console cut into the shifter. The leather boot now closes snugly around the lever.

## December 30, 2026: shift boot

- Fixed: the shifter poked through its boot when you moved it. The boot now bends. Its bottom edge stays on the console and its top follows the shifter. The rubber boot underneath does the same.

## December 30, 2026: things have weight

- Doors, hood, hatch and tailgate swing up to their stops, then rock a little and settle.
- When the car comes off the jack in a repair, the body dips onto its springs and settles. The wheels stay put. The size of the dip is a guess.
- Tight bolts and lug nuts hold first, then give all at once.
- Fixed: the hatch struts, tailgate cables and door check straps lagged behind while they moved.

## December 30, 2026: air, light and camera

- Dust floats in the garage light, and soft light shafts show behind the car.
- The floor reflection is sharp where the car touches the floor and softer farther up.
- Bright parts tint what's next to them, and edges catch a little light.
- Background blur, like a camera lens. It's off to start, and shows once the picture is still.
- The view glides to a stop after you let go of a drag. It doesn't if your device asks for less motion.
- All of it has sliders in Settings, Fine-tune the picture. Low quality skips the light shafts and bounced color.

## December 30, 2026: better materials

- Bumps on cast metal, rubber, plastic and cloth are smoother and hold up at any zoom.
- Brushed metal and brake discs shine across their brush lines.
- Paint has a faint ripple in its clear coat, and the metallic flakes get finer as you zoom in.
- Fixed: the carpet, printed labels, colored fuses and inner door sheets were drawn like dull metal.
- The red part of the Recaro seats looks like fabric now, not shiny plastic.
- The tuning panel has a Materials section, with optional road dust. Dust is off to start.
- You can open your own .glb 3D model next to the car from the bottom of the tuning panel. Compressed models (Draco, Meshopt, KTX2) aren't supported.

## December 30, 2026: new lighting

- Five lighting moods in Settings: Garage, Studio, Sunset, Cloudy and Night. Each one is a full 360 degree scene that shows up in the paint, glass and metal. Studio is close to the old look.
- You can load your own 360 photo saved as .hdr. It stays on your device.
- Floor shadows are sharp where the car touches the floor and softer farther away.
- Small lights like LEDs have a soft glow of their own.
- Low, Medium and High picture quality.
- "Fine-tune the picture" opens a panel with a switch or slider for every effect, a frame counter and a speed test.

## December 30, 2026: electrical lessons checked, more torque numbers

- No-start lesson: the fuel pump relay's 15 amp fuse is under the hood, marked ECU. The lesson used to send you to the box under the dash.
- No-start lesson: push the clutch to the floor first, and what 0 or 12 volts at the starter's small wire means.
- Charging lesson: test with the headlights on. With everything off, Honda's computer turns the alternator down to about 12.5 volts, and a good alternator would look bad.
- Charging lesson: names the two fuses to check, 80 amp under the hood and number 24 under the dash.
- Fuse lesson: says what the under-hood box covers, and to leave the airbag fuse alone.
- New torque numbers: rear arm bolts, trailing arm bushing, toe arm, rear hub nut, steering wheel nut, stock shock center nut and brake hose bolt. Each one names its source.
- Front arm bolt, radius rod and subframe bolts stay marked as not confirmed, with the reason.

## December 30, 2026: garage floor tiles

- New floor: gray ribbed garage tiles with a black border around the car, drawn at real size (40 cm, 15.75 in).
- New Settings button next to the search box, with a switch to go back to the plain floor. The page remembers your choice.
- The plain floor still shows in the wind tunnel and in lessons that happen on the road.

## December 30, 2026: lug nuts, the easy way

- Every lug nut animation now lifts up with the legs instead of pushing down. Facing the wheel, the handle starts on the right (3 o'clock) to loosen and on the left (9 o'clock) to tighten. One hand lifts, the other holds the socket on the nut.
- The last tightening uses a torque wrench that clicks, with the tires on the ground.
- Lug nuts come off and go back on by hand while the car is up.
- When you put a part back, its nuts and bolts stay off until their own step.
- New voice recordings for the changed steps.

## December 30, 2026: tools and battery cables stop going through the car

- Tools now look for open space around each bolt: the handle turns, tilts or gets a socket extension until it fits. Between bolts the tool backs out and comes in again.
- Battery steps: the wrench sits on the 10 mm clamp nuts. The red cover flips up first.
- Battery cables bend as the clamps come off, and park beside the battery without passing through anything.
- Jump-start lessons open the red cover before the clamp goes on.
- The spare wheel sits against the wheel spacer, so the brake caliper no longer pokes through it.

## December 30, 2026: room for the car, and lessons in step with the voice

- The text panel can be hidden on phones and computers. Hide puts it away, Menu brings it back, and the page remembers. On a phone you can also swipe the bar. During a lesson with the panel away, a small card keeps the words and buttons.
- Phones: the panel starts smaller, and the three big choices sit side by side.
- The lesson list is folded into groups.
- Lessons and walkthroughs wait for the voice to start, and each caption waits for the words that go with it.
- Animations play once and stop on the last picture, with a Replay button.
- Only tiny parts get a circle. Bigger ones get a short name label, one time.
- Jacking: the whole jack and both hands stay on screen, the car rises only when the handle comes down, and the stands face the right way with the groove along the seam.
- Hands hold the shifter, parking brake and jack handle properly. The gas pump button and hood release steps no longer look at the inside of a panel.

## December 29, 2026: doors, rear hubs and loose wires

- Window cranks wind the other way, on both doors.
- The back edge of each door is one closed painted face, with the latch bolted to it. The door panel now reaches that edge.
- The spring behind the inside door handle no longer shows.
- Rear hubs: the arm has a rounded end, and the spindle and its four bolts sit flat on it. The lower shock bolt goes through the arm, with a sleeve and a nut.
- The colored wires on the gray plugs by the fenders run into the harness.

## December 29, 2026: tuning lesson

- New lesson under Bigger jobs: Get it tuned, and listen for pinging. It plays a healthy engine and a pinging one, and covers what to check, ask, bring and get back. Both sounds are made by the page, not recorded.
- The engine computer and knock sensor pages link to it.

## December 29, 2026: corner lights

- Corner lights are clear beside the headlight and amber at the outer end, like the owner's car. They also fill their opening with no gap.

## December 29, 2026: hatch area, shift linkage and door fixes, from the owner's photos

- Tailgate: new inner shape and lining, with the latch hump, pull handle, light access doors, hinges and cables.
- Cargo area: wheel arch humps, half-moon shock lids, and no more gap at the rear corner panels.
- Tap the cargo floor to lift it. The spare tire, jack and wrench are underneath.
- Hatch glass: latch box the right way up, with its loop on the side. No bolts through the glass.
- Rear seat belts start high on the rear pillar.
- Gold nuts and bolts are now silver, or black at the hatch.
- Shift rod, stabilizer rod, solid bushings and shift boot are in the right places.
- The gearbox ground cable is bolted to the gearbox and the frame rail.
- Inside door handles rebuilt, with the LOCK tab.
- Window cranks turn when you go around in circles.
- Doors line up with the panel behind them, at the window line and the roof.
- Wheel spacers and their studs turn with the wheels.

## December 29, 2026: chipped engine computer

- The engine computer page, VTEC and rev limit notes, trouble code help, upgrade list and fault helper now know the computer is chipped.
- It is a P28 with a general chip, not a tune made for this car. A P28 can't read the knock sensor, so the pages say to use premium, go easy at high rpm and get a dyno tune.

## December 29, 2026: Type R engine, new front details

- The engine is now treated as a Japanese Integra Type R B18C with a GS-R gearbox: part numbers, specs, spark plugs, VTEC point, redline, lessons and engine sound.
- Headlights: white lens with a round reflector, a dark divider, and a full amber corner.
- Side mirrors: slimmer arm, better head shape, nothing poking through the foot. The corner plate behind it is black.
- Hood creases are softer. The bumper sides are straighter. The grille has three black slats and a black radiator area behind them.
- The hood and tailgate badge is a plain H on a six-sided plate. It is our own design, not Honda's emblem.
- The hood's inner panel no longer shows inside the headlights.

## December 29, 2026: repair numbers checked, bumper beam and ball joints fixed

- Torque numbers, fluid amounts and job steps were compared with outside sources. Most matched.
- Timing belt: the two tensioning steps were in the wrong order. Loosen the tensioner bolt first, then turn the cam gears 3 teeth, then tighten. A last step now checks the crank bolt.
- Cam gear bolt is 41 lb-ft. The 27 in some lists is for engines without VTEC.
- Connecting rods: the 33 lb-ft number is for the GS-R. Type R rods are set by bolt stretch.
- Twelve more bolts and parts show a number, including the gearbox fill plug, starter, alternator and gearbox-to-engine bolts. Cold valve gaps were added too.
- Brake bleeding lists one order, the one Honda gives.
- The front bumper beam is a straight steel bar with swept-back ends, like the real one.
- Lower ball joints sit in the knuckle with the stud pointing down through the arm. They were upside down.
- Window cranks and mirror sticks are silver, like in your car.

## December 29, 2026: front end reshaped from photos

- The front fenders rise at a flatter angle, matched to a straight-on EG photo.
- The amber corner lights and the fender edge behind them lean forward at the top, like your car's.
- The orange crossmember no longer hangs below the front lip. The front jack bracket moved up with it, and the jack lesson matches.
- Reflections on the hood and fenders no longer kink by the headlights.
- Headlights are about a third taller, with a flat top and a round inner end, and they hang below the hood line like the real ones.
- The hood's front edge wraps around each headlight, and its two creases are sharper.
- The bumper's middle opening is wider at the top with small upper corners. The side openings slant and have black louvers.

## December 29, 2026: new engine and gearbox, moving valves, wheels and steering

- The engine block, crank, rods, pistons, cylinder head, cams, rockers, valves, flywheel, clutch, water pump, oil pump and gearbox now use the detailed CAD shapes. The block has its web of ribs, the head has its real ports, and the gearbox is lopsided like the real one.
- Start the engine or open "What VTEC does" to watch every rocker and valve follow its own cam lobe. Below VTEC the middle rocker moves alone. Above it, all three move together.
- Fixed: cylinders 3 and 4 used to fire with the piston at the bottom.
- Wheels: the center of the wheel sits further out, close to the lip, like in the photos. Hubs, brakes and spacers moved out to match. The other wheels you can try on fit the same way.
- Steering: the shaft from the steering wheel now reaches the rack through two joints. The rack no longer runs through the rear engine mount.
- Axles bend down to the gearbox like the real ones, and the lower arms and sway bar clear them.
- New brake booster and alternator bracket shapes.

## December 29, 2026: CAD parts

- New `exports/` folder with solid CAD models of the engine, gearbox, head, intake, header, exhaust, mounts, suspension, wheels and body, plus pictures of each from four sides. They open in any CAD program.
- `SPECS_AND_BOM.md` lists where each one sits, what was moved and what is still a guess. They are for looking at and planning, not for making parts.

## December 29, 2026: safer lessons, door panels, engine bay wires

- Repair steps were checked against repair guides and owners' notes. Added what was missing: loosen the axle nut on the ground, push the caliper piston back, pump the brake pedal before driving, bleed air from brakes, clutch and coolant, set the timing belt tension, tighten rubber bushings with the car's weight on the wheels, and get an alignment.
- Rotor and knuckle jobs now hang the brake caliper from a wire with its hose still connected.
- Door panels follow photos of hatchbacks with crank windows: one large insert, an oval pull cup, and a black crank higher up, near the door handle.
- The back seat has carpet on the trunk side, split down the middle.
- The rear bumper beam was drawn twice. Now there's one, and both beams have their bolts.
- Engine bay: the damper wire and the throttle cable no longer run through the brake booster, the vacuum hoses each have their own path, and sharp kinks in the wires are gone.
- New file `SPECS_AND_BOM.md`: what's modeled, real sizes against the model, and the plan for CAD parts.

## December 28, 2026: dash from real VX photos, tidy wires, new pictures

- The dash now follows photos of a 1993 Civic VX. The top over the gauges is a smooth arch, and both side vents sit up next to the gauges and the middle vents. They used to be too low.
- Left of the wheel there are two blank covers over an open coin pocket, like on a VX. Other trims have switches there.
- Wires behind the dash are routed around parts instead of through them. The radio's antenna lead now runs to the driver side pillar, and the module, airbag, camera and ground wires were moved clear.
- Engine bay and rear suspension were compared with photos of other EGs. The layout matched, so nothing was changed there.
- New pictures on the main page, including the car pulled apart with the doors, hood and hatch open.

## December 28, 2026: rear floor from real EG photos

- The spare tire well is now a wide, squarish tub with a ribbed back wall and a round seat for the spare, like in photos of a stripped 1992 to 1995 hatchback. It used to be a round pan. Its exact size is an estimate.
- The rear tow hook and the center jacking point are one loop in the middle of the back, as on the real car. They used to be two separate parts.
- The floor jack in the rear jobs now lifts on that loop.
- Checked the gearbox plugs against owner photos: 17 mm fill plug just behind the passenger axle, square-hole drain plug below it. No change needed.

## December 28, 2026: brakes, suspension and pull apart

- The brakes, hubs and knuckles sit where they do on a real car, flat against the wheel spacers. They used to sit about 7 cm too far in. The arms, axles, tie rods and hoses reach out to them.
- Turning the steering wheel now moves the tie rods and bends the brake hoses.
- Pull apart opens the doors, hood and hatch first, so you can see how things come out.
- Sun visors hang from real mounts and hooks, closer to the roof. The bare metal edge above the windshield is covered.
- The door panel screws, two dash bolts and the rear ground cable are fastened to something. Nothing on the car floats now.
- No more thin yellow lines on the bottom of the gas tank.

## December 28, 2026: two-step, hardware, dash and floor

- New engine start sound: the starter clunks in, whirs, drags on each squeeze, then the engine catches and settles.
- New Two-step button next to Hold to rev. It holds about 4,800 rpm and pops, like a car waiting to launch.
- Side air vents sit in the dash instead of cutting through it. The airbag wiring is tucked up behind the dash.
- Added wires and plugs for the clock and the A/C and heater panel. Real wire colors can differ.
- Door edges cleaned up. The lock is now a small slider beside the inside door handle. Tap it to lock.
- The windshield pillar trim covers the metal and molding edge to edge.
- Spare tire well is deeper and wider, flat at the back, with pressed ribs.
- New rear jacking bracket and tow hook.
- Tail light reflectors no longer poke through the body.
- Exhaust pipes are hollow.
- Hatch struts bolt to the glass with brackets, washers and nuts. Added glass hinges and spoiler studs, nuts and pads.
- Front lip hardware from a photo: black wide-flange bolts and folded clip nuts on the bumper's edge.
- Wheel spacers sit flat against the brake disc and drum. The disc's center is deeper than the real one to allow this.
- The first screen uses a key, a warning sign and a wrench as icons.

## December 28, 2026: lines under the car, caps, plug wires and seats

- Brake, fuel and parking brake lines now run against the body with clips and bolts, and go around the gas tank instead of through it. Hose brackets added at the back wheels.
- No more fuel color showing through the bottom of the gas tank.
- Tap the washer bottle or the coolant bottle to open its cap. On the radiator cap, the red lever lifts first to let pressure out, then the cap turns and comes off. Tap the lever by itself to try it.
- Valve cover: a deeper channel carries the plug wires under the plate and out the end. The plate now covers the hole at the driver's end.
- Each plug wire has its cylinder number printed on it.
- The A/C high side valve sits beside the low side valve, at the same height.
- Seats rest on brackets bolted to the sliding rails, and the slide bar joins both rails.
- Front and rear badges are larger. They're this project's own EG design.

## December 28, 2026: engine sound, new paint and a floating-part checker

Ideas from the open-source [REA-Car](https://github.com/Qwinty/rea-car) Lamborghini project (MIT). The code here is our own.

- The engine makes sound now. It's worked out from how a B18C runs: four cylinders firing 1-3-4-2, the header and exhaust, the short ram intake and the valves. The starter cranks, it catches, idles, revs and shuts off.
- The note changes at about 4,400 rpm, where the US GS-R engine's VTEC switches cams.
- It sounds different by the tailpipe, over the engine and inside the car. It also plays in the driving lessons.
- New Start engine button, then Hold to rev, with a live rpm reading. The Sounds setting turns it off.
- New paint: metal flake that glows when light hits it, and clear coat and glass that mirror crisp lights instead of a gray haze.
- New check, `tests/lint.py`, finds pieces that touch nothing. Fixed 14 side skirt clips, the hood sticker and the dots under the hood that hung in the air.

## December 28, 2026: mirrors, header, plugs and pedals

- Side mirrors reshaped from a photo: a rounder egg-shaped shell and a thick neck that flares out of the corner cover.
- The exhaust header is now a 4-2-1: four pipes into two, then one. Shaped from a product photo, not measured.
- Gearbox drain and fill plugs moved to the passenger side of the gearbox, under the axle. The drain plug has a square hole for a 3/8 ratchet. The gearbox oil job now looks from that side.
- The dipstick tube and the oxygen sensor wire no longer touch the header.
- The oil sits in the deep end of the pan.
- Inner fenders run all the way to the front support on both sides.
- Pedals sit about 8 cm closer to the front wall.
- The horn works from the two side buttons only. The airbag isn't a button.
- Window cranks turn with a plain drag up or down, or a tap, and make no sound.
- Up close, a sticker can be tilted with a finger, and light slides across it.

## December 28, 2026: better sounds

- Real recordings for the ratchet, oil and coolant dripping, and pouring from a bottle.
- New AI-made sounds for fluid draining into the pan and for the floor jack. The jack has three takes, so each pump sounds a little different.

## December 28, 2026: phone held sideways

- During a job or a lesson, the top bar gets out of the way and the picture uses the full height.
- Turning the phone keeps you on the same step, looking at the same part.
- The More menu fits short screens and scrolls to the last item.
- The step text is bigger, and "Read it to me" no longer hides behind Next.

## December 28, 2026: other cars, sounds and clearer jobs

- New bodies for every other car: sedans, coupes, hatchbacks, wagons, SUVs, trucks, convertibles and Jeeps. Panels now meet with no holes, and they have real roof lines, wheel openings, wrapped lights, grilles, bumpers, mirrors and handles.
- Coolant change: added the radiator's drain valve. A hand opens it, the coolant runs into the pan, and the hand closes it. The radiator cap is set down on the radiator and put back at the end.
- Gearbox oil: you can now see the oil run into the pan, and the refill is shown through the open hood.
- Oil cap and radiator cap rest on something instead of floating while you pour.
- Loosening wheel nuts now shows the hand on the wrench.
- New sounds for oil draining and dripping, pouring from a bottle, and pumping the jack.
- Rerouted 14 more wires and hoses that touched other parts, and seated the head bolts.
- On a phone held sideways, the step card sits beside the picture instead of covering it.

## December 28, 2026: oil change, intake, voices and installing it

- Oil change redone. The drain pan is in place before the plug comes out. Gloved hands hold the tools and parts, the oil shoots out, slows and drips, and the pan fills. Steps play slower.
- Slowed down every take-apart walkthrough.
- Fixed small black dots floating in the air whenever the car was jacked up. They were bolt holes drawn in the wrong place.
- The core support now moves as one piece when the car is pulled apart.
- Rebuilt the short ram intake with straight ends, so both blue couplers sit square on the pipe and the filter's neck goes into its coupler.
- New recorded voices, Mike and Sara, replace the computer's robot voice in every lesson and walkthrough. Pick one under Voice.
- The web version can be installed on Android, iPhone and computers, and works offline.

## December 27, 2026: build your own car

- New settings file, `mycar.js`: choose a car, name, paint and miles, take parts off, write notes on parts and add your own 3D parts.
- New guide, `BUILD-YOUR-OWN.md`, with examples to copy.
- Tap the car's name at the top to look at other cars. Lessons switch to the Civic, since that's the car they show.
- Added a license, credits for sounds and tool models, project notes, and a test that opens six car setups and runs every lesson step.

## December 27, 2026: name and pictures on GitHub

- Capitalized the project name: Civic EG Living Manual.
- Added eight pictures to the main page: rear view, see-through body, every part pulled apart, engine apart, wheel and coilover apart, underneath, stick shift lesson and wind tunnel.

## December 27, 2026: wires, bolts, trim and phone checks

- Rerouted about 40 wires and hoses that passed through other parts in the engine bay and under the dash.
- Moved the stereo wires so they no longer end inside the floor air duct.
- Seated the throttle body bolts, header nuts and intake nuts against their surfaces.
- Closed the gap in the black trim along the front fenders, where the orange inner fender showed through.
- Checked 44 lesson steps at phone size. Pulled the camera back when the trunk floor lifts, made the jump-start tags larger, and fixed the highlight ring that circled the wrong tire.

## December 27, 2026: controls, sounds and rebuilt parts

- The steering wheel turns by hand, the horn honks while you hold it, and the wiper stalk has off, now and then, slow and fast.
- Air noise follows the fan speed.
- Separate sounds for latches, doors, caps, switches, the ratchet, clamps and pouring.
- Rebuilt the core support, coolant bottle, washer bottle, door jambs and wheel spacers from reference pictures.
- Set the battery label flat on the battery.

## Earlier in December 2026

- Built the car, the parts list, the lessons, the repair walkthroughs, the troubleshooter, the wind tunnel and the maintenance log.
