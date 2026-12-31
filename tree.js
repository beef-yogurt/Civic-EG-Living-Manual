// RockAuto-style categories, then how to take each part off, clean it and refill it.
const TREE = {}; `engine|Engine
Valve cover and oil cap|valvecover plugcover plugcoverbolt covergasket covernut coverwasher tubeseal oilcap
Timing belt and pulleys|belt tensioner tensionerbolt tensionspring camgear camgearbolt crankgear crankkey crankpulley crankbolt uppercover lowercover coverbolt
Camshafts and rockers|cam cambolt rocker lma camseal camplug
VTEC solenoid|vtecsol vtecgasket vtecswitch
Cylinder head and valves|head headgasket headbolt intvalve exvalve valvespring retainer keeper valveseal valveguide
Block, pistons and crankshaft|block piston pistonring wristpin rod rodbearing crank mainbearing thrustwasher mainbolt crankseal rearseal
Oil filter, pan and pump|oilfilter drainplug drainwasher oilpan pangasket panbolt oilpump oilpickup dipstick dipsticktube oilswitch
Engine mounts|sidemount sidemountnut transmount transmountbolt rearmount rearmountbolt liftbracket
ignition|Ignition
Spark plugs and wires|plug plugwire
Distributor|distributor distcap rotorbutton igncoil icm distseal distbolt
Sensors and grounds|cranksensor knock groundwire
fuel|Fuel and air
Air filter and intake pipe|airbox intakearm coupler hoseclamp iat
Intake manifold|intake intakegasket intakenut intakebracket
Throttle body|throttle tbgasket tbbolt throttlecable gaspedal tps mapsensor iacv
Fuel injectors|injector injseal fuelrail fpr
Fuel tank and pump|fuelpump fuelfilter fuelwasher tank tankstrap fuelline fuelhose fillerneck gascap capholder fuelreturn
Vapor canister and crankcase vent|canister purgehose controlbox controlhose pcv pcvhose breatherhose
exhaust|Exhaust
Header|exmanifold exgasket exnut o2
Pipes and muffler|downpipe donut cat resonator muffler exhtip exhflange exhbolt exhspring exhanger exhhook heatshield
cooling|Cooling and A/C
Radiator and fan|radiator radcap radfan fanshroud fanswitch radbush reservoir overflowhose
Coolant hoses|upperhose lowerhose heaterhose coolhose
Water pump and thermostat|waterpump pumpseal waterpumpbolt thermostat thermhousing ect
Air conditioning|accomp acbelt acidler acidlernut acadj condenser drier acline
electrical|Electrical and lights
Battery, fuses and computer|battery batterytie batcable fusebox cabfuse cabfuses fuse mainrelay harness bayloom ecu
Wiring plugs and pinouts|connector
Alternator and belt|alternator accbelt altadj altbracket altbolt
Starter|starter starterbolt
Lights and horn|headlight bulb bulbboot bulbclip headlightadj headlightbracket headlightbolt taillight platelight platescrew horn
Wipers and washer|wiper wiperarm wipermotor wiperlink washertank washerpump nozzle
Mirror camera|wbmirror gps wbcam wbwire
driveline|Transmission and axles
Clutch|clutchdisc clutch flywheel flybolt pilotbearing releasebearing releasefork
Clutch hydraulics|clutchmaster clutchline slavecyl clutchpedal pushrod pedalbracket pedalnut pedalswitch pedalspring
Shifter and linkage|shifter shiftknob shiftboot tyranno shiftrod stabrod stabbush shiftboot2
Gearbox, outside|trans transdrain transfill transwasher detentbolt detentwasher detentspring detentball bellbolt casebolt axleseal inputseal reverseswitch vss
Gearbox, inside|inputshaft countershaft synchro shiftfork gearbearing diff diffbearing
Axles|axle axlenut halfshaft
brakes|Brakes
Front discs|brakepad rotor rotorscrew caliper caliperbolt padbracket bracketbolt padclip slidepin caliperpiston dustshield
Rear drums|drum shoes wheelcyl shoespring adjuster holddown backplate
Brake fluid, hoses and pedal|master brakeres booster boosterhose propvalve brakeline brakehose banjo banjowasher bleeder brakepedal
Parking brake|handbrake pbcable
suspension|Suspension
Coilovers|coilover shock collar locknut bumpstop dustboot tophat mountnut strutbar
Tein EDFC|edfc edfcdial edfcmotor edfcwire tray
Arms and ball joints|uca lca balljoint lcabush lcabolt fork forkbolt forkpinch radiusrod trailing rearbar toearm ucanut
Front subframe|subframe subframebolt
Knuckle, hub and bearing|knuckle hub wheelbearing snapring
Sway bar|swaybar swaylink swaybush
steering|Steering
Steering wheel and column|steering steeringnut column ignswitch stalk columnbracket columnnut columnboot
Airbag system|airbag airbagp airbagcap airbagbolt srspanel srsshort airbagwire cablereel srsunit srsharness
Rack and tie rods|rack tierod tierodend rackboot
wheels|Wheels and tires
Wheels and tires|tire wheel lugnut wheelspacer spacernut spacerstud lugstud centercap valvestem
body|Body and glass
Hood and front end|hood hoodlatch hoodhinge proprod propclip fbumper lip lipscrew lipnut crashbar radsupport
Metal body shell, front|framerail radsupport firewall apron crashbar jackpoint
Metal body shell, floor and sills|floor floorcross sill rearcross rearrail
Metal body shell, sides and roof|apillar bpillar roofrail roofbow quarterinner rearwheelhouse rearpanel doorbeam
Fenders, roof and sides|keylock carkey weld fender quarter roof sideskirt skirtclip fenderliner linerclip mudguard fueldoor antenna
Doors|door doorcard winreg crankclip crankwasher mirrorstick inhandle handletrim cardscrew cardclip vapor speaker speakerscrew regulator regbolt doorlatch latchscrew doorrod lockknob handle doorwire doorhinge doorseal
Hatch and rear end|tailgate hatchstrut gatecable platelightscrew hatchlatch gatelatch rbumper spoiler
Windshield|windshield wsmold wsclip wsscrew wsglue wsdam wsholder cowltop cowlclip wiper wiperarm nozzle washerhose
Side and back glass|glass rainguard mirror
Stickers and labels|trimdecal sticker hoodlabel baylabel doorlabel fuellabel
interior|Interior
Trim panels|pillartrim quartertrim kickpanel sillplate headliner domelight carpet cargofloor spare sparejack cargotrim shocklid speakerblank gatelining rearsill
Seats and belts|seat seatrail seatbolt seatbelt rseat
Dash and controls|dash glovebox cluster clock hazard switches radio radiobezel radiocage radiowire phonemount usb console airbagp dashend dashbolt hoodpull
Heater and vents|heater vent ventduct defrostduct floorduct heaterbox mixdoor modemotor heatercore heatervalve heatercable blower blowerbox blowerresistor recircdoor recircmotor evapbox evaporator expvalve heaternut
Floor, mirror and visors|floor floormat mirrorin visor visorclip`.split('\n').reduce((k, r) => { const [a, b] = r.split('|'); if (/^[a-z]+$/.test(a)) { TREE[a] = { n: b, g: [] }; return a; } TREE[k].g.push({ n: a, ids: b.split(' ') }); return k; }, '');

