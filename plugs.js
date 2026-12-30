// Wiring plugs. Pin data: Honda's 1994 Civic manual (M + page) and the 1992-95 Civic pinout table at civic-eg.com (T). "~" marks my own typical value.
// plug: key|name|plug code|shell colour|part it belongs to|side it sits on x,y,z|pin rows|note      pin: number;wire;name;what it does;key off;key on;engine running;goes to;source
const PLUGS = {}; `ecua|ECU plug A|C404|gray|ecu|0,.2,-1|1 3 5 7 9 11 13 15 17 19 21 23 25/2 4 6 8 . 12 . 16 . 20 22 24 26|Mostly the things the computer switches on and off.
1;BRN;Injector 1;Grounds injector 1 to spray fuel;0;12;Pulses;Injector 1;T
2;YEL;Injector 4;Grounds injector 4 to spray fuel;0;12;Pulses;Injector 4;T
3;RED;Injector 2;Grounds injector 2 to spray fuel;0;12;Pulses;Injector 2;T
4;GRN/YEL;VTEC solenoid;Turns VTEC on. Some harnesses use orange/white here;0;0;0, then 12 in VTEC;VTEC solenoid;T
5;LT BLU;Injector 3;Grounds injector 3 to spray fuel;0;12;Pulses;Injector 3;T
6;ORN/BLK;O2 heater;Grounds the oxygen sensor's heater;0;12;0 once it's hot;Oxygen sensor;T
7;GRN/YEL;Fuel relay;Grounds the main relay so the fuel pump runs;0;0 for 2 seconds, then 12;0;Main relay pin 1;T
8;GRN/YEL;Fuel relay, second wire;Same job as pin 7;0;0 for 2 seconds, then 12;0;Main relay pin 1;T
9;GRN/WHT;Idle valve;Controls how much air slips past the throttle at idle;0;12;6 to 10 at idle;Idle air valve;T
11;ORN/BLU;EGR control;Used by the VX's first engine. A B18C has no EGR, so it may be empty;0;0;0;Unused with a B18C;T
12;YEL/GRN;Radiator fan;Goes to 0 when the fan runs;0;12;12, or 0 with the fan on;Fan switch and relay;T
13;GRN/ORN;Check engine light;The computer grounds it to light the lamp;0;0 for 2 seconds, then 12;12, or 0 with the light on;Gauge cluster;T
15;BLK/RED;A/C clutch relay;Goes to 0 to turn the compressor on;0;12;12, or 0 with A/C on;A/C relay;T
16;WHT/GRN;Alternator control;Tells the alternator to charge more or less;0;12;0 to 12;Alternator pin C;T
17;PNK/BLU;Intake bypass;For a GS-R's two-stage intake. Your single-runner intake doesn't use it;0;12;12 below 5,750 rpm;Unused on your intake;T
19;WHT;Not used here;Used on the H22A Prelude engine;0;0;0;Empty;T
20;RED;Purge valve;Opens to burn off gas tank vapors;0;0;12 when it's open;Purge solenoid;T
21;YEL/GRN;Spark signal;Tells the igniter when to fire. Honda's test looks for about 10 volts here;0;10;Pulses;Distributor pin 1;M11-29
22;YEL/GRN;Spark signal, second wire;Same job as pin 21;0;10;Pulses;Distributor pin 1;T
23;BLK;Power ground;Return path for the heavy loads;0;0;0;Ground G101 at the thermostat housing;T
24;BLK;Power ground;Return path for the heavy loads;0;0;0;Ground G101;T
25;YEL/BLK;Main power;Feeds the computer through the main relay;0;12;14;Main relay pin 6;M11-14
26;BLK/RED;Logic ground;The clean ground the computer measures from;0;0;0;Ground G101;M11-14

ecub|ECU plug B|C405|gray|ecu|0,.2,0|1 . 5 7 9 11 13 15/2 . . 8 10 12 14 16|Crank and cam signals, plus a few switches.
1;YEL/BLK;Main power;Second power feed from the main relay;0;12;14;Main relay pin 6;M11-14
2;BRN/BLK;Logic ground;Clean ground;0;0;0;Ground G101;M11-14
5;BLU/RED;A/C switch;Goes to 0 when you turn on the A/C;0;12;12, or 0 with A/C on;A/C switch;T
7;PNK/BLK;Clutch switch;Used by the VX's first engine;0;~12;~12;Clutch pedal switch;T
8;BRN/RED;Power steering switch;Only on cars with power steering;0;0;12 while turning;Steering pump;T
9;BLU/WHT;Starter signal;Tells the computer you're cranking;0;0;0, or 12 while cranking;Main relay pin 2;T
10;YEL/BLU;Speed sensor;Switches on and off as the wheels turn;0;0 or 5 as you roll;Pulses;Speed sensor;T
11;ORN;Cylinder sensor +;Marks cylinder 1;0;0;Pulses;Distributor pin 4;T
12;WHT;Cylinder sensor -;Return wire;0;0;0;Distributor pin 8;T
13;ORN/BLU;Top dead center +;Marks each piston at the top;0;0;Pulses;Distributor pin 3;T
14;WHT/BLU;Top dead center -;Return wire;0;0;0;Distributor pin 7;T
15;BLU/GRN;Crank sensor +;Engine speed;0;0;Pulses;Distributor pin 2;T
16;BLU/YEL;Crank sensor -;Return wire;0;0;0;Distributor pin 6;T

ecud|ECU plug D|C406|gray|ecu|0,.2,1|1 3 . 7 9 11 13 15 17 19 21/2 4 6 . 10 . 14 . . 20 22|The sensor plug. Best place to test a sensor.
1;WHT/BLU;Memory power;Keeps stored codes alive. Always hot;12;12;14;ECU fuse;T
2;GRN/WHT;Brake switch;12 when you press the brake;0, or 12 with the brake pressed;0, or 12 with the brake pressed;0, or 14 with the brake pressed;Brake pedal switch;T
3;RED/BLU;Knock sensor;Tiny signal when the engine pings;0;0;Pulses if it knocks;Knock sensor;T
4;BRN;Service check;Jump it to ground to blink the codes;0;5;5;Service check plug;M11-12
6;BLU/BLK;VTEC pressure switch;Confirms oil pressure reached the VTEC pins;0;0;0, then 12 in VTEC;VTEC pressure switch;T
7;LT BLU;Data link;For Honda's dealer tool;0;~5;~5;Data plug;T
9;WHT/RED;Alternator load;How hard the alternator is working;0;~5;Changes with load;Alternator pin FR;T
10;GRN/RED;Electric load detector;Reads how much power the car is using;0;~2.5 to 3.5;2.5 to 3.5, or 1.5 to 2.5 with headlights;Fuse box;T
11;RED/BLK;Throttle position;Rises as you press the gas;0;0.5 closed, 4.8 wide open;0.5 at idle;Throttle sensor;T
13;RED/WHT;Coolant temperature;High when cold, low when hot;0;0.1 to 4.8;About 0.5 to 1 warm;Coolant sensor;T
14;WHT;Oxygen sensor signal;Swings between rich and lean;0;~0.4;Above 0.6 at full gas, below 0.4 coasting;Oxygen sensor;M11-20
15;RED/YEL;Intake air temperature;High when cold, low when hot;0;0.1 to 4.8;0.1 to 4.8;Intake air sensor;T
17;WHT;MAP signal;Engine vacuum;0;About 3;About 1 at idle;MAP sensor;M11-25
19;YEL/RED;MAP power;Steady 5 volts for the MAP sensor;0;5;5;MAP sensor;M11-24
20;YEL/WHT;Throttle sensor power;Steady 5 volts;0;5;5;Throttle sensor;M11-13
21;GRN/BLU;Sensor ground 1;Ground for the MAP sensor;0;0;0;MAP sensor;M11-24
22;GRN/WHT;Sensor ground 2;Ground for the other sensors;0;0;0;Throttle, coolant, air and oxygen sensors;T

dist8|Distributor, big plug|C107|gray|distributor|-.25,1,.15|1 2 3 4/. 6 7 8|Crank, cam and spark signals.
1;YEL/GRN;Spark signal;From the computer to the igniter;0;10;Pulses;ECU A21;M11-29
2;BLU/GRN;Crank sensor +;Engine speed;0;0;Pulses;ECU B15;T
3;ORN/BLU;Top dead center +;Piston at the top;0;0;Pulses;ECU B13;T
4;ORN;Cylinder sensor +;Marks cylinder 1;0;0;Pulses;ECU B11;T
6;BLU/YEL;Crank sensor -;Return wire;0;0;0;ECU B16;T
7;WHT/BLU;Top dead center -;Return wire;0;0;0;ECU B14;T
8;WHT;Cylinder sensor -;Return wire;0;0;0;ECU B12;T

dist2|Distributor, small plug|C106|gray|distributor|-1,.1,.15|1 2|Power for the coil, and the tach signal.
1;BLK/YEL;Coil power;Feeds the coil and igniter;0;12;14;Ignition switch, fuse 12;M11-28
2;BLU;Tachometer;Pulses the rpm needle;0;~12;Pulses;Gauge cluster;T

tps|Throttle position sensor|C114|gray|tps|-.4,-.6,.9|1 2 3|If the middle wire jumps around while you slowly press the gas, the sensor is worn.
1;GRN/WHT;Ground;Sensor ground;0;0;0;ECU D22;T
2;RED/BLK;Signal;Rises as the throttle opens;0;0.5 closed, 4.8 wide open;0.5 at idle;ECU D11;T
3;YEL/WHT;5 volt power;Steady supply from the computer;0;5;5;ECU D20;M11-13

map|MAP sensor|C113|gray|mapsensor|-1,.3,0|1 2 3|Honda's test: about 3 volts with the key on, about 1 at idle.
1;YEL/RED;5 volt power;Steady supply from the computer;0;5;5;ECU D19;M11-24
2;GRN/WHT;Ground;Sensor ground;0;0;0;ECU D21;M11-24
3;WHT;Signal;Engine vacuum;0;About 3;About 1 at idle;ECU D17;M11-25

ect|Coolant temp sensor|C109|gray|ect|.1,-.3,1|1 2|Unplug it with the key on and one wire should show 5 volts.
1;RED/WHT;Signal;Drops as the engine warms;0;0.1 to 4.8, or 5 unplugged;About 0.5 to 1 warm;ECU D13;T
2;GRN/WHT;Ground;Sensor ground;0;0;0;ECU D22;T

iat|Intake air sensor|C116|white|iat|-.5,1,0|1 2|
1;GRN/WHT;Ground;Sensor ground;0;0;0;ECU D22;T
2;RED/YEL;Signal;Drops as the air gets warmer;0;0.1 to 4.8, or 5 unplugged;0.1 to 4.8;ECU D15;T

iacv|Idle air valve|C115|gray|iacv|-1,.4,.3|1 2|
1;GRN/WHT;Control;The computer pulses it to set the idle;0;12;6 to 10 at idle;ECU A9;T
2;YEL/BLK;12 volt power;From the main relay;0;12;14;Main relay pin 6;T

o2|Oxygen sensor|C111|gray|o2|.6,.8,0|1 2/3 4|
1;WHT;Signal;Swings between rich and lean;0;~0.4;0.1 to 0.9, moving;ECU D14;M11-20
2;GRN/WHT;Ground;Sensor ground;0;0;0;ECU D22;T
3;YEL/BLK;Heater power;Warms the sensor;0;12;14;Main relay pin 6;T
4;ORN/BLK;Heater control;The computer grounds it;0;12;0 once it's hot;ECU A6;T

inj|Fuel injector (all four)|C120 to C123|gray|injector|-.35,.1,1|1 2|Listen with a screwdriver to your ear. A good injector ticks.
1;YEL/BLK;12 volt power;From the main relay;0;12;14;Main relay pin 6;T
2;BRN;Ground pulse;The computer grounds it to spray. Brown is cylinder 1. The others are red, light blue and yellow;0;12;Pulses;ECU A1, A3, A5 or A2;T

vtec1|VTEC solenoid|C127|gray|vtecsol|.2,.5,1|1|One wire. The solenoid grounds through its body.
1;GRN/YEL;Turn on;12 volts here opens the valve and VTEC engages;0;0;0, then 12 in VTEC;ECU A4;T

vtec2|VTEC pressure switch|C128|green|vtecswitch|1,0,.1|1 2|The computer checks this to be sure VTEC really engaged.
1;BLU/BLK;Signal;Shows the switch opened;0;0;0, then 12 in VTEC;ECU D6;T
2;BLK;Ground;Ground for the switch;0;0;0;Ground;T

knock|Knock sensor|one wire|gray|knock|-1,.2,0|1|Shielded wire. Stock VX harnesses don't have it, so your swap may have added it. Your P28 computer can't read it either way.
1;RED/BLU;Signal;Tiny voltage when the engine pings;0;0;Pulses if it knocks;ECU D3;T

oilp|Oil pressure switch|C118|black|oilswitch|-1,.2,0|1|
1;YEL/RED;Warning light;The switch grounds it when there's no oil pressure;0;0, so the light is on;12, so the light is off;Gauge cluster;T

fansw|Radiator fan switch|two wires|gray|fanswitch|-.2,.3,1|1 2|Jump the two wires together to test the fan.
1;YEL/GRN;Fan signal;Goes to 0 when the coolant gets hot;0;12;12, or 0 when hot;ECU A12 and the fan relay;T
2;BLK;Ground;Ground for the switch;0;0;0;Ground;T

vss|Speed sensor|C112|gray|vss|-.6,1,0|1 2 3|Roll the car by hand with the key on. The signal wire should switch between 0 and 5.
1;BLK;Ground;Ground;0;0;0;Ground;T
2;BLK/YEL;12 volt power;Changes to yellow/blue at the strut tower;0;12;14;Fuse box;T
3;YEL/BLU;Signal;Switches as the wheels turn;0;0 or 5 as you roll;Pulses;ECU B10 and the speedometer;T

alt|Alternator|C119|green|alternator|-.8,.8,.3|1 2/3 4|The thick cable on the stud is always live. Disconnect the battery before you touch it.
1;WHT/GRN;C, control;The computer sets how hard it charges;0;12;0 to 12;ECU A16;T
2;BLK/YEL;IG, turn on;Wakes up the alternator;0;12;14;Fuse box;T
3;WHT/BLU;L, warning light;Lights the battery lamp when it isn't charging;0;~1, so the light is on;~14, so the light is off;Gauge cluster;T
4;WHT/RED;FR, load report;Tells the computer how hard it's working;0;~5;Changes with load;ECU D9;T

start|Starter|C104|black|starter|-.6,.9,0|1|The thick cable is straight from the battery and always live.
1;BLK/WHT;Start signal;12 volts here cranks the engine. The wire color is from memory, so check yours;0;0;0, or 12 while cranking;Ignition switch;~

relay|Main relay|C302|gray|mainrelay|0,-1,.2|1 2 3 4/5 6 7|The classic Honda no-start part. If the pump doesn't hum for 2 seconds at key on, start here. Honda's test is on page 11-33.
1;GRN/YEL;Pump control;The computer grounds it to run the pump;0;0 for 2 seconds, then 12;0;ECU A7 and A8;T
2;BLU/WHT;Starter signal;Runs the pump while cranking;0;0;0, or 12 while cranking;Starter signal fuse;M11-33
3;BLK;Ground;Ground for the relay;0;0;0;Ground G101;M11-33
4;YEL/GRN;Fuel pump;Power to the pump;0;12 for 2 seconds, then 0;14;Fuel pump;T
5;BLK/YEL;Key power;Turns the relay on;0;12;14;Fuse 12, alternator sensor, 15 amp;M11-33
6;YEL/BLK;Computer power;Feeds the computer and injectors;0;12;14;ECU A25 and B1, injectors;T
7;YEL/WHT;Battery power;Always hot;12;12;14;ECU fuse, 15 amp;M11-33

pump|Fuel pump|at the tank|gray|fuelpump|.2,1,.3|1 2|Gas fumes are close by. No sparks, and no probing with the pump out.
1;YEL/GRN;Pump power;From the main relay;0;12 for 2 seconds, then 0;14;Main relay pin 4;T
2;BLK;Ground;Pump ground;0;0;0;Ground;~

scs|Service check plug|two wires|blue|ecu|.6,-.7,1.6|1 2|Join these two with a paper clip, turn the key on, and the check engine light blinks your codes.
1;BRN;Check signal;The computer watches this wire;0;5;5;ECU D4;M11-12
2;BLK;Ground;Ground;0;0;0;Ground G101;M11-12`.split(/\n\n/).forEach(b => { const [h, ...r] = b.split('\n'), [k, n, code, shell, part, d, rows, note] = h.split('|'); PLUGS[k] = { k, n, code, shell, part, d: d.split(',').map(Number), rows: rows.split('/').map(x => x.split(' ')), note, pins: Object.fromEntries(r.map(l => { const [p, w, nm, what, off, on, run, to, src] = l.split(';'); return [p, { p, w, nm, what, off, on, run, to, src }]; })) }; });
const WIRE = { BRN: '#6b4022', YEL: '#e8c21c', RED: '#c62a23', ORN: '#e8771a', GRN: '#2f8f45', BLU: '#2557b0', BLK: '#1c1c1e', WHT: '#ececec', PNK: '#e88aa6', 'LT BLU': '#7ab8e0', GRY: '#8b9095', VIO: '#6b3fa0' }, wireOf = w => { const [a, b] = w.split('/'); return [WIRE[a] || '#888', b ? WIRE[b] || '#888' : null]; };
// the 3D plugs: a keyed housing with a latch, and one wire per pin in its real colours
// a wire with its tracer: the second color winds around it as a thin stripe, so you can tell it from any side
const wire2 = (P, r, a, b) => { const Q = HoseKit.curve(P, b ? 9 : 4), base = G.tube(Q, r, 10); if (!b) return [base, null]; let L = 0; const st = Q.map((p, i) => { if (i) L += Math.hypot(...p.map((v, k) => v - Q[i - 1][k])); const c = Q[Math.max(0, i - 1)], e = Q[Math.min(Q.length - 1, i + 1)], d = e.map((v, k) => v - c[k]), l = Math.hypot(...d) || 1, y = d.map(v => v / l), u = Math.abs(y[1]) > .8 ? [1, 0, 0] : [0, 1, 0]; let x = [u[1] * y[2] - u[2] * y[1], u[2] * y[0] - u[0] * y[2], u[0] * y[1] - u[1] * y[0]]; const m = Math.hypot(...x) || 1; x = x.map(v => v / m); const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], t = L / r * .55; return p.map((v, k) => v + r * .72 * (x[k] * Math.cos(t) + z[k] * Math.sin(t))); }); return [base, G.tube(st, r * .48, 6)]; };
const WNAME = { BRN: 'brown', YEL: 'yellow', RED: 'red', ORN: 'orange', GRN: 'green', BLU: 'blue', BLK: 'black', WHT: 'white', PNK: 'pink', 'LT BLU': 'light blue', GRY: 'gray', VIO: 'violet' };
const wireName = w => { const [a, b] = w.split('/'), n = WNAME[a] || a.toLowerCase(); return n[0].toUpperCase() + n.slice(1) + ' wire' + (b ? ` with ${WNAME[b] || b.toLowerCase()} stripe` : ''); };
const LOOMS = S => S._L ||= S.filter(s => /^(harness|bayloom)$/.test(s.id) && s.g.cl).flatMap(s => s.g.cl.filter(c => c.length > 12).map(c => [c.map(([x, y, z]) => [0, 1, 2].map(r => s.m[r] * x + s.m[4 + r] * y + s.m[8 + r] * z + s.m[12 + r])), s.id]));
const egPlugs = S => { const { box, cyl, tube, merge, mul, T, R } = G, I = T(0, 0, 0), find = id => S.filter(s => s.id === id), box3 = s => { const r = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], p = s.g.p, m = s.m; for (let i = 0; i < p.length; i += 3) for (let k = 0; k < 3; k++) { const v = m[k] * p[i] + m[4 + k] * p[i + 1] + m[8 + k] * p[i + 2] + m[12 + k]; r[k] = Math.min(r[k], v); r[k + 3] = Math.max(r[k + 3], v); } return r; }, nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  for (const q of Object.values(PLUGS)) find(q.part).filter((_, i) => q.k === 'inj' || !i).forEach(s => { const r = box3(s), c = [0, 1, 2].map(k => (r[k] + r[k + 3]) / 2), h = [0, 1, 2].map(k => (r[k + 3] - r[k]) / 2), ecu = /^ecu|scs/.test(q.k), n = ecu ? [0, 1, 0] : nrm(q.d), b0 = ecu ? [c[0] + { ecua: 3.9, ecub: -.8, ecud: -4.9, scs: -9.4 }[q.k], c[1], c[2]] : c, rowsN = q.rows.length, cols = Math.max(...q.rows.map(x => x.length)), pw = ecu ? .33 : .5, W = cols * pw + .7, H = rowsN * .55 + .7, up = ecu ? [0, 0, 1] : Math.abs(n[1]) > .9 ? [1, 0, 0] : [0, 1, 0], z = n, x = nrm(X(up, z)), y = X(z, x),
    // shine a line back at the part from each spot under the plug: the closest spot to the middle that lands on the part is where its socket grows from
    TR = (() => { const p = s.g.p, M = s.m, o = []; for (let i = 0; i < p.length; i += 3) { const v = [0, 1, 2].map(k => M[k] * p[i] + M[4 + k] * p[i + 1] + M[8 + k] * p[i + 2] + M[12 + k] - b0[k]); o.push([x, y, z].map(e => e[0] * v[0] + e[1] * v[1] + e[2] * v[2])); } return o; })(),
    hit = (a, b) => { let t = -1e9; for (let i = 0; i < TR.length; i += 3) { const [A, B, C] = [TR[i], TR[i + 1], TR[i + 2]], D = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(D) < 1e-9) continue; const u = ((B[1] - C[1]) * (a - C[0]) + (C[0] - B[0]) * (b - C[1])) / D, w = ((C[1] - A[1]) * (a - C[0]) + (A[0] - C[0]) * (b - C[1])) / D; if (u < 0 || w < 0 || u + w > 1) continue; t = Math.max(t, u * A[2] + w * B[2] + (1 - u - w) * C[2]); } return t; },
    seat = (() => { const H9 = [0, 1, 2]; const c9 = [[0, 0]]; for (let r = .6; r < 9; r += .6) for (let a = 0; a < 12; a++) c9.push([r * Math.cos(a * Math.PI / 6), r * Math.sin(a * Math.PI / 6)]); const at0 = c9.find(([a, b]) => hit(a, b) > -1e8) || [0, 0], d0 = Math.max(hit(...at0), -1e3); let top = d0; for (const u of [-.5, 0, .5]) for (const w of [-.5, 0, .5]) { const t = hit(at0[0] + u * (W + .5), at0[1] + w * (H + .5)); if (t > top) top = t; } return { a: at0, d0, top: Math.min(top, d0 + 4) }; })(),
    lift = ecu ? 1.1 : 1.5, at = b0.map((v, k) => v + x[k] * seat.a[0] + y[k] * seat.a[1] + z[k] * (seat.top + lift)), m = G.face(x, y, z, at); (globalThis.PLOG ||= []).push([q.k, q.part, seat.a.map(v => +v.toFixed(1)), +(seat.top - seat.d0).toFixed(1), at.map(v => +v.toFixed(1)), n]);
    let PV = { n: at, f: null, d: n }; { const HL = LOOMS(S), e0 = [m[8] * 4.3 - m[4] * 1.3 + m[12], m[9] * 4.3 - m[5] * 1.3 + m[13], m[10] * 4.3 - m[6] * 1.3 + m[14]]; let b = null; for (const [P, id] of HL) for (const w of P) { const d = Math.hypot(w[0] - e0[0], w[1] - e0[1], w[2] - e0[2]); if (d > 3 && (!b || d < b.d)) b = { d, w, id }; } if (b && b.d < 90 && !ecu && q.k !== 'pump' && q.k !== 'relay') { const d = b.d, n3 = [m[8], m[9], m[10]], mid = e0.map((v, k) => (v + b.w[k]) / 2 + (k === 1 ? Math.min(5, d * .12) : 0)), P = [e0.map((v, k) => v - n3[k] * .8), e0, e0.map((v, k) => v + n3[k] * Math.min(3, d * .2) + (b.w[k] - v) * .08), mid, b.w.map((v, k) => v + (mid[k] - v) * .12), b.w], g = tube(HoseKit.curve(P, 6), .42, 12); g.nm = 'Wiring to the ' + (LIB[q.part]?.n || 'part').toLowerCase(); g.nt = 'This branch comes off the main engine harness and ends at the plug.'; S.push({ id: b.id, g, m: I, e: s.e.map((v, k) => v + n[k] * 9), c: LOOK.cable, pk: q.k, pv: { n: at, f: b.w, d: n } }); PV = { n: at, f: b.w, d: n }; } } if (!ecu && q.k !== 'pump') { const L = seat.top - seat.d0 + 1.5 + .5, w9 = W - .4, h9 = H - .4, sk = merge([box(w9 * .8, h9 * .8, L, .15), T(0, 0, -L / 2 - .55)], [box(w9 + .5, h9 + .5, .3, .14), T(0, 0, -.98)], [box(w9, .16, 1.2, .05), T(0, h9 / 2, -.3)], [box(w9, .16, 1.2, .05), T(0, -h9 / 2, -.3)], [box(.16, h9, 1.2, .05), T(w9 / 2, 0, -.3)], [box(.16, h9, 1.2, .05), T(-w9 / 2, 0, -.3)], [G.extrude ? box(.7, .34, .34, .08) : box(.7, .34, .34, .08), T(0, H / 2 + .16, -.42)]); S.push({ id: s.id, g: { ...sk, nm: s.g.nm, nt: s.g.nt }, m, e: s.e, c: LOOK.black }); const pn = []; q.rows.forEach((row, j) => row.forEach((p, i) => { if (q.pins[p]) pn.push([box(.12, .06, 1.2, .02), T((i - (row.length - 1) / 2) * pw, ((rowsN - 1) / 2 - j) * .55, -.2)]); })); if (pn.length) S.push({ id: s.id, g: { ...merge(...pn), nm: s.g.nm, nt: s.g.nt }, m, e: s.e, c: LOOK.alu }); }
    const add = (g, look) => { g.ck = q.k; S.push({ id: 'connector', pv: PV, g, m, e: s.e.map((v, k) => v + n[k] * 9), c: LOOK[look] }); }; add(merge([box(W, H, 1.7, .22), T(0, 0, .2)], [box(W + .24, H + .24, .4, .15), T(0, 0, -.5)], [box(Math.min(1, W * .5), .3, 1.3, .1), T(0, H / 2 + .1, .1)], [box(Math.min(.8, W * .4), .22, .3, .08), T(0, H / 2 + .3, .7)]), q.shell === 'gray' ? 'pgray' : q.shell === 'green' ? 'pgreen' : q.shell === 'black' ? 'black' : q.shell === 'blue' ? 'silic' : 'white');
    const by = {}; q.rows.forEach((row, j) => row.forEach((p, i) => { const d = q.pins[p]; if (!d) return; const [a, b] = d.w.split('/'), px = (i - (row.length - 1) / 2) * pw, py = ((rowsN - 1) / 2 - j) * .55, P = [[px, py, 1], [px, py, 1.9], [px * .7, py * .7 - .3, 3], [px * .45, py * .4 - 1.3, 4.3]]; const [ga, gb] = wire2(P, .13, a, b), nm = wireName(d.w); ga.nm = nm; ga.nt = d.t || d.n || ''; add(ga, 'w' + a); if (gb) { gb.nm = nm; gb.nt = ga.nt; add(gb, 'w' + b); }})); for (const w in by) add(merge(...by[w]), 'w' + w); }); return S; };
