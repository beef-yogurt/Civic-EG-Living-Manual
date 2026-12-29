# Specs, axis system and parts plan

For the CAD rebuild of the 1994 Civic hatchback (EG) with the B18C engine. Written 29 December 2026.

Status: first version of all 11 sub-assemblies is drawn, 346 solid parts in all. Files are in `exports/`. None of it has been compared with photos of this exact car yet, so sizes marked as guesses are still guesses.

## 1. What exists today

| | |
|---|---|
| Format | JavaScript that builds triangle meshes when the page opens (own WebGL2 code, no Three.js) |
| Size | 498 kinds of part, 3,059 pieces, about 6.9 million triangles |
| CAD files of the car | None. No `.step`, `.stl`, `.glb` or `.obj` |
| Units | Centimeters |

Meshes can't be turned into useful parametric STEP files. Each part has to be redrawn in CAD. The meshes give the layout and positions to match.

| Group | Kinds of part | Pieces |
|---|---|---|
| Body | 82 | 828 |
| Interior | 84 | 506 |
| Engine | 69 | 317 |
| Driveline | 43 | 123 |
| Electrical | 38 | 466 |
| Fuel and intake | 38 | 146 |
| Brakes | 35 | 174 |
| Suspension | 32 | 142 |
| Cooling | 28 | 85 |
| Exhaust | 16 | 82 |
| Ignition | 12 | 65 |
| Steering | 12 | 33 |
| Wheels | 9 | 92 |

### Too blocky or missing detail, worst first

This list is from the first audit. Everything on it except the steering rack has since been redrawn in the manual.

| Part | What's wrong | How I know |
|---|---|---|
| Gearbox case | Drawn as a round, stepped cone. The real case is lopsided and angular, tall at the engine side, with a bulge for the differential | Compared with Y80 photos |
| Engine block, front and back | Nearly flat faces. The real casting is covered in a web of ribs and bolt bosses | Compared with B18C1 photos |
| Cylinder head sides | Plain flat bands above and below the ports | Compared with B18C1 photos |
| Flywheel | 576 triangles. No ring gear teeth | Mesh count and size |
| Brake booster, alternator bracket, water pump, oil pump | Simple turned or boxed shapes | Low mesh count for their size |
| Connecting rods, crankshaft | Simple outlines. The crank has no oil holes and plain counterweights | Low mesh count for their size |
| Steering rack and column | Plain tubes with few mounting details | Low mesh count for their size |

### Misaligned

- No left/right swaps found. Checked against the real car: timing belt on the driver side, gearbox on the passenger side, intake toward the firewall, header toward the radiator, booster and fuel door on the driver side, battery on the passenger side.
- A few engine bay wires still touch a neighbor. They aren't part of the CAD work.

## 2. Real sizes against the model

| Item | Published | Model | Result |
|---|---|---|---|
| Wheelbase | 2,570 mm | 2,570 mm | Matches |
| Overall length | 4,070 to 4,079 mm | 4,079 mm | Matches |
| Width without mirrors | 1,695 to 1,699 mm | 1,693 mm | Matches |
| Height | 1,288 mm (US figure) or 1,345 mm (other markets) | 1,294 mm, lowered on coilovers | Sources disagree. Needs a measurement |
| Front track | 1,475 mm stock, 1,526 mm with 1 inch spacers | 1,526 mm | Matches |
| Rear track | 1,465 mm stock, 1,516 mm with spacers | 1,516 mm | Matches |
| Bore x stroke | 81 x 87.2 mm | 81 x 87.2 mm | Matches |
| Deck height | 212 mm | 212 mm | Matches |
| Rod length | 137.9 mm | 137.9 mm | Matches |
| Wrist pin | 21 mm | 21 mm | Matches |
| Front rotor | 240 x 21 mm, 45 mm tall | 240 mm, 45 mm tall | Matches |
| Rear drum | 200 mm inside (some listings say 203) | 209 mm outside | Fits a 200 mm drum |
| Bore spacing | Not confirmed | 90 mm | Need a source or a measurement |
| Gearbox (GS-R Y80) | Final drive 4.400. Ratios 3.230, 1.900, 1.360, 1.034, 0.787 | Case shape only | Ratios set the tooth counts later |