const FILLS = {
  coolant: ['Coolant', '4.1 US quarts for a drain and refill, or 5.1 after an engine rebuild', 'Honda Type 2 premixed, or another silicate-free 50/50 mix. Fill slowly with the heater on hot, then bleed out the air.', 'Your 1994 manual, page 3-9, for Honda\'s B16A2 in this car. Yours is close, so watch the level.'],
  oil: ['Engine oil', '4.2 US quarts with a new filter', '5W-30 or 10W-30. Pour in 3.5, then use the dipstick for the rest.', 'An Integra owners list, for both the GS-R and Type R engines.'],
  mtf: ['Gearbox fluid', '2.3 US quarts', 'Honda MTF. Fill through the side hole until it just drips out.', 'Your 1994 manual, page 3-11.'],
  brake: ['Brake fluid', 'Up to the MAX line, then bleed the brakes', 'DOT 3 or DOT 4 from a sealed bottle. One 32 oz bottle covers a full flush.', 'Bottle size is my estimate.'],
  clutch: ['Clutch fluid', 'Up to the MAX line, then bleed the clutch', 'DOT 3 or DOT 4 from a sealed bottle. A 12 oz bottle is plenty.', 'Bottle size is my estimate.'],
  fuel: ['Gas', 'The tank holds 11.9 gallons', 'Premium, 91 octane or higher, for a B18C. Run the tank low before you work on it.', 'Your 1994 manual, page 3-10. The octane is common B18C practice.'],
  washer: ['Washer fluid', 'Fill to the neck', 'Premixed fluid rated for freezing. Never plain water in winter.', ''],
  gas134: ['A/C refrigerant', 'Leave this to an A/C shop', 'Venting it is illegal, and it can freeze your skin. One of your A/C lines looks open, so the system is probably already empty.', '']
};
const MACRO = { '@bat': 'Disconnect the battery, negative cable first.', '@cold': 'Let the engine cool completely.', '@jack': 'Lift the car and set it on jack stands. Never trust only the jack.', '@cool': 'Drain the coolant into a pan, with the engine cold.', '@oil': 'Drain the engine oil.', '@mtf': 'Drain the gearbox fluid.', '@brake': 'Open the brake line and catch the fluid. It strips paint.', '@clutch': 'Open the clutch line and catch the fluid. It strips paint.', '@press': 'Release the fuel pressure. Loosen the gas cap, wrap a rag around the fuel filter fitting, and open its small bolt slowly.', '@bag': 'Disconnect the battery, negative first, and wait at least 3 minutes before you touch any airbag part.', '@hold': 'Hold the engine up with a jack and a block of wood under the oil pan.', '@tdc': 'Turn the engine to top dead center on cylinder 1 and line up the marks. Take a photo.', '@axn': 'Do this first, with the parking brake on and the tires on the ground. Pull off the center cap, bend the dented lip of the axle nut out, and have a helper press the brakes while you loosen the nut half a turn.', '@gas': 'Work outside, with no flames or sparks. Keep a fire extinguisher next to you.', '@term': 'Disconnect the battery, negative first, then positive.', '@shop': 'This one is a machine shop or pro job.' };
const MFILL = { '@cool': 'coolant', '@oil': 'oil', '@mtf': 'mtf', '@brake': 'brake', '@clutch': 'clutch' };

