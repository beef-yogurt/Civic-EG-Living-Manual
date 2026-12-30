// Quick facts shown first when you tap a part, and the versions each part is sold in.
// FACTS: id -> [label, value, where it comes from]. Only sizes with a source. "typical" means common for this car but not confirmed.
const FACTS = {}; `
wiper|Driver side|20 inch|Two wiper sellers list 20. One chart says 22, so measure yours
wiper|Passenger side|18 inch|All the charts agree
wiper|Fits|Hook arm (J hook)|Seller listing
wiperarm|Blade it holds|20 inch driver, 18 inch passenger|Seller listings
washertank|Fluid|Washer fluid rated below freezing|
battery|Group size|51R|Firestone and Batteries Plus
battery|Cold cranking amps|About 450 to 500|Firestone and Batteries Plus
batcable|Clamp nut|10 mm wrench|
headlight|Bulb|9003, also sold as H4 or HB2|Honda-Tech bulb chart
bulb|Headlights|9003, also sold as H4 or HB2|Honda-Tech bulb chart
bulb|Front turn and parking|3496|Honda-Tech bulb chart
bulb|Rear turn|1156|Honda-Tech bulb chart
bulb|Brake and tail|2057|Honda-Tech bulb chart
taillight|Brake and tail bulb|2057|Honda-Tech bulb chart
taillight|Rear turn bulb|1156|Honda-Tech bulb chart
platelight|Bulb|194|Autofiles bulb chart
tire|Size|175/70R13|Your message
tire|Pressure|Use the sticker on the driver's door frame|
wheel|Size|13 inch, 4 x 100 mm bolt pattern|Your message and Honda's pattern
lugnut|Thread|12 x 1.5 mm|
lugnut|Socket|19 mm|
lugnut|Seat|Honda wheels use a ball seat. Most aftermarket wheels use a cone seat. Match your wheel|typical
plug|Gap|1.1 mm (0.043 in)|Same on the Type R and in your Honda manual, page 23-3
plug|Heat range|7, one step colder than a GS-R|NGK listing for the Type R
plug|Socket|16 mm (5/8 in)|
cam|VTEC switches at|5,700 to 6,000 rpm on the factory computer|Several Type R spec lists
piston|Compression|11.1 to 1|Several Type R spec lists
rocker|Valve gap, cold|Intake 0.006 to 0.007 in, exhaust 0.007 to 0.008 in|1994 to 2001 Integra owners list, GS-R and Type R
accbelt|Used belt, push test|7.0 to 10.5 mm (0.28 to 0.41 in) with 22 lb|Your Honda manual, page 3-37
accbelt|New belt, push test|5.0 to 8.0 mm (0.20 to 0.31 in)|Your Honda manual, page 3-37. B16A2 is the tight end
acbelt|Length|Read the numbers on your old belt. Swap brackets change the length|
fusebox|Fuses|7.5A, 10A, 15A, 20A, 30A blades, and 30A to 80A main fuses|RestoTuner's copy of the US label
fuse|Rear defroster|30A|RestoTuner's copy of the US label
fuse|Cooling fan, ECU|15A each|RestoTuner's copy of the US label
fuse|A/C fan, stop and horn|20A each|RestoTuner's copy of the US label
fuse|Hazard|10A|RestoTuner's copy of the US label
fuse|Back up|7.5A|RestoTuner's copy of the US label
fuse|Main fuses|Battery 80A, ignition 50A, lights 40A, heater 30A|RestoTuner's copy of the US label
airbagbolt|Tool|Torx T30|Your Honda manual, page 23-57
airbagbolt|Torque|7.2 lb-ft, use new bolts|Your Honda manual, page 23-65
steeringnut|Torque|36 lb-ft, use a new nut|Your Honda manual, page 23-65
radio|Opening|Single DIN, about 7 x 2 inches|
radiator|Core|About 14 inches wide. It's the half-size one|
reservoir|Fill line|Between MIN and MAX, engine cold|
drainplug|Thread and washer|14 mm|
oilfilter|Fits|Any filter listed for a 1994 to 2001 Integra|typical
tank|Holds|11.9 US gallons|Your Honda manual, page 3-10
trans|Fluid|2.3 US quarts of Honda MTF|Your Honda manual, page 3-11
oilpan|Oil|4.2 US quarts with a new filter|Integra owners list
coilover|Brand|Tein Street, height adjustable|Your message
edfcmotor|Turns|The damper's click screw, from inside the car|
distributor|Firing order|1, 3, 4, 2|
airbox|Filter|K&N cone. Measure the pipe to match the neck size|Your message
jackpoint|Floor jack|Middle of the front or rear, on the bracket|Your Honda manual, page 1-17
jackpoint|Stands|Notched seam behind the front wheels and ahead of the rear ones|Your Honda manual, page 1-18
speaker|Front door size|6.5 inch|typical
spoiler|Style|Backyard Special|Your message
crankpulley|Bolt|19 mm, plus a pulley holder tool|
ecu|Type|P28, OBD1, chipped|Your message
ecu|Knock sensor|Can't read it|Honda P28 comparison lists
ecu|Rev limit and VTEC point|Set by the chip. Ask your tuner|typical
hood|Prop hole|Two holes. The second one holds it higher|Your message
brakepad|Socket|12 mm caliper bolt|
`.trim().split('\n').forEach(l => { const [i, a, b, c] = l.split('|'); (FACTS[i] ||= []).push([a, b, c]); });