Not found in a source I trust, so they stay marked as estimates: block length and width, head bolt spacing, gearbox case outline, mount bolt positions, body panel curves.

## 3. Axis system

**One change to the request.** `+X` = passenger side, `+Y` = rear, `+Z` = up is a left-handed set. STEP and every CAD program use right-handed axes. Using it as written would mirror the car, with the steering wheel on the wrong side. So the plan flips only Y:

| Axis | Direction |
|---|---|
| `+X` | Passenger side (right) |
| `+Y` | **Front** |
| `+Z` | Up |

The rear axle is at `Y = -2570`. If `+Y` = rear matters more, `+X` has to become the driver side.

- Origin: on the ground, on the car's center line, at the front axle.
- Units: millimeters.
- From the page's model: `X = z * 10`, `Y = x * 10`, `Z = y * 10`. This only turns the car. It doesn't mirror it.
- Check on every export: the timing cover must be at negative X and the gearbox at positive X.

## 4. Sub-assemblies

Boxes are today's positions in the new axes, in mm. Each new part has to land in the same place unless a better source moves it.

| # | Sub-assembly | X | Y | Z | Main parts |
|---|---|---|---|---|---|
| 1 | B18C block | -384 to 25 | -139 to 289 | 98 to 521 | Block, crank, rods, pistons, oil pan, pumps |
| 2 | VTEC head | -386 to 14 | 15 to 245 | 506 to 649 | Head, cams, rockers, valves, VTEC solenoid, distributor |
| 3 | Valve cover | -445 to 16 | 3 to 257 | 637 to 731 | Cover, plug cover, cap, nuts and seals |
| 4 | GS-R gearbox | 25 to 429 | -149 to 281 | 89 to 453 | Case halves, gears, differential, clutch, flywheel |
| 5 | Mounts | -575 to 460 | -220 to 215 | 203 to 656 | Driver, passenger and rear mounts |
| 6 | Intake | -364 to 340 | -167 to 250 | 518 to 705 | Manifold, throttle body, short ram pipe, filter |
| 7 | Header | -382 to 10 | 229 to 367 | 369 to 600 | 4-2-1 header |
| 8 | Exhaust | -268 to 443 | -3311 to 362 | 71 to 402 | Pipes, resonator, muffler, hangers |
| 9 | Suspension | -744 to 744 | -2674 to 121 | 131 to 745 | Subframe, arms, coilovers, knuckles, brakes, rack |
| 10 | Wheels | -851 to 851 | -2858 to 288 | 0 to 581 | 13 inch wheels, 175/70R13 tires, spacers, lug nuts |
| 11 | Body and chassis | -846 to 846 | -3270 to 809 | 147 to 1294 | Panels, floor, rails, towers, core support, glass |

### Where the finished CAD parts ended up

Measured from the saved files, in mm. Every file is in millimeters and sits in its place on the car, so they line up when opened together. The timing side is at negative X and the gearbox at positive X, as planned.

| # | File | Solids | X | Y | Z |
|---|---|---|---|---|---|
| 1 | `B18C_block` | 12 | -448 to 41 | -158 to 280 | 98 to 498 |
| 2 | `VTEC_head` | 17 | -424 to 78 | 27 to 233 | 498 to 693 |
| 3 | `Valve_cover` | 4 | -430 to 6 | 16 to 244 | 641 to 735 |
| 4 | `GSR_gearbox` | 45 | 22 to 429 | -166 to 285 | 94 to 445 |
| 5 | `Engine_mounts` | 15 | -575 to 460 | -219 to 211 | 198 to 646 |
| 6 | `Intake` | 7 | -360 to 522 | -163 to 294 | 520 to 705 |
| 7 | `Header` | 4 | -361 to 111 | -385 to 368 | 69 to 573 |
| 8 | `Exhaust` | 3 | -31 to 461 | -3309 to -384 | 79 to 386 |
| 9, 10 | `Suspension_and_wheels` | 71 | -849 to 849 | -2858 to 288 | 2 to 778 |
| 11 | `Body_and_chassis` | 88 | -846 to 846 | -3270 to 808 | 85 to 1317 |

