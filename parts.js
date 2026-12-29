// Plain-language card for every part, true for cars in general. Car-specific numbers live in cars.js.
// id | name | system | what it does | signs it's failing | difficulty 1-5 | time | tools | RockAuto section,part,id | usual material
const RAW = `
covernut|Valve cover bolt|engine|Holds the valve cover down on its gasket.|Oil seeping around the cover edge. Stripped threads from overtightening.|1|5 min|Small socket, inch-pound torque wrench||Plated steel
coverwasher|Valve cover seal washer|engine|Seals oil around each cover bolt.|Oil pooling around a cover bolt.|1|10 min|Small socket|engine,valve+cover+grommet,5492|Steel and rubber
valvecover|Valve cover|engine|Lid over the camshaft. Keeps oil in and dirt out.|Cracks, warped edges, or leaks that a new gasket doesn't fix.|2|1 hr|Socket set, gasket scraper||Aluminum or plastic
covergasket|Valve cover gasket|engine|Rubber seal between the valve cover and the head.|Burning oil smell, oil on the side of the engine, or oil in the spark plug wells.|2|1 hr|Socket set, gasket sealant|engine,valve+cover+gasket,10710|Rubber
oilcap|Oil filler cap|engine|Where you pour in engine oil.|Oil mist around the cap, or a cracked seal.|1|1 min|None|engine,oil+filler+cap,5269|Plastic
cambolt|Camshaft holder bolt|engine|Holds the camshaft and rockers down on the head.|You only touch these with the cam out. Pulled threads show up while tightening.|4|3 hr|Torque wrench, service manual||Hardened steel
rocker|Rocker arms|engine|Turn the camshaft's spin into a push on each valve.|Ticking that speeds up with the engine.|4|3 to 5 hr|Torque wrench, feeler gauges, service manual||Steel or aluminum
cam|Camshaft|engine|Opens and closes the valves at the right moment.|Ticking, misfires, or lost power on one cylinder.|4|4 to 6 hr|Timing tools, torque wrench, service manual|engine|Cast iron or steel
headbolt|Cylinder head bolt|engine|Clamps the cylinder head to the block and squeezes the head gasket.|Rarely fails alone. Often replaced with the head gasket.|5|8 to 12 hr with the head|Torque wrench, long socket, service manual|engine,cylinder+head+bolt,5308|High-strength steel
head|Cylinder head|engine|Top half of the engine. Holds the valves, ports and spark plugs.|Overheating, white smoke, or coolant mixing with oil.|5|8 to 12 hr|Full tool set, torque wrench, service manual|engine|Cast aluminum or iron
headgasket|Head gasket|engine|Seals combustion, coolant and oil between the head and block.|Overheating, sweet white smoke, milky oil, or bubbles in the coolant.|5|8 to 12 hr|Full tool set, torque wrench, straightedge|engine,cylinder+head+gasket,5412|Layered steel or composite
intvalve|Intake valve|engine|Lets air and fuel into the cylinder.|Low compression or a steady misfire.|5|10+ hr|Engine rebuild tools, machine shop|engine,intake+valve,5544|Heat-resistant steel
exvalve|Exhaust valve|engine|Lets burned gas out.|Popping in the exhaust, low compression, steady misfire.|5|10+ hr|Engine rebuild tools, machine shop|engine,exhaust+valve,5328|Heat-resistant steel
valvespring|Valve spring|engine|Snaps each valve shut.|Misfire at high rpm, or ticking.|5|4 to 8 hr|Valve spring compressor|engine,valve+spring,5792|Spring steel
pushrod|Pushrod|engine|Carries motion from a cam in the block up to the rockers.|Loud ticking, or a dead cylinder if one bends.|4|3 to 5 hr|Socket set, torque wrench|engine|Steel tube
plug|Spark plug|ignition|Lights the air and fuel. One per cylinder on most engines.|Rough idle, hard starts, misfires, worse gas mileage.|1|30 min to 1 hr|Spark plug socket, extension, gap tool|ignition,spark+plug,7212|Steel and ceramic
plugwire|Spark plug wire|ignition|Carries high voltage to the spark plug.|Misfires, especially in damp weather. Cracked or stiff wires.|1|20 min|None, or plug boot pliers|ignition,spark+plug+wire,7224|Silicone over conductor
coil|Ignition coil|ignition|Makes the high voltage that fires the spark plug.|Flashing check engine light, misfire on one cylinder.|1|20 min|Small socket|ignition,ignition+coil,7060|Copper windings, plastic
distributor|Distributor|ignition|Sends spark to each cylinder in order.|No start, sudden stalling when hot, or misfires.|3|1 to 2 hr|Socket set, timing light|ignition,distributor,7108|Aluminum and plastic
distbolt|Distributor bolt|ignition|Locks the distributor in place. The slots let you set ignition timing.|Timing drifts if it's loose.|2|15 min|Socket, timing light||Plated steel
camgear|Cam gear|engine|Turns the camshaft, driven by the timing belt or chain.|Worn teeth, noise at the front of the engine.|4|3 to 5 hr|Timing tools, torque wrench|engine,timing+belt+pulley,10463|Steel
camgearbolt|Cam gear bolt|engine|Holds the cam gear to the camshaft.|You'd only touch it during cam or seal work.|4|3 hr|Torque wrench, cam holder||Hardened steel
crankgear|Crank timing gear|engine|Drives the timing belt or chain from the crankshaft.|Worn teeth. Checked at every timing job.|4|3 to 5 hr|Pulley tools, torque wrench|engine|Steel
belt|Timing belt|engine|Keeps the camshaft and crankshaft in step.|Often no warning. Go by age and miles. If it snaps, the engine dies and can be damaged.|4|3 to 5 hr|Crank pulley tool, torque wrench, service manual|engine,timing+belt,5716|Reinforced rubber
chain|Timing chain|engine|Keeps the camshaft and crankshaft in step. Runs in oil.|Rattle on cold start, or a check engine light for cam timing.|5|6 to 12 hr|Timing tools, torque wrench, service manual|engine,timing+chain,5724|Steel
tensioner|Timing belt tensioner|engine|Keeps the timing belt tight.|Squeal or rattle behind the timing cover.|4|3 to 5 hr, with the belt|Torque wrench, socket set|engine,timing+belt+tensioner,5721|Steel, sealed bearing
tensionerbolt|Tensioner bolt|engine|Locks the timing belt tensioner.|If it backs out, the belt can jump.|4|With the belt|Torque wrench||Hardened steel
waterpump|Water pump|cooling|Pushes coolant through the engine and radiator.|Coolant drip near the front of the engine, whining, or overheating.|3|2 to 5 hr|Socket set, drain pan, torque wrench|cooling+system,water+pump,2208|Aluminum
waterpumpbolt|Water pump bolt|cooling|Holds the water pump to the engine.|Coolant leak at the pump edge.|3|With the pump|Small torque wrench||Plated steel
uppercover|Timing cover|engine|Keeps dirt and oil off the timing belt.|Cracked plastic or missing bolts.|2|30 min|Small socket set||Plastic
coverbolt|Timing cover bolt|engine|Holds the timing cover on.|Missing bolts let the cover rattle.|1|5 min|Small socket||Plated steel
crankpulley|Crank pulley|engine|Drives the belts for the alternator and other accessories. Also soaks up vibration.|Wobble, squealing belts, or cracked rubber in the pulley.|3|1 to 2 hr|Pulley holder tool, breaker bar|engine,harmonic+balancer,5512|Iron and rubber
crankbolt|Crank pulley bolt|engine|Holds the pulley on the end of the crankshaft.|If it's loose, the pulley wobbles and ruins the crank.|3|30 min|Breaker bar, pulley holder, torque wrench||High-strength steel
piston|Piston|engine|Combustion pushes it down to make power.|Knocking, blue smoke, low compression.|5|20+ hr|Engine hoist, rebuild tools|engine,piston,5620|Aluminum alloy
rod|Connecting rod|engine|Links the piston to the crankshaft.|Deep knocking that follows engine speed. Stop driving.|5|20+ hr|Engine hoist, torque wrench|engine|Forged steel
block|Engine block|engine|The main body of the engine.|Cracks, coolant loss, very low compression.|5|2+ days|Engine hoist, full tool set|engine|Cast iron or aluminum
crank|Crankshaft|engine|Turns the pistons' up and down into spin.|Deep knocking, low oil pressure.|5|20+ hr|Engine hoist, rebuild tools|engine,crankshaft,5292|Cast or forged steel
mainbolt|Main cap bolt|engine|Holds the crankshaft in the block.|Only touched in a rebuild.|5|With a rebuild|Torque wrench, service manual||High-strength steel
pangasket|Oil pan gasket|engine|Seals the oil pan.|Oil drips under the engine.|3|2 to 3 hr|Socket set, jack stands, scraper|engine,oil+pan+gasket,5436|Rubber
oilpan|Oil pan|engine|Holds the engine oil.|Dents, stripped drain threads, or drips.|3|2 to 3 hr|Socket set, jack stands, drain pan|engine,oil+pan,5562|Steel or aluminum
panbolt|Oil pan bolt|engine|Holds the oil pan on.|Oil seeping along the pan edge.|2|15 min|Small socket, small torque wrench||Plated steel
drainplug|Oil drain plug|engine|Take it out to drain the oil.|Slow drip under the pan, rounded head.|1|30 min oil change|Wrench, drain pan, new washer|engine,oil+drain+plug,10231|Steel
drainwasher|Drain plug washer|engine|Crush seal for the drain plug. Use a new one every oil change.|Drip after an oil change.|1|With an oil change|None|engine,oil+drain+plug+gasket,5428|Aluminum or copper
oilfilter|Oil filter|engine|Catches dirt in the oil.|Due at every oil change.|1|30 min oil change|Filter wrench, drain pan|engine,oil+filter,5340|Steel can, paper element
intake|Intake manifold|fuel|Splits incoming air between the cylinders.|Hissing, high or hunting idle.|3|2 to 4 hr|Socket set, torque wrench|engine,intake+manifold+gasket,5424|Aluminum or plastic
intakenut|Intake manifold nut|fuel|Holds the intake manifold on.|Hissing vacuum leak if loose.|2|20 min|Socket, long extension||Plated steel
throttle|Throttle body|fuel|The gas pedal opens it to let air in.|Sticky pedal, rough or surging idle.|2|30 min to clean|Screwdriver, throttle cleaner|fuel+&+air,throttle+body+gasket,6474|Aluminum
tbbolt|Throttle body nut|fuel|Holds the throttle body on.|Vacuum leak if loose.|1|10 min|Socket||Plated steel
carb|Carburetor|fuel|Mixes air and fuel on older engines without fuel injection.|Hard starts, black smoke, flooding, stumbles.|3|1 to 3 hr|Screwdrivers, rebuild kit|fuel+&+air|Zinc or aluminum
injector|Fuel injector|fuel|Sprays fuel for each cylinder.|Rough idle, misfire, fuel smell.|3|1 to 3 hr|Socket set, new O-rings|fuel+&+air,fuel+injector,6224|Steel and plastic
fuelrail|Fuel rail|fuel|Feeds fuel to the injectors. It's under pressure.|Fuel smell or wet spots. Fix leaks right away.|3|1 to 2 hr|Line wrench, socket set|fuel+&+air|Aluminum or steel
fuelfilter|Fuel filter|fuel|Cleans the fuel on its way to the engine.|Weak power uphill, long cranking.|2|30 min|Line wrenches, safety glasses|fuel+&+air,fuel+filter,6200|Steel or plastic
fuelpump|Fuel pump|fuel|Sends fuel from the tank to the engine.|No start, stalling when hot, loud whine from the back.|3|1 to 3 hr|Socket set, fire extinguisher|fuel+&+air,fuel+pump,6256|Steel and plastic
tank|Fuel tank|fuel|Holds the fuel.|Fuel smell, rust, wet spots underneath.|4|3 to 4 hr|Jack stands, floor jack, line wrenches|fuel+&+air,fuel+tank,6268|Steel or plastic
intakearm|Intake tube|fuel|Carries air from the filter to the engine.|Cracks cause a rough idle or a lean code.|1|15 min|Screwdriver|fuel+&+air,air+cleaner+intake+hose,6344|Plastic and rubber
airbox|Air filter and box|fuel|Keeps dirt out of the engine.|Dirty gray filter, lazy acceleration.|1|5 min|Screwdriver or none|fuel+&+air,air+filter,6192|Plastic, paper filter
turbo|Turbocharger|fuel|Uses exhaust gas to push extra air into the engine.|Whine, blue smoke, loss of power.|4|4 to 8 hr|Socket set, penetrating oil|exhaust+&+emission|Cast iron and aluminum
intercooler|Intercooler|fuel|Cools the air from the turbo before it enters the engine.|Hissing under boost, less power, oily hoses.|3|2 to 3 hr|Socket set, trim tools|fuel+&+air|Aluminum
exmanifold|Exhaust manifold|exhaust|Collects hot gas from the engine.|Ticking when cold, exhaust smell under the hood.|3|2 to 4 hr|Socket set, penetrating oil|exhaust+&+emission,exhaust+manifold,5860|Cast iron or steel
exnut|Exhaust manifold nut|exhaust|Holds the exhaust manifold on.|Ticking when cold. They rust and snap.|3|30 min or more if rusted|Penetrating oil, six-point socket||Steel
o2|Oxygen sensor|exhaust|Tells the engine computer how rich or lean it's running.|Check engine light, worse gas mileage.|2|30 min|O2 sensor socket|exhaust+&+emission,oxygen+(o2)+sensor,5132|Steel and ceramic
downpipe|Front exhaust pipe|exhaust|Carries exhaust from the manifold under the car.|Loud exhaust, fumes. Fix leaks near the cabin fast.|3|1 to 2 hr|Jack stands, penetrating oil|exhaust+&+emission,pipe+/+resonator,10038|Steel
cat|Catalytic converter|exhaust|Cleans up exhaust gas. Required by law on road cars.|Rotten egg smell, rattling, weak power.|3|1 to 2 hr|Jack stands, socket set|exhaust+&+emission,catalytic+converter,5808|Steel shell, coated ceramic
muffler|Muffler and rear pipe|exhaust|Quiets the exhaust.|Loud rumble, rust holes, rattles.|2|1 hr|Jack stands, penetrating oil|exhaust+&+emission,muffler,5872|Steel
radiator|Radiator|cooling|Cools the hot coolant with outside air.|Overheating, green or pink puddles, cracked tanks.|3|1 to 2 hr|Drain pan, screwdrivers, socket set|cooling+system,radiator,2172|Aluminum and plastic
fanshroud|Radiator fan shroud|cooling|The plastic frame around the fan. It makes the fan pull through the whole radiator, and it holds the motor.|Cracked arms, a rattle, or a fan that rubs.|2|1 hr|10 mm socket|cooling+system,radiator+fan+shroud,2181|Plastic
radfan|Radiator fan|cooling|Pulls air through the radiator when you're slow or stopped.|Temperature climbs in traffic but not on the highway.|2|1 hr|Socket set|cooling+system,radiator+fan+assembly,2181|Plastic and steel
upperhose|Upper radiator hose|cooling|Takes hot coolant from the engine to the radiator.|Soft, swollen or cracked rubber, or leaks at the clamps.|1|30 min|Pliers, drain pan|cooling+system,radiator+hose,10068|Reinforced rubber
lowerhose|Lower radiator hose|cooling|Brings cooled coolant back to the engine.|Same as the upper hose: cracks, swelling, leaks.|2|45 min|Pliers, drain pan, jack stands|cooling+system,radiator+hose,10068|Reinforced rubber
heaterhose|Heater hose|cooling|Sends hot coolant to the cabin heater.|Sweet smell, damp carpet, weak heat.|2|30 min|Pliers, drain pan|heat+&+air+conditioning,heater+hose,6892|Reinforced rubber
thermostat|Thermostat|cooling|Stays shut until the engine warms up, then lets coolant flow.|Slow warm-up, or sudden overheating.|2|45 min|Socket set, drain pan|cooling+system,thermostat,2200|Brass and steel
reservoir|Coolant reservoir|cooling|Holds spare coolant and room for it to expand.|Cracks, stains, level keeps dropping.|1|15 min|Pliers|cooling+system,coolant+reservoir,10457|Plastic
battery|Battery|electrical|Starts the car and runs things with the engine off.|Slow cranking, dim lights, older than 4 or 5 years.|1|15 min|10 mm wrench|electrical,battery,2476|Lead-acid
alternator|Alternator|electrical|Charges the battery while the engine runs.|Battery light, dim lights, dead battery after driving.|3|1 to 2 hr|Socket set, belt tool|electrical,alternator+/+generator,2412|Aluminum and copper
starter|Starter motor|electrical|Spins the engine to start it.|One click and no crank, or grinding.|3|1 to 2 hr|Socket set, extensions, jack stands|electrical,starter+motor,4152|Steel and copper
fusebox|Fuse box|electrical|Protects each circuit from too much current.|One thing stops working. Check its fuse first.|1|5 min|Fuse puller|electrical,fuse,2676|Plastic
ecu|Engine computer|electrical|Controls fuel and spark.|No start or odd codes after everything else checks out.|2|30 min|Screwdriver|electrical,engine+control+module+(ecm+computer),2896|Circuit board
acbelt|A/C belt|cooling|Spins the A/C compressor from the outer groove of the crank pulley.|Squeal when the A/C kicks on, cracks, shiny ribs.|2|30 min|12 mm and 14 mm sockets|belt+drive,belt,8900|Rubber
acidler|A/C belt idler pulley|cooling|A small free-spinning pulley. Moving it up or down sets how tight the A/C belt is.|Chirping or a gritty feel when you spin it by hand.|2|30 min|Socket set|belt+drive|Steel
acidlernut|A/C idler pulley nut|cooling|Locks the idler pulley in place after you set the tension.|Belt goes loose again soon after you adjust it.|1|5 min|Socket set||Plated steel
acadj|A/C belt adjusting bolt|cooling|Turn it to raise or lower the idler pulley. That tightens or loosens the A/C belt.|Rusty threads that won't turn.|1|10 min|Socket set, penetrating oil||Plated steel
altadj|Alternator belt adjusting bolt|electrical|Turn it to swing the alternator out or in. That tightens or loosens its belt.|Rusty threads that won't turn.|1|10 min|Socket set, penetrating oil||Plated steel
accbelt|Alternator belt|electrical|Spins the alternator from the inner groove of the crank pulley. On this engine the A/C has its own belt.|Squeal on start, cracks, shiny ribs.|2|30 min|Belt tool or wrench|belt+drive,belt,8900|Rubber
accomp|A/C compressor|cooling|Pumps refrigerant for cold air.|Warm air, grinding with the A/C on.|4|3 to 5 hr plus recharge|A/C gauges. The refrigerant needs a licensed shop|heat+&+air+conditioning,a/c+compressor,6628|Aluminum
trans|Transmission|driveline|Sends engine power to the wheels at the right gear.|Grinding, slipping, hard shifts, leaks.|5|6 to 10 hr|Transmission jack, full tool set|TRANS|Cast aluminum
heatervalve|Heater valve|cooling|Opens and closes hot coolant flow to the heater core. The temperature slider moves its arm.|No heat, or heat that won't turn off. Drips at the firewall.|2|45 min|Pliers, 10 mm socket||Plastic and steel
heatercable|Heater valve cable|cooling|Links the temperature slider to the heater valve.|Slider moves but the heat doesn't change.|2|30 min|Pliers, small screwdriver||Steel cable
dipsticktube|Dipstick tube|engine|Guides the dipstick from the top of the engine down into the oil.|Oil seeping where it enters the block, or a loose rattle.|2|40 min|10 mm socket, pliers||Steel
bellbolt|Gearbox to engine bolt|driveline|Clamps the gearbox case to the engine.|Clunk or a gap at the joint if loose.|4|With the gearbox|17 mm socket, long extension, torque wrench||Steel
heaterbox|Heater unit|interior|Plastic box behind the center of the dash. Holds the heater core and the doors that steer the air.|Clicking or air from the wrong vents.|5|Most of a day|Dash has to come out||Plastic
mixdoor|Air mix door|interior|Swings to send air through the hot heater core, around it, or a bit of both. The temperature lever moves it.|Stuck hot or stuck cold.|4|3 hr|Screwdrivers||Plastic, foam seal
modemotor|Vent mode motor|interior|Small motor that moves the doors when you press a mode button.|Buttons light but the air doesn't move to a new spot.|3|1 hr|Screwdriver||Plastic, copper
evapbox|A/C evaporator case|interior|Holds the cold A/C core between the blower and the heater.|Water on the passenger floor means its drain is plugged.|4|2 hr plus a recharge|Shop recovery machine, screwdrivers||Plastic
evaporator|A/C evaporator|interior|Gets ice cold inside. Air blown through it comes out cool and dry.|Weak cooling, oily dust, or a musty smell.|5|3 hr plus a recharge|Shop recovery machine, wrenches||Aluminum
expvalve|A/C expansion valve|interior|A tiny opening that drops the pressure, which is what makes the refrigerant cold.|Cools then stops cooling, or frost on one line.|5|3 hr plus a recharge|Shop recovery machine, wrenches||Brass, steel
blowerbox|Blower housing|interior|Holds the fan and the door that picks outside or inside air.|Leaves rattling inside.|2|45 min|Screwdriver||Plastic
recircdoor|Recirculation door|interior|Picks outside air or cabin air.|Smells get in, or the glass keeps fogging.|3|1 hr|Screwdriver||Plastic, foam seal
recircmotor|Recirculation motor|interior|Moves the outside air door.|Button does nothing.|2|30 min|Screwdriver||Plastic, copper
blowerresistor|Blower resistor|interior|Slows the fan for speeds 1 to 3.|Fan only works on high.|1|15 min|Screwdriver||Wire coils, plastic
ventduct|Dash vent duct|interior|Carries air to the four face vents.|Weak air at one vent means a loose joint.|5|Most of a day|Dash has to come out||Plastic
defrostduct|Windshield duct|interior|Carries air to the base of the windshield.|Glass clears slowly.|5|Most of a day|Dash has to come out||Plastic
floorduct|Floor duct|interior|Carries warm air to your feet.|Rattling by your feet.|2|20 min|Screwdriver||Plastic
cabfuse|Fuse box, under the dash|electrical|Fuses for the lights, wipers, radio, gauges and engine computer. It sits above the driver's feet.|One thing stops working. Check its fuse first.|1|5 min|Fuse puller, flashlight||Plastic, copper
cabfuses|Fuses, under the dash|electrical|Each one burns out first to protect its wire. Colors show the amps: brown 7.5, red 10, blue 15, yellow 20, green 30.|A broken metal strip inside means it's blown. If a new one blows again, find the cause.|1|2 min|Fuse puller||Plastic, zinc
regbolt|Window regulator bolt|body|Holds the regulator to the inside of the door.|Window tilts or rattles.|2|With the regulator|10 mm socket||Steel
latchscrew|Door latch screw|body|Three big Phillips screws at the back edge of the door.|Latch rattles.|2|With the latch|Phillips number 3 or an impact driver||Steel
doorrod|Door handle and lock rods|body|Thin rods that link the handles and the lock knob to the latch.|Handle moves but the door won't open.|2|30 min|Small screwdriver||Steel, plastic clips
lockknob|Door lock knob|interior|Push down to lock.|Spins off or won't pop up.|1|2 min|Your fingers||Plastic
inhandle|Inside door handle|interior|Pulls a rod that opens the latch.|Broken lever, a common one on this car.|1|15 min|Phillips screwdriver||Plastic, steel
handletrim|Handle trim cup|interior|Plastic cup around the inside handle.|Cracked or loose.|1|5 min|Phillips screwdriver, trim tool||Plastic
cardscrew|Door panel screw|interior|Holds the panel at the pull and at the handle.|Panel flexes when you pull the door shut.|1|2 min|Phillips screwdriver||Steel
cardclip|Door panel clip|interior|White push clips that snap the panel to the door.|Buzzing panel. Buy a bag, since a few always break.|1|10 min|Trim tool||Nylon
crankclip|Crank C-clip|interior|A small spring that locks the crank on its splines.|Crank pops off.|1|2 min|Clip tool or a rag||Spring steel
crankwasher|Crank washer|interior|Plastic ring that keeps the crank from scraping the panel.|Scraped cloth, squeak when you wind.|1|2 min|None||Plastic
vapor|Water shield|interior|Plastic sheet that keeps rain inside the door from soaking the panel and floor.|Wet carpet after rain.|1|20 min|Butyl rope||Plastic sheet, butyl
speakerscrew|Speaker screw|interior|Holds the speaker to the door.|Buzz on bass notes.|1|2 min|Phillips screwdriver||Steel
doorwire|Door wiring|electrical|Carries the speaker wires from the body into the door.|Speaker cuts out when the door moves.|2|1 hr|Trim tool, meter||Copper, rubber
platescrew|License plate screw|body|Holds the plate on.|Rusty, or rattling plate.|1|2 min|Phillips screwdriver||Stainless steel
resonator|Resonator|exhaust|A second, smaller silencer that takes the drone out.|Drone at highway speed, rust holes.|2|1 hr|Jack stands, penetrating oil||Stainless steel
exhflange|Exhaust flange|exhaust|Flat plates that bolt two pipes together.|Hissing, black soot at the joint.|2|1 hr|14 mm socket, penetrating oil||Steel
exhbolt|Exhaust spring bolt|exhaust|Clamps the flange but lets it flex.|Seized or broken.|2|30 min|14 mm socket, penetrating oil||Steel
exhspring|Exhaust bolt spring|exhaust|Keeps the joint tight as the pipes grow with heat.|Rusty or broken.|1|15 min|14 mm socket||Spring steel
exhtip|Exhaust tip|exhaust|The part you see at the back.|Soot. Clean it with metal polish.|1|10 min|None||Stainless steel
exhhook|Exhaust hanger hook|exhaust|Steel rods on the pipe and the body that hold the rubber loops.|Broken weld, sagging pipe.|2|30 min|Pliers||Steel
bulbboot|Bulb dust boot|electrical|Rubber cap that keeps water out of the headlight.|Foggy lens.|1|2 min|Your fingers||Rubber
bulbclip|Bulb spring clip|electrical|Wire spring that holds the headlight bulb.|Bulb wobbles, beam points wrong.|1|2 min|Your fingers||Spring steel
headlightbracket|Headlight mounting frame|body|Steel frame that bolts the headlight to the front of the car.|Light shakes, or won't line up with the fender.|2|45 min|10 mm socket||Steel
headlightbolt|Headlight mounting bolt|body|Holds the headlight frame on.|Loose, shaking light.|1|10 min|10 mm socket||Steel
headlightadj|Headlight aim screw|electrical|Moves the beam. One screw does up and down, the other does left and right.|Beam too high, too low or off to one side.|1|20 min|Phillips screwdriver||Nylon, steel
detentbolt|Shift detent bolt|driveline|Plug bolt that holds a spring and ball against the shift rod. Three of them, one for each pair of gears.|Oil seeping, or a gear that pops out.|2|30 min|Socket, magnet, torque wrench||Steel
detentwasher|Detent crush washer|driveline|Soft ring that seals the bolt. Use a new one each time.|Gear oil drip.|1|With the bolt|None||Aluminum
detentspring|Shift detent spring|driveline|Pushes the ball into a notch, which gives each gear its click.|Mushy shifts, pops out of gear.|2|30 min|Magnet||Spring steel
detentball|Shift detent ball|driveline|Steel ball that drops into the notch in the shift rod.|Worn flat, pops out of gear.|2|30 min|Magnet||Hardened steel
banjowasher|Brake hose crush washer|brakes|One goes on each side of the brake hose fitting. New ones every time.|Brake fluid seeping at the caliper.|1|With the hose|None||Copper
fuelwasher|Fuel fitting crush washer|fuel|Seals each side of a fuel hose fitting. New ones every time.|Gas smell or a wet fitting. Fix it before you drive.|2|With the hose|None||Aluminum or copper
pedalspring|Pedal return spring|brakes|Pulls the pedal back up.|Pedal stays down or feels lazy.|2|20 min|Pliers, flashlight||Spring steel
mirrorstick|Side mirror adjuster|interior|Small stick by the front corner of the window. It moves the mirror glass outside.|Mirror won't stay put, or the stick is loose.|1|20 min|Phillips screwdriver, trim tool||Plastic
strutbar|Front strut bar|suspension|Ties the two front strut towers together so the body flexes less in turns.|Rattle from loose nuts.|1|20 min|14 mm socket||Aluminum
pedalbracket|Pedal mount|interior|Steel box bolted to the firewall that holds the pedals and the shaft they swing on.|Pedals wobble side to side.|3|2 hr|12 mm socket, flashlight||Steel
pedalnut|Pedal mount nut|interior|Holds the pedal mount and the brake booster to the firewall.|Loose or missing after someone worked here.|3|1 hr|12 mm socket, long extension||Steel
pushrod|Pedal pushrod|brakes|Rod and fork that link a pedal to the part it pushes.|Pedal has slack, or a missing clip.|2|30 min|Pliers, 12 mm wrench||Steel
pedalswitch|Pedal switch|electrical|A small button the pedal rests on.|Brake lights stay on, or the engine won't crank.|1|15 min|14 mm wrench||Steel, plastic
columnbracket|Steering column mount|steering|Clamps the column under the dash.|Wheel moves up and down.|2|40 min|12 mm socket||Steel
columnnut|Column mount bolt and nut|steering|Two bolts in back and two nuts in front hold the column up.|Clunk when you pull on the wheel.|2|20 min|12 mm socket, torque wrench||Steel
columnboot|Column floor boot|steering|Rubber seal where the steering shaft goes through the floor.|Fumes, water or road noise by your feet.|2|1 hr|10 mm socket||Rubber
dashend|Dash end panel|interior|Closes the space between the dash, the pillar trim and the door.|Rattles or a gap at the corner.|1|15 min|Trim tool||Plastic
dashbolt|Dash mounting bolt|interior|Bolts at both ends and by the console that hold the whole dash.|Dash creaks.|3|With the dash|10 mm socket||Steel
heaternut|Heater unit nut|interior|Holds the heater, A/C and blower boxes to the firewall.|Boxes buzz.|3|With the dash|10 mm socket||Steel
hoodpull|Hood release lever|interior|Pulls the cable that opens the hood catch.|Lever pulls with no feel.|2|1 hr|10 mm socket, pliers||Plastic, steel cable
transfill|Gearbox fill plug|driveline|Take it out to refill the gearbox fluid. Always loosen it before the drain plug.|Drip on the side of the gearbox.|2|45 min|17 mm socket, long funnel||Steel
transwasher|Gearbox plug washers|driveline|Crush washers that seal the drain and fill plugs. Use new ones every time.|Drip after a fluid change.|1|With a fluid change|None||Aluminum
transdrain|Transmission drain plug|driveline|Take it out to change the gearbox fluid.|Drip under the transmission.|2|45 min|Wrench, drain pan, fluid pump||Steel
flywheel|Flywheel|driveline|Heavy disc that smooths the engine and gives the clutch a surface.|Shudder as you let the clutch out.|5|With the clutch|Transmission jack, torque wrench|transmission-manual,flywheel,5348|Cast iron
flybolt|Flywheel bolt|driveline|Holds the flywheel to the crankshaft.|Only touched during clutch work.|5|With the clutch|Torque wrench, flywheel lock||High-strength steel
clutch|Clutch|driveline|Connects the engine to the gearbox when you lift the pedal.|Engine revs but the car doesn't speed up, burning smell, high pedal.|5|5 to 8 hr|Transmission jack, alignment tool|transmission-manual,clutch+kit,1993|Friction disc, cast iron
converter|Torque converter|driveline|Fluid link between the engine and an automatic transmission.|Shudder at steady speed, slipping, overheating.|5|6 to 10 hr|Transmission jack|transmission-automatic|Steel
axle|CV axle|driveline|Turns the wheel while it steers and bounces.|Clicking in turns, grease flung inside the wheel.|3|1 to 2 hr|Axle nut socket, breaker bar, pry bar|drivetrain,cv+axle,2288|Steel, rubber boots
axlenut|Axle nut|driveline|Clamps the axle into the hub. Use a new one each time.|Clunk when you let off the gas.|2|15 min|Big socket, breaker bar, torque wrench|brake+&+wheel+hub,spindle+nut,1616|Steel
driveshaft|Driveshaft|driveline|Carries power to the rear axle.|Vibration at speed, clunk going into gear.|3|1 to 2 hr|Jack stands, socket set|drivetrain|Steel or aluminum
rdiff|Rear differential|driveline|Splits power between the rear wheels and lets them turn at different speeds.|Whine that changes with speed, leaks.|4|3 to 6 hr|Socket set, gear oil, jack|drivetrain|Cast iron
coilover|Coil spring|suspension|Holds the car up.|Car sags on one corner, clunks. Springs store dangerous force.|4|2 to 3 hr|Spring compressor, jack stands|suspension,coil+spring,7512|Spring steel
leaf|Leaf spring|suspension|Stacked steel strips that hold up the rear of many trucks.|Sagging rear, clunks, broken leaf.|3|2 to 4 hr|Jack stands, big sockets, penetrating oil|suspension|Spring steel
shock|Shock absorber|suspension|Stops the car from bouncing.|Extra bouncing, oil on the shock body, cupped tires.|3|2 to 3 hr|Jack stands, socket set, spring compressor|suspension,shock+/+strut,7556|Steel, oil filled
fork|Shock fork|suspension|Joins the shock to the lower arm around the axle.|Clunk over bumps.|3|1 to 2 hr|Socket set, penetrating oil|suspension|Steel
forkpinch|Shock fork pinch bolt|suspension|Clamps the fork around the shock.|Clunk if loose.|2|15 min|Socket, torque wrench||Steel
forkbolt|Shock fork lower bolt|suspension|Joins the fork to the lower arm.|Clunk over bumps, often seized with rust.|3|30 min or more|Breaker bar, penetrating oil||Hardened steel
lca|Lower control arm|suspension|Holds the bottom of the wheel in place.|Clunks, wandering, uneven tire wear.|3|1 to 2 hr|Ball joint tool, socket set|suspension,control+arm,10401|Steel or aluminum
uca|Upper control arm|suspension|Holds the top of the wheel in place.|Clunks, uneven tire wear.|3|1 to 2 hr|Ball joint tool, socket set|suspension,control+arm,10401|Steel or aluminum
balljoint|Lower ball joint|suspension|Lets the wheel steer and move up and down.|Clunk or play in the wheel. If it breaks, the wheel folds under.|4|1 to 3 hr|Ball joint press, torque wrench|suspension,ball+joint,10070|Hardened steel
knuckle|Steering knuckle|suspension|Carries the hub, brakes and wheel bearing.|Usually only replaced after a crash.|4|2 to 3 hr|Ball joint tool, axle socket|suspension|Cast iron or aluminum
hub|Wheel hub and bearing|suspension|Lets the wheel spin freely.|Humming that grows with speed and changes in turns.|4|2 to 3 hr|Bearing press or a shop, axle socket|brake+&+wheel+hub,wheel+bearing,1672|Hardened steel
tierod|Tie rod end|steering|Pushes the wheel left and right when you steer.|Loose steering, inner or outer tire wear.|3|1 hr plus alignment|Ball joint tool, wrenches|steering,tie+rod+end,7428|Steel
rack|Steering rack|steering|Turns the steering wheel's spin into side-to-side motion.|Loose or stiff steering, fluid leaks.|4|3 to 5 hr plus alignment|Line wrenches, socket set|steering,rack+and+pinion,7388|Aluminum and steel
steering|Steering wheel|steering|How you aim the car. Most since the 1990s hold an airbag.|Loose or worn wheel, airbag light.|3|30 min|Disconnect the battery first. Wheel puller||Steel, foam, plastic
swaybar|Front sway bar|suspension|Cuts body lean in corners.|Clunks from worn bushings or links.|2|1 to 2 hr|Jack stands, socket set|suspension,sway+bar+bushing,7624|Spring steel
trailing|Rear trailing arm|suspension|Holds the rear wheel in line, front to back.|Rear feels loose or wanders, clunks.|4|2 to 4 hr|Bushing press, socket set|suspension|Steel
rotor|Brake rotor|brakes|Disc the brake pads squeeze.|Shaking pedal, grooves, a deep lip at the edge.|2|1 to 2 hr per pair|C-clamp, lug wrench, jack stands|brake+&+wheel+hub,rotor,1896|Cast iron
rrotor|Rear brake rotor|brakes|Disc for the rear brakes.|Shaking, scraping, grooves.|2|1 to 2 hr per pair|C-clamp or piston tool, jack stands|brake+&+wheel+hub,rotor,1896|Cast iron
rotorscrew|Rotor screw|brakes|Holds the rotor while the wheel is off.|Strips easily. Often needs an impact driver.|2|5 min|Impact driver|brake+&+wheel+hub,rotor+retaining+screw,1000802|Steel
brakepad|Brake pads|brakes|Friction blocks that squeeze the rotor.|Squealing, grinding, longer stops. Replace at about 1/8 inch.|2|1 hr per pair|C-clamp, lug wrench, jack stands|brake+&+wheel+hub,brake+pad,1684|Friction compound on steel
caliper|Brake caliper|brakes|Squeezes the pads when you press the pedal.|Pulls to one side, one hot wheel, fluid leak.|3|1 to 2 hr|Line wrench, brake bleeding kit|brake+&+wheel+hub,caliper,1704|Cast iron or aluminum
rcaliper|Rear brake caliper|brakes|Squeezes the rear pads. Often works the parking brake too.|Dragging brake, weak parking brake.|3|1 to 2 hr|Piston tool, line wrench, bleeding kit|brake+&+wheel+hub,caliper,1704|Cast iron or aluminum
caliperbolt|Caliper bolt|brakes|Take these out to change the pads.|Clunk over bumps if loose.|2|5 min|Socket, torque wrench|brake+&+wheel+hub,caliper+slide+pin,10281|Hardened steel
bracketbolt|Caliper bracket bolt|brakes|Holds the caliper bracket on.|Clunk when braking if loose. Safety critical.|2|10 min|Breaker bar, torque wrench|brake+&+wheel+hub,caliper+bracket+bolt,13055|High-strength steel
brakehose|Brake hose|brakes|Flexible line that carries brake fluid to the wheel.|Cracks, bulges, soft pedal. Replace right away.|3|1 hr|Line wrench, bleeding kit|brake+&+wheel+hub,brake+hose,1792|Reinforced rubber
drum|Rear brake drum|brakes|Bowl the brake shoes push against.|Scraping, weak parking brake, shaking.|3|1 to 2 hr per pair|Hammer, drum brake tool|brake+&+wheel+hub,drum,1744|Cast iron
shoes|Brake shoes|brakes|Friction pads inside the drum.|Scraping, low pedal, weak parking brake.|3|1 to 2 hr per pair|Drum brake spring tool|brake+&+wheel+hub,brake+shoe,1688|Friction compound on steel
master|Brake master cylinder|brakes|Turns your foot's push into brake pressure.|Pedal sinks to the floor, low fluid.|3|1 to 2 hr|Line wrench, bleeding kit|brake+&+wheel+hub,master+cylinder,1836|Aluminum
wheel|Wheel|wheels|Holds the tire.|Vibration, bends, slow leaks.|1|20 min|Lug wrench, jack|wheel|Steel or aluminum
tire|Tire|wheels|The only part that touches the road.|Tread under 2/32 inch, cracks, bulges, or over 6 years old.|2|Shop job|A tire shop mounts and balances||Rubber, steel belts
wheelspacer|Wheel spacer, 1 inch|wheels|Moves the wheel out 1 inch so it sits flush with the fender.|Shaking at speed, or nuts that keep coming loose.|1|30 min|Lug wrench, torque wrench|wheel|Billet aluminum|car
spacernut|Spacer nut|wheels|Holds the spacer to the hub.|Clicking or shaking when loose.|1|5 min|Lug wrench, torque wrench|wheel|Plated steel|car
spacerstud|Spacer stud|wheels|Your wheel bolts onto these.|Stretched or crossed threads.|2|20 min|Hammer or press|wheel|Steel|car
gatecable|Tailgate support cable|body|Holds the lower gate level when it's open.|Frayed strands, or a gate that hangs low.|1|10 min|10 mm socket|body|Braided steel|car
platelightscrew|Plate light screw|body|Holds the plate light lens.|Rust. It snaps if you force it.|1|2 min|Phillips screwdriver|body|Steel|car
lugnut|Lug nut|wheels|Holds the wheel on.|Vibration or clicking if loose. Stop and check.|1|5 min|Lug wrench, torque wrench|wheel,lug+nut,7676|Plated steel
hood|Hood|body|Covers the engine.|Dents, rust, won't latch.|2|30 min, two people|Socket set|body+&+lamp+assembly,hood,1396|Steel or aluminum
fender|Front fender|body|Body panel over the front wheel.|Dents, rust.|2|1 to 2 hr plus paint|Socket set, trim tools|body+&+lamp+assembly,fender,1380|Steel or aluminum
door|Door|body|Gets you in. Holds the window and lock.|Sagging, wind noise, window won't move.|3|1 to 2 hr|Socket set, trim tools, helper|body+&+lamp+assembly|Steel or aluminum
quarter|Rear quarter panel|body|Rear side of the car, over the rear wheel.|Rust at the wheel arch.|5|Body shop job|Welding and paint|body+&+lamp+assembly,quarter+panel,1416|Steel or aluminum
roof|Roof|body|Top of the car. Part of the safety structure.|Rust, leaks, dents.|5|Body shop job|Welding and paint||Steel or aluminum
bed|Truck bed|body|Carries cargo.|Rust, dents, loose bed bolts.|4|3 to 5 hr, helpers|Big sockets, helpers|body+&+lamp+assembly|Steel or aluminum
frame|Frame|body|The backbone that everything bolts to on trucks and older cars.|Rust holes or bends. Safety critical.|5|Shop job|Frame shop||Steel
fbumper|Front bumper|body|Takes small hits. Most have a plastic cover over a beam.|Cracks, sagging.|2|1 to 2 hr|Trim tools, socket set|body+&+lamp+assembly|Plastic over steel or aluminum
rbumper|Rear bumper|body|Takes small hits from behind.|Cracks, sagging.|2|1 hr|Trim tools, socket set|body+&+lamp+assembly|Plastic over steel or aluminum
trunk|Trunk lid|body|Covers the trunk.|Won't stay up or latch, water inside.|2|1 hr|Socket set|body+&+lamp+assembly,trunk+/+deck+lid,1428|Steel or aluminum
tailgate|Tailgate or hatch|body|Opens the back of the car.|Won't stay up. Weak lift supports.|3|1 to 2 hr, helper|Socket set|body+&+lamp+assembly,tailgate,1427|Steel or aluminum
rainguard|Rain guard|body|Lets you crack the front windows in the rain without getting wet.|Tape lifting, rattling on the highway.|1|20 min|Rubbing alcohol, clean cloth||Tinted acrylic
sticker|Bitcoin mirror sticker|body|White reflective vinyl on the driver's mirror. Lights up in headlights.|Edges lifting or fading.|1|5 min|Plastic scraper, rubbing alcohol||Reflective vinyl
wbcam|Wolfbox rear camera|electrical|Shows the road behind you on the mirror screen. It sits above the license plate.|Foggy lens, no picture, picture cutting out.|2|1 to 2 hr|Drill or tape, trim tools||Plastic, glass, electronics
wbmirror|Wolfbox digital mirror|electrical|A screen that straps over your stock mirror. It shows the rear camera and records the drive.|Blank screen, loose straps, camera not found.|1|30 min|Trim tools||Plastic, glass, electronics
wbwire|Rear camera cable|electrical|Runs from the rear camera, along the roof, to the mirror.|No rear picture. Check for a pinch at the hatch hinge.|2|1 hr|Trim tools||Copper wire
lip|Front lip|body|Black blade under the bumper. Style, and a little less air under the nose.|Scrapes, cracks, loose screws.|1|1 hr|Drill, screwdriver, jack stands||Polyurethane or plastic
spoiler|Rear spoiler|body|Stands up off the hatch for looks and a little rear grip at speed.|Loose mounts, water leaks, faded finish.|2|1 to 2 hr|Drill, tape, sealant||Fiberglass or carbon
sideskirt|Side skirt|body|Black trim along the bottom of the body between the wheels.|Loose clips let it flap or rattle.|1|30 min|Trim tool, Phillips screwdriver|body+&+lamp+assembly|Plastic|car
skirtclip|Side skirt clip|body|Holds the side skirt on.|Broken legs. Buy a few spares.|1|2 min|Trim tool|body|Plastic|car
linerclip|Liner push pin|body|Holds the wheel well liner on.|They snap with age. Buy a bag.|1|1 min|Flat screwdriver, trim tool|body|Nylon|car
lipscrew|Front lip bolt|body|Black bolt with a wide built-in washer. A step on it stops you from crushing the plastic lip.|Rust, or a lip that sags in the middle.|1|1 min|10 mm socket on most kits|body|Black steel|car
lipnut|Front lip clip nut|body|A folded clip with a nut on top. It slides over the bumper's bottom edge so the lip bolt has metal to grip.|Stripped threads.|1|1 min|Your hands|body|Zinc plated steel|car
gps|GPS module|electrical|Gives the mirror camera your speed and location.|No speed on the screen. Check the plug behind the mirror first.|1|5 min|Trim tool|electrical|Plastic|car
visorclip|Sun visor clip|interior|Holds the loose end of the visor.|Cracked. The visor droops.|1|5 min|Phillips screwdriver|interior|Plastic|car
keylock|Key lock|body|Takes the key. One in each front door, one in the tailgate, one on the steering column.|Key sticks or won't turn. Use dry graphite, not oil.|2|30 min|Phillips screwdriver, trim tool|body|Zinc, brass pins|car
carkey|Car key|body|One key fits every lock.|Worn edges that slip. Have a new one cut by code, not copied.|1|5 min|A locksmith or dealer|body|Nickel silver|car
weld|Weld|body|Where two pieces of steel were melted into one.|Cracks or rust along the bead.|4|Shop job|Welder|body|Steel|car
mudguard|Mud guard|body|Keeps rocks and road spray off the paint.|Torn or missing after a scrape. More likely on a lowered car.|1|30 min|Screwdriver|body+&+lamp+assembly|Rubber or plastic
mirror|Side mirror|body|Shows what's beside and behind you.|Loose glass, cracks, vibration.|1|20 min|Screwdriver, trim tool|body+&+lamp+assembly,outside+mirror+&+glass+assembly,1304|Plastic, glass
handle|Door handle|body|Opens the door from outside.|Floppy, or pulls without opening.|2|1 hr|Screwdriver, 10 mm socket|body+&+lamp+assembly,outside+door+handle,1024|Painted plastic or metal
headlight|Headlight|body|Lights the road.|Yellow haze, dim, out.|1|15 to 45 min|Screwdriver, trim tools|body+&+lamp+assembly|Plastic lens
taillight|Tail light|body|Brake, turn and reverse lights.|Out, cracked, water inside.|1|15 min|Screwdriver|body+&+lamp+assembly,tail+lamp+assembly,807|Plastic
glass|Window glass|body|Keeps weather out. The windshield adds strength.|Cracks, chips, leaks.|4|Glass shop job|A glass shop||Safety glass
seat|Front seat|interior|Holds you in place.|Rocking, torn foam, stuck slider.|2|30 min|Socket set. Mind the airbag plugs|interior|Steel frame, foam
rseat|Rear seat|interior|Seats for passengers in back.|Torn cover, stuck latch.|1|20 min|Socket set|interior|Foam and cloth
dash|Dashboard|interior|Holds the gauges, vents and radio.|Cracks, rattles.|4|4 to 8 hr|Trim tools, screwdrivers|interior|Plastic and foam
floor|Floor|interior|Bottom of the body.|Damp carpet, rust holes.|5|Body shop job|Welding||Steel
sidemount|Side engine mount|engine|Rubber cushion that holds the engine to the body.|Clunk on takeoff, shaking at idle.|3|1 hr|Floor jack, wood block, socket set|engine,motor+mount,5552|Steel and rubber
sidemountnut|Side mount bolt|engine|Holds the side mount on.|Clunk if loose.|2|With the mount|Socket, torque wrench||Steel
transmount|Transmission mount|driveline|Rubber cushion that holds the transmission.|Clunk when shifting, vibration.|3|1 hr|Floor jack, wood block, socket set|engine,motor+mount,5552|Steel and rubber
transmountbolt|Transmission mount bolt|driveline|Holds the transmission mount on.|Clunk if loose.|2|With the mount|Socket, torque wrench||Steel
rearmount|Rear engine mount|engine|Takes the twisting force when you accelerate.|Clunk on and off the gas, wheel hop.|3|1 to 2 hr|Floor jack, long extensions|engine,motor+mount,5552|Steel and rubber
rearmountbolt|Rear mount bolt|engine|Holds the rear mount to the crossmember.|Clunk if loose.|3|With the mount|Long extension, torque wrench||Hardened steel
edfcmotor|EDFC damper motor|suspension|Small motor on top of each Tein damper. It turns the damping knob for you.|One corner stays soft or stiff, or the controller shows an error for that corner.|2|30 min each|Hex keys, small wrench||Aluminum, plastic
edfcwire|EDFC wiring|suspension|Carries signals from the controller to the damper motors.|A corner drops out, or the unit won't power on.|2|1 to 2 hr|Trim tools, wire strippers||Copper wire
edfc|EDFC controller|suspension|Sets how stiff the Tein dampers are, right from your seat.|Blank screen, error codes, or a motor that doesn't move.|2|1 hr|Trim tools, wire strippers||Plastic, electronics
edfcdial|EDFC dial|suspension|Turn it to change the damping level.|Skips numbers or does nothing.|1|Part of the controller|None||Aluminum
locknut|Top mount nut|suspension|Holds the damper shaft to its top mount.|Clunk over bumps if loose.|2|15 min|Wrench and hex key|suspension,shock+/+strut+mount,7600|Steel
cluster|Gauge cluster|interior|Shows speed, fuel and engine temperature.|Dead gauges or dark spots.|2|1 hr|Screwdrivers, trim tools|interior,gauge+panel,1476|Plastic, electronics
vent|Air vent|interior|Aims air from the heater and A/C.|Broken slats, whistling.|1|10 min|Trim tool||Plastic
heater|Heater controls|interior|Set temperature, fan speed and airflow.|Fan only works on high, or no temperature change.|2|1 hr|Screwdrivers, trim tools|heat+&+air+conditioning|Plastic
jackpoint|Jack points and stand points|body|The strong spots for lifting. One bracket in the middle at each end takes the floor jack. Four doubled spots on the side seams take the stands.|Bent or crushed seams from someone jacking in the wrong place.|1|10 min|Low profile floor jack, two stands, chocks||Steel
heatshield|Exhaust heat shield|exhaust|Thin metal sheet that keeps exhaust heat off the floor and carpet.|Buzzing or rattling at one engine speed. The bolts rust and let go.|1|20 min|10 mm socket, penetrating oil|exhaust|Aluminized steel
radiobezel|Stereo trim ring|interior|Plastic frame around the stereo. It hides the gap and the release slots.|Broken clips, rattles.|1|1 min|Plastic trim tool or fingernails|interior,radio+installation+kit,10598|Plastic
radiocage|Stereo mounting cage|interior|Thin metal sleeve bent into the dash. The stereo slides in and clicks.|Stereo wobbles or slides out.|1|10 min|Flat screwdriver to bend the tabs|interior,radio+installation+kit,10598|Steel
radiowire|Stereo harness and antenna plug|electrical|Carries power, speakers, lights and the radio signal to the back of the stereo.|No sound on one side, no memory, or no radio stations.|1|15 min|None|interior,radio+wiring+harness|Copper, plastic
airbagcap|Steering wheel side covers|interior|Two small covers on the back of the wheel. They hide the airbag bolts.|Missing covers.|1|1 min|Small flat screwdriver|interior|Plastic
airbagbolt|Airbag bolt|interior|Two Torx bolts hold the airbag to the wheel. Honda's manual says to use new ones.|Loose airbag, rattling.|5|5 min|Torx T30 bit||Steel
srspanel|Steering wheel access panel|interior|Small lid under the back of the wheel. The red short connector is stored behind it.|Missing screw.|1|2 min|Phillips screwdriver|interior|Plastic
srsshort|Red short connector|interior|Plugs into the airbag while it's unplugged, so the airbag can't fire by accident.|Missing from its holder.|5|1 min|None|interior|Plastic
steeringnut|Steering wheel nut|steering|Holds the wheel on the shaft. Honda's manual says to use a new one each time.|Any play in the wheel is an emergency.|3|10 min|Socket, breaker bar||Steel
airbagwire|Airbag plug|interior|The yellow 3-pin plug between the airbag and the cable reel. Yellow means airbag wiring.|SRS light stays on.|5|2 min|None. Never put a meter on it|interior|Copper, plastic
cablereel|Airbag cable reel|interior|A flat ribbon wound in a drum. It keeps the airbag and horn connected while the wheel turns.|SRS light on, or the horn quits.|5|1.5 hr|Airbag shop recommended|interior,clock+spring|Plastic, copper
srsunit|Airbag control unit|interior|Holds the crash sensors and decides when to fire the airbags. It has backup power, which is why you wait 3 minutes.|SRS light stays on.|5|Airbag shop|None. Don't bump it|interior|Aluminum, electronics
srsharness|Airbag wiring|interior|All airbag wiring wears yellow covering. Never cut, splice or test it.|SRS light on.|5|Airbag shop|None|interior|Copper
radio|Radio|interior|Plays your music.|No sound, no power.|1|1 hr|Screwdriver, trim tools|interior,radio+installation+kit,10598|Electronics
tray|Console tray|interior|The small swing-open pocket ahead of the shifter. Your EDFC controller sits in it.|Won't stay shut, broken hinge.|1|10 min|Trim tool||Plastic
console|Center console|interior|Covers the shifter and handbrake area.|Cracks, rattles.|1|20 min|Screwdriver|interior|Plastic
shiftboot|Shift boot|interior|Keeps noise and fumes out around the shifter.|Tears, more road noise.|1|20 min|Screwdriver||Rubber or vinyl
shifter|Shifter|driveline|Picks the gear.|Sloppy feel, hard to find gears.|2|1 to 2 hr|Socket set, jack stands|transmission-manual,shift+lever+repair+kit,13212|Steel
shiftknob|Shift knob|interior|What you hold to change gears.|Worn or loose.|1|2 min|None||Metal or plastic
handbrake|Parking brake lever|brakes|Pulls the cables that hold the rear brakes.|Pulls up too far, or doesn't hold on a hill.|2|30 min to adjust|Wrench, screwdriver|brake+&+wheel+hub,parking+brake+cable,1696|Steel
clutchpedal|Clutch pedal|driveline|Works the clutch.|Squeaks, sinks, or feels loose.|2|1 hr|Socket set|interior,clutch+pedal+pad,1556|Steel
brakepedal|Brake pedal|brakes|Works the brakes.|Squeaks, spongy feel. A sinking pedal is urgent.|2|1 hr|Socket set|interior,brake+pedal+pad,1552|Steel
gaspedal|Gas pedal|fuel|Pulls the throttle cable.|Sticks or feels heavy.|1|30 min|Screwdriver|interior,accelerator+pedal+pad,1548|Steel, plastic
seatbelt|Seat belt|interior|Holds you in. The reel sits at the foot of the center pillar and locks in a hard stop.|Frayed webbing, slow to pull back, won't lock.|2|1 hr|Socket set, torque wrench||Polyester webbing, steel
mirrorin|Rear view mirror|interior|Shows what's behind you.|Falls off or shakes.|1|15 min|Mirror adhesive or screwdriver|interior,inside+rear+view+mirror,1076|Glass, plastic
visor|Sun visor|interior|Blocks the sun.|Won't stay up.|1|10 min|Screwdriver||Foam, vinyl
doorcard|Door panel|interior|Covers the inside of the door.|Loose clips, rattles, torn cloth.|1|20 min|Screwdriver, trim tool|interior,door+panel+retainer+/+clip,1000306|Plastic, cloth
winreg|Window crank|interior|Rolls the window up and down.|Spins without moving the glass.|1|5 min|Clip tool or a rag|interior,window+regulator,10217|Plastic, steel
evmotor|Electric motor|electric|Turns the wheels. No oil changes or gears to shift.|Whine, warning light, loss of power.|5|Dealer or EV shop|High voltage. Leave this to a trained tech|drivetrain|Steel, copper, magnets
inverter|Inverter|electric|Turns battery power into power the motor can use.|Warning light, no drive.|5|Dealer or EV shop|High voltage. Leave this to a trained tech|electrical|Electronics, aluminum case
evbattery|High-voltage battery|electric|Stores the energy that moves the car.|Shorter range, slow charging, warnings.|5|Dealer or EV shop|High voltage can kill. Trained techs only|electrical|Lithium-ion cells
`;
const LIB = {}; RAW.trim().split('\n').forEach(r => { const [id, n, l, w, f, d, h, k, ra, m] = r.split('|'); LIB[id] = { n, l, w, f, d: +d, h, k, ra, m }; });
const LAYERS = [['body', 'Body and glass'], ['interior', 'Interior'], ['engine', 'Engine'], ['ignition', 'Ignition'], ['fuel', 'Fuel and air'], ['exhaust', 'Exhaust'], ['cooling', 'Cooling'], ['electrical', 'Electrical'], ['electric', 'Electric drive'], ['driveline', 'Transmission and axles'], ['steering', 'Steering'], ['suspension', 'Suspension'], ['brakes', 'Brakes'], ['wheels', 'Wheels and tires']];
// upgrades that apply to nearly any car. Shopping links add the car's name.
const GENUP = {
  airbox: [['Reusable air filter', 'Wash it instead of buying new ones.', 'reusable air filter']], muffler: [['Cat-back exhaust', 'Better sound and a little more flow. Check local noise rules.', 'cat-back exhaust']], coilover: [['Lowering or lift springs', 'Changes the stance and handling.', 'performance springs']], shock: [['Better shocks', 'Sharper control. One of the most noticeable upgrades on an older car.', 'performance shocks']],
  brakepad: [['Better street pads', 'More bite and less fade than basic pads.', 'performance brake pads']], rotor: [['Coated rotors', 'Resist rust, so they look and last better.', 'coated brake rotors']], brakehose: [['Braided steel lines', 'Firmer pedal feel.', 'stainless brake lines']], tire: [['Better tires', 'The biggest gain in grip and braking you can buy.', 'performance tires']], wheel: [['Lighter wheels', 'Quicker feel. Match the bolt pattern and offset.', 'lightweight wheels']],
  clutch: [['Stage 1 clutch', 'Holds more power with an easy pedal.', 'stage 1 clutch kit']], radiator: [['All-aluminum radiator', 'No plastic tanks to crack.', 'aluminum radiator']], headlight: [['New headlight housings', 'Clear lenses bring back lost light.', 'headlight assembly']], swaybar: [['Thicker sway bar', 'Flatter cornering.', 'sway bar upgrade']], seat: [['Sport seats', 'More support. Use brackets made for your car.', 'sport seat brackets']]
};