// steps: a word starting with : is a part that comes off first
const OFF = {}; `valvecover covergasket tubeseal|@cold;:plugcover;:plugwire;:pcvhose;:covernut;Lift the cover straight up. Tap it with a rubber mallet if it sticks.
plugcover|:plugcoverbolt
plugwire|:plugcover;Pull on the boot, never the wire. Do one at a time so they don't get mixed up.
plug|@cold;:plugcover;:plugwire;Blow dirt out of the hole first.
covernut coverwasher|@cold;:plugcover
dipsticktube|:dipstick;Take out the 10 mm bolt that holds the tab, then twist and pull the tube out of the block.;Stuff a clean rag in the hole so nothing falls in the pan.
oilcap dipstick|Nothing else. Just twist or pull it out.
belt|@bat;@jack;:wheel Front driver side only.;:accbelt;@hold;:sidemount;:valvecover;:crankpulley;:uppercover;:lowercover;@tdc;Loosen the tensioner bolt half a turn, push the tensioner back, and slip the belt off.;Don't turn the cams or crank with the belt off. The valves can hit the pistons.
tensioner tensionspring tensionerbolt crankgear crankkey|:belt
lowercover|@bat;@jack;:wheel Front driver side only.;:accbelt;@hold;:sidemount;:valvecover;:crankpulley;:uppercover
camgearbolt|:belt;Hold the cam still while you loosen the bolt in the middle of each gear.
camgear|:belt;:camgearbolt
uppercover|:valvecover;:coverbolt
crankbolt|@bat;@jack;:wheel Front driver side only.;:accbelt;Hold the pulley with a Honda pulley holder tool while you turn the bolt left. It's very tight.
crankpulley|@bat;@jack;:wheel Front driver side only.;:accbelt;:crankbolt
cambolt|:valvecover;:belt;:camgear;:distributor;Loosen the cam holder bolts a little at a time, from the ends to the middle.
cam camseal camplug|:valvecover;:belt;:camgear;:distributor;:cambolt
rocker lma|:cam
vtecsol vtecgasket|@cold;Unplug its connectors.;Take out its 3 bolts. Clean the small filter screen behind it.
vtecswitch|@cold;Unplug it and unscrew it from the solenoid.
headbolt|:cam;Loosen the head bolts a third of a turn at a time, from the outside in.
head headgasket|@bat;@cool;@press;:intakearm;:valvecover;:belt;:cam;:distributor;:upperhose;:intake;:exmanifold;:headbolt
intvalve exvalve valvespring retainer keeper valveseal valveguide|:head;:cam;:rocker;Squeeze the spring with a valve spring compressor and lift out the keepers.
block|:trans;:head;:oilpan;Lift the engine out with an engine hoist.
piston pistonring wristpin rod|:head;@oil;:oilpan;:oilpickup;Take off the rod cap, then push the piston out through the top. Mark each one with its cylinder number.
rodbearing|@oil;:oilpan;:oilpickup;Take off one rod cap at a time. Keep caps matched to their rods.
mainbolt|:block;:oilpump;:piston;:flywheel;Loosen the main cap bolts a little at a time, from the ends to the middle. Keep the caps in order.
crank mainbearing thrustwasher|:block;:oilpump;:piston;:flywheel;:mainbolt
crankseal|:belt;:crankgear;Pry the old seal out without scratching the shaft.
rearseal|:trans;:clutch;:flywheel;Pry the old seal out without scratching the crank.
oilfilter|@jack;@oil;Unscrew it with a filter wrench. Check that the old rubber ring came off too.
drainplug drainwasher|@jack;Put a pan underneath, then unscrew it.
oilpan pangasket panbolt|@jack;@oil;:downpipe;:panbolt
oilpickup|:oilpan
oilpump|:belt;:crankgear;:oilpan;:oilpickup
oilswitch|@jack;Unplug it. Have a rag ready, since a little oil leaks out.
sidemount sidemountnut|@hold;:sidemountnut
transmount transmountbolt|Hold the gearbox up with a jack and a block of wood.;:battery;:transmountbolt
rearmount rearmountbolt|@jack;@hold;:rearmountbolt
liftbracket|Nothing else. It's bolted to the head.
distributor distseal distbolt|@bat;Mark where it sits on the head with a paint pen, so the timing goes back close.;:plugwire;:distbolt
distcap|:plugwire;Take out the cap screws.
rotorbutton|:distcap
igncoil icm|@bat;:distcap;:rotorbutton
cranksensor|@bat;:lowercover
knock|@bat;Unplug it from the back of the block. It's a tight reach.
groundwire|Nothing else. One bolt at each end.
airbox|:hoseclamp At the filter end.;Twist the filter off.
intakearm|:airbox;:pcvhose The hose from the valve cover.;:hoseclamp At the throttle.
coupler hoseclamp|Loosen the clamps on both ends.
iat|Unplug it and unscrew it.
intake intakegasket intakenut|@bat;@press;@cool;:intakearm;:throttlecable;:fuelrail;:intakebracket;Label and unplug the sensors and vacuum hoses.;:intakenut
intakebracket|Nothing else.
throttle tbgasket tbbolt|@cold;:intakearm;:throttlecable;Unplug the sensors.;Pinch off and remove the two small coolant hoses.;:tbbolt
throttlecable|Slip the cable off the throttle wheel, then unhook it from the gas pedal.
gaspedal|:throttlecable
tps mapsensor|@bat;Unplug it.;Take out its screws. The factory throttle sensor uses tamper-proof ones.
iacv|@cold;@bat;Unplug it.;Pinch the coolant hoses.;Take off the bolts and save the O-rings.
injector injseal fuelrail|@gas;@bat;@press;Unplug the injectors.;:fpr Disconnect its hose.;Lift the rail straight up with the injectors in it.
fpr|@gas;@press;Pull its vacuum hose and return hose.
fuelpump|@gas;@press;@bat;:rseat Bottom cushion only. The center bolt is 10 mm.;Take off the metal floor cover. It has 4 or 5 Phillips screws.;:gascap;Pull off the return hose, then the supply line. Have a rag ready.;Unplug the pump.;Take off about 6 nuts with a 10 mm socket.;Lift the pump out at an angle, up and toward the front of the car.
fuelfilter|@gas;@press;@bat;Undo the fitting on each end, then its clamp.
tank tankstrap|@gas;@press;@bat;Siphon out the gas.;@jack;:muffler;:fuelpump;:fillerneck;Hold the tank up with a jack, then remove the straps.
fuelline|@gas;@press;@jack
fillerneck|@gas;:gascap;:wheel Rear driver side.
gascap|Nothing else.
capholder|Peel or unscrew it from the door. Warm the tape first if it's stuck on.
pcv|:pcvhose
pcvhose|Squeeze the clamps and pull it off.
exmanifold exgasket exnut|@cold;@jack;:o2;:downpipe;:exnut Soak them in penetrating oil the night before.
o2|@cold;Unplug it.;Use an O2 sensor socket.
exhbolt|@cold;@jack;Soak the threads with penetrating oil and wait ten minutes, then unscrew the spring bolts.
downpipe donut|@cold;@jack;:o2
cat|@cold;@jack;:downpipe;Undo the bolts at both ends.
exhanger exhhook|@cold;@jack;Hold the pipe up with a stand. Spray the rubber with soapy water and slide it off both hooks.
exhspring|@cold;@jack;:exhbolt
exhflange resonator|@cold;@jack;:exhbolt;:exhanger;Lower the pipe with a helper.
exhtip|@cold;Loosen its clamp or cut the weld, then slide it off.
muffler|@cold;@jack;:exhbolt;:exhanger;Lower the back of the pipe first, then slide it out over the rear suspension.
radiator radbush|@bat;@cool;:upperhose;:lowerhose;:radfan;Take off the two top brackets and lift it out.
radcap|@cold;Never open it hot. The coolant can burn you badly.
radfan fanshroud|@bat;Unplug it, then take out its bolts.
fanswitch ect|@cool;Unplug it and unscrew it.
reservoir|:overflowhose;Lift the tank straight up out of its bracket.
overflowhose|@cool;Squeeze the clamps and slide them back.;Twist the hose and pull it off the radiator neck, then off the tank.
boosterhose|Squeeze both clamps and slide them back.;Twist and pull each end off.
breatherhose|Squeeze the clamps, then twist and pull each end off.
fuelhose|@gas;@press;@bat;Take off the big bolt at the fuel rail. Catch its two copper washers.;Undo the fitting at the other end. Use a second wrench so the line doesn't twist.
acline condenser|Have an A/C shop recover the refrigerant.;@shop
drier|Have an A/C shop recover the refrigerant.;Undo the two line fittings.;Loosen the bracket bolt and lift it out.
pillartrim|Pull the door seal back.;Pop the trim off its clips with a trim tool, starting at the top.
quartertrim|:rseat;:sillplate;Take out the screws.;Pop the clips along the edge with a trim tool.
kickpanel|:sillplate;Pull it straight out off its clip.
sillplate|Pull straight up, one clip at a time.
headliner|:visor;:domelight;:mirrorin;:pillartrim;Pop out the clips and slide it out through the hatch.
domelight|Pry the lens off, then take out the two screws.
cargofloor|Nothing else. Lift it out.
spare|:cargofloor;Turn the big center bolt out by hand.
sparejack|:cargofloor;Lift the jack and wrench out of their holders.
cargotrim|:cargofloor;:shocklid;Take out the screws, then pop the clips with a trim tool.
shocklid|Lift the front edge with a trim tool and pop it off.
speakerblank|Pry it off with your fingers or a trim tool.
rearsill|Open the hatch and the gate.;Pop out the round clips.;Lift the strip off.
gatelining|Open the gate.;Pop the clips along the edge with a trim tool.
toearm|@jack;:wheel;Mark where the bolts sit.;:lcabolt
carpet|:seat;:console;:sillplate;Unclip it at the edges and lift it out in one piece.
upperhose lowerhose|@cool;Squeeze the clamps, then twist the hose loose.
heaterhose|@cool;Squeeze the clamps. Slit an old hose rather than pull hard on the heater core pipe.
waterpump pumpseal waterpumpbolt|@cool;:belt;:waterpumpbolt
thermostat thermhousing|@cool;:lowerhose;Take off the housing bolts.
accomp|Have an A/C shop recover the refrigerant.;:accbelt
battery|@term;:batterytie;Lift the battery straight up with both hands. It weighs about 30 pounds, so keep it level and close to you.
batterytie|Loosen the two long hold-down nuts, then lift the bar and rods off.
batcable|@term;Unbolt the other ends and lift the cables out.
fusebox|@bat
fuse mainrelay|@bat;Pull it straight out.
harness ecu|@bat;Take photos and label every plug.
alternator altbracket altbolt|@bat;:accbelt;Unplug it and undo the battery wire.;:altbolt
accbelt|@bat;:acbelt;Loosen the alternator's two mounting bolts half a turn.;Back off the adjusting bolt until the alternator swings toward the engine.;Slip the belt off.
acbelt|@bat;Loosen the idler pulley nut half a turn.;Back off the adjusting bolt until the belt goes slack.;Slip the belt off.
acidlernut acadj|:acbelt
acidler|:acbelt;:acidlernut
altadj|@bat;:accbelt
starter starterbolt|@bat;@jack;Undo the thick battery wire and the small plug.;:starterbolt
headlight|:fbumper;Unplug the bulb.;:headlightbolt
headlightbracket|:headlight
headlightbolt|:fbumper
headlightadj|Count the turns as you unscrew it, so the new one starts close.
bulbboot|Unplug the bulb, then pull the rubber cap straight back by its tabs.
bulbclip|:bulbboot;Push the wire spring in and to the side to unhook it. It swings on a hinge and stays on the light.
bulb|:bulbboot;:bulbclip;Pull the bulb straight out. Don't touch the glass of the new one.
platescrew|Turn it out with a Phillips screwdriver.
detentbolt|@jack;Put a pan underneath. A little gear oil can drip.
detentwasher|:detentbolt
detentspring|:detentbolt;Fish the spring out with a small magnet.
detentball|:detentspring;Pull the ball out with the same magnet. Don't turn the gearbox over or it can fall inside.
banjowasher|:banjo
fuelwasher|@press;Undo the fitting bolt and catch the gas with a rag.
pedalspring|Unhook it with pliers. Wear glasses.
taillight|Open the hatch trim and take off the nuts from inside.
platelight|:platelightscrew
horn|:fbumper
wiper|Lift the arm, press the small tab, and slide the blade down off its hook.
glovebox|Take out the screws at the bottom hinge, then pull the lid out.
connector|Turn the key off.;Press the latch and pull on the plastic, never the wires.
wiperarm|Flip up the cap at the bottom of the arm.;Mark where the blade sits on the glass with tape, so it parks in the same spot.;Take off the 14 mm nut.;Lift the arm and wiggle it off the splines. A small battery terminal puller helps if it's stuck.
wipermotor wiperlink|@bat;:wiperarm;Unclip the plastic cowl under the windshield.
washertank washerpump|:fbumper;:fenderliner Driver side.
nozzle|Open the hood, pull its hose and squeeze the clips.
wbmirror wbcam wbwire|Unplug the power first.
clutchdisc clutch releasebearing releasefork|@bat;:trans;Loosen the clutch cover bolts a little at a time in a star pattern.
flywheel flybolt pilotbearing|:trans;:clutch;:flybolt
clutchmaster|@clutch;Unhook the pushrod at the pedal.
clutchline|@clutch
slavecyl|@jack;@clutch;Take out its 2 bolts.
clutchpedal|Unhook the clutch pushrod.
shifter|:shiftknob;:console;:shiftboot;@jack;:shiftrod;:stabrod
shiftknob|Unscrew it counterclockwise.
shiftboot|:shiftknob
tyranno|@jack;Take out its clamp screws, then slide it off the shift shaft.
shiftrod|@jack;:tyranno
stabrod stabbush|@jack;:stabbush
shiftboot2|@jack;:tyranno
trans|@axn;@bat;:battery;:intakearm;@jack;@mtf;:axle;:slavecyl Leave its line connected and hang it aside.;:shiftrod;:stabrod;:starter;@hold;Hold the gearbox up with a second jack.;:transmount;:rearmount;:bellbolt;Slide it off straight.
transfill|@jack;Unscrew the fill plug on the side of the gearbox.
transwasher|:transdrain;Slide the old washers off the plugs. Always fit new ones.
transdrain|@jack;Loosen the fill bolt first, so you know you can refill it.
bellbolt|@jack;:starter;Hold the gearbox up with a second jack.
casebolt inputshaft countershaft synchro shiftfork gearbearing diff diffbearing inputseal|:trans;@shop
axleseal|@axn;@jack;@mtf;:axle;Pry the old seal out without scratching the case.
reverseswitch vss|@jack;Unplug it.
axle|@axn;@jack;:wheel;:axlenut;@mtf;:balljoint Separate the lower one.;Pry the inner end out of the gearbox.
axlenut|@axn;@jack;:wheel;Unscrew the axle nut the rest of the way. Honda uses a new one every time.
halfshaft|@axn;@jack;@mtf;:axle Driver side.
brakepad padclip|@jack;:wheel;:caliperbolt Lower one only. Swing the caliper up.
rotor rotorscrew|@jack;:wheel;:wheelspacer;:caliper~;:bracketbolt;:rotorscrew
caliper caliperpiston|@jack;:wheel;@brake;:caliperbolt
caliperbolt slidepin|@jack;:wheel
bracketbolt|@jack;:wheel;:caliper~;Remove the 2 big bolts behind the pad bracket.
padbracket|@jack;:wheel;:caliper~;:bracketbolt;:brakepad
dustshield|@jack;:wheel;:hub
drum|@jack;:wheel Rear.;:wheelspacer;Push the parking brake lever all the way down, so the shoes let go of the drum.;Pull the drum straight off.
shoes shoespring adjuster holddown|:drum;Take a photo. Do one side at a time so you can copy the other.
wheelcyl|:shoes;@brake
backplate|:shoes;:hub
master brakeres|Suck the fluid out with a turkey baster.;@brake;Take off the 2 nuts.
booster|:master;Unhook the pushrod at the brake pedal.
propvalve brakeline|@jack;@brake;Use a flare nut wrench so the fittings don't round off.
banjo|@jack;:wheel;@brake
brakehose|@jack;:wheel;@brake;:banjo
bleeder|@jack;:wheel;Put a clear hose on it first.
brakepedal|Unhook the booster pushrod.
handbrake|:console
pbcable|:handbrake;@jack;:drum
coilover shock bumpstop dustboot|@jack;:wheel;:edfcmotor;:forkpinch;:forkbolt;:mountnut;Lower it out as one piece.;Only take the spring off with the collars fully loosened.
collar locknut|@jack;:wheel;Clean the threads first, or they'll seize.
tophat|:coilover
ucanut|@jack;Hold the arm up, then undo the nut from under the hood.
mountnut|@jack;Hold the suspension up with a jack.
edfcmotor|Turn the EDFC off.;Unplug it and loosen its lock nut.
edfc edfcdial edfcwire tray|@bat;Unplug the controller.
lcabolt forkbolt forkpinch|@jack;:wheel
uca lca balljoint lcabush fork radiusrod|@jack;:wheel;Pull the cotter pin under the arm and back the big nut off a few turns.;Split the ball joint with a puller. Don't hammer on the threads.
trailing rearbar|@jack;:wheel Rear.;:drum;@brake;Unhook the parking brake cable.
subframe|@hold;@jack;:lca;:rearmount;:subframebolt;@shop
knuckle|@axn;@jack;:wheel;:axlenut;:caliper~;:rotor;:tierodend;:balljoint
hub|:knuckle;Press the hub out of the bearing.
wheelbearing snapring|:knuckle;:hub;:snapring;Press the bearing out. A shop can do this for you if you bring the knuckle.
swaybar swaylink swaybush|@jack;:swaylink
steering|@bag;:airbag;Point the front wheels straight ahead.;Unplug the horn wire inside the wheel.;Mark the wheel and shaft so it goes back in the same spot.;Loosen the center nut, but leave it on a few turns.;Rock the wheel side to side until it pops loose. The nut keeps it from hitting you.;:steeringnut;Pull the steering wheel straight toward you.
steeringnut|@bag;:airbag
heatshield|@jack;Take out its small bolts. Soak them first, because they snap.
jackpoint|This is part of the body. Lift here, don't remove it.
airbagcap|Pop each cover off the back of the wheel.
srspanel|Take out its one screw from below.
airbagbolt|@bag;:airbagcap
srsshort airbagwire|@bag;:srspanel
cablereel|@bag;:steering;Take off the column covers.;Take out its screws. Don't let the reel spin.
radiobezel|Pull the trim ring straight toward you. It's held by small clips.
radiocage|:radio;Bend its tabs flat.
radiowire|:radio
airbag|@bag;:srspanel;Pull the red short connector out of the panel.;Unplug the yellow airbag plug, then click the red connector onto the airbag's side.;:airbagcap;:airbagbolt;Lift the airbag straight toward you. Carry it with the pad facing away from you and set it down pad up.
airbagp|@bag;:glovebox;Unplug the yellow plug behind the glovebox, then click the red short connector onto the airbag's side.;Take out the six nuts from below.;Lift the airbag straight up out of the dash. Set it down with the lid up.
srsunit srsharness|@bag;@shop
column ignswitch|@bag;:steering;:stalk
stalk|@bag;Take off the column cover.
rack|@jack;:wheel;:tierodend;Undo the steering joint at the pedals.;:shiftrod;Take off the rack clamps.
tierod rackboot|@jack;:wheel;:tierodend Count the turns, so the alignment stays close.
tierodend|@jack;:wheel;Loosen the lock nut.;Split the joint with a puller.
wheel tire|@jack;:lugnut
lugnut|@jack
spacerstud|:wheelspacer
spacernut|@jack;:wheel;Take off the four nuts inside the spacer.
wheelspacer|@jack;:wheel;:spacernut;Pull the spacer straight off the hub.
gatecable|Hold the gate up with your knee, then take out one bolt at each end.
platelightscrew|Turn the two screws out. Go slow, they rust in place.
lugstud|:wheel;:wheelspacer;:drum Or the front rotor.
centercap|Pop it out from the back or with a plastic tool.
valvestem|:wheel;A tire shop has to take the tire off the rim.
hood hoodhinge|Mark the hinges with tape.;Get a second person to hold it.
hoodlatch crashbar radsupport|:fbumper
propclip|Squeeze the tabs and push it out of its hole.
hoodlabel baylabel trimdecal|Warm it with a heat gun on low.;Peel slowly from one corner with a plastic scraper.;Clean off the glue with rubbing alcohol.
bayloom|@bat;Take photos and label every plug.;Unclip it from the inner fender and unplug each end.
proprod|Hold the hood up with something else.
fbumper|Take out the screws at the wheel wells and the clips on top.;Pull it forward with a second person.
keylock|Take the door panel off and unhook its rod.;Slide the flat spring clip off the back, then push the lock out.
carkey|Pull it straight out. The ignition only lets go in the 0 position.
weld|This is part of the body. A welding shop has to grind and redo it.
skirtclip|Pull the push pins along the bottom, then pop the top clips free one at a time.
sideskirt|:skirtclip
linerclip|Pull the center button up, then pry the pin out.
lipscrew lipnut|Turn the screws out from below. Hold the lip up as the last ones come out.
gps|Peel it off slowly with a plastic tool. Follow the wire up the pillar and unplug it at the mirror.
visorclip|Take out its screw.
lip|@jack;:lipscrew
fender|:fbumper;:fenderliner;Take out the bolts along the top and in the door gap.
linerclip|:wheel;Take out the clips and screws around the edge.
fenderliner|:wheel;:linerclip
mudguard|:wheel;Take out its screws.
quarter roof apron floor framerail radsupport firewall floorcross sill apillar bpillar roofrail roofbow rearwheelhouse rearrail rearcross rearpanel quarterinner|This panel is welded on. It's a body shop job.
fueldoor|Two small bolts at the hinge.
antenna|Take out the 2 screws at the pillar. Tie a string to the wire before you pull it out.
door|:doorhinge;Get a second person to hold it. It's heavy.
handle|:vapor;Roll the window up.;Unclip the rod from the handle inside the door. Take off its two nuts.
regulator|:vapor;Roll the glass up and tape it to the top of the door frame, so it can't fall.;:regbolt;Slide the arms' rollers out of the glass channel. Bring the regulator out through the big opening.
doorlatch|:vapor;Roll the window up.;Unclip the three rods from the latch. Take a photo first.;:latchscrew;Lower the latch and bring it out through the big opening.
doorrod|:vapor;Turn each plastic clip off the rod, then lift the rod out.
vapor|:doorcard;Peel it slowly from the bottom. Cut the black sticky rope with a blade if it won't let go. Save the sheet, it goes back on.
mirrorstick|Pry off the small corner cover with a trim tool. Three screws behind it hold the mirror and its stick.
strutbar|:mountnut The ones the bar sits under.;Lift it off.
pedalbracket|@bat;Unhook the springs and pull the pushrod pins.;:pedalnut
pedalnut|Reach up with a long extension. There's one near each corner and two at the back.
pushrod|Pull the small wire clip, then slide the pin out of the fork.
pedalswitch|@bat;Unplug it, loosen its lock nut, and unscrew it.
columnbracket|@bat;:columnnut;Lower the column onto the seat.
columnnut|Hold the wheel up with one hand, since the column drops.
columnboot|Take out its nuts and slide it down the shaft.
dashend|Pry it off with a trim tool.
dashbolt|:dashend
heaternut|:dash
hoodpull|Take out its two bolts, then unhook the cable.
lockknob|Unscrew it by hand. Count the turns.
inhandle|:handletrim;Take out its screws and unhook the rod behind it.
handletrim|:cardscrew In the handle cup.;Slide it back, then tilt it out around the lever.
crankclip|Hold a rag behind the crank and pull it back and forth like shining a shoe. The rag hooks the clip and pops it out. Keep a hand over it, because it flies.
crankwasher|:winreg
cardclip|:doorcard;Pinch the back of the clip with pliers and slide it out of its slot.
speakerscrew|:doorcard
doorwire|@bat;:doorcard;Pull the rubber boot out of both holes, then unplug it.
doorhinge|Get a second person to hold the door.
winreg|:crankclip;Pull the crank straight off its splines.
doorseal|Pull it off by hand.
doorcard|:winreg;:handletrim;:cardscrew;Slide a trim tool behind the bottom corner, right next to a clip, and pop it. Work around the edge, one clip at a time.;Lift the panel up off the window ledge, then pull it away.
speaker|:doorcard;:speakerscrew;Pull it out a little and unplug it.
tailgate|Get a second person to hold it.
hatchstrut|Hold the hatch up with something solid first.
hatchlatch gatelatch|Take off the inside trim.
rbumper|Take out the clips and screws at the wheel wells and under the hatch.
spoiler|Undo its fasteners from inside, with a second person holding it.
glass|This glass is glued in. Use a glass shop.
windshield wsglue wsdam wsholder|:wiper;:cowltop;:wsmold;Stop here and call a glass shop. The windshield is glued in, it helps the airbag work, and the glue must cure before you drive.
wsmold|:wsscrew;Slide a plastic trim tool under one end and pop the clips one at a time. Go slowly, they're brittle.
wsclip|:wsmold;Squeeze and pull it off the pillar. Match the color when you buy a new one.
wsscrew|Unscrew it.
cowltop|:wiper;:cowlclip;Lift it out toward the front of the car.
cowlclip|Pop it out with a trim tool.
washerhose|Pull it off the pump and the nozzles by hand. A little fluid will drip.
canister purgehose|@bat;No smoking or flames. Label each hose with tape first.;Pull the hoses off.;Take out the bracket bolt.
controlbox controlhose|Label each hose with tape first.;Unplug it.;Take out its bolts.
fuelreturn|@bat;Open the gas cap to let the pressure out. No flames, and keep a fire extinguisher close.;Catch the drips with a rag.
coolhose|@cool
fuellabel doorlabel|Nothing else.
rainguard|Warm the tape with a hair dryer and cut it with fishing line.
mirror|Pop off the small triangle cover inside the door.
sticker|Warm it with a hair dryer and peel slowly.
seat|:seatbolt;Unclip the belt buckle.
seatrail|:seat
seatbolt|Slide the seat all the way back, then all the way forward.
seatbelt|Take off the cover at each bolt.
rseat|Take out the center bolt and lift the cushion.
dash|@bag;:steering;:cluster;:radio;:console;:airbagp Have an airbag shop do this step.;:dashbolt;Label every plug, then lift the dash out with a helper.
cluster|@bat;Take off the hood around the gauges, then 4 screws.
clock hazard switches|@bat;Pry it out gently with a plastic tool, then unplug it.
radio|@bat;:radiobezel;Push a release key into the slot on each side until it clicks.;Pull the stereo straight out toward you.
usb|@bat;Unplug it.
phonemount|Nothing else. It unclips.
console|:shiftknob;Take out its screws.
heater|@bat;:radio;Unhook its cables.
vent|Pop it out with a plastic tool.
blower|@bat;:glovebox;Unplug it and take out the screws.
heatervalve|@cool;:heaterhose;Unhook the cable from its arm, then take the valve off its bracket.
heatercable|Slide the cable out of its clip and lift its loop off the valve arm. Mark where the clip held it.
heaterbox|@cool;:heaterhose;:dash;:heaternut;Pull the heater box straight back. Keep it level, since coolant is still inside.
mixdoor modemotor|:dash;Unhook the cable or unplug it, then take out its screws.
ventduct defrostduct|:dash;Take out the screws or clips and lift it off.
floorduct|Take out its screw and slide it off the heater unit.
evapbox evaporator expvalve|Have a shop recover the refrigerant first. It's the law, and the spray can freeze skin.;:glovebox;Undo the two A/C lines at the firewall and cap them.;:heaternut;Take out the screws, then pull the case out.
blowerbox recircdoor recircmotor|@bat;:glovebox;:blower;Unplug the wires.;:heaternut
blowerresistor|:glovebox;Unplug it, then take out its two screws. It gets hot, so let it cool.
cabfuse|@bat;Unplug the connectors, then take out its two bolts.
cabfuses|Key off. Find the fuse on the label, then pull it straight out with the plastic puller.;Look at the metal strip inside. Broken means blown. Put in a new one with the same number.
heatercore|@cool;:heaterhose;:dash
floormat|Nothing else.
mirrorin|Take out its screws.
visor|:visorclip`.split('\n').forEach(r => { const [ids, st] = r.split('|'); ids.split(' ').forEach(i => OFF[i] = st.split(';')); });
Object.assign(OFF, { plugcoverbolt: ['Nothing else. Just unscrew it.'], coverbolt: ['Nothing else. Just unscrew it.'] });

