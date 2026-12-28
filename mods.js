// What people change on this car, and why. ids | kind | name | why | watch out for | what to search
// kind: O = OEM+ (a better factory Honda part), A = aftermarket, N = something added that wasn't there, S = best left stock
const MODKIND = { O: ['OEM+', 'A better Honda part from another model. Factory fit and quality.'], A: ['Aftermarket', 'Made by another company to beat the stock part.'], N: ['Add-on', 'Something the car never had from the factory.'], S: ['Keep it stock', 'The genuine part is what most people stick with here.'] };
const MODS = {}; const MODLIST = [];
`
brakepad|A|Street performance pads|More bite and less fade than basic parts-store pads. The best brake money on this car.|Race pads squeal and need heat to work. Pick a street compound.|street performance brake pads 1994 Honda Civic front
rotor caliper knuckle padbracket|O|Integra or Civic EX front brakes, 10.3 inch|Bigger rotors soak up more heat. The 94 to 01 Integra shares your suspension shape, so the knuckles, calipers and rotors swap over as a set.|They won't clear your 13 inch wheels. Plan on 14s or 15s first.|1994-2001 Integra front knuckle caliper set
drum backplate shoes wheelcyl|O|Rear discs from an Integra or Civic Si|Easier to service, and they shrug off heat and water better than drums.|You also need the matching trailing arms, parking brake cables and a 4040 proportioning valve. Integra rear discs may not fit inside 13s.|Integra rear disc brake swap trailing arms Civic EG
propvalve|O|4040 proportioning valve|Sets the right front to rear balance once you have rear discs.|Only for a disc swap. Leave yours alone with rear drums.|Honda 4040 proportioning valve
master|O|15/16 inch Honda master cylinder|Matches bigger calipers and gives a firmer, shorter pedal.|Pointless with stock brakes. Some need a matching booster, so buy them as a pair.|Honda 15/16 brake master cylinder Civic EG
booster|O|Integra booster|Goes with an Integra master cylinder.|The Integra master won't bolt to the Civic booster, so swap both or neither.|1994-2001 Integra brake booster non ABS
brakehose|A|Braided steel lines|Rubber hoses swell a little. These don't, so the pedal feels firmer.|Look for DOT-approved lines cut for rear drum cars.|stainless brake lines 1994 Civic rear drum
brakeres|A|DOT 4 fluid|Boils at a higher temperature than DOT 3, so it holds up on hard drives.|It soaks up water faster. Change it about every two years.|DOT 4 brake fluid
bleeder|N|Speed bleeders|A small check valve lets one person bleed the brakes.|Match the thread size to your calipers and wheel cylinders.|speed bleeders 1994 Honda Civic
dustshield|S|Keep the dust shields|They keep water and grit off the rotor. People cut them for track cooling only.||Honda Civic EG brake dust shield
coilover shock|A|Newer Tein or a stiffer street set|Your Street coilovers are an older design. New dampers bring back control if yours leak or bounce.|Check that your EDFC motors fit before you buy.|Tein coilovers 1992-1995 Civic
bumpstop|A|Shorter bump stops|A lowered car hits stock-length stops early and rides harshly.|Never remove them. They protect the damper.|coilover bump stops 12mm
tophat|A|Pillowball top mounts|Sharper steering because the rubber no longer gives.|More noise and clunks. Rubber is nicer on the street.|pillowball top mount Civic EG
uca|A|Adjustable camber arms|Lowering tips the wheels in at the top and wears the inside edge of the tire. These fix it.|Get an alignment right after.|Civic EG front camber kit
lca|O|Integra Type R rear lower arms|Built with a sway bar mount, so a rear bar bolts right on.|Used ones may need new bushings.|Integra Type R rear lower control arms
lca lcabush|A|Hardrace rubber bushings|Stiffer than stock rubber but still quiet. A good middle ground.|Tighten the bolts with the car's weight on its wheels.|Hardrace bushing Civic EG
trailing rearbar|A|New trailing arm bushings|This is the wear spot on every old Civic. A tired one makes the back end wander.|Solid polyurethane can bind here. Hard rubber or spherical moves freely.|trailing arm bushing Civic EG
toearm|A|Adjustable toe arms|Lets the shop set rear toe exactly after lowering.||Civic EG rear toe arms
balljoint|A|Extended or roll center ball joints|Puts the arms back at a healthy angle on a lowered car.|Can need more wheel clearance than 13s give.|Civic EG roll center ball joint
swaybar swaylink swaybush|O|Integra Type R 22 mm rear bar|Helps a nose-heavy hatch turn instead of plowing.|Add a subframe brace. A big bar can tear the stock mounts out of the rear crossmember.|Integra Type R rear sway bar 22mm
rearcross|N|Subframe brace|A thick plate that spreads the load of a bigger rear bar. ASR makes the well-known one.|With a stock-size bar you don't need it.|ASR subframe brace EG
rearcross rearrail|N|Rear lower tie bar|Links the two rear arm mounts. Mostly a looks part on a street car.||Civic EG rear lower tie bar
mountnut apron|N|Front strut tower bar|Ties the towers together for a crisper turn-in.|Check it clears a B18C and your intake pipe.|front strut bar Civic EG B-series
subframe radiusrod|N|Front traction bar|Replaces the stock rod mounts with a tube brace. Cuts wheel hop on hard launches.|Hangs low and can meet speed bumps on a dropped car.|B-series traction bar Civic EG
wheelbearing hub|S|Japanese-made bearings|A cheap bearing means doing a press job twice. NSK, NTN and Koyo are the usual picks.||NSK front wheel bearing 1994 Civic
lugstud|A|Extended wheel studs|More thread for spacers or thicker wheels.|Open-ended lug nuts only.|ARP extended wheel studs Honda 12x1.5
lugnut|A|Forged steel lug nuts|Stronger than cheap ones and hard to round off.|Skip aluminum nuts on the street.|12x1.5 forged steel lug nuts
wheel|O|Honda 15 inch wheels|Integra, Civic Si and Type R style wheels keep the factory look and open up tire choice.|Look for 4x100 bolt pattern. The US Type R uses five lugs and won't fit your hubs.|Honda 15 inch wheels 4x100 OEM
wheel|A|Light 15x7 wheels|Less weight at the corner and room for bigger brakes. The most common EG setup.|15x7 around +35 to +42 offset with 195/50R15 tires fits most lowered cars.|15x7 4x100 wheels
tire|A|195/50R15 summer tires|Tires change how the car stops, turns and launches more than any other part here.|Needs 15 inch wheels. For 13s, look at 185/60R13.|195/50R15 summer performance tires
tire|N|A second set for winter|Winter rubber stays soft in the cold. Your 13s are perfect for this, since narrow tires cut through snow.||175/70R13 winter tires
centercap valvestem|N|Metal valve caps|They keep dirt out, and they look good.|Use a dab of anti-seize so they don't stick.|metal valve stem caps
rack|O|Manual rack from a non-power car|Lighter, simpler, and it can't leak.|Heavier to park. Check which rack your car has first.|Civic EG manual steering rack
tierod tierodend|A|Hard rubber or adjustable tie rod ends|Tighter steering and a fix for bump steer on lowered cars.|Get an alignment after.|Civic EG bump steer tie rod ends
steering airbag|A|Aftermarket wheel, hub and quick release|Smaller wheel, better grip, more leg room.|You lose the airbag, and that's a real safety loss on the street.|Civic EG steering wheel hub adapter
steering|O|Integra Type R or SiR Momo wheel|A leather factory sport wheel.|Pick one that matches your column and airbag setup.|Honda Momo SRS steering wheel DC2 EK9
column|N|Column bushing or spacer|Takes the wobble out of a tired column.||Honda Civic EG steering column bushing
seat seatrail|A|Bucket seat on a proper rail|Holds you in place so you can feel the car.|You already have Recaros. Always use a rail made for this floor.|Recaro seat rail Civic EG
seatbelt|N|Harness and bar|Holds you tight on a track.|Not for the street with stock seats. Keep your factory belts.|harness bar Civic EG hatch
rseat|N|Rear seat delete|Saves a little weight and gives a flat floor.|More road noise. Keep the seat if anyone rides back there.|Civic EG rear seat delete
shifter|A|Short shifter|Shorter throws between gears.|You already have the Hybrid Racing one.|B-series short shifter
shiftknob|O|Integra Type R titanium knob|A heavier or metal knob feels solid and is a classic Honda touch.|M10 x 1.5 thread. Metal gets hot in summer.|Honda titanium shift knob M10x1.5
shiftknob|A|Weighted knob|The extra weight helps the lever drop into gear.||weighted shift knob M10x1.5
shiftboot shiftboot2|A|Leather or suede boot|Replaces cracked vinyl.||Civic EG shift boot
stabbush tyranno shiftrod stabrod|A|Solid shift linkage bushings|Worn rubber here is why old Hondas feel like stirring soup.|You have the Tyrannosaur joint and the Hybrid bushing already.|B-series shift linkage bushings
cluster|N|Gauge pod with oil pressure and water temperature|A swapped, high-mileage engine should have real numbers, not just a light.|Use a sender in the block, not a splitter that hangs off the oil switch.|oil pressure gauge kit Honda B-series
cluster|O|Civic Si, EX or JDM SiR cluster|Different faces, and a higher redline that suits a B-series.|JDM ones read km/h, and swapping changes the odometer reading. Keep a written record.|Civic EG SiR gauge cluster
radio|A|Bluetooth stereo|Calls and music from your phone.|Use an adapter harness instead of cutting wires.|single DIN bluetooth stereo
speaker speakerblank|A|Component speakers|A big jump over 30-year-old paper cones.|Check mounting depth against the window.|6.5 component speakers shallow mount
console|O|Civic armrest console|Bolts in and gives your elbow somewhere to go.|Colors vary. Look for one that matches.|Civic EG armrest center console OEM
headlight bulb|N|Headlight relay harness|Feeds the bulbs straight from the battery. Old wiring starves them, so this alone makes stock lights brighter.||H4 headlight relay harness Honda
bulb|A|Better H4 bulbs|A quality halogen gives a clean beam in your stock housing.|LED bulbs in a halogen reflector often scatter light into other drivers' eyes.|H4 9003 headlight bulb high performance
headlight|O|JDM one-piece headlights|The corner light is built in, for the Japan-market look.|Many throw a left-hand-traffic beam, which blinds people here. Ask before you buy.|Civic EG JDM one piece headlights
taillight|O|JDM SiR tail lights|A small detail that says you did your homework.|Swap the seals while you're there.|Civic EG hatch JDM tail lights
mirror|O|JDM power folding mirrors|They fold at the push of a button.|Needs the switch, a relay and some wiring.|Civic EG6 power folding mirrors
domelight platelight|A|LED bulbs|Brighter and they draw less power.||LED dome light bulb Honda Civic
horn|O|Louder twin horns|The stock one is a single beep. A second tone gets noticed.|Use a relay for bigger horns.|Honda dual horn high low
antenna|A|Short antenna|Cleaner look.|Weaker reception.|short antenna Honda Civic EG
fbumper|O|JDM front bumper parts|Shorter and cleaner than the US bumper, which stretches for crash rules.|You need the matching beam and brackets.|Civic EG JDM front bumper
fbumper|N|Fog lights|Fills in the empty openings and helps in rain.||Civic EG fog lights
fbumper crashbar|N|Bolt-on tow hook|A solid place to pull from if you ever slide into a ditch.||Civic EG tow hook front
lip|A|SiR style lip|You have this one. It cuts air under the nose and finishes the face.||Civic EG SiR lip
spoiler|A|Roof spoilers|You have the Backyard Special. Spoon and Mugen styles are the other classics.||Civic EG hatch roof spoiler
hood|A|Carbon hood|Saves weight over the front wheels.|Add hood pins. Clear coat fades in the sun.|Civic EG carbon hood
hoodhinge proprod propclip|N|Hood dampers|Gas struts hold the hood up instead of the rod.||Civic EG hood dampers
mudguard|O|Genuine Honda mud guards|You have them. They save your quarters from rock chips and rust.||Civic EG hatch OEM mud guards
rainguard|O|Genuine Honda visors|You have rain guards. The Honda ones fit tightest.||Civic EG hatch OEM window visors
fenderliner|S|Keep the liners|They keep water off your intake filter and wiring. Lots of people throw them out and regret it.||Civic EG fender liner
fender quarter|N|Rolled fender lips|Folding the inner lip stops tire rub on a low car.|Heat the paint first or it cracks, and then it rusts.|fender roller tool
quarterinner rearwheelhouse sill floor|N|Cavity wax|Sprayed inside the rockers and quarters to stop rust from within. The best thing you can do for an EG in Indiana.|Clean and dry it first. Keep the drain holes open.|cavity wax rust protection spray
glass windshield|N|Window tint|Cuts heat and glare. Tap the glass to try shades.|Every state has its own limits, so check yours.|ceramic window tint 1994 Civic hatch
wiper wiperarm|A|Beam blades|No frame to freeze up, and they press evenly.||beam wiper blades 1994 Honda Civic
nozzle|O|Mist-style washer nozzles|Spray a wide fan instead of two dribbles.||Honda mist washer nozzle
regulator winreg|O|Power window conversion|Doors from an EX or Si trim with the motors and switches.|Needs the wiring too. Manual cranks are lighter and never burn out.|Civic EG power window conversion hatch
doorlatch handle|N|Keyless entry|Small motors in the doors lock them from a remote.||keyless entry kit door lock actuator
doorseal|O|New Honda door rubber|Cures wind noise and leaks. Old seals go hard and flat.||Civic EG hatch door weatherstrip OEM
hatchstrut|S|New hatch struts|If the glass sinks on your head, it's these.||1994 Civic hatchback liftgate struts
carpet cargofloor headliner|N|Sound deadening|Butyl sheets on the floor and doors calm the boom of a small hatch.|A little goes a long way. Covering everything adds weight.|butyl sound deadening mat
floormat|O|Honda or custom-cut mats|Hooks hold them away from the pedals.|A loose mat under the pedals is dangerous.|Civic EG hatch floor mats
fusebox|N|Alarm and hidden kill switch|EG hatches are easy to steal and people know it.|Never cut a safety circuit like the airbag.|car alarm kill switch Honda Civic
battery batterytie|A|Small AGM battery|Saves weight and clears space next to a B-series.|Less reserve in the cold.|lightweight AGM battery Honda Civic tray
battery batcable|N|Trunk relocation|Moves weight to the back and tidies the bay.|Needs thick cable, a fuse at the battery and a vented box.|battery relocation kit
groundwire batcable|N|Fresh ground wires|Corroded grounds cause odd faults on old Hondas. New ones are cheap and clear up a lot.||Honda Civic ground wire kit
harness bayloom connector|A|Swap engine harness|A clean plug-in loom with every B18C plug in the right place.|Say which computer and which plugs your engine has.|B-series OBD1 engine harness Civic EG
ecu|O|P72 computer|Made for the US Integra GS-R, so it knows this engine's VTEC point.|It expects a knock sensor and the two-stage intake valves. Your single-runner intake has no valves to run, so a tuner has to turn that check off.|OBD1 P72 ECU
ecu|A|Hondata S300 in a P28|Fully tunable. This is how you make your intake and header pay off.|You need a tuner. A P28 can't read the knock sensor.|Hondata S300 P28 ECU
mainrelay|S|New main relay|The usual cause of a hot Honda that won't start.||1994 Honda Civic main relay
o2|N|Wideband sensor and gauge|Shows the real air and fuel mix. A must before tuning.||wideband air fuel gauge kit
mapsensor|A|3 or 4 bar sensor|Reads boost pressure.|Only for a turbo or supercharger.|Honda 4 bar MAP sensor
distributor distcap rotorbutton igncoil icm|S|Stay with Honda, TEC or Hitachi|A cheap one can fail early and leave you stranded.||Integra GS-R distributor OEM
plug|A|One step colder plugs|Resists knock with boost or lots of compression.|On a stock tune they can foul. Stay with the stock heat range.|NGK spark plugs B18C
plugwire|A|NGK wires|You have these. Good fit and long life.||NGK plug wires Integra GS-R
airbox intakearm|A|Cold air intake|Pulls cooler air from behind the bumper for a bit more power than a short ram.|It sits low. Deep water can wreck the engine.|B-series cold air intake Civic EG
airbox|N|Heat shield for your short ram|Keeps hot engine air away from the filter.||short ram heat shield Honda
coupler hoseclamp|A|Silicone couplers and T-bolt clamps|You have blue ones. They don't crack like rubber.||silicone intake coupler
intake|O|Integra Type R intake manifold|Single short runners for more power up high. The classic OEM+ choice.|You give up a little low-down pull. You already have a single-runner style.|Integra Type R intake manifold B18C5
intakegasket tbgasket|A|Thermal gaskets|Plastic instead of paper, so less heat soaks into the intake.|Reuse them only if they're flat.|Hondata thermal intake gasket B18C
throttle|O|Type R throttle body|Slightly bigger and still bolts to Honda sensors.||Integra Type R throttle body
throttlecable gaspedal|S|New throttle cable|If the pedal feels sticky, change the cable before anything else.||Civic B-series throttle cable
injector|A|Bigger injectors|Needed when you add big cams or boost.|Useless without a tune. Check the plug type and resistance.|OBD1 fuel injectors B-series
fuelrail fpr|A|Adjustable pressure regulator|Lets a tuner set fuel pressure exactly.||adjustable fuel pressure regulator Honda
fuelpump|A|255 lph pump|More fuel for more power.|Your stock pump is fine for a mild B18C.|Walbro 255 fuel pump Civic
fuelfilter|S|New Honda filter|Cheap, and yours may be very old.|Let the pressure out first. No flames nearby.|1994 Civic fuel filter OEM
pcv pcvhose breatherhose|N|Oil catch can|Traps oil mist before it coats the inside of your intake.|Empty it often, more so in winter.|oil catch can Honda B-series
canister purgehose controlbox controlhose fuelreturn coolhose|S|Fresh hoses, stock layout|Thirty-year-old rubber cracks and causes vacuum leaks, a rough idle or a gas smell. Swap them one at a time so nothing gets mixed up.|Use fuel-rated hose for anything that carries gas or gas vapor.|Honda vacuum hose kit silicone 3.5mm
exmanifold|O|Integra Type R header|The factory performance header.|Built for the longer Type R pipe, so check the fit.|Integra Type R OEM header
downpipe exmanifold|A|Heat wrap or ceramic coating|Keeps heat out of the engine bay.|Wrap holds water and can rust steel. Coating lasts longer.|ceramic coated header B-series
cat|A|High-flow cat|You have one. Flows better and stays legal in many places.|Pick one rated for your state.|high flow catalytic converter 2.25
exgasket donut exnut|A|Copper lock nuts and fresh gaskets|They don't rust solid, so the next person can get them off.||M8x1.25 copper exhaust lock nuts
muffler exhanger|A|Polyurethane hangers|Stops the exhaust from swinging and hitting.|A bit more buzz.|polyurethane exhaust hanger
radiator|A|Full-size aluminum radiator|The VX one was sized for a small engine. A B18C makes much more heat.|Check it clears your header and fan.|Civic EG B-series aluminum radiator
radfan fanshroud|A|Slim fan with a shroud|More room around the engine.|A fan without a shroud cools poorly.|slim radiator fan shroud Civic EG
fanswitch thermostat|A|Lower-temperature switch and thermostat|Starts cooling sooner on hot track days.|On the street stock is better. Too cool wastes gas and wears the engine.|low temp thermostat fan switch Honda B-series
radcap|S|Honda cap, stock pressure|A worn cap makes a healthy car overheat.|Higher pressure caps stress old hoses.|Honda radiator cap OEM
upperhose lowerhose heaterhose|A|Silicone hoses|They last longer than rubber.|Match them to a B-series in a Civic.|silicone radiator hoses B-series Civic
waterpump belt tensioner tensionspring|S|Honda or Aisin timing kit|If the belt snaps, the pistons hit the valves. This isn't the place to save money.|Do the belt, pump, tensioner and seals together.|B18C timing belt water pump kit Aisin
accomp condenser drier acline|S|Keep the A/C|Removing it saves weight, but people miss it by July.|Have a shop pull the refrigerant. It's illegal to vent it.|Civic B-series AC bracket compressor
alternator altbracket accbelt|S|Rebuilt Denso|Rebuilt factory units outlast most cheap new ones.||Integra GS-R alternator Denso reman
starter|S|Rebuilt Denso or Mitsuba|Same story as the alternator.||Integra GS-R starter reman
oilpan pangasket|O|Honda steel pan with a new gasket|If yours is dented or weeping, this fixes it.||B18C oil pan OEM
oilfilter|N|Oil cooler|Keeps oil thin enough to protect on long, hot track sessions.|Use one with a thermostat, or the oil never warms up on the street.|oil cooler kit Honda B-series thermostatic
dipstick oilcap|O|Yellow Type R dipstick or oil cap|Cheap touches people love.|Check the dipstick length on your engine.|Honda Type R dipstick B-series
valvecover plugcover|O|Type R red valve cover|You have the red look. A real one or a wrinkle red respray both work.||wrinkle red valve cover paint B-series
covergasket tubeseal coverwasher|S|Honda gasket set|Cheap sets leak onto your header and smell.||B18C valve cover gasket set OEM
cam camgear valvespring retainer keeper|O|Integra Type R cams and springs|A factory-made power upgrade with Honda manners.|Springs and cams go in together. Needs a tune.|Integra Type R camshafts B18C5
lma rocker|O|Type R or S2000 lost motion parts|Fresh ones stop the ticking and keep VTEC happy.||B-series lost motion assembly LMA
vtecsol vtecgasket vtecswitch|S|Clean the screen, fit a new gasket|Fixes most VTEC problems and oil leaks for a few dollars.||VTEC solenoid gasket B-series
headgasket headbolt|A|Head studs|Clamp the head tighter than bolts for boost or high rpm.|Not needed on a stock engine.|ARP head studs B18C
piston rod wristpin pistonring|O|Type R pistons|More compression for more power, from the Honda parts bin.|A full rebuild. Needs premium gas and a tune.|B18C5 Type R pistons
head block crank|N|Turbo or supercharger|The big power route.|Plan on fuel, clutch, cooling and a tune as part of the cost.|B-series turbo kit
crankpulley|S|Keep the stock crank pulley|It has rubber inside that calms crank vibration.|Light solid pulleys remove that and can hurt the oil pump.|B18C crank pulley OEM
flywheel clutch clutchdisc|A|Light flywheel and stage 1 clutch|The engine revs up quicker and the clutch holds more power.|Too light makes it easy to stall. Around 10 to 12 pounds is friendly.|B-series clutch flywheel kit
clutchmaster slavecyl|S|Honda or Nissin cylinders|When the pedal goes soft, change both ends together.||Civic EG clutch master slave Nissin
clutchline|A|Braided clutch line|Skips the long factory pipe for a crisper pedal.||B-series braided clutch line
trans countershaft diff|O|Type R gearbox parts|Shorter gears and a factory limited-slip on some JDM ones.|Check the case stamp before you pay Type R money.|S80 Type R transmission LSD
diff|A|Limited-slip differential|Both front tires pull out of a corner instead of one spinning.|Fit it when the gearbox is already apart.|B-series limited slip differential
synchro shiftfork|O|Fresh Honda synchros|Cures the grind when you shift, most often into 2nd or 3rd.||B-series synchro set OEM
axle halfshaft axlenut|S|Swap axles for a B-series Civic|Rebuilt Honda axles or good new ones with fresh nuts.|The nut is used once. Fit a new one each time.|Civic EG B-series axles
sidemount transmount rearmount|A|60A to 70A street mounts|Stops the engine rocking, so shifts feel sharper.|Harder ones shake the whole car at idle.|Hasport 62A mounts Civic EG B-series
handbrake pbcable|S|New cables|A weak handbrake is often just a stretched or rusty cable.|Drum and disc cars use different ones.|1994 Civic hatchback parking brake cable drum
wbcam wbmirror|N|Dash camera|You have the Wolfbox. Footage can save you in an insurance claim.||mirror dash cam
phonemount usb|N|Phone mount and charger|You have both. Keeps your eyes up.||vent phone mount
heatercore blower heater vent|S|Refresh the heater box foam|Blowing foam bits means the seals inside have crumbled.||heater box foam seal kit
tank tankstrap fillerneck gascap|S|Watch for rust here|Indiana salt eats the filler neck and straps first.|Coat new ones before you fit them.|Civic EG fuel filler neck
hoodlabel baylabel doorlabel fuellabel trimdecal|O|Fresh factory labels|New labels finish a cleaned engine bay.||Civic EG engine bay decal kit
sticker|A|Your own decals|Outdoor vinyl lasts years and peels off with a hair dryer.||custom vinyl decal`.trim().split('\n').forEach(r => { const [ids, k, t, why, care, q] = r.split('|'), m = { ids: ids.split(' '), k, t, why, care, q }; MODLIST.push(m); m.ids.forEach(i => (MODS[i] ||= []).push(m)); });
if (typeof window !== 'undefined') { window.MODS = MODS; window.MODLIST = MODLIST; window.MODKIND = MODKIND; }
