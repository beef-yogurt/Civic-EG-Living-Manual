// Sizes I could check, what grease goes where, socket sizes, and the ranked toolbag.
const P = 'your Honda manual, page ', B16 = '. It lists the B16A2, your engine\'s sister';
// part: published size | where it came from
const DIMS = {}; `
crank|Main journals 55.0 mm, rod journals 45.0 mm, stroke 87.2 mm|M3-7
mainbearing|Fits a 55.0 mm journal|M3-7
rodbearing|Fits a 45.0 mm journal, in a 48.0 mm rod end|M3-7
piston|81.0 mm bore, 30 mm from pin to crown|M3-7 and Mahle's B18C1 sheet
pistonring|81.0 mm bore. Grooves 1.03, 1.23 and 2.81 mm wide|M3-7
wristpin|21.0 mm across|M3-7
rod|137.9 mm between centers|Mahle's B18C1 sheet
block|81.0 mm bores, 212 mm deck height|M3-7 and Wikipedia
headgasket|For an 81 mm bore|M3-7
head|142.0 mm tall|M3-5
intvalve|33 mm head, 5.48 mm stem|M3-5 and Brian Crower's catalog
exvalve|28 mm head, 5.455 mm stem|M3-5 and Supertech's catalog
valvespring|About 41 mm tall before it's installed|M3-5
valveguide|5.52 mm inside|M3-5
rotor|240 mm across, 21 mm thick (19 mm minimum), 45 mm tall|Brembo and TRQ catalogs
drum|180 mm inside (181 mm maximum), about 62 mm tall|Centric and Beck Arnley catalogs
shoes|For a 180 mm drum, about 38 mm wide|Centric catalog
wheelbearing|73 mm outside, 38 mm inside, 40 mm wide|National 510015 listing for 44300-S04-008
clutchdisc|220 mm across, 24 splines|Exedy and ACT catalogs
radiator|Half size: 350 x 358 mm core, 470 x 371 mm overall|Mishimoto. Your car may have a different one
battery|Group 51R: 237 x 127 x 219 mm|O'Reilly Auto Parts
inputshaft|28.0 mm at the bearings|M3-12 (Y21 gearbox, the B16A2's version of yours)
countershaft|33.0 mm at the needle bearing|M3-12 (Y21 gearbox, the B16A2's version of yours)
tire|175 mm wide, 575 mm tall, for a 13 in wheel|Worked out from your 175/70R13 size
wheel|13 in across, 4 x 100 mm bolt pattern|Your tire size and the Civic's bolt pattern
lugstud|12 x 1.5 mm, on a 100 mm circle|civic-eg.com
axlenut|32 mm across the flats|Honda-Tech`.trim().split('\n').forEach(r => { const [id, s, f] = r.split('|'); DIMS[id] = [s, /^M\d/.test(f) ? P + f.slice(1).replace(/^(\d-\d+)/, '$1') : f]; });
// part: what to use | where and how | source. K = a code below
const GR = { urea: ['Honda urea grease UM264', 'Honda urea grease 41211-PY5-305'], multi: ['Multi-purpose grease', 'multi-purpose lithium grease'], sil: ['Silicone brake grease', 'silicone brake caliper grease'], moly: ['Moly grease', 'molybdenum disulfide grease'], steer: ['Honda steering grease 08733-B070E', 'Honda steering grease 08733-B070E'], oil: ['Clean engine oil', '10W-30 engine oil'], asm: ['Engine assembly lube', 'engine assembly lube'], die: ['Dielectric grease', 'dielectric grease'], cv: ['CV joint grease', 'CV joint grease'], rub: ['Silicone rubber conditioner', 'Honda Shin-Etsu grease'], dry: ['Nothing. Keep it dry', null], mtf: ['Honda manual transmission fluid', 'Honda MTF manual transmission fluid'], cool: ['Honda-type blue or green coolant', 'Honda Type 2 coolant'], bf: ['DOT 3 or DOT 4 brake fluid', 'DOT 3 brake fluid'], caps: ['Silicone grease', 'silicone grease'] };
const M42 = P + '4-2', GEN = 'Common shop practice, not from Honda\'s chart';
const LUBE = {}; `
releasefork|urea|Where the fork pivots and where it touches the bearing.|13-6
releasebearing|urea|Where the fork grips it, and a thin film inside the collar. Not on the clutch disc.|13-6
inputshaft|urea|A very thin film on the splines. Extra grease flings onto the clutch and makes it slip.|G
slavecyl|urea|A dab on the tip of the pushrod.|G
shifter|moly|The shift lever pivots. Your Hybrid Racing shifter has sealed bearings, so follow its sheet first.|4-2
tyranno|dry|Its bushings are Delrin, which is slippery by itself. I couldn't find the maker's advice, so check the sheet that came with it.|G
shiftrod|moly|The joint at each end, if you still have stock bushings.|4-2
slidepin|sil|Coat both pins and the inside of the boots. Never use regular grease, because it swells the rubber.|4-2
caliperpiston|sil|The piston seal and dust boot when you rebuild it.|4-2
brakepad|sil|A thin smear on the back of the pad and the ends that slide. Never on the friction side.|G
padclip|sil|A thin film where the pad ears slide.|G
adjuster|multi|The threads and the ends. High-temp brake grease is best. Keep it off the shoes.|4-2
backplate|multi|A dab on each raised pad where the shoes slide. High-temp brake grease is best.|4-2
shoes|dry|The lining must stay clean and dry. Grease only the metal contact points on the backing plate.|G
rotor|dry|Wipe new discs with brake cleaner before you drive.|G
drum|dry|Wipe the inside with brake cleaner.|G
master|multi|The end of the pushrod by the pedal. The cylinder itself takes DOT 3 or DOT 4 brake fluid.|4-2
clutchmaster|multi|The end of the pushrod by the pedal. The cylinder takes DOT 3 or DOT 4 brake fluid.|4-2
clutchpedal|multi|The pedal pivot. This is what stops squeaks.|4-2
brakepedal|multi|The pedal pivot.|4-2
gaspedal|multi|The pivot and the cable end.|4-2
throttlecable|multi|Both cable ends. Honda's Integra chart calls for silicone grease at the dash end.|4-2
handbrake|multi|The ratchet and pivot.|G
pbcable|multi|The exposed ends only.|G
hoodhinge|multi|Both hinges. White lithium grease is fine too.|4-2
hoodlatch|multi|The latch and spring. Clean off old grit first.|4-2
doorhinge|multi|Upper and lower hinges, and the check strap that holds the door open.|4-2
doorlatch|multi|A little on the moving jaw. White lithium works well.|G
gatelatch|multi|The latch and the tailgate hinges.|4-2
gascap|multi|The hinge of the fuel door, not the cap.|4-2
rack|steer|Inside the rack, when it's apart. Don't open it just to grease it.|4-2
rackboot|multi|A thin film where the boot grips the rod, so it can turn freely.|4-2
tierodend|multi|Under the rubber boot, if you replace the boot. Sealed new ones come filled.|4-2
balljoint|multi|Under the boot, if you replace the boot. Sealed new ones come filled.|4-2
axle|cv|85 to 105 g at one joint and 40 to 60 g at the other, with new boots. Use the packets in the kit.|10?
halfshaft|multi|A thin film on the splines so the axle comes out easily next time.|G
axleseal|mtf|Wet the lip with gear fluid before you push the axle in.|G
inputseal|mtf|Wet the lip so it doesn't tear on the first start.|G
trans|mtf|2.3 US quarts (2.2 L) at a fluid change. In 1994 Honda listed 10W-30 or 10W-40 engine oil. Honda sells MTF for it now.|3-12
wheelbearing|dry|Sealed for life. Don't add grease. Just clean the bore before you press it in.|G
lugnut|dry|Clean, dry threads. Grease makes the torque reading wrong.|G
lugstud|dry|Clean, dry threads.|G
hub|multi|A thin smear of anti-seize where the wheel sits, so it doesn't rust on. Keep it off the studs.|G
collar|dry|Brush the threads clean. A dry silicone or PTFE spray keeps grit from sticking.|G
swaybush|caps|Inside the rubber. For polyurethane bushings, use only the grease that came with them.|G
lcabush|dry|Rubber bushings go in dry. Polyurethane ones need the grease that came with them.|G
rearbar|dry|Rubber bushings go in dry. Polyurethane ones need the grease that came with them.|G
lcabolt|multi|A light smear of anti-seize on the smooth part, not the threads. These love to seize.|G
crank|asm|Every journal, before the bearings go on.|G
mainbearing|asm|The side that faces the crank. Leave the back of the shell dry.|G
rodbearing|asm|The side that faces the crank. Leave the back of the shell dry.|G
cam|asm|Every lobe and journal, before the caps go on.|G
rocker|asm|The pads that touch the cam.|G
piston|oil|Oil the skirt, the rings and the cylinder wall.|G
wristpin|oil|A light coat when you assemble it.|G
camseal|oil|Oil the lip. Leave the outside dry.|G
crankseal|oil|Oil the lip. Leave the outside dry.|G
rearseal|oil|Oil the lip. Leave the outside dry.|G
oilpump|asm|Fill the gears so it picks up oil on the first start.|G
headbolt|oil|A drop on the threads and under the head. If you use ARP studs, use ARP's own lube and torque.|G
mainbolt|oil|A drop on the threads. ARP studs need ARP's own lube and torque.|G
oilfilter|oil|Wipe a film on the rubber ring, so it seals and comes off next time.|G
block|oil|4.2 US quarts (4.0 L) with a new filter. 10W-30 suits most weather. Honda lists 5W-30 for this engine family only below freezing.|3-7?
plug|dry|Leave the threads dry. Modern plated plugs don't need anti-seize.|G
plugwire|die|A little inside each boot, so it seals and pulls off easily.|G
distcap|die|A dab in each tower keeps water out.|G
distseal|oil|Wipe a film on the ring.|G
icm|dry|Not grease. It needs a thin layer of thermal paste under it, or it overheats.|G
injseal|oil|A drop on each ring so it doesn't tear.|G
pumpseal|cool|Wet it with coolant. Oil can swell it.|G
radiator|cool|About 4.1 US quarts (3.9 L) at a change with a half-size radiator, for the B16A2. Yours will be close.|3-9
o2|multi|A touch of anti-seize on the threads only. New sensors often come with it on.|G
battery|multi|A thin coat on the clean posts, after the cables are tight.|G
regulator|multi|The rollers and tracks. White lithium works well.|G
wiperlink|multi|The ball joints.|G
doorseal|rub|Wipe on once or twice a year. It stops squeaks and keeps doors from freezing shut.|G
ignswitch|dry|Never spray oil in the lock. Use a dry graphite or PTFE lock lube.|G
column|multi|The bushing, if the wheel squeaks.|G
belt|dry|Any oil on it ruins it. Fix leaks before you fit a new one.|G
accbelt|dry|Oil or belt dressing only hides a problem.|G
clutchdisc|dry|Clean hands only. Any grease on it makes the clutch slip.|G`.trim().split('\n').forEach(r => { const [id, k, how, s] = r.split('|'); LUBE[id] = { k, how, src: s === 'G' ? GEN : s === '10?' ? P + '16 (axle section)' : s === '3-7?' ? P + '3-8' : P + s }; });
// part: socket or wrench. A star means it's worked out from the thread size, so test the fit first.
const SOCK = {}; `
drainplug|17 mm
transdrain|3/8 in square. Your ratchet fits straight in
lugnut|19 mm
axlenut|32 mm
exnut|12 mm
intakenut|12 mm*
tbbolt|12 mm*
plug|16 mm (5/8 in) spark plug socket
crankbolt|19 mm, plus a 50 mm hex pulley holder
headbolt|12-point deep socket. Check yours before you buy one
flybolt|17 mm, 12-point
mountnut|14 mm
forkpinch|14 mm*
forkbolt|17 mm
lcabolt|17 mm*
bracketbolt|17 mm*
caliperbolt|12 mm*
banjo|12 mm*
bleeder|10 mm front, 8 mm rear. A wrench, not a socket
cambolt|12 mm. The small ones are 10 mm*
covernut|10 mm*
panbolt|10 mm*
coverbolt|10 mm*
waterpumpbolt|10 mm*
tensionerbolt|14 mm*
camgearbolt|14 mm*
distbolt|12 mm*
altbolt|14 mm and 12 mm*
starterbolt|17 mm and 14 mm*
sidemountnut|17 mm*
transmountbolt|17 mm*
rearmountbolt|14 mm*
casebolt|12 mm*
seatbolt|14 mm
o2|22 mm oxygen sensor socket
locknut|Tein's hex key and a wrench
rotorscrew|#3 Phillips. An impact driver saves you here
tierodend|17 mm*
balljoint|17 mm*
fuelfilter|17 mm and 14 mm wrenches*
oilfilter|Filter wrench, or your hands
plugcoverbolt|10 mm*
hoseclamp|8 mm, or a flat screwdriver
acidlernut|14 mm*
exhbolt|14 mm*
bellbolt|17 mm*
ucanut|14 mm*
subframebolt|19 mm*
spacernut|19 mm*
steeringnut|19 mm*
airbagbolt|Torx T30
pedalnut|12 mm*
columnnut|12 mm*
headlightbolt|10 mm*
dashbolt|10 mm*
heaternut|10 mm*
regbolt|10 mm*
lipscrew|10 mm*
lipnut|10 mm wrench*
latchscrew|#3 Phillips
platescrew|#2 Phillips*
platelightscrew|#2 Phillips*
cardscrew|#2 Phillips*
speakerscrew|#2 Phillips*
visorclip|#2 Phillips*
wsscrew|#2 Phillips`.trim().split('\n').forEach(r => { const [id, s] = r.split('|'); SOCK[id] = [s.replace('*', ''), s.endsWith('*')]; });