const CLEANERS = {
  degrease: ['Engine degreaser and a nylon brush', 'engine degreaser', 'Rinse with water and dry it. Cover the distributor, alternator and air filter if the part is still on the car.'],
  inside: ['Clean mineral spirits and a lint-free cloth', 'mineral spirits', 'Dry it, then coat it with clean engine oil. One bit of grit can ruin a bearing.'],
  brake: ['Brake cleaner', 'non chlorinated brake cleaner', 'Only when it\'s cold. Keep it off paint, rubber and plastic, and work outside.'],
  drum: ['Brake cleaner, sprayed wet', 'non chlorinated brake cleaner', 'Never blow the dust out with air. Old brake dust can contain asbestos.'],
  throttle: ['Throttle body cleaner', 'throttle body cleaner', 'Spray it on a rag and wipe. Don\'t soak the sensors.'],
  contact: ['Electrical contact cleaner', 'electrical contact cleaner', 'Battery disconnected. Let it dry fully before you plug it in.'],
  battery: ['Baking soda and water, with a wire brush', 'battery terminal brush', 'One tablespoon in a cup of water. Wear eye protection, rinse, and dry.'],
  glass: ['Ammonia-free glass cleaner', 'ammonia free auto glass cleaner', 'Your windows are tinted, and ammonia ruins tint. Wipe the rear glass along the heater lines, not across them.'],
  paint: ['Car wash soap and a soft mitt', 'ph neutral car wash soap', 'No dish soap, degreaser or brake cleaner on the paint.'],
  trim: ['Mild soap and water', 'interior cleaner', 'Damp cloth, then dry. Skip harsh cleaners, since they turn black plastic gray.'],
  leather: ['Leather cleaner on a soft cloth', 'leather cleaner', 'Don\'t use anything greasy. A slippery steering wheel is dangerous.'],
  cloth: ['Vacuum, then fabric cleaner', 'upholstery cleaner', 'Test a hidden spot first.'],
  rubber: ['Mild soap and water', 'silicone spray', 'No gas, oil or brake cleaner. They swell rubber.'],
  metal: ['Degreaser and a wire brush', 'chassis degreaser', 'Use penetrating oil on rusty bolts first. Paint any bare metal after.'],
  bolt: ['Wire brush and brake cleaner', 'wire brush set', 'Dirty threads give a false torque reading. Replace it if the threads look stretched.'],
  coolant: ['Distilled water', 'distilled water', 'No soap or degreaser inside. Leftovers make the coolant foam.'],
  wheel: ['pH-neutral wheel cleaner', 'ph neutral wheel cleaner', 'Your wheels are white, so skip acid cleaners. Clean them cool and out of the sun.'],
  air: ['The cleaner its maker sells', 'cone air filter cleaner kit', 'I can\'t tell the brand from your photo. Never put it back wet.'],
  fuel: ['A clean, lint-free cloth', 'lint free shop towels', 'Don\'t spray cleaner inside. Cap the open lines so dirt stays out of the injectors.'],
  header: ['Rubbing alcohol on a rag', 'isopropyl alcohol', 'Wipe off fingerprints before you start the engine. They burn in as stains.'],
  bag: ['A damp cloth', '', 'Never spray it, soak it, or take it apart.'],
  screen: ['A dry microfiber cloth', 'microfiber cloths', 'No spray on the screen.'],
  fresh: ['Don\'t clean it. Fit a new one', '', 'Clean only the metal it seals against. Use a plastic scraper, then a rag with brake cleaner.'],
  nope: ['Don\'t clean it. Replace it if it\'s oily', '', 'Cleaner soaks in and weakens it. Fix the leak first.']
};
const CLEAN = {}; `inside|cam rocker lma camgear crankgear crankkey intvalve exvalve valvespring retainer keeper valveguide piston wristpin rod crank rodbearing mainbearing thrustwasher oilpump oilpickup inputshaft countershaft synchro shiftfork gearbearing diff diffbearing vtecsol pilotbearing halfshaft
fresh|covergasket tubeseal coverwasher headgasket pangasket drainwasher oilfilter camseal camplug crankseal rearseal vtecgasket pistonring valveseal distseal intakegasket tbgasket injseal exgasket donut pumpseal inputseal axleseal plug fuelfilter fuse padclip snapring o2 bulb wheelbearing releasebearing axlenut
nope|belt accbelt clutchdisc brakepad shoes
bolt|plugcoverbolt covernut tensionerbolt camgearbolt crankbolt coverbolt cambolt headbolt mainbolt panbolt drainplug bellbolt sidemountnut transmountbolt rearmountbolt distbolt intakenut tbbolt exnut waterpumpbolt altbolt starterbolt flybolt transdrain casebolt rotorscrew caliperbolt bracketbolt banjo bleeder locknut mountnut lcabolt forkbolt forkpinch lugnut lugstud seatbolt hoseclamp
brake|rotor caliper padbracket slidepin caliperpiston dustshield flywheel clutch brakeline propvalve
drum|drum wheelcyl shoespring adjuster holddown backplate
throttle|throttle iacv pcv iat
contact|vtecswitch oilswitch cranksensor knock distributor distcap rotorbutton igncoil icm groundwire tps mapsensor ect fanswitch fusebox mainrelay harness ecu alternator starter horn wipermotor washerpump reverseswitch vss edfcmotor edfcwire usb switches hazard clock radio ignswitch stalk blower speaker wbwire platelight
battery|battery batterytie batcable
glass|glass windshield mirror mirrorin
paint|hood fbumper lip fender quarter roof door handle tailgate rbumper spoiler fueldoor sticker valvecover headlight taillight rainguard antenna mudguard fenderliner
trim|dash glovebox wiper wiperarm cluster console tray vent heater visor doorcard winreg phonemount edfc edfcdial shiftknob gaspedal clutchpedal brakepedal handbrake intakebracket oilcap dipstick plugcover brakeres washertank nozzle gascap centercap plugwire
leather|steering shiftboot
cloth|seat rseat floormat floor seatbelt
rubber|coupler pcvhose upperhose lowerhose heaterhose exhanger radbush sidemount transmount rearmount bumpstop dustboot rackboot shiftboot2 lcabush swaybush rearbar tyranno stabbush doorseal brakehose clutchline valvestem tire
coolant|radiator radcap reservoir thermostat thermhousing waterpump heatercore
wheel|wheel
air|airbox
fuel|fuelpump tank fuelline injector fuelrail fpr fillerneck
header|exmanifold downpipe muffler cat
bag|airbag airbagp
screen|wbmirror wbcam`.split('\n').forEach(r => { const [k, ids] = r.split('|'); ids.split(' ').forEach(i => CLEAN[i] = k); });
const cleanOf = (id, layer) => CLEANERS[CLEAN[id] || (['engine', 'ignition', 'fuel'].includes(layer) ? 'degrease' : 'metal')];
const FILLX = { transfill: 'mtf', waterpump: 'coolant', radcap: 'coolant', reservoir: 'coolant', oilcap: 'oil', dipstick: 'oil', oilpan: 'oil', drainplug: 'oil', transdrain: 'mtf', master: 'brake', brakeres: 'brake', bleeder: 'brake', tank: 'fuel', fuelpump: 'fuel', gascap: 'fuel', washertank: 'washer', washerpump: 'washer', accomp: 'gas134', clutchmaster: 'clutch', head: 'coolant', block: 'coolant' };
// a part that needs another part off first inherits that part's fluid
const fillsOf = (id, seen = new Set()) => { const out = new Set(); if (seen.has(id)) return out; seen.add(id); if (seen.size === 1 && FILLX[id]) out.add(FILLX[id]); for (const s of OFF[id] || []) { if (MFILL[s]) out.add(MFILL[s]); else if (s[0] === ':' && !/connected/.test(s)) { const x = s.slice(1).split(' ')[0], hang = x.endsWith('~'); /* ~ means it comes off with its hose still on */ fillsOf(x.replace('~', ''), seen).forEach(f => hang && f === 'brake' || out.add(f)); } } return out; };
const TOOLX = { fuelpump: '10 mm socket, extension and ratchet, #2 Phillips screwdriver, pliers, small flat screwdriver, rags, safety glasses, fire extinguisher' };
