// Where to buy. Prices were seen on December 25, 2026. H = HondaPartsNow (1994 Civic page), A = AcuraPartsWarehouse (1997 Integra page).
const SEEN = 'Dec 25, 2026';
const DEALERS = { H: ['HondaPartsNow', s => `https://www.hondapartsnow.com/oem-1994-honda-civic-${s}.html`], A: ['AcuraPartsWarehouse', s => `https://www.acurapartswarehouse.com/oem-1997-acura-integra-${s}.html`] };
const DEALER = {}; `
brakepad H brake_pad_set 45022-SR8-405 65.94
rotor H brake_disc 45251-SR3-A01 88.73
caliper H brake_caliper 45210-SR8-A01 121.91 Right side. Left is 45230-SR8-A01, $128.34
drum H brake_drum 42610-SB2-761 62.50
brakehose H brake_line 46410-SR0-023 51.88 Right front. Left is 46411-SR0-023. Rear is 46430-SR0-003
master H brake_master_cylinder 46100-SR3-013 208.90
wheelbearing H wheel_bearing 44300-S04-008 147.15 Front
hub H wheel_hub 44600-S04-980 - Front. The rear hub with bearing is 42200-S04-008, $254.37
lca H control_arm 51350-SR3-A01 254.90 Front right. Left is 51360-SR3-A01. Rear is 52350-SR0-A10
uca H control_arm 52390-SR0-A00 76.76 Rear right. Left is 52400-SR0-A00
balljoint H ball_joint 51220-S04-003 80.28
tierodend H tie_rod_end 53540-S04-013 78.97 Right side. Left is 53560-S04-013
rack H rack_and_pinion 53040-SR3-A01 463.01
trailing H trailing_arm 52370-SR3-A20 275.46 For drum brakes. Other side is 52371-SR3-A20
knuckle H steering_knuckle 51210-SR3-000 318.17 Right side. Left is 51215-SR3-000
radiator H radiator 19010-P07-014 274.47 Sized for the VX engine. Many B swaps use a bigger one
reservoir H coolant_reservoir 19101-P10-A00 57.49
fuelpump H fuel_pump 17040-SR1-A31 184.69
tank H fuel_tank 17500-SR0-A30 335.48
fuelfilter H fuel_filter 16010-SM4-K51 48.36
fusebox H fuse_box 38250-SR3-A01 -
hood H hood 60100-SR3-000ZZ 299.83
fender H fender 60211-SR3-A10ZZ 215.86 Right side. Left is 60261-SR3-A10ZZ, $236.75
fbumper H bumper 04711-SR3-000ZZ 188.82
rbumper H bumper 04715-SR3-000ZZ 174.92
headlight H headlight 33100-SR3-A01 182.38 Right side. Left is 33150-SR3-A01, $211.55
taillight H tail_light 33501-SR3-A01 78.49 Right lens. Left is 33550-SR3-A01, $123.61
glass H windshield 73111-SR0-A00 333.63 Windshield
lugnut H lug_nuts 90304-SA5-013 9.97
axlenut H spindle_nut 90305-692-010 4.38
steering H steering_wheel 78510-SR4-A03ZB -
handle H door_handle - -
doorseal H weather_strip - -
cat H catalytic_converter 18160-P05-L00 - Made for the VX engine, so it may not suit your swap
head A cylinder_head 12100-P72-000 1890.96
headgasket A cylinder_head_gasket 12251-P30-014 118.97
cam A camshaft 14111-P72-000 353.12 Intake. Exhaust is 14121-P72-000
crank A crankshaft 13310-P72-000 1133.60
crankpulley A crankshaft_pulley 13810-P72-013 271.97
belt A timing_belt 14400-P72-014 104.03
tensioner A timing_belt_tensioner 14510-P30-003 154.15
waterpump A water_pump 19200-P72-013 187.56
oilpan A oil_pan 11200-P72-010 434.94
pangasket A oil_pan_gasket 11251-P30-004 67.35
oilpump A oil_pump 15100-P72-A01 345.55
oilfilter A oil_filter 15400-PT7-005 6.98
drainplug A drain_plug 90009-PH1-000 2.86
transdrain A drain_plug 90081-PX4-003 -
distributor A distributor 30100-P72-004 426.94
distcap A distributor_cap 30102-P72-006 44.94
icm A igniter 30130-P72-006 213.88
igncoil A ignition_coil 30510-PT2-006 205.92
throttle A throttle_body 16400-P72-A01 520.97
intake A intake_manifold 17100-P72-A00 373.85 One half. The other is 17110-P72-A00, $309.94
exmanifold A exhaust_manifold 18100-P30-000 325.86
block A engine_block 11000-P72-810 2435.58
clutchdisc A clutch_disc 22200-P72-005 124.20
releasebearing A release_bearing 22810-P21-003 116.14
slavecyl A clutch_slave_cylinder 46930-SR3-013 182.10
flywheel A flywheel - -
alternator A alternator 31100-P72-013 801.83
altbracket A alternator_bracket 31113-P54-000 -
starter A starter_motor 31200-P54-003 617.92
valvecover A valve_cover 12310-P61-A00 264.11
covergasket A valve_cover_gasket 12341-PR3-000 20.57
plugwire A spark_plug_wire 32701-P30-010 -
o2 A oxygen_sensor 36532-P72-A01 210.19
injector A fuel_injector 06164-P72-010 192.52
rod A connecting_rod 13210-P72-000 154.37
pistonring A piston_ring_set 13011-PR3-003 95.16
rodbearing A rod_bearing - -
rocker A rocker_arm 14620-P30-000 243.77 One arm. There are several kinds
intvalve A intake_valve 14711-PR3-000 29.98
exvalve A exhaust_valve 14721-PR3-000 48.10
camseal A camshaft_seal 91213-PR3-004 14.23
crankseal A crankshaft_seal 91212-PR3-003 18.77
vtecsol A spool_valve 15810-P30-005 746.05
vtecswitch A oil_pressure_switch 37250-PR3-003 214.08
oilswitch A oil_pressure_switch 37240-PT0-014 74.33
dipstick A dipstick 15650-P30-000 33.59
uppercover A timing_cover 11820-P72-000 93.56 Upper. Middle is 11840-P72-010
lowercover A timing_cover 11810-P72-A00 115.02
thermostat A thermostat 19301-PAA-306 43.48
thermhousing A thermostat_housing 19320-P72-010 43.00 One half. The other is 19315-P72-010
upperhose A radiator_hose 19501-P72-000 27.95
lowerhose A radiator_hose 19502-P72-000 38.30
pumpseal A water_pump_gasket 19222-PR4-003 -
fpr A fuel_pressure_regulator 16740-P72-003 115.78
iacv A idle_control_valve 16500-P0A-A51 267.06
knock A knock_sensor 30530-PV1-A01 380.87
mapsensor A map_sensor 37830-PAA-S00 134.06
pcv A pcv_valve 17130-PK1-003 37.87
accbelt A drive_belt 31110-P72-004 17.71
axle A axle_shaft 44010-ST7-R50 312.82
trans A transmission_assembly 20011-P80-A51 3043.85
shiftfork A shift_fork 24210-P80-A00 -
transmount A transmission_mount 50805-SR3-010 121.68`.trim().split('\n').forEach(r => { const [id, d, slug, pn, pr, ...n] = r.split(' '); DEALER[id] = { d, slug, pn: pn === '-' ? null : pn, pr: pr === '-' ? null : +pr, n: n.join(' ') || null }; });
const STORES = { MAP: ['MAPerformance', 'https://www.maperformance.com/products/'], SF: ['SpeedFactory', 'https://www.speedfactoryracing.net/products/'], JHP: ['JHPUSA', 'https://jhpusa.com/products/'], BLOX: ['BLOX Racing', 'https://bloxracing.com/products/'], KT: ['K-Tuned', 'https://k-tuned.com/products/'], RT: ['Resto Tuner', 'https://www.restotuner.com/product-page/'], ICB: ['ICB Motorsport', 'https://www.icbmotorsport.com/'], HR: ['Hybrid Racing', 'https://www.hybrid-racing.com/products/'], RS: ['RaceSpec', 'https://racespeconline.com/products/'] };
// part | store | product | price | page | why people pick it
const SHOPS = {}; `
headbolt|MAP|ARP head studs for B18C1|167.99|arp-head-stud-kit-acura-b18c1-gsr-208-4303|Hold better under boost or high rpm
mainbolt|MAP|ARP main studs for B18C1|112.99|arp-main-studs-kit-b18c1|For a built bottom end
intake|MAP|Skunk2 Pro intake manifold, GS-R|270.70|skunk2-pro-series-b18c-gsr-intake-manifold|More top-end power
intakegasket|SF|Thermal intake gasket, GS-R|42.88|speedfactory-racing-honda-acura-b18c1-gsr-thermal-intake-manifold-gasket-1994-2001-acura-integra-gs-r-sf-02-011|Keeps engine heat out of the intake
throttle|BLOX|Tuner throttle body|87.50|tuner-series-throttle-body-honda-b-d-f-h-series|Bigger opening. Pair it with a tune
throttle|BLOX|Billet throttle body V2|179.20|billet-throttle-body-honda-b-d-f-h-series-70mm-72mm-74mm-76mm|Same idea, machined body
exmanifold|MAP|Skunk2 Alpha header V2|497.85|skunk2-alpha-header-v2-1999-2000-honda-civic-si-1992-2001-acura-integra-gs-r-type-r-412-05-1902|One of the best bolt-ons for a B18C
exmanifold|JHP|PLM 4-2-1 header|450|plm-ta-b-series-4-2-1-header|Better midrange than most 4-1 headers
exmanifold|JHP|Toda 4-2-1 manifold|-|toda-racing-b18c-r-exhaust-manifold-4-2-1|High-end Japanese header
cam|MAP|Brian Crower Stage 2 cams|633|brian-crower-stage-2-camshafts-acura-integra-b16a-b18c-bc0012|Top-end power. Needs springs and a tune
cam|MAP|Crower Stage 1 cams|623.80|crower-stage-1-camshafts-honda-b16a-b17a-b18c-vtec|Milder step up
cam|SF|BLOX Type A, B or C cams|468|b-series-dohc-vtec-camshafts-tuner-series-type-a-b-c|Lower cost
cam|JHP|Skunk2 Pro cams|712.99|skunk2-pro-series-camshafts-b-series-vtec|Popular street and track cams
camgear|MAP|Golden Eagle cam gears|114.95|golden-eagle-adjustable-cam-gears-honda-b16-b18-dohc-and-prelude-non-vtec|Lets a tuner move the power band
camgear|JHP|AEM Tru-Time cam gear|168.95|aem-tru-time-cam-gear-b-series-h23a-dohc|Adjustable timing
belt|JHP|Toda timing belt|198|toda-timing-belt-b-series-b16-b18|Stronger belt for hard use
belt|MAP|Tomei timing belt, listed for GS-R|108|tomei-timing-belt-1992-2006-mitsubishi-evo-i-ix-tb101a-hn03a|Reinforced. Confirm it's the GS-R belt before you order
tensioner|JHP|Honda VTEC tensioner|199.67|honda-timing-belt-tensioner-b-series-vtec|Genuine part
tensionspring|SF|Heavy-duty tensioner spring|17.84|speedfactory-racing-b-series-hd-timing-belt-spring|Cheap insurance with a new belt
headgasket|MAP|Cometic steel head gasket|102.30|cometic-mls-head-gasket-honda-b16a2-b16a3-b17a1-b18c1-b18c5-c4182-c4188-c4189-c4231-c4232|Handles boost. Pick the 81 mm bore
headgasket|SF|SpeedFactory steel gasket|115.49|speedfactory-high-performance-mlss-hp-head-gaskets-for-honda-acura-b-series-vtec-engines|Several thicknesses
covergasket|JHP|Cometic GS-R top-end kit|280.70|cometic-b18c1-gsr-top-end-gasket-kit|Every gasket for a head job
valvespring|MAP|Supertech dual springs|247.33|supertech-honda-b16a-b17a-b18c-dual-valve-spring-set-of-16-spr-h1002d-16|Needed with bigger cams
retainer|MAP|Brian Crower springs and retainers|339|brian-crower-dual-valve-spring-retainer-kit-b16a-b18c-civic-si-integra|Safer at high rpm
rod|MAP|Eagle forged rods, B18C|428.44|eagle-forged-connecting-rods-honda-b18c-5430a3d|For boost or big power
oilpump|MAP|ACL high-flow oil pump|172.99|acl-high-performance-oil-pump-honda-b20b4-b18c1-b16a2-b20z2-ophd1194hp|Stronger pump gear
oilpan|SF|Moroso baffled pan|623.99|moroso-honda-acura-b-series-drag-race-baffled|Keeps oil at the pickup
panbolt|RT|Oil pan hardware set|15|honda-acura-b-series-oil-pan-hardware-set|Fresh nuts and bolts
drainplug|BLOX|Magnetic drain plug|12.60|magnetic-engine-oil-transmission-drain-plugs-m14x1-50mm|Catches metal bits
transdrain|BLOX|Magnetic drain plug|12.60|magnetic-engine-oil-transmission-drain-plugs-m14x1-50mm|Catches metal bits
drainwasher|RT|Crush washer|9|oil-pan-drain-plug-crush-washer|Use a new one at every oil change
oilfilter|RT|Honda oil filter|9.99|oem-hood-oil-filter-15400-plm-a02|Genuine part
oilcap|BLOX|Billet oil cap|21|blox-racing-billet-oil-cap|Looks
valvecover|SF|Billet VTEC valve cover|944.99|speedfactory-racing-billet-b-series-vtec-valve-cover|Show piece
covernut|SF|Titanium cover hardware|19.12|speedfactory-titanium-valve-cover-hardware-set|Won't rust
covernut|RT|Valve cover nut kit|14|cylinder-head-cover-nut-kit|Stock look
plugwire|MAP|NGK wire set|68.21|ngk-spark-plug-wire-set-1992-2001-acura-integra-8018|Trusted replacement
distbolt|RT|Distributor bolts|8|distributor-mounting-bolts|Replace rusty ones
clutch|JHP|ACT heavy-duty street clutch|503|act-heavy-duty-clutch-kit-w-sprung-organic-street-disc-b-series-hydro-trans|Holds more power, still streetable
clutch|MAP|Competition Clutch stock kit|325|competition-clutch-stock-kit-1994-2001-acura-integra-8026-stock|Stock feel
clutch|SF|Competition Clutch Stage 1.5|425|competition-clutch-8026-1500-stage-1-5-full-face-organic-clutch-kit-b-series|A small step up
slavecyl|BLOX|Clutch slave cylinder|34.30|clutch-slave-cylinder|Low-cost replacement
clutchline|BLOX|Braided clutch line|48.30|clutch-line-b-d-f-h-series|Firmer pedal
clutchmaster|BLOX|S2000-style master cylinder|66.50|s2000-clutch-master-cylinder|Common EG upgrade. Better pedal feel
flywheel|MAP|ACT Streetlite flywheel|255|act-streetlite-flywheel-integra-90-01-civic-si-99-00-del-sol|Revs faster
flywheel|SF|Competition light steel flywheel|250|competition-clutch-2-694-st-lightweight-steel-flywheel-b-series|Revs faster
axle|SF|DSS street axles, B-series|288.74|speedfactory-racing-dss-direct-fit-honda-street-axles-b-series|Made for this kind of swap
axle|JHP|Hasport chromoly axles|599|hasport-chromoly-axles-92-00-civic-92-97-delsol-94-01-integra-w-b-series|Stronger
diff|MAP|MFactory helical LSD, B18C|798.86|mfactory-helical-limited-slip-differential-honda-b16b-b18c-mf-trs-05b18|Puts power down through both tires
diff|MAP|Wavetrac LSD, GS-R|795.50|wavetrac-limited-slip-differential-honda-acura-integra-gsr-b18|Works even with one wheel light
trans|JHP|Wavetrac LSD, B18C|895|wavetrac-lsd-differential-b-series-b18c|The upgrade to do while it's open
casebolt|RT|Gearbox case bolt set|26|honda-b-series-transmission-case-bolt-set|For a rebuild
shiftrod|MAP|B-swap shift linkage|179.10|shift-linkage-for-b-series-swap-in-92-00-civic-94-97-del-sol|Right length for this swap
shifter|HR|Hybrid Racing B/D short shifter|-|b-series-short-shifter-assembly|The one you have, from the maker
tyranno|RS|Tyrannosaur Tightener, B/D series|-|dyno-designs-tyrannosaur-tightener-b-d-series|The one you have
sidemount|SF|Hasport mount kit, 92-95 Civic|422.22|hasport-performance-mount-kit-for-92-95-civic-94-97-del-sol-with-2-bolt-left-hand-mount|Made for B swaps in this chassis
rearmount|SF|Innovative mount kit, 60A|299.99|innovative-92-95-civic-replacement-billet-mount-kit-for-b-and-d-series-with-hydraulic-transmission-and-2-bolt-post-mount-setup-60a-red|Softer and quieter than most
transmount|JHP|Hardrace gearbox mount|117|hardrace-upper-trans-mount-92-00-civic-94-01-integra|Less engine movement
rearmount|JHP|Hardrace rear engine bracket|166|hardrace-b-series-rear-engine-bracket-92-95-civic-94-01-integra|Needed for some B swaps
coilover|MAP|Tein Street Advance Z|750.50|tein-street-advance-z-coilovers-1992-1995-honda-civic-gsa00-9uss2|Tein's current street kit for your car. Works with EDFC
coilover|KT|K-Tuned K1 Street|1099.99|k1-street-92-00-civic-eg-ek-94-01-integra-dc2|A step up in adjustment
shock|MAP|Tein Street Advance Z|750.50|tein-street-advance-z-coilovers-1992-1995-honda-civic-gsa00-9uss2|Tein's current street kit for your car
edfcmotor|JHP|Tein EDFC motor kit M10|165|tein-edfc-motor-kit|Replacement motors. Match the thread on your dampers first
uca|SF|Front camber kit|157.49|speedfactory-street-series-front-camber-kit|Fixes the tire wear that lowering causes
uca|BLOX|Rear camber kit|90.30|rear-camber-kit-88-00-civic-94-01-integra|Same fix for the back
lca|BLOX|Billet rear lower arms|140|v2-billet-rear-lower-control-arms-polyurethane-88-95-civic-90-01-integra|Popular on EGs
lca|JHP|K-Tuned front lower arms|275.99|k-tuned-front-lower-control-arms-92-00-civic-94-01-integra|Stiffer
lcabolt|RT|Rear arm bolts|24|rear-lower-control-arm-bolts|Old ones often seize
rearbar|MAP|Energy trailing arm bushings|44.79|energy-suspension-rear-trailing-arm-bushings-88-00-civic-93-97-del-sol-94-01-integra-16-7106|Fixes a loose rear end
rearbar|JHP|Hardrace trailing arm bushings|176|hardrace-rear-trailing-arm-bushing-set-rubber-pillowball-92-00-civic-94-01-integra|Quieter than polyurethane
trailing|MAP|K-Tuned trailing arm bushings|109.99|k-tuned-rear-trailing-arm-bushings-92-00-honda-civic-eg-ek-94-01-acura-integra-dc-ktd-rta|Free-moving, lasts longer
swaybar|JHP|Hardrace front bar|371|hardrace-25-4mm-front-sway-bar-92-95-civic-del-sol|Flatter cornering
swaybar|MAP|Progress 22 mm rear bar|427.50|progress-tech-22mm-adjustable-rear-sway-bar-w-bar-brace-and-adj-end-links-92-95-honda-civic-62-1040|Helps the car turn. Includes the brace
swaybar|SF|BLOX 21 mm rear bar|154.80|21mm-rear-sway-bar-kit-92-00-civic-94-01-integra|Cheaper way to get there
balljoint|MAP|Skunk2 ball joint|61.80|skunk2-replacement-ball-joint-pro-series-1992-2000-honda-civic-1994-2001-acura-integra-916-05-5670|Heavy-duty replacement
tierodend|BLOX|Roll center adjusters|123.20|roll-center-adjusters-92-00-civic-94-01-integra|Corrects steering on lowered cars
fork|RT|Restored strut forks|159.99|civic-del-sol-integra-restored-strut-fork-set|Clean, rust-free originals
forkpinch|RT|Fork upper bolt|8|strut-fork-upper-bolt|Often rusted
forkbolt|RT|Fork lower hardware|16|front-control-arm-lower-strut-fork-hardware-set|Often rusted
brakepad|MAP|EBC Yellowstuff pads|107.21|ebc-yellow-stuff-front-brake-pads-1988-2000-honda-civic-dp4911r|Strong bite
brakepad|MAP|SP Performance pads|54.02|sp-performance-front-brake-pads-1988-2000-honda-civic-and-1988-1991-honda-crx-md273|Good street pad
brakepad|BLOX|HP10 pads|41.30|hp10-brake-pads|Budget pick
caliper|JHP|Wilwood 11 in front kit|890.53|wilwood-dynalite-4-piston-big-brake-front-kit-honda-acura|Big step up. Won't fit under your 13s
drum|JHP|Wilwood rear disc kit|974.49|wilwood-rear-big-brake-kit-88-00-civic-90-01-integra|Swaps drums for discs. Check wheel fit
brakehose|MAP|Goodridge lines, rear drum cars|141.99|goodridge-stainless-steel-rear-drum-brake-line-kit-1992-1995-honda-civic-20015|Firmer pedal
caliperbolt|RT|Caliper hardware|13|brake-caliper-mounting-hardware-kit|Fresh bolts
radiator|JHP|Koyo aluminum, B/D series|335.80|koyo-aluminum-radiator-92-00-civic-d-b-series|Cools the bigger engine
radiator|SF|Mishimoto X-Line|374.95|mishimoto-92-00-honda-civic-93-97-del-sol-manual-x-line-thicker-core-aluminum-radiator|Thicker core
upperhose|MAP|Mishimoto silicone hoses|107.95|mishimotolicone-radiator-hose-kit-multiple-fitments-mmhose-civ-92bk|Last longer. Confirm they fit a B swap
thermostat|MAP|Hybrid Racing cooler thermostat|85.49|hybrid-racing-low-temp-thermostat-1990-2001-acura-integra-1992-2000-honda-civic-and-2016-2021-honda-civic-hyb-ltt-01-01|For track use
radfan|BLOX|Slim electric fan|32.90|blox-racing-electric-slim-fan-red-10-12|More room around a B-series
muffler|MAP|Greddy SP, 92-95 hatch|712.50|greddy-supreme-sp-exhaust-1992-1995-honda-civic-hatchback-10158205|Made for the hatchback
muffler|MAP|Skunk2 MegaPower RR, 92-95 hatch|764.70|skunk2-mega-power-rr-exhaust-1992-1995-honda-civic-hatchback-413-05-6010|Bigger pipe
muffler|SF|Invidia 60 mm cat-back|749.70|invidia-92-95-civic-ef6-3dr-60mm-101mm-tip-cat-back-exhaust|Good for a B-series
airbox|BLOX|Cone filter, 5 in|25.20|performance-air-filter-5-height|Fits most short rams. Match the pipe size
fuelrail|MAP|Radium fuel rail|142.45|radium-engineering-fuel-rail-honda-b-series-20-0370|For big injectors
fuelpump|MAP|Walbro 255 pump|107.98|walbro-specific-upgraded-fuel-pump-honda-civic-92-00|For boost or big power
seat|JHP|PLM rail for Recaro|410|plm-seat-rail-bracket-for-recaro-ls-lx-sr2-sr3-sr4-srd|Lets Recaros slide
seatrail|JHP|PCI slider, Recaro SR3 adapter|225|pci-slider-seat-mount-with-recaro-sr3-adapter-honda|Lower and simpler
seatrail|MAP|Planted bracket, driver's side|199|planted-seat-bracket-driver-side-lh-1992-1995-honda-civic-sb041dr|Bolts to the factory holes
steering|JHP|Spoon steering boss|100|spoon-sports-steering-boss-94-01-integra-92-95-civic|For an aftermarket wheel. You lose the airbag
hood|MAP|Seibon carbon hood|1035|seibon-oem-style-carbon-fiber-hood-1992-1995-honda-civic-2dr-3dr-hd9295hdcv2d-oe|Lighter, stock shape
lip|JHP|SiR front lip, 92-95|260.90|honda-civic-sir-front-lip-92-95-civic-coupe-hatchback|The style you have
spoiler|ICB|Backyard Special EG6 roof spoiler|549.97|baspcafieg6r.html|The original, made in Japan. Fiberglass price. Carbon was $139.99 more, and a tariff fee may be added
spoiler|JHP|Seibon carbon hatch spoiler|675|seibon-sp-style-carbon-fiber-rear-spoiler-w-led-brake-light-92-95-civic-hatch|A different look from yours
mirror|JHP|Spoon blue wide mirrors|95|spoon-blue-wide-side-mirror-set-92-95-civic-eg6|Less glare, wider view
taillight|RT|Hatch taillight gaskets|38|1992-1995-civic-hatchback-only-taillight-gasket-set|Stops water in the trunk
lugnut|BLOX|Forged lug nuts|69.30|street-series-forged-lug-nuts-12x1-50mm-12x1-25mm|Pick the 12 x 1.5 mm set
batterytie|RT|Battery bracket|29.99|oem-honda-battery-tie-down-bracket|Genuine part
tankstrap|RT|Tank strap hardware|38|fuel-tank-strap-hardware-kit-92-95-honda-civic-94-01-acura-integra|Replaces rusted bolts
altbolt|RT|Alternator hardware|38|honda-b-series-alternator-hardware|Fresh bolts and adjuster
mountnut|ICB|Front strut bar|-|vitefrstbarc.html|Stiffens the front end. Bolts to these studs`.trim().split('\n').forEach(r => { const [id, s, t, pr, h, why] = r.split('|'); (SHOPS[id] ||= []).push({ s, t, pr: pr === '-' ? null : +pr, h, why }); });