// ---------- jobs on this car, with about how many times you might do each one in five years
const TOOLS = { r38: ['3/8 in ratchet', '3/8 drive ratchet 72 tooth', 'Drives nearly every socket here'], s10: ['10 mm socket, deep and shallow', '10mm socket set 3/8 deep shallow 6 point', 'Covers, trim, battery, sensors. Buy two, because they vanish'], s12: ['12 mm socket, deep and shallow', '12mm socket 3/8 deep 6 point', 'Header, intake, distributor, caliper pins'], s14: ['14 mm socket, deep and shallow', '14mm socket 3/8 deep 6 point', 'Coilover tops, seats, belts, mounts'], s17: ['17 mm socket', '17mm socket 1/2 drive 6 point', 'Oil drain plug, suspension, engine mounts'], s19: ['19 mm socket, 1/2 in', '19mm impact socket 1/2 drive', 'Lug nuts and the crank bolt'], ext: ['Extensions, 3 and 6 in', '3/8 drive extension set', 'Reach past everything in the bay'], jack: ['Floor jack', 'low profile floor jack', 'Get a low one. Your car is lowered'], stands: ['Two jack stands', 'jack stands pair 3 ton', 'Never go under a car held up by just a jack'], tw: ['Torque wrench, 10 to 150 lb-ft', 'torque wrench 1/2 drive 10-150 ft lb', 'Every torque number in this app needs one'], bar: ['Breaker bar, 1/2 in', '1/2 breaker bar 24 inch', 'Old, rusty bolts'], w: ['Wrench set, 8 to 19 mm', 'metric combination wrench set 8mm-19mm', 'Holds the nut while you turn the bolt'], ph: ['#2 Phillips and a flat screwdriver', 'screwdriver set phillips flat', 'Clamps, trim, sensors'], pli: ['Pliers and needle nose', 'pliers set needle nose', 'Hose clamps and clips'], pan: ['Drain pan', 'oil drain pan', 'Oil, coolant and gear oil'], fil: ['Oil filter wrench', 'oil filter wrench 65mm', 'It\'s tight in there with a B-series'], fun: ['Long funnel', 'long neck transmission funnel', 'Fills the gearbox from the top'], plug: ['Spark plug socket, 16 mm (5/8 in)', '5/8 16mm spark plug socket magnetic', 'Your plugs sit in deep wells'], feel: ['Gap gauge', 'feeler gauge spark plug gap tool', 'Plug gap and valve clearance'], cwin: ['C-clamp or piston tool', 'brake caliper piston tool', 'Pushes the caliper piston back'], bcl: ['Brake cleaner', 'brake parts cleaner', 'Cleans before every brake job'], pen: ['Penetrating oil', 'penetrating oil spray', 'Soak rusty bolts the night before'], hose: ['Bleeder hose and bottle', 'one man brake bleeder kit', 'Brakes and clutch'], line: ['Line wrenches, 10 and 14 mm', 'metric flare nut wrench set', 'Won\'t round off brake and fuel fittings'], trim: ['Plastic trim tools', 'plastic trim removal tool set', 'Dash, EDFC and camera wiring'], met: ['Multimeter', 'automotive multimeter', 'Finds dead circuits'], hexk: ['Hex keys, metric', 'metric allen key set', 'Shifter, shift joint, Tein tops'], spn: ['Tein spanner wrench', 'Tein coilover spanner wrench', 'Turns the height collars'], tim: ['Timing light', 'timing light inductive', 'After you touch the distributor'], s32: ['32 mm axle nut socket, 1/2 in', '32mm axle nut socket 1/2 drive', 'Axles, clutch and hub jobs. Many stores lend them'], bj: ['Ball joint separator', 'ball joint separator tool', 'Axles and suspension. Many stores lend them'], imp: ['Impact wrench, 1/2 in', 'cordless impact wrench 1/2', 'Nice to have for axle and crank bolts'], punch: ['8 mm pin punch', '8mm pin punch set', 'Drives out the stock shift pin'], hold: ['Honda crank pulley holder, 50 mm hex', 'Honda crank pulley holder tool 50mm', 'For the crank bolt. Rent or buy when you need it'], s22: ['Oxygen sensor socket, 22 mm', 'oxygen sensor socket 22mm 7/8', 'Oxygen sensor only'], p12: ['12-point socket set, 1/2 in', '12 point metric socket set 1/2', 'Flywheel, pressure plate and head bolts'], hoist: ['Transmission jack or engine hoist', 'transmission jack', 'Clutch jobs. Rent it'], algn: ['Clutch alignment tool', 'Honda B series clutch alignment tool 24 spline', 'Usually comes in the clutch kit'], press: ['Hydraulic press', 'shop press 12 ton', 'Bushings and bearings. A machine shop can do it instead'], seal: ['Seal puller and pick set', 'seal puller pick set', 'Seals and O-rings'], wb: ['Wire brush', 'wire brush set', 'Coilover threads and battery posts'] };
const JOBS = `Oil change|15|r38 s17 fil pan fun jack stands tw|drainplug
Take a wheel off or rotate tires|10|s19 jack stands tw bar|lugnut
Check and clean the battery|8|s10 r38 wb|battery
Clean or change the air filter|6|ph pli|airbox
Adjust the coilover height|4|spn s19 jack stands tw bar wb pen|collar
Work on the EDFC, camera or stereo|3|trim ph s10 r38 pli met|edfc
Spark plugs|2|plug ext r38 tw feel s10|plug
Spark plug wires, cap and rotor|2|s10 ph r38 ext|distcap
Front brake pads|3|s12 r38 s19 jack stands tw cwin bcl bar|brakepad
Front brake discs|2|s17 s12 r38 bar ph s19 jack stands tw bcl pen imp|rotor
Rear drum shoes|2|pli ph s19 jack stands bcl tw|shoes
Bleed the brakes or clutch|3|w hose jack stands s19 tw|bleeder
Gearbox fluid|3|r38 s17 fun pan jack stands tw|transdrain
Coolant and hoses|3|pli ph pan s10 r38|radiator
Alternator belt|2|s14 s12 r38 ext w|accbelt
Valve cover gasket|2|s10 r38 ext tw|covergasket
Fuel filter|1|w line pli|fuelfilter
Distributor or ignition parts|2|s12 s10 r38 ext ph tim|distributor
Sensors on the engine|2|s10 r38 ph met w pli|tps
Oxygen sensor|1|s22 bar pen jack stands|o2
Header or exhaust work|1|s12 s14 r38 ext w pen jack stands tw|exmanifold
Take a coilover out|1|s14 s17 w s19 r38 bar ext pen jack stands tw hexk|coilover
Bushings and control arms|1|s17 s14 s19 w bar pen bj jack stands tw press|lcabush
Ball joints or tie rod ends|1|s17 s19 w bj pli bar jack stands tw|balljoint
Axle or axle seal|1|s32 bar s17 s19 w bj jack stands tw pan imp seal|axle
Shifter or shift linkage|1|s10 s12 s14 r38 ext punch hexk jack stands w|tyranno
Engine mounts|1|s17 s14 s19 r38 bar ext jack stands tw|sidemount
Starter or alternator|1|s14 s12 s17 r38 ext w s10|starter
Timing belt and water pump|1|s10 s12 s14 s17 s19 r38 ext bar hold tw jack stands imp seal|belt
Clutch|1|s32 s17 s14 s12 s10 s19 r38 ext bar p12 algn hoist bj jack stands tw pan punch|clutch
Valve clearance check|1|feel w s10 r38 ph ext|rocker
Seats and belts|1|s14 r38 ext tw|seatbolt
Head gasket|0.3|p12 s10 s12 s14 s17 s19 r38 ext bar hold tw pan w seal|headgasket`.split('\n').map(r => { const [n, f, t, id] = r.split('|'); return { n, f: +f, t: t.split(' '), id }; });
const BAG = Object.keys(TOOLS).map(k => { const j = JOBS.filter(x => x.t.includes(k)); return { k, j, uses: j.reduce((a, x) => a + x.f, 0) }; }).sort((a, b) => b.uses - a.uses || b.j.length - a.j.length);
