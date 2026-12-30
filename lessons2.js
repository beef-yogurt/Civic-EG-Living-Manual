// More lessons: mirrors, lights, heater, door panel, radio, subwoofer, EDFC, fuses
const L2 = (() => { const ML = { t: [-76.4, 88.4, -81.75], d: 92, a: 148, e: 10.4 }, MRt = { t: [-107.4, 110.2, .3], d: 74, a: -137, e: -5 }, TOP = { t: [-620, 0, 0], d: 3400, a: 178, e: 66 }, FULL = 'hood fender door quarter roof fbumper rbumper tailgate glass windshield wheel tire';
  const mirrors = { t: 'Set your mirrors and lose the blind spots', m: 'Two minutes in the driveway', s: [
    ['Set your seat first. Everything you see in a mirror depends on where your eyes are.', 'seat mirror wbmirror', { a: 120, e: 14 }],
    ['Start with the inside mirror. Frame the whole back window without moving your head.', 'wbmirror', { all: 1, demo: 'mirC', cam: MRt }],
    ['These are the sticks that move your side mirrors. They\'re on the inside, at the front corner of each window. Push one and the glass moves with it.', 'mirrorstick mirror', { a: 150, e: 16, cam: { t: [-68, 85, -74], d: 60, a: 160, e: 14 } }],
    ['Most people set the side mirror so it shows the side of their own car. That only repeats what the inside mirror already shows. Watch the silver car pass and drop out of sight.', 'mirror door', { all: 1, demo: 'mirL', m: { good: 0 }, cam: ML }],
    ['Do this for the driver\'s side: lean your head until it touches the side glass. Turn the mirror out until you can just barely see your own car.', 'mirror door', { all: 1, demo: 'mirL', m: { good: 'swing' }, cam: ML }],
    ['Sit back up. Your own car is gone from the mirror, and now it shows the lane beside you. The passing car moves from the inside mirror, to the side mirror, to your own window, with no gap.', 'mirror door', { all: 1, demo: 'mirL', m: { good: 1 }, cam: ML }],
    ['For the passenger side, lean to the middle of the car and do the same thing. That glass is curved, so things in it are closer than they look.', 'mirror door', { all: 1, demo: 'mirL', m: { good: 1, side: 'R', show: ['R'] }, cam: { t: [-76.4, 88.4, 81.75], d: 142, a: 239, e: 6 } }],
    ['From above, with the usual setting: blue is what the side mirrors show, yellow is the inside mirror. The blue sits on top of the yellow, so the lanes next to you are blind.', FULL, { all: 1, demo: 'mirTop', m: { good: 0 }, cam: TOP }],
    ['Same view, set the right way. The blue now covers the lanes beside you.', FULL, { all: 1, demo: 'mirTop', m: { good: 1 }, cam: TOP }],
    ['A motorcycle is thin and easy to miss, even with good mirrors. So always look over your shoulder before you change lanes.', 'mirror door', { all: 1, demo: 'mirL', m: { good: 1, moto: 1 }, cam: ML }],
    ['At night, flip or dim the inside mirror if lights glare in it. On your camera mirror, turn the screen brightness down.', 'wbmirror', { a: 150, e: 0 }]] };
  const aim = { t: 'Aim your headlights', m: 'After dark, 30 minutes. Phillips screwdriver, tape measure, blue tape', s: [
    ['Pick flat ground facing a flat wall. Have about half a tank of gas, set the tire pressures, and take heavy stuff out. Your Teins sit the car lower, so the beams need checking after any height change.', FULL, { all: 1, cam: { t: [-60, 50, 0], d: 520, a: 35, e: 14 } }],
    ['Pull up close to the wall, a foot or two away. Turn on the low beams. Put one long strip of tape across at the height of the bulbs, and one up-and-down strip in front of each bulb.', FULL, { all: 1, act: ['lights'], demo: 'aim1', cam: { t: [70, 66, 0], d: 460, a: -148, e: 14 } }],
    ['Back straight up until the headlights are 25 feet from the wall. Measure it. Keep the wheel straight.', FULL, { all: 1, act: ['lights'], demo: 'aim2', cam: { t: [330, 70, 0], d: 2300, a: 74, e: 16 } }],
    ['Look where the bright part ends at the top. It should sit about 2 inches below the blue line, and not above it. The beam is allowed to kick up a little toward the right, away from oncoming drivers.', FULL, { all: 1, act: ['lights'], demo: 'aim3', cam: { t: [800, 96, 0], d: 640, a: -176, e: 7 } }],
    ['Each headlight has two white screws on its back. The top inner one moves the beam up and down. The outer one moves it left and right.', 'headlightadj headlight bulb bulbboot headlightbracket', { demo: 'aim4', cam: { t: [48, 53, -47], d: 62, a: 205, e: 22 } }],
    ['Turn the screw a quarter turn, then look at the wall. Cover the other light with cardboard so you only see one. Go slowly, a little moves the beam a lot.', FULL, { all: 1, act: ['lights'], demo: 'aim3', cam: { t: [800, 96, 0], d: 640, a: -176, e: 7 } }],
    ['Bounce the front of the car once and check again. If a screw won\'t move the light at all, its plastic nut is stripped. New ones are cheap.', 'headlightadj headlight', { a: 205, e: 20 }]] };
  const hb = { t: 'Change a headlight bulb', m: '15 minutes, no tools', s: [
    ['Lights off, key out. Let the bulb cool for ten minutes, it gets hot enough to burn you.', 'headlight bulb hood', { a: 30, e: 14, act: ['hood'] }],
    ['Reach behind the headlight. The battery side is tight, so take your time.', 'headlight bulbboot bulb connector', { cam: { t: [47, 53, 47], d: 70, a: 150, e: 24 } }],
    ['Squeeze the plug and wiggle it straight off the bulb.', 'bulb bulbboot headlight', { cam: { t: [45, 53, 47], d: 50, a: 155, e: 18 } }],
    ['Peel off the rubber boot by its tabs.', 'bulbboot bulb headlight', { cam: { t: [47, 53, 47], d: 44, a: 160, e: 14 } }],
    ['Push the wire spring in and to the side. It swings open on its hinge.', 'bulbclip bulb headlight', { cam: { t: [48, 53, 47], d: 40, a: 160, e: 12 } }],
    ['Pull the old bulb straight out. The new one is a 9003, also sold as H4 or HB2. Don\'t touch the glass. Skin oil makes a hot spot and it burns out early. If you touch it, wipe it with rubbing alcohol.', 'bulb headlight', { cam: { t: [46, 53, 47], d: 40, a: 150, e: 14 } }],
    ['Its three tabs only fit one way. Drop it in, hook the spring, press the boot on all the way around, and plug it in.', 'bulb bulbclip bulbboot headlight', { cam: { t: [47, 53, 47], d: 46, a: 155, e: 16 } }],
    ['Turn on the lights and check low and high beam. Swap both sides together so they match.', 'headlight bulb', { all: 1, act: ['lights'], cam: { t: [40, 50, 0], d: 330, a: 12, e: 8 } }]] };
  const bulbs = { t: 'Change every other light bulb', m: 'A few minutes each. Phillips screwdriver', s: [
    ['Front turn signal and parking light: 3496. Reach in from the wheel well or take out the one screw, twist the socket a quarter turn, and pull the bulb straight out.', 'headlight fender sidemarker', { cam: { t: [44, 52, -72], d: 90, a: -40, e: 12 } }],
    ['Brake and tail light: 2057, with two brightness levels. Open the back, pull off the trim cover, and twist the socket out. Push the bulb in and turn to release it.', 'taillight gatelining tailgate quarter', { cam: { t: [-300, 68, 0], d: 240, a: 200, e: 14 } }],
    ['Rear turn signal and back-up light: 1156. It has one contact on the bottom. The brake bulb has two, so they don\'t swap.', 'taillight', { cam: { t: [-300, 66, 50], d: 130, a: 165, e: 8 }, act: ['blink'] }],
    ['License plate light: 194 or 168, a small wedge bulb. Take out the two screws, pull the lens down, and pull the bulb straight out.', 'platelight tailgate', { cam: { t: [-317, 78, 0], d: 70, a: 182, e: -8 } }],
    ['Dome light: pry the lens down with a flat screwdriver at one end. Turn the light off first so you don\'t short it on the metal roof.', 'domelight headliner', { a: 150, e: -30 }],
    ['Gauge and heater panel lights: small twist-lock bulbs behind the panel. The cluster has to come out for these, so change them all at once.', 'cluster heater', { a: 172, e: 8, act: ['lights'] }],
    ['If you buy LED bulbs for the turn signals, they\'ll blink too fast unless you also change the flasher. Buy red LEDs for behind red plastic and amber for behind amber.', 'taillight headlight', { a: 30, e: 14 }],
    ['Still dark with a new bulb? Check the fuse, then the socket. Green crust means water got in. Clean it and add a dab of dielectric grease.', 'cabfuses cabfuse', { cam: { t: [-70, 53, -53], d: 52, a: 188, e: -26 } }]] };
  const HC = { t: [-60, 63, 6], d: 175, a: 205, e: 18 }, HF = 'heaterbox evapbox blowerbox ventduct defrostduct floorduct', HP = 'heater heaterbox mixdoor heatercore evapbox evaporator blower blowerbox recircdoor modemotor ventduct defrostduct floorduct vent heaterhose heatervalve heatercable blowerresistor recircmotor expvalve', hv = (o, cam) => ({ demo: 'hvac', f: HF, hv: { mode: 0, recirc: 0, ac: 0, temp: 0, fan: 2, ...o }, cam: cam || HC });
  const heat = { t: 'How the heater and A/C work', m: 'Follow the air through the dash', s: [
    ['The fan sits behind the glovebox. It pulls outside air in at the base of the windshield and pushes it toward the middle of the dash. Colors show the air: blue is cool, orange is hot.', HP, hv({})],
    ['First the air goes through the A/C core. It only gets cold with the A/C on. Then it goes through or around the heater core, then out the vents.', HP, hv({ ac: 1, fan: 3 })],
    ['Now watch the temperature lever. It pulls a cable to this valve under the hood. The valve opens and hot coolant from the engine flows through the heater core.', HP, hv({ temp: .8, mode: 2, fan: 3 }, { t: [-46, 58, 8], d: 110, a: 60, e: 26 })],
    ['The same lever swings a door inside the box. Cool: air goes around the hot core. Warm: air goes through it. In between, you get a mix.', HP, hv({ temp: .5, mode: 1, fan: 3 }, { t: [-58, 60, 10], d: 90, a: 160, e: 8 })],
    ['The five buttons pick where the air comes out. This one sends it all to the windshield.', HP, hv({ temp: .9, mode: 4, ac: 1, fan: 4 })],
    ['Recirculate closes the outside door and uses cabin air again. It cools faster, but the glass fogs if you leave it on in the rain or cold.', HP, hv({ recirc: 1, ac: 1, fan: 4 }, { t: [-58, 62, 34], d: 110, a: 196, e: 16 })],
    ['No heat? Check the coolant level first. Then see if the valve moves with the lever. One hot heater hose and one cold one means a plugged core.', 'heaterhose heatervalve heatercable heatercore radcap', { a: 40, e: 26 }],
    ['Fan only works on high? That\'s the resistor, a cheap part under the glovebox. No fan at all? Check fuse 13 and the heater motor fuse under the hood.', 'blowerresistor blower blowerbox glovebox cabfuse', { a: 196, e: -10 }],
    ['Your turn. Move the controls and watch what each one does.', HP, { ...hv({ temp: .4, mode: 1, fan: 3 }), play: 1 }]] };
  const DC = { t: [-104, 52, -118], d: 178, a: -178, e: 12 }, DP = 'door doorcard winreg handletrim cardscrew cardclip';
  const door = { t: 'Take off a door panel', m: '20 minutes. Phillips screwdriver, trim tool, a rag', s: [
    ['Roll the window all the way up and open the door wide.', DP + ' glass mirror', { act: ['door-1'], all: 1, cam: DC }],
    ['The crank is held by a small C-shaped spring clip behind it. Slide a rag between the crank and the panel. Pull both ends back and forth like you\'re shining a shoe. The rag hooks the clip and it pops out. Cover it with your hand so it doesn\'t fly.', 'winreg crankclip crankwasher doorcard', { f: 'doorcard', cam: { t: [-108, 53, -70], d: 50, a: 112, e: 24 }, x: 14 }],
    ['Pull the crank off its splines, and the plastic washer behind it.', 'winreg crankclip crankwasher regulator doorcard', { f: 'doorcard', cam: { t: [-108, 53, -74], d: 60, a: 118, e: 20 }, x: 20 }],
    ['Take out the one screw in the handle cup. Slide the plastic cup back, then tilt it out around the lever.', 'handletrim cardscrew inhandle doorcard', { f: 'doorcard', cam: { t: [-101, 64, -72], d: 48, a: 112, e: 14 }, x: 14 }],
    ['Two more screws sit up inside the pull. Take them out.', 'cardscrew doorcard', { cam: { t: [-122, 56, -72], d: 80, a: 105, e: 6 } }],
    ['Slide a trim tool in at a bottom corner, right next to a white clip. Twist and it pops. Go around the edge, one clip at a time.', 'doorcard cardclip', { cam: { t: [-112, 46, -72], d: 150, a: 100, e: 10 } }],
    ['Lift the panel straight up off the window ledge, then pull it away.', DP, { act: ['door-1', 'card-1'], all: 1, cam: { ...DC, d: 230 } }],
    ['Peel the plastic sheet off slowly. It keeps rain off your panel and carpet, so save it and its sticky black rope.', 'vapor door', { act: ['door-1', 'card-1', 'vap-1'], all: 1, cam: DC }],
    ['Now you can reach it all: speaker at the front, window lift in the middle, latch at the back, and the rods that link the handles.', 'regulator doorlatch doorrod inhandle speaker lockknob latchscrew regbolt', { cam: { t: [-126, 55, -76], d: 160, a: 78, e: 8 } }],
    ['Watch the window lift. The crank turns a small gear, the big toothed plate swings, and two crossed arms push the glass up evenly.', 'regulator regbolt winreg', { act: ['win-1'], cam: { t: [-118, 52, -78], d: 110, a: 80, e: 8 } }],
    ['Going back together: sheet first and pressed down tight, then panel over the window ledge, clips, screws, cup. Push the C-clip onto the crank first, then slap the crank on its splines until it clicks. Broken clips cost pennies, so buy a bag.', DP, { act: ['door-1'], all: 1, cam: DC }]] };
  const RP = 'radio radiobezel radiocage radiowire dash heater vent', RC = { t: [-82, 60, 2], d: 78, a: 172, e: 14 };
  const radio = { t: 'Replace the radio', m: '45 minutes. Phillips screwdriver, trim tool, wire connectors', s: [
    ['Take the negative cable off the battery. That keeps the wires from shorting while you work.', 'battery batcable', { a: 30, e: 34 }],
    ['Pop the plastic ring off the front of the radio with a trim tool.', 'radiobezel radio dash heater', { cam: RC }],
    ['Slide the two flat keys that came with the radio into each side until they click. Then pull it straight out. No keys? Two thin feeler gauges can work.', 'radio radiocage', { cam: { ...RC, d: 64 }, x: 30 }],
    ['Unplug the wire plug and the black antenna lead from the back.', 'radio radiowire', { cam: { t: [-70, 58, 2], d: 60, a: 28, e: 24 }, x: 16 }],
    ['Bend the metal tabs flat and slide the old cage out. The new radio comes with its own.', 'radiocage radio', { cam: { t: [-78, 60, 2], d: 60, a: 150, e: 24 }, x: 50 }],
    ['Buy a wire adapter made for a 1992 to 1995 Civic. It plugs into the car, so you don\'t cut anything. Join its wires to the new radio on your bench, color to color. Yellow stays on, red is key power, black is ground, and the striped wire of a pair is the minus side.', 'radiowire', { cam: { t: [-63, 56, 2], d: 34, a: 50, e: 20 } }],
    ['Hover over or tap a wire to see its job. Blue with a white stripe turns on an amplifier. Cap it with tape if you don\'t have one.', 'radiowire', { cam: { t: [-63, 56, 2], d: 30, a: 60, e: 20 } }],
    ['Slide the new cage in and bend a few tabs out so it grips the dash.', 'radiocage dash radiobezel', { cam: RC }],
    ['Plug in the wires and antenna, tuck them low, and push the radio in until it clicks. Hook up the battery and test every speaker before you snap the ring back on.', 'radio radiobezel dash heater vent', { cam: RC }],
    ['Radio dead? Check fuse 23 under the dash. Static only? Look at the antenna plug.', 'cabfuse cabfuses', { cam: { t: [-70, 53, -53], d: 48, a: 188, e: -26 } }]] };
  const SF = { f: 'door quarter roof seat rseat hatch glass', cam: { t: [-190, 60, 0], d: 420, a: 128, e: 40 } }, SP = 'battery radio floor cargofloor firewall rseat', sb = (n, cam) => ({ demo: 'sub', n, x: 0, f: 'floor firewall rseat cargofloor', cam: cam || { t: [-264, 72, 0], d: 170, a: 150, e: 26 } });
  const sub = { t: 'Add a subwoofer', m: 'An afternoon. Amp wiring kit, wire strippers, 10 mm socket, trim tool', s: [
    ['Start with the box. One 10 or 12 inch sub in a closed box fits your cargo area and still sounds tight. Strap it down so it can\'t fly in a crash.', SP, sb(1)],
    ['Mount the amp where air can reach it, like the back of the seat or the side of the box. Pick one whose RMS watts match the sub\'s RMS watts. Ignore the big "max" number on the box.', SP, sb(2)],
    ['Take the negative battery cable off. Run the thick red power wire from the plus post, through a rubber grommet in the firewall, and down the driver\'s side under the door sill. Its fuse goes within 18 inches of the battery. That fuse stops a fire.', SP, sb(3, { t: [-140, 50, -20], d: 400, a: 128, e: 42 })],
    ['Bolt the short ground wire to bare metal near the amp. Scrape the paint to shiny steel first. A poor ground causes most amp problems.', SP, sb(4, { t: [-246, 58, -36], d: 70, a: 150, e: 30 })],
    ['Run the sound cable from the back of the radio down the other side of the car. Keep it away from the power wire, or you\'ll hear a whine that follows the engine.', SP, sb(5, { t: [-150, 50, 10], d: 380, a: 60, e: 40 })],
    ['Run the thin turn-on wire with it. It joins the blue and white wire on the radio, so the amp only runs when the radio does.', SP, sb(6, { t: [-150, 50, 10], d: 380, a: 60, e: 40 })],
    ['Last, the speaker wires from the amp to the box, plus to plus.', SP, sb(7)],
    ['Turn the amp\'s gain all the way down and set its low-pass filter near 80 Hz. Hook up the battery. Play music at about three quarters volume and bring the gain up until the bass sounds full, then stop. If it sounds rough, back it down.', SP, sb(7)],
    ['Lights dim with the bass? Your alternator has its limits. A modest amp, about 300 to 500 watts RMS, is a good match for this car.', 'alternator battery accbelt', { a: 200, e: 26 }]] };
  const EC = { t: [-128, 90, 0], d: 620, a: 90, e: 6 };
  const edfc = { t: 'Tune the ride with the EDFC', m: 'A 15 minute drive on a road you know', s: [
    ['This box controls a small motor on top of each damper. The motors turn the same knob you\'d turn by hand, so you can change the ride from your seat.', 'edfc edfcdial edfcwire edfcmotor shock tray', { a: 150, e: 26 }],
    ['Key on, then turn the box on. It runs each motor to its end stop to find zero. You\'ll hear them buzz. That\'s normal.', 'edfcmotor tophat', { a: 40, e: 30 }],
    ['Front and rear are separate. Use plus and minus for each end. Most Tein dampers have 16 steps.', 'edfc edfcdial tray', { cam: { t: [-76, 48, 6], d: 44, a: 172, e: 34 } }],
    ['Too soft: hit one bump and the body keeps rocking. It feels floaty.', FULL, { all: 1, demo: 'edf', lv: 1, cam: EC }],
    ['Too stiff: it stops at once, but the tires skip over rough road and you feel every crack.', FULL, { all: 1, demo: 'edf', lv: 16, cam: EC }],
    ['Just right: one move down, back up, and it settles. Start in the middle and change two steps at a time.', FULL, { all: 1, demo: 'edf', lv: 8, cam: EC }],
    ['Front pushes wide in turns? Go softer in front or firmer in back, one step. Back end feels loose? Do the opposite.', 'shock spring edfcmotor', { a: 60, e: 14 }],
    ['Like it? Hold one of the three memory buttons to save it. One for town, one for the highway, one for fun roads.', 'edfc edfcdial tray', { cam: { t: [-76, 48, 6], d: 44, a: 172, e: 34 } }],
    ['An alarm and three flashing red buttons mean a broken or unplugged wire. Check the plug at each damper top, starting with the ones that get wet.', 'edfcwire edfcmotor edfc', { a: 140, e: 30 }]] };
  const FC = { t: [-70, 53, -53], d: 50, a: 188, e: -26 };
  const fuse = { t: 'Check a fuse', m: '5 minutes. Fuse puller, flashlight', s: [
    ['Your car has two fuse boxes. This one is under the dash, above the driver\'s feet. It covers lights, wipers, radio and gauges.', 'cabfuse cabfuses clutchpedal brakepedal gaspedal', { cam: { t: [-72, 48, -46], d: 110, a: 190, e: -14 } }],
    ['The other one is under the hood, by the battery. It covers the big stuff: main power, fans, horn, brake lights.', 'fusebox fuse battery', { a: 20, e: 44, act: ['flid'] }],
    ['Key off. Find the number on the label. Hover over or tap a fuse here to see what it runs.', 'cabfuse cabfuses', { cam: FC }],
    ['Pull it straight out and hold it to the light. Look at the thin metal strip.', 'cabfuse cabfuses', { demo: 'fuses', cam: { t: [-70, 90, -52], d: 21, a: 180, e: 4 } }],
    ['Put in a new one with the same number on top. Never a bigger one. The fuse is there to burn before the wire does.', 'cabfuse cabfuses', { cam: FC }],
    ['If the new one pops right away, a wire is touching metal somewhere. Unplug things on that circuit one at a time until it stops.', 'cabfuse harness', { a: 150, e: 20 }]] };
  const FR = { t: [30, 50, 0], d: 430, a: 28, e: 9 }, BK = { t: [-300, 62, 0], d: 300, a: 205, e: 9 }, DS = { t: [-80, 80, -34], d: 74, a: 181, e: 13 }, lt = (o, cam, x = {}) => ({ all: 1, lt: { night: 1, ...o }, cam, ...x });
  const lights = { t: 'What every light does, and how to test them', m: '10 minutes. A helper, or a wall to look at', s: [
    ['Park facing a wall, close to it. After dark is best, because the wall shows you every light without a helper.', FULL, lt({}, FR)],
    ['Twist the end of the left stalk one click. These are the parking lights. They help people see you, but they don\'t light the road.', 'stalk headlight', lt({ head: 1 }, FR)],
    ['Your gauges and the heater panel light up amber at the same time. If they stay dark, check the dash light fuse first.', 'cluster heater stalk', { ...lt({ head: 1 }, DS), f: 'steering airbag wheel' }],
    ['One more click turns on the low beams. Yours are white. They point down and a little to the right, so they don\'t blind other drivers. Both should be the same brightness.', 'headlight bulb', lt({ head: 2 }, FR)],
    ['Push the stalk away from you for the high beams. Yours are yellow. They reach farther, so switch back to low when a car is coming. A small blue light shows on the dash.', 'headlight bulb', lt({ head: 2, high: 1 }, FR)],
    ['Push the stalk up. The right side blinks, front and back.', 'headlight stalk', lt({ turn: 1 }, FR)],
    ['Push it down. The left side blinks. If one side blinks fast, a bulb on that side is out.', 'headlight stalk', lt({ turn: -1 }, FR)],
    ['Walk to the back. With the lights on, both red tail lights glow softly and the two small lights shine on your plate.', 'taillight platelight', lt({ head: 2 }, BK)],
    ['Press the brake pedal. The red gets much brighter on both sides. No helper? Hold the pedal with a broom against the seat, or watch the wall behind you.', 'taillight brakepedal', lt({ head: 2, brake: 1 }, BK)],
    ['Key on, engine off, foot on the brake. Move the shifter to reverse. Two white lights come on. They light your way and tell people you\'re backing up.', 'taillight reverseswitch', lt({ rev: 1, brake: 1 }, BK)],
    ['Press the red triangle on the dash. All four corners blink together. These work with the key off, for when the car is stopped somewhere it shouldn\'t be.', 'hazard taillight headlight', lt({ haz: 1 }, BK)],
    ['Now look at the dash with the key on, engine off. The warning lights should come on for a moment, then go out after it starts. One that never lights may have a dead bulb hiding a real problem.', 'cluster', { ...lt({ head: 1 }, DS), f: 'steering airbag wheel' }],
    ['Something is dark? One light out is usually the bulb. A whole set out is usually a fuse. Brake lights that never go off point to the switch above the brake pedal.', 'cabfuses cabfuse', { cam: { t: [-70, 53, -53], d: 52, a: 188, e: -26 } }]] };
  const VC = 'valvecover covernut coverwasher covergasket oilcap plugcover', VA = { t: [6, 72, -14], d: 120, a: 24, e: 46 };
  const paint = { t: 'Paint your valve cover', m: 'An afternoon, plus drying overnight. 10 mm socket, sandpaper, wrinkle red paint', s: [
    ['Work on a cold engine. Pull the four blue wires off by their boots, straight up.', 'valvecover plugwire', { cam: VA }],
    ['Take off the metal plate over the spark plugs, then the nuts along the edge of the cover. Keep the round rubber washers with their nuts.', VC, { a: 24, e: 40, x: 14 }],
    ['Tap the side of the cover with a rubber mallet and lift it straight up. Don\'t pry between the metal faces. A scratch there leaks oil.', VC, { a: 24, e: 40, x: 34 }],
    ['Cover the open engine with a clean towel right away. Nothing can fall in there.', 'camshaft rocker head', { cam: VA }],
    ['Pull out the rubber gasket and the round spark plug seals from underneath. Wash the cover with degreaser and hot water until it\'s spotless inside and out.', 'covergasket tubeseal valvecover', { a: 30, e: -30, x: 40 }],
    ['Yours is chipped, so take it to bare metal. Brush on paint stripper outside with gloves and glasses, let it lift, then scrub it off. Sand with 120 grit so the new paint grips.', 'valvecover', { cam: VA }],
    ['Tape off the gasket groove, the flat edge under the cover, the oil cap hole and the spark plug holes. Paint in the groove makes it leak.', 'valvecover covergasket', { a: 24, e: -24, x: 40 }],
    ['Wipe it with brake cleaner on a lint-free rag and don\'t touch it again with bare fingers. One oily fingerprint makes the paint peel.', 'valvecover', { cam: VA }],
    ['Spray three coats of high-heat wrinkle paint outside. First coat side to side, second up and down, third corner to corner. Go by the wait time on your can. Wrinkles need thick, even coats.', 'valvecover', { cam: VA }],
    ['Bake it so it wrinkles and hardens. Cans usually say 200 degrees. People do anywhere from 20 minutes to an hour, so follow yours. Use an old oven in the garage or a gas grill on low, not the kitchen oven.', 'valvecover', { cam: VA }],
    ['Want the raised letters silver? Once it\'s hard, wrap 120 grit around a flat block and sand only the tops of the letters. Wipe off all the dust.', 'valvecover', { cam: { t: [10, 74, -14], d: 62, a: 14, e: 52 } }],
    ['Let it sit overnight. Then fit a new gasket and plug seals. Put a small dab of gasket sealer at the corners where the round cam caps meet the head.', 'covergasket tubeseal valvecover', { a: 24, e: 40, x: 34 }],
    ['Set the cover down flat. Run the nuts in by hand, then snug them a little at a time from the middle out. They\'re small and strip easily.', VC, { cam: VA }],
    ['Push the wires back on in the same order, start it, and look for oil around the edge. A little smell the first drive is normal.', 'valvecover plugwire', { cam: VA }]] };
  const GC = { t: [-84, 84.6, -34], d: 58, a: 180, e: 15 }, GF = { f: 'steering airbag stalk wheel cablereel' }, wl = (k, x) => ({ all: 1, wl: k, cam: GC, ...GF, ...x });
  // overheating, step by step. Shared by the warning lights lesson and the overheating lesson
  const HOT = [
    ['This needle is your warning. The middle is normal. If it climbs toward H, the engine is getting too hot. It isn\'t a light, but it\'s just as serious.', 'cluster', { hd: 'steering airbag stalk column cablereel seat headrest', all: 1, demo: 'scene', hold: 1, len: 5, tr: { temp: [[.6, .46], [4, .97]], rpm: [[0, 2200]], mph: [[0, 35]] }, cam: { t: [-84, 83, -25], d: 30, a: 180, e: 12 }, say: [[0, 'Normal is the middle'], [2.2, 'Climbing toward H. Act now']] }],
    ['Turn the A/C off. Press this button so its light goes out.', 'heater', { all: 1, hd: 'seat headrest', demo: 'scene', len: 5, hands: [[.5, 3.6, 'acb', 'press']], tr: { 'hv:ac': [[2, 1], [2.05, 0]], 'hv:temp': [[0, .15]], 'hv:fan': [[0, 1]], pa: [[1.8, 0], [2, 1], [2.4, 0]] }, snd: [[2, 'button']], cam: { t: [-84, 68, 2], d: 44, a: 180, e: 12 }, say: [[0, 'A/C button, on the right'], [2.1, 'Light out. A/C is off']] }],
    ['Slide this lever all the way to hot, the red end.', 'heater', { all: 1, hd: 'seat headrest', demo: 'scene', len: 6, hands: [[.4, 4.6, 'tlev', 'pinch']], tr: { 'hv:ac': [[0, 0]], 'hv:temp': [[1.2, .15], [3.6, 1]], 'hv:fan': [[0, 1]] }, cam: { t: [-84, 68, 2], d: 44, a: 180, e: 12 }, say: [[0, 'Temperature lever'], [3.6, 'All the way to hot']] }],
    ['Slide the fan to high. It feels awful, but it pulls heat out of the engine while you find a safe place to stop. Then shut the engine off.', 'heater', { all: 1, hd: 'seat headrest', demo: 'scene', len: 6, hands: [[.4, 4.6, 'flev', 'pinch']], tr: { 'hv:ac': [[0, 0]], 'hv:temp': [[0, 1]], 'hv:fan': [[1.2, 1], [3.4, 4]] }, cam: { t: [-84, 68, 2], d: 44, a: 180, e: 12 }, say: [[0, 'Fan lever'], [3.4, 'High. Pull over when it\'s safe']] }],
    ['Open the hood only if you don\'t see steam or smell anything burning. Do not touch this cap. The coolant is hotter than boiling water and under pressure, and it can spray your face and hands.', 'radcap radiator upperhose', { demo: 'scene', prop: ['steam'], len: 6, tr: { sm: [[0, 1]] }, cam: { t: [50, 62, 14], d: 105, a: 18, e: 34 }, pt: 'radcap', say: [[0, 'Hot. Hands off this cap']] }],
    ['Wait at least 30 minutes. Hold the back of your hand near this thick upper hose, then touch it. If it\'s cool and squeezes easily, the pressure is gone. If it\'s hot or hard, keep waiting.', 'upperhose radiator radcap', { cam: { t: [36, 58, 20], d: 100, a: 24, e: 34 }, pt: 'upperhose' }],
    ['Look here while you wait. The overflow bottle has two marks. With a cold engine the coolant should sit between MIN and MAX. An empty bottle means the system lost coolant.', 'reservoir overflowhose radiator', { demo: 'scene', prop: ['over'], f: 'reservoir', len: 6, hold: 1, tr: { lv: [[0, .16]] }, cam: { t: [37, 52, 48], d: 62, a: 14, e: 14 }, say: [[0, 'Below MIN. It\'s low']] }],
    ['Engine cool? Lay a folded rag over the cap. Turn it left until it stops, about an eighth of a turn, and let any hiss finish. Then push down, turn left again, and lift it off.', 'radcap radiator', { demo: 'scene', prop: ['cap'], len: 9, tr: { cp: [[1, 0], [2.4, .5], [5, .5], [6, 1], [7.4, 1.7]], hs: [[2.2, 0], [2.6, 1], [4.2, .3], [4.7, 0]], ps: [[5, 0], [5.3, 1], [6, 1], [6.3, 0]] }, cam: { t: [53, 65, 17], d: 46, a: 22, e: 36 }, hands: [[.4, 9, 'radcap', 'gripH']], snd: [[2.4, 'hiss']], say: [[0, 'Rag over the cap'], [1, 'Turn left to the first stop'], [2.5, 'Let the hiss finish'], [5, 'Push down and turn again'], [6.2, 'Lift it off']] }],
    ['Fill slowly right up to the neck. A 50/50 coolant mix is best. If all you have is water, that\'s fine to get you home. Put the right mix in soon, because plain water freezes and rusts.', 'radiator radcap', { demo: 'scene', prop: ['fill'], f: 'radiator', len: 7, snd: [[1, 'pour'], [3, 'pour']], tr: { rl: [[1, 0], [5, 1]], pr: [[.7, 0], [1, 1], [4.8, 1], [5.1, 0]] }, cam: { t: [53, 72, 17], d: 88, a: 24, e: 22 }, say: [[0, 'Pour slowly'], [5, 'Full to the neck']] }],
    ['Then fill the overflow bottle to the MAX line and push its cap back on. Never pour cold liquid into a hot engine. It can crack the metal.', 'reservoir overflowhose radiator', { demo: 'scene', prop: ['over'], f: 'reservoir', len: 8, snd: [[.3, 'cap'], [1.6, 'pour'], [3.7, 'pour'], [6.6, 'button']], tr: { rc: [[.3, 0], [1, 1], [6.4, 1], [7.2, 0]], pr: [[1.3, 0], [1.6, 1], [5.4, 1], [5.7, 0]], lv: [[1.6, .16], [5.5, .92]] }, cam: { t: [37, 60, 48], d: 92, a: 14, e: 16 }, say: [[0, 'Cap off'], [1.3, 'Fill it'], [5.5, 'Stop at MAX'], [6.4, 'Cap back on']] }],
    ['Cap on tight. Look under the car and along the hoses for drips. Start it and watch the needle. If it climbs again, shut it off and get a tow. A tow costs far less than an engine.', 'radcap upperhose lowerhose radiator waterpump', { cam: { t: [34, 50, 10], d: 130, a: 24, e: 26 }, pt: 'radcap upperhose lowerhose waterpump' }]];
  const warn = { t: 'Know your warning lights', m: 'What each one means, and what to do', s: [
    ['Turn the key on without starting the engine. The warning lights come on together so you can see the bulbs work. They should go out once the engine runs.', 'cluster ignswitch', wl('all')],
    ['Red oil can. Stop now. Pull over and shut the engine off, because it can be ruined in under a minute.', 'cluster', wl('oil')],
    ['Now find out if it\'s low. Park flat, engine off, and wait 5 minutes. The dipstick is the orange loop at the front of the engine, just in front of the red cover. Pull it straight up and wipe it clean.', 'dipstick valvecover head block exmanifold', { cam: { t: [36, 72, -19], d: 105, a: 14, e: 10 }, act: ['dip'], pt: 'dipstick' }],
    ['Push it all the way back in, then pull it out again. Look only at the flat tip at the very bottom. It has two small holes. The wet, shiny oil line is your reading.', 'dipstick valvecover head', { demo: 'dip', cam: { t: [30, 97, -19], d: 27, a: 20, e: 8 } }],
    ['Oil line between the holes is fine. At or below the bottom hole is low. Dry tip means very low. Add 1 quart of 5W-30 here, under the black cap, wait a minute and read it again.', 'oilcap valvecover dipstick', { cam: { t: [6, 66, -12], d: 95, a: 14, e: 38 }, act: ['oil'], pt: 'oilcap' }],
    ['Oil was fine but the light came on? Don\'t start it again. This small switch turns the light on, and it might be bad, but so might the oil pump. Get a tow and have the oil pressure tested.', 'oilswitch oilfilter block', { a: 200, e: 6, pt: 'oilswitch oilfilter' }],
    ['Red battery. The alternator quit charging. You have maybe 20 to 40 minutes. Turn off the radio, fan and lights and drive somewhere safe.', 'cluster', wl('bat')],
    ['Look at the belt first. Is it there and tight? Then put a meter on the battery with the engine running. You want about 13.5 to 14.5 volts. Around 12 means the alternator, its plug or its fuse.', 'accbelt alternator battery batcable', { a: 34, e: 30, act: ['hood'] }],
    ['Red brake light. Lower the parking brake all the way. If the light stays on, the fluid is low or there is a leak.', 'cluster', wl('brake')],
    ['Check the fluid here. Low fluid usually means worn pads. If it dropped fast or the pedal feels soft, there is a leak. Don\'t drive it.', 'brakeres master', { a: 30, e: 34, act: ['hood'] }],
    ['Yellow check engine. The computer saved a code. Drive gently and read it this week. If it blinks or the engine shakes, stop.', 'cluster', wl('cel')],
    ['Reading the code is free. Key off. Kneel at the open passenger door and look up under the dash, near the kick panel by your left hand. The engine computer is behind the carpet there.', 'ecu kickpanel glovebox carpet', { f: 'glovebox carpet', cam: { t: [-62, 48, 58], d: 90, a: 200, e: 14 }, act: ['door1'], pt: 'ecu kickpanel' }],
    ['Find the blue plug with two slots and nothing plugged into it. It has a brown wire and a black wire. Straighten a paper clip, bend it into a U, and push one end into each slot. Never do this to a yellow plug.', 'ecu connector', { demo: 'scs', f: 'ecu connector', cam: { t: [-71, 46.8, 52], d: 21, a: 196, e: 12 } }],
    ['Now turn the key to II, but don\'t start the engine.', 'ignswitch keylock carkey steering', { key: 2, f: 'steering', cam: { t: [-90, 69, -24], d: 46, a: 200, e: 12 }, pt: 'keylock' }],
    ['Watch the check engine light on the dash. Count long blinks as 10 and short blinks as 1. One long and four short is code 14. It repeats, so count it twice. Several codes blink one after another.', 'cluster', { all: 1, ...GF, demo: 'blink', cam: { t: [-84, 87, -39], d: 30, a: 180, e: 12 } }],
    ['Look the number up under Fix it, at the bottom, in Check engine light. Then turn the key off and pull the paper clip out. If you leave it in, the light stays on.', 'cluster ecu', { ...GF, cam: GC }],
    ['Red SRS. The airbags may not work in a crash. Have a shop read it. Leave everything with yellow wires alone.', 'cluster', wl('srs')],
    ['Seat belt. It goes out when the driver buckles up. If it won\'t, check the plug under the seat.', 'cluster', wl('belt')],
    ['Green arrows. Your turn signals. Blinking fast means a bulb is out on that side. Both at once means the hazards are on.', 'cluster', wl('', { lt: { haz: 1 } })],
    ['Blue headlight. Your high beams are on. Switch to low when a car is coming.', 'cluster', wl('', { lt: { head: 2, high: 1, night: 1 } })],
    ['Green arrow pointing up. This was made for the VX and tells you when a higher gear saves gas. Your engine was swapped, so it may never light on your car, and that\'s fine.', 'cluster', wl('shift')],
    ...HOT] };
  // ---- track it down: one check at a time, easiest and most likely first
  const H_ = { a: 34, e: 32, act: ['hood'] }, tsAC = { t: 'Find out why the A/C blows warm', m: '20 minutes. A test light or a meter', s: [
    ['Start the car. A/C button on, fan on 2, all the way to cool. The compressor needs all three to run.', 'heater', { a: 178, e: 10 }],
    ['Look at the front of the compressor. The outer pulley always spins with the belt. The center plate only spins when the A/C is on. Listen for a click when you press the button.', 'accomp acbelt', { a: 20, e: 6, act: ['hood'] }],
    ['No click? Check the A/C fuse under the hood first, then swap the A/C relay with another one that has the same number on it.', 'fusebox fuse', H_],
    ['Still no click? Unplug the wire at the compressor. Touch your test light to it with the A/C on. Light on means power is getting there and the clutch is bad. No light means the problem is before it.', 'accomp connector', { a: 10, e: 8, act: ['hood'] }],
    ['Before it is the pressure switch. It cuts the compressor off when the system is low on refrigerant, so the pump doesn\'t burn up. Low refrigerant is the number one cause.', 'acline drier', H_],
    ['Low means it leaked out. Look for oily, dirty spots at every joint, on the hoses and across the condenser. That oil is where it got out.', 'acline condenser drier', { a: 12, e: 10, act: ['hood'] }],
    ['Clutch clicks but the air is still warm? Check that the radiator fan and condenser are clean, and that the heater valve shuts when the lever is on cool.', 'condenser radfan heatervalve heatercable', H_],
    ['Opening the lines takes a recovery machine and a license for the refrigerant. Take it to an A/C shop with what you found. In your May photo one line looked open, so start with that.', 'acline accomp', H_]] };
  const tsBat = { t: 'Find out why it won\'t start', m: '15 minutes. A meter helps', s: [
    ['Turn the key and listen. Nothing, one click, fast clicking and normal cranking all point to different things.', 'ignswitch', { a: 170, e: 8 }],
    ['Fast clicking or slow cranking: weak battery. Put a meter on the posts with the car off. 12.6 volts is full. Under 12.2 needs a charge.', 'battery batcable', H_],
    ['Check the clamps next. Twist them by hand. If one moves, or you see white crust, clean it and tighten it. This fixes a lot of no-starts.', 'batcable battery', H_],
    ['One loud click: power gets to the starter but it won\'t turn. Tap it lightly with a hammer while a helper turns the key. If it starts, the starter is worn out.', 'starter batcable', { a: 200, e: 4 }],
    ['Nothing at all: check the big fuses, then the small wire on the starter. It should have 12 volts while the key is turned to start.', 'fusebox starter', H_],
    ['Cranks fine but won\'t catch: it needs fuel or spark. Turn the key to ON and listen at the back seat. The pump should hum for two seconds.', 'fuelpump tank mainrelay', { a: 150, e: 10 }],
    ['No hum? On these cars it\'s often the main relay, tucked up under the dash on the driver side. Its solder cracks when it\'s hot. Start with the 15 amp fuel pump fuse, then the relay.', 'mainrelay cabfuses', { a: 190, e: -14 }],
    ['Pump hums? Check for spark. Look at the distributor cap, then the igniter and coil inside. That\'s the next most common failure on this engine.', 'distributor distcap rotorbutton igncoil icm', H_]] };
  const tsAlt = { t: 'Test the charging system', m: '10 minutes. A meter', s: [
    ['Engine off for a while. Meter on the battery posts: red to plus, black to minus. Write the number down. 12.4 to 12.6 is healthy.', 'battery batcable', H_],
    ['Start it and read again. You want about 13.5 to 14.5 volts.', 'battery alternator', H_],
    ['Now turn on the headlights, fan and rear defroster. It should stay above 13. If it falls, the alternator can\'t keep up.', 'alternator headlight', H_],
    ['Too low? Look at the belt. Push on the middle of the longest stretch. About 3/8 of an inch of give is right. A shiny belt slips and squeals.', 'accbelt alternator crankpulley', H_],
    ['Belt fine? Check the plug and the thick white wire on the back of the alternator, then the big fuse under the hood.', 'alternator fusebox connector', { a: 200, e: 20, act: ['hood'] }],
    ['Everything there checks out and it\'s still low: the alternator is worn out. Most parts stores test them for free, so have them check before you buy.', 'alternator', H_]] };
  const tsHot = { t: 'Find out why it runs hot', m: '30 minutes, engine cold to start', s: [
    ['Never open the cap on a hot engine. Wait until you can hold your hand on the upper hose. Then check the level here and in the bottle.', 'radcap radiator reservoir', H_],
    ['Low? It went somewhere. Look for green crust or wet spots on every hose end, the radiator seams and under the water pump.', 'upperhose lowerhose waterpump radiator heaterhose', H_],
    ['Start it cold with the heater on hot. Feel the upper hose. It should stay cool, then get hot all at once when the thermostat opens. Never gets hot? The thermostat is stuck shut.', 'thermostat upperhose thermhousing', H_],
    ['Let it idle. The fan should come on by itself before the needle passes the middle. If it doesn\'t, turn on the A/C. Fan runs now? The fan switch is bad.', 'radfan fanswitch', { a: 30, e: 20, act: ['hood'] }],
    ['Fan never runs? Check its fuse, then put 12 volts right to its plug. If it spins, look at the relay and the ground on the inner fender.', 'radfan fuse groundwire', H_],
    ['Only hot on the highway? Air or water can\'t get through. Look for bugs and leaves packed in the fins, and rust inside the neck.', 'radiator condenser', { a: 8, e: 8 }],
    ['White sweet-smelling smoke, milky oil or bubbles in the radiator while it runs: that\'s the head gasket. Stop driving it.', 'headgasket head oilcap', H_]] };
  const tsIdle = { t: 'Find out why the idle goes up and down', m: '20 minutes', s: [
    ['Warm it up first. Read the check engine codes before you touch anything.', 'ecu cluster', { a: 170, e: 10 }],
    ['Check the coolant level. Air in the system makes the idle hunt up and down on these cars.', 'radcap reservoir', H_],
    ['Listen for a hiss. With the engine running, pinch each small vacuum hose one at a time. If the idle changes, that hose or what it goes to is leaking.', 'boosterhose pcvhose breatherhose intake', H_],
    ['Look at the intake couplers and clamps too. A leak after the filter fools the computer.', 'coupler hoseclamp intakearm throttle', H_],
    ['Take the idle air valve off and clean its passages with throttle body cleaner. Black gum in there is the most common cause.', 'iacv throttle', { a: 200, e: 24, act: ['hood'] }],
    ['Still hunting? Test the throttle sensor. With the key on, its middle wire should climb smoothly from about half a volt to about 4.5 as you open the throttle.', 'tps throttle', { a: 190, e: 26, act: ['hood'] }]] };
  const tsBrk = { t: 'Track down a brake problem', m: '30 minutes. Jack and stands', s: [
    ['Squeal when you brake: the little metal tab on the pad is touching. Pads are nearly done. Grinding means they are done. Stop driving it.', 'brakepad rotor caliper', { a: 60, e: 6 }],
    ['Shaking in the wheel when you brake: worn or uneven rotors. Look for deep grooves and a lip at the edge.', 'rotor hub', { a: 60, e: 6 }],
    ['Pulls to one side: one caliper is stuck. After a drive, hold your hand near each wheel without touching. The hot one is the bad one.', 'caliper slidepin brakehose', { a: 60, e: 6 }],
    ['Soft pedal: air or a leak. Check the fluid level, then look at every hose and the inside of each wheel for wet spots.', 'master brakeres brakehose brakeline', { a: 40, e: 26, act: ['hood'] }],
    ['Pedal sinks slowly at a stop light with no leak anywhere: the master cylinder is leaking inside itself.', 'master brakepedal', { a: 150, e: 16 }],
    ['Hard pedal: the booster has no vacuum. Pump the pedal with the engine off, hold it down, and start the engine. It should drop a little. If not, check this hose first.', 'booster boosterhose', { a: 60, e: 34, act: ['hood'] }]] };
  const tsClu = { t: 'Track down a clutch or shifting problem', m: '20 minutes', s: [
    ['Hard to get into gear, or it grinds going into reverse: the clutch isn\'t letting go all the way.', 'clutchpedal shifter', { a: 170, e: 14 }],
    ['Look at the clutch fluid under the hood. If it\'s low, look for wet spots at both cylinders.', 'clutchmaster slavecyl', { a: 40, e: 30, act: ['hood'] }],
    ['Have a helper press the pedal while you watch the slave cylinder. Its rod should push out a bit over half an inch. Less means air or a worn cylinder.', 'slavecyl releasefork', { a: 40, e: 20 }],
    ['Engine speed jumps up but the car doesn\'t: the clutch is slipping. Test it in 4th at 30 mph, full gas. If the tach climbs and the speed doesn\'t, it\'s worn out.', 'clutchdisc pressureplate flywheel', { a: 60, e: 14 }],
    ['Pops out of gear, or feels loose: check the shift joints and bushings under the car. If those are tight, look at the detent springs on the bottom of the gearbox.', 'shiftrod stabbush tyranno detentbolt detentspring', { a: 40, e: -24 }]] };
  const tsNoise = { t: 'Find a clunk, hum or squeak', m: '30 minutes', s: [
    ['Hum that gets louder with speed: wheel bearing. Turn gently left and right on an empty road. If it gets louder turning left, it\'s a right side one.', 'wheelbearing hub', { a: 60, e: 6 }],
    ['Click, click, click in tight turns: the outer CV joint. Look for a torn boot and grease thrown around.', 'axle', { a: 50, e: -6 }],
    ['Clunk over bumps: ball joints, tie rods and bushings. Lift the wheel, hold it top and bottom, and rock it. Any knock means something is loose.', 'balljoint tierodend lca uca lcabush', { a: 50, e: -4 }],
    ['Clunk when you start or shift: engine mounts. Have a helper hold the brake and give it a little gas while you watch the engine. It should barely move.', 'sidemount transmount rearmount', { a: 40, e: 24, act: ['hood'] }],
    ['Squeal at startup: the belt. Rattle under the floor: a heat shield bolt. Both are cheap.', 'accbelt heatshield', { a: 40, e: 10 }]] };
  const TS = [tsBat, tsAlt, tsHot, tsAC, tsIdle, tsBrk, tsClu, tsNoise], TSOF = {}; [['accomp acline condenser drier acbelt evaporator expvalve', tsAC], ['battery batcable starter fuelpump mainrelay distributor igncoil icm distcap rotorbutton ignswitch plug plugwire', tsBat], ['alternator accbelt', tsAlt], ['radiator thermostat waterpump radfan fanswitch radcap headgasket upperhose lowerhose reservoir', tsHot], ['iacv tps throttle mapsensor intake pcv pcvhose', tsIdle], ['brakepad rotor caliper master booster brakehose brakeline brakepedal drum shoes wheelcyl', tsBrk], ['clutchdisc pressureplate clutchmaster slavecyl clutchpedal releasefork trans shiftrod detentbolt detentspring', tsClu], ['wheelbearing hub axle balljoint tierodend lca uca lcabush sidemount transmount rearmount', tsNoise]].forEach(([k, l]) => k.split(' ').forEach(i => { TSOF[i] = l.t; }));
  // what to know before paying for a tune, and how to hear pinging. The two sounds are made in Snd (extras.js)
  const tune = { t: 'Get it tuned, and listen for pinging', m: '5 minutes to read. The tune takes a shop a few hours', s: [
    ['Your engine computer runs on a general chip, not one made for this car. A tuner measures your engine, then sets the fuel and spark to match it.', 'ecu', { a: 170, e: 14 }],
    ['Wrong settings can cause pinging. Some of the fuel goes off by itself and hits the piston like a small hammer. If it keeps happening, it can break pistons.', 'piston plug', { a: 62, e: 8 }],
    ['Pinging sounds like marbles shaking in a metal can. Listen to both.', 'block head', { all: 1, demo: 'scene', len: 17, snd: [[5, 'pulling'], [9.6, 'pinging']], cam: { t: [10, 55, 0], d: 330, a: 40, e: 14 }, say: [[0, 'Turn your sound up'], [5, 'Healthy: a smooth, low hum'], [8.6, ''], [9.6, 'Pinging: a sharp metal rattle']] }],
    ['It shows up when the engine works hard at low rpm, like going up a hill in a high gear. Turn the radio off and open a window a little so you can hear it.', 'shiftknob radio winreg', { a: 170, e: 18 }],
    ['If you hear it, ease off the gas right away and shift down a gear. Then fill up with fresh 93. If it comes back, drive gently until a tuner checks it.', 'gaspedal shiftknob', { a: 170, e: 18 }],
    ['A deep knock is different. If it\'s there even when you\'re parked, and gets faster as you rev, shut the engine off. It can be a worn rod bearing. Have it towed.', 'rodbearing rod crank', { a: 62, e: 4 }],
    ['Get the car healthy first. Fix leaks and any check engine codes. Then ask a shop for a compression test. All four numbers should be close, within about 10 percent.', 'plug head piston', { a: 40, e: 26 }],
    ['Check the oil, coolant, belts, tires and lug nuts. During the tune, the car runs flat out while strapped down on rollers.', 'dipstick reservoir tire lugnut', { a: 40, e: 16 }],
    ['Find someone who tunes OBD1 Hondas, the 1992 to 1995 kind. Many shops only do newer cars. Ask how many like yours they\'ve done.', 'ecu', { a: 170, e: 14 }],
    ['Tell them what you have: a chipped P28 computer, a Japanese Type R B18C with 11.1 to 1 compression, a GS-R gearbox, a 4-2-1 header and a short ram intake.', 'block ecu exmanifold intakearm', { a: 40, e: 26, act: ['hood'] }],
    ['Ask: Can you tune my P28 with a new chip, or do I need something like a Hondata S300? What does it cost in total? What happens if you find a problem partway through?', 'ecu', { a: 170, e: 14 }],
    ['Ask: How will you listen for pinging? A P28 can\'t read a knock sensor, so the tuner needs their own way to hear it.', 'knock', { a: 200, e: 10 }],
    ['Ask them to set the rev limit and the VTEC point for a Type R engine. Get both numbers in writing.', 'cluster vtecsol', { a: 170, e: 14 }],
    ['Fill up with the gas you\'ll always use, 93 if you can get it. The tune is made for that gas. Bring your parts list and any papers for the old chip.', 'fueldoor quarter', { all: 1, cam: { t: [-276.5, 76.6, -84], d: 130, a: -96, e: 8 } }],
    ['Afterward, ask for the before and after charts and a copy of the tune file. A smooth line matters more than the biggest number.', 'ecu', { a: 170, e: 14 }],
    ['Keep listening for pinging on your first few drives. If you change the intake, header, cams or injectors later, have the tune checked again.', 'intakearm exmanifold cam injector', { a: 40, e: 26, act: ['hood'] }]] };
  for (const i of ['ecu', 'knock']) TSOF[i] = tune.t;
  return { tune, HOT, TS, TSOF, lights, warn, paint, mirrors, aim, hb, bulbs, heat, door, radio, sub, edfc, fuse }; })();