Checks: no part passes through another at rest, or at the crank and joint positions that were tried. The positions in between weren't checked. The body `.step` is zipped. Most `.stl` files are large, so GitHub only has the two small ones. The rest are in the PC copy's `exports` folder.

### Moved or guessed

| What | Why | Still a guess? |
|---|---|---|
| Hubs 38 mm further out than the page's model | Published track and a 45 mm wheel offset | The offset is a guess |
| Differential 26 mm rearward | The passenger axle joint hit the gearbox case | Yes |
| Steering rack behind the rear engine mount | The page's model ran it through the mount | Yes |
| Front frame rails 30 mm wide and lower, rear rails lower | They have to clear the shock forks, engine mount and rear coilovers | Yes |
| Driver inner fender wall between the cam cover and coilover, with openings for the mount and upper arm | Only a small gap is left there | Yes |
| Floor raised up to 6 cm in a band ahead of the rear axle | The rear toe links hit it | Yes |
| Bore spacing 90 mm, gearbox shaft spacing | No source found | Yes |
| Body panel curves | Taken from the page's model, which was shaped from photos | Yes |

### Not drawn yet

Side mirrors, door handles, wipers, badges, roof and pillar inner frames, door inner frames, interior, radiator, wiring, hoses, brake lines, fuel tank. The cams and valves are set in one position and don't move with the crank.

Order: 1, 4, 2, 3, 5, 6, 7, 8, 9, 10, 11. The two worst parts come first, and later parts bolt to them. Body panels come last because curved sheet metal needs the best photos.

## 5. What "done" means for each one

1. Main sizes are named values that can be changed in one place.
2. Top, front, side and angled pictures are compared with a real photo.
3. No part passes through another, and each stays within 2 mm of today's position unless a source says otherwise.
4. A `.step` and an `.stl` go into `exports/`, opened again and measured to prove they saved correctly.
5. Any size that is a guess is listed as a guess.

These are models for looking at and planning. They aren't accurate enough to machine or cast a part that goes on a running car.

## 6. Photos that would help most

Put them in `refs/`. That folder is never uploaded, since photos can show a license plate.

1. Engine bay from straight above, hood fully open.
2. Engine from the front, standing at the bumper.
3. Gearbox from the driver side and from below.
4. The car from the side, straight on, camera level with the door handle.
5. Straight front and straight back.
6. One tape measure reading: ground to the top of the roof.

Step well back and zoom in rather than using a wide lens. It keeps the shape true.

## Sources

- Car size: [Civic specs by trim, 1994 VX](https://www.carspecs.us/cars/1994/honda/civic/2499), [CarsGuide 1994](https://www.carsguide.com.au/honda/civic/car-dimensions/1994?id=FJFT), [autoevolution](https://www.autoevolution.com/engine/honda-civic-3-doors-1991-13.html)
- Track width, quoted from the Helm manual: [Honda-Tech](https://honda-tech.com/forums/suspension-brakes-54/string-alignment-eg-vs-dc-rear-track-width-2990692/)
- Engine: [Honda technical review](https://global.honda/jp/technical-review/PDF/006/006_55.pdf), [MAHLE B18C1 piston sheet](https://www.mahle.com/media/usa/motorsports/acura-b18c1-2020-web.pdf), [Honda B engine](https://www.wikipedia.com/wiki/Honda_b_engine)
- Gearbox ratios: [civic-eg.com](https://forum.civic-eg.com/viewtopic.php?p=311615)
- Brakes: [Brembo parts list](https://www.bremboparts.com/europe/en/catalogue/honda-civic-v-saloon-eg-eh-1-5-i-16v-eg8/000004275-1)