// KINDS: ids | version | what it is | best for | pick (1 = the usual choice for this car)
const KINDS = {}; `
brakepad|Ceramic|Quiet, low dust, easy on rotors. Weaker bite when very hot.|Daily driving and clean wheels|1
brakepad|Semi-metallic|Metal fibers mixed in. More bite and handles heat better, but dustier and louder.|Hard street driving
brakepad|Organic|Soft and quiet, like many factory pads. Wears fastest.|Easy driving on a budget
brakepad|Track compound|Needs heat before it grips. Loud and hard on rotors.|Track days only
rotor|Plain|Flat face, most pad contact, cheapest to replace.|Street|1
rotor|Slotted|Grooves scrape the pad clean. A little noisier.|Hard driving
rotor|Drilled|Holes for looks and wet weather. Cheap ones crack around the holes.|Looks
rotor|Coated|Zinc or black coating keeps the hub area from rusting.|Salt states like Indiana
shoes|Organic|Quiet and gentle on drums.|Daily driving|1
shoes|Semi-metallic|Holds up better to heat.|Heavier use
brakehose|Rubber|Factory style. Lasts years, then swells inside.|Stock feel
brakehose|Braided stainless|Doesn't swell, so the pedal feels firmer.|Old cars that need new hoses anyway|1
wiper|Standard frame|Metal bridges press the rubber down. Cheap, but ice clogs it.|Budget
wiper|Beam|One curved piece with no frame. Even pressure and sheds snow.|Winter|1
wiper|Hybrid|A frame inside a smooth shell.|Quiet at speed
wiper|Silicone rubber|Lasts about twice as long and leaves a water repellent film.|Long life
wiper|Ceramic coated rubber|A slick coating that cuts squeaks and streaks on dry glass.|Chattering wipers
plug|Copper nickel|Best spark, shortest life. About 20,000 to 30,000 miles.|Tuned engines
plug|Platinum|Lasts around 60,000 miles.|Stock engines
plug|Iridium|Longest life and an easy, steady spark. Costs the most.|Set and forget|1
plugwire|Silicone, spiral core|Low radio noise and good heat resistance, like your blue NGKs.|Street|1
plugwire|Solid core|Causes radio and computer noise.|Old race cars only
battery|Flooded|The normal kind. Cheapest.|Daily driving
battery|AGM|Sealed, holds up to shaking and deep drains. Costs more.|Car audio and cars that sit|1
battery|Lithium|Very light and very expensive. Weak in freezing weather.|Track cars
headlight|Halogen 9003|What your lamp was designed for. Clean beam.|Best legal choice|1
headlight|LED 9003|Whiter and lower power. Many scatter light and glare. Aim them, and check your state's rules.|Try only good brands
headlight|HID kit|Bright, but it glares badly in this kind of lamp.|Skip it without a projector
bulb|Halogen|What the lamps were designed for.|Works everywhere|1
bulb|LED|Brighter and cooler. Turn signals blink too fast unless you change the flasher.|Dash, plate and dome lights
clutchdisc|Organic|Smooth and quiet, like stock.|Daily driving|1
clutchdisc|Kevlar|Smooth and long lasting. Needs a careful 500 mile break-in.|Mild power
clutchdisc|Ceramic puck|Bites hard and grabs. Rough in traffic.|Boost and drag racing
exmanifold|Bare stainless|Lasts, and turns gold and blue from heat, like yours.|Looks and life|1
exmanifold|Ceramic coated|Keeps heat in the pipe and out of the engine bay. No color change.|Cooler intake air
exmanifold|Mild steel|Cheap. Rusts quickly on salted roads.|Budget
exmanifold|Heat wrapped|Holds heat in, but traps water and speeds up rust.|Race use
sidemount transmount rearmount|Rubber|Factory soft and smooth.|Comfort|1
sidemount transmount rearmount|Polyurethane 60A to 75A|Less engine movement. You'll feel some buzz at idle.|Street and fun
sidemount transmount rearmount|Polyurethane 95A or solid|Almost no movement. The whole car shakes.|Race only
lcabush swaybush|Rubber|Quiet, no upkeep.|Daily driving|1
lcabush swaybush|Polyurethane|Sharper steering. Squeaks without grease.|Weekend cars
lcabush swaybush|Spherical|Metal joint with no give. Loud and wears out.|Track
upperhose lowerhose heaterhose coolhose|EPDM rubber|Factory style, shaped to fit.|Stock look and price|1
upperhose lowerhose heaterhose coolhose|Silicone|Handles more heat and age. Needs smooth clamps.|Show cars and hard use
hoseclamp|Spring clamp|Honda's kind. Keeps tension as the hose shrinks and swells.|Coolant hoses|1
hoseclamp|Worm gear|Tighten with a screwdriver. Easy to over-tighten and cut the hose.|Quick fixes
hoseclamp|T-bolt|Strong, even squeeze.|Intake couplers and boost
radiator|Aluminum core, plastic tanks|Factory style. Light and cheap. Tanks crack with age.|Stock replacement
radiator|All aluminum|Welded tanks and more cooling.|A B18C in this small bay|1
radcap|Stock pressure|Matches the system Honda designed.|Everyone|1
radcap|High pressure 1.3 bar|Raises the boiling point, but stresses old hoses.|Track cars with new hoses
thermostat|Stock temperature|Lets the engine reach the heat its computer expects.|Everyone|1
thermostat|Low temperature|Opens earlier. The heater is weaker and gas mileage drops.|Track cars
airbox|Oiled cotton|Washable, like your K&N. Don't use too much oil.|Reuse for years|1
airbox|Dry synthetic|Washable with no oil to worry about.|Low upkeep
airbox|Paper|Filters best, then goes in the trash.|Dusty roads
oilfilter|Genuine Honda|Right bypass pressure and good flow.|Everyone|1
oilfilter|Synthetic media|Catches finer dirt and lasts longer.|Long oil changes
belt|Honda or Gates rubber|Factory life, about 90,000 miles or 6 years on an Integra.|Everyone|1
belt|Kevlar reinforced|Stretches less at high rpm. Costs a lot more.|Built engines
accbelt acbelt|EPDM ribbed|Doesn't crack like old rubber. Wears smooth instead.|Everyone|1
accbelt acbelt|Fabric backed|Handles heat and starts more quietly.|Belts that squeal
tire|All season|Fine all year, great at nothing.|One set for the year
tire|Summer|Best grip when it's warm. Hard as plastic below 45 degrees.|April to November
tire|Winter|Soft rubber and deep grooves for snow and ice.|Indiana winters|1
tire|200 treadwear|Sticky and short lived.|Autocross
lugnut|Steel|Strong and cheap.|Everyone|1
lugnut|Aluminum|Light and colorful, but strips easily.|Shows
lugnut|Titanium|Strong, light and very expensive.|Race cars
coilover|Lowering springs|Fixed drop. Uses your stock shocks.|Budget
coilover|Coilovers|Height and firmness adjust, like your Teins.|Setting your own ride|1
coilover|Air ride|Drops flat when parked.|Shows
wheelbearing|Steel|Factory style.|Everyone|1
wheelbearing|Ceramic hybrid|Ceramic balls roll easier. You won't feel it on the street.|Race cars
muffler|Stainless|Won't rust through.|Salt states|1
muffler|Aluminized steel|Half the price, lasts about 5 to 8 winters.|Budget
muffler|Titanium|Lightest and loudest.|Race cars
cat|Factory style|Passes any test and lasts longest.|Everyone|1
cat|High flow|Freer breathing. Check that it's legal in your state.|Modified engines
headgasket|Composite|Forgiving on old surfaces, like the original style.|Quick repairs
headgasket|Multi-layer steel|Seals better under heat and boost. Needs very smooth surfaces.|Fresh machine work|1
seat|Bucket|Holds you in corners, like your Recaros.|Fun|1
seat|Reclining sport|Easier to get in and out.|Daily driving
floormat|Carpet|Looks right and feels soft.|Dry months
floormat|Rubber or molded|Holds melted snow and salt.|Winter|1
hood fender door quarter roof tailgate|Wax|Warm shine. Lasts 1 to 2 months.|Easy weekends
hood fender door quarter roof tailgate|Paint sealant|Man-made wax. Lasts about 6 months.|Twice a year
hood fender door quarter roof tailgate|Ceramic coating|Bonds to the paint for years. Paint must be polished first.|Fresh polished paint|1
hood fender door quarter roof tailgate|Clear film|Thick clear plastic that stops rock chips.|Hood and bumper edges
glass windshield|Rain repellent|Water beads and blows off. Lasts a month or two.|Easy and cheap|1
glass windshield|Ceramic glass coating|Same idea, lasts about a year.|Highway drivers
shiftrod shifter|Rubber bushings|Soft and quiet.|Comfort
shiftrod shifter|Solid bushings|Crisp gates with a little noise.|A sloppy shifter|1
swaybar|Solid|Heavier and stiffer for its size.|Best value|1
swaybar|Hollow|Saves weight.|Race cars
speaker|Coaxial|Tweeter built in. Drops into the factory hole.|Easy upgrade|1
speaker|Component|Separate tweeter for better sound.|Custom installs
intakegasket tbgasket|Paper or fiber|Factory style.|Everyone|1
intakegasket tbgasket|Thermal plastic|Keeps engine heat out of the intake. Often called ceramic or phenolic.|Hot days in traffic
`.trim().split('\n').forEach(l => { const [i, n, w, b, k] = l.split('|'); i.split(' ').forEach(d => (KINDS[d] ||= []).push({ n, w, b, k: k === '1' })); });
