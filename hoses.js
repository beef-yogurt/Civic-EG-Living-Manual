// Hoses, their fittings and their clamps. World coordinates in cm: x forward, y up, z to the passenger side.
// Every hose starts and ends on a real fitting that is modeled too, so nothing hangs in the air.
const HoseKit = (() => {
  const { T, R, mul, merge, tube, lathe, cyl, ring, box, bolt, nut, sheet, beam } = G, I = T(0, 0, 0), PI = Math.PI, sub = (a, b) => a.map((v, i) => v - b[i]), len = v => Math.hypot(...v), nrm = v => { const l = len(v) || 1; return v.map(q => q / l); };
  // smooth curve through the points
  const curve = (P, n = 7) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const [a, b, c, d] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1, 2].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } } return [...o, P[P.length - 1]]; };
  // matrix with +y along d
  const on = (p, d) => { const y = nrm(d), u = Math.abs(y[1]) > .9 ? [1, 0, 0] : [0, 1, 0], x = nrm([u[1] * y[2] - u[2] * y[1], u[2] * y[0] - u[0] * y[2], u[0] * y[1] - u[1] * y[0]]), z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; return new Float32Array([...x, 0, ...y, 0, ...z, 0, ...p, 1]); };
  // pipe stub with a raised bead that keeps the hose from slipping off. p is where it leaves the part, l how long it is
  const barb = (p, d, r, l = 2.6) => [lathe([[0, -1.5], [r * 1.3, -1.5], [r * 1.3, .1], [r * .92, .2], [r * .92, l - .7], [r * 1.05, l - .45], [r * .92, l - .1], [r * .7, l], [r * .7, l - .5], [0, l - .5]], 26), on(p, d)];
  // spring clamp: a wide steel band with two bent ears you squeeze with pliers
  const spring = (R0, w) => { const a0 = 16 / 57.3, t = .13, prof = v => { const q = v * 4; return q < 1 ? [0, -w / 2 + w * q] : q < 2 ? [t * (q - 1), w / 2] : q < 3 ? [t, w / 2 - w * (q - 2)] : [t * (4 - q), -w / 2]; }, band = sheet((u, v) => { const a = a0 + u * (2 * PI - 2 * a0), [r, y] = prof(v); return [(R0 + r) * Math.cos(a), y, -(R0 + r) * Math.sin(a)]; }, 44, 8), h = Math.max(.55, R0 * .5), ear = (s, y, wy) => { const a = s * a0, c = Math.cos(a), n = -Math.sin(a), P = [[R0 * c, y, R0 * n], [(R0 + h * .35) * c, y, (R0 + h * .35) * n + s * .02], [(R0 + h * .8) * c, y, (R0 + h * .8) * n - s * h * .18], [(R0 + h) * c, y, (R0 + h) * n - s * h * .55]]; return [beam(P, wy, .13, [0, 1, 0], 5), I]; }; return merge([band, I], ear(1, 0, w * .42), ear(-1, w * .33, w * .26), ear(-1, -w * .33, w * .26)); };
  // worm drive clamp: slotted band, screw housing, hex head screw and a short loose tail
  const worm = (R0, w) => { const t = .1, steel = [], dark = []; steel.push([lathe([[R0, -w / 2], [R0 + t, -w / 2], [R0 + t, w / 2], [R0, w / 2], [R0, -w / 2]], 72), I]); const R1 = R0 + t * 2.2, tail = sheet((u, v) => { const a = -.55 + u * 1.75, r = R1 + (u > .82 ? (u - .82) * 1.4 : 0); return [r * Math.cos(a), (v - .5) * w * .96, -r * Math.sin(a)]; }, 26, 2); steel.push([tail, I]); for (let k = 0; k < 13; k++) { const a = -.42 + k * .125; dark.push([box(.05, w * .52, .07, .01), mul(R(0, a * 57.3, 0), T(R1 + .03, 0, 0), R(28, 0, 0))]); }
    const H = R0 + .42, m = mul(R(0, 14, 0), T(H, 0, 0)); steel.push([box(.62, w * 1.02, 1.5, .16), m], [box(.2, w * 1.1, 1.1, .06), mul(m, T(-.32, 0, 0))]); steel.push([cyl(.3, 2.3, 20), mul(m, T(.06, 0, .3), R(90, 0, 0))], [nut(.62, .5), mul(m, T(.06, 0, 1.55), R(90, 0, 0))], [cyl(.42, .12, 22), mul(m, T(.06, 0, 1.26), R(90, 0, 0))]); dark.push([box(.08, .5, .1, .01), mul(m, T(.06, 0, 1.82))]); return [merge(...steel), merge(...dark)]; };
  // little wire clamp for vacuum and fuel hoses
  const wire = R0 => { const P = [], n = 40; for (let i = 0; i <= n; i++) { const a = .3 + i / n * (4 * PI - .6); P.push([(R0 + .07) * Math.cos(a), -.16 + .32 * i / n, -(R0 + .07) * Math.sin(a)]); } const e = (p, s) => [p, [p[0] * 1.35, p[1], p[2] * 1.35 + s * .1], [p[0] * 1.6 + .1, p[1], p[2] * 1.5 + s * .34]]; return merge([tube(P, .075, 5), I], [tube(e(P[0], -1), .075, 8), I], [tube(e(P[n], 1), .075, 8), I]); };
  const clampAt = (P, R0) => { let s = 0, k = 0; const off = Math.max(.9, R0 * 1.05); while (k < P.length - 2 && s + len(sub(P[k + 1], P[k])) < off) { s += len(sub(P[k + 1], P[k])); k++; } const d = sub(P[k + 1], P[k]), f = Math.min(1, (off - s) / (len(d) || 1)); return on(P[k].map((v, i) => v + d[i] * f), d); };
  const clamp = R0 => R0 < .72 ? wire(R0) : spring(R0, Math.min(1.35, .5 + R0 * .48));

  // the hoses. id, material, points, radius, [start fitting, end fitting], explode offset. A fitting is [point on the part, direction out, length]
  const engine = () => { const L = [], H = (id, look, P, r, f0, f1, e, c = 3) => L.push({ id, look, P: curve(P), r, f: [f0, f1], e, c });
    // heater: hot water leaves the back of the head, passes the valve on the firewall, runs through the heater core and comes back to the thermostat housing
    H('heaterhose', 'black', [[3.4, 53.4, 5.2], [.6, 53.3, 7.4], [-4, 52.6, 9.4], [-13, 51.4, 9.8], [-24, 51.6, 8.6], [-31, 52.4, 7.4], [-35, 52.6, 7]], 1, [[4.8, 53.4, 3.6], [-.66, 0, .75], 2.4], [[-36.6, 52.6, 7], [1, 0, 0], 2.2], [-18, 70, 14]);
    H('heaterhose', 'black', [[-40.6, 52.6, 7], [-42.4, 52.6, 7], [-44.6, 52.6, 7]], 1, [[-39, 52.6, 7], [-1, 0, 0], 2.2], [[-46.4, 52.6, 7], [1, 0, 0], 2.4], [-18, 70, 14]);
    H('heaterhose', 'black', [[-44.4, 52.6, 11.4], [-39, 52.2, 11.6], [-30, 50, 12.6], [-18, 48.6, 13.4], [-6, 48, 12.8], [3, 48, 9.6], [8.6, 47.8, 6.8]], 1, [[-46.4, 52.6, 11.4], [1, 0, 0], 2.4], [[11.2, 47.7, 6.2], [-1, .03, .12], 2.8], [-18, 70, 14]);
    // small coolant hoses that keep the throttle body and idle valve from icing up
    H('coolhose', 'black', [[-17, 56, -8.6], [-17.3, 54.2, -5], [-15, 53.6, 1], [-10.4, 53.2, 6], [-8.8, 53.1, 8]], .5, [[-17, 57.6, -9.4], [0, -.9, .42], 1.9], [[-8.7, 52, 9.6], [0, .55, -.83], 1.9], [-40, 48, 6]);
    H('coolhose', 'black', [[-11, 58.8, 3.4], [-11.2, 56.6, 5], [-12.6, 54.4, 7], [-13, 53.2, 8.2]], .5, [[-11, 60.4, 2.8], [0, -.94, .34], 1.9], [[-13, 51.9, 9.8], [0, .6, -.8], 1.9], [-40, 48, 6]);
    // crankcase breather, valve cover to intake pipe
    H('breatherhose', 'rubber', [[3.2, 70.6, 3.4], [2.6, 71, 6.4], [.4, 72.4, 10.4], [-2.8, 73.6, 14], [-4.9, 73.2, 16.6], [-5.5, 71.8, 17.5]], .85, [[3.4, 70.5, 1.2], [-.05, .04, 1], 2.4], [[-6.9, 67.4, 18.5], [.28, .93, -.22], 4.6], [-20, 110, 20]);
    // brake booster vacuum, with its one-way valve
    H('boosterhose', 'black', [[-28.8, 73.8, -31.4], [-25.6, 75, -29], [-20, 76, -23.6], [-15, 75.4, -18.8], [-12.6, 73.6, -17.5], [-12.4, 72, -17.4]], .75, [[-30.8, 73.4, -32.4], [.86, .2, .45], 2.2], [[-12.4, 70.2, -17.4], [0, 1, 0], 2.6], [-30, 80, -10]);
    // fuel: filter to rail, and the return from the pressure regulator
    H('fuelhose', 'black', [[-27.4, 71.4, -9.2], [-24, 72.6, -5], [-18, 72.6, .4], [-10, 72, 3.2], [-4, 69.4, 3], [-2, 66.8, 1.6]], .55, null, null, [-30, 96, 10], 0);
    H('fuelreturn', 'black', [[-5.6, 64.4, -38.6], [-9, 63.2, -40.6], [-15, 60.8, -39.4], [-23, 59, -34], [-29, 58.6, -25], [-32.4, 59.6, -15], [-33, 60.7, -11.2]], .5, [[-3.4, 65, -38.4], [-1, -.12, 0], 2.2], [[-33, 60.8, -9.4], [0, 0, -1], 2], [-30, 92, -6]);
    return L; };
  const metal = () => [
    // water outlet on the end of the head, under the distributor
    ['thermhousing', 'alu', merge([box(7.6, 5.4, .9, .4), T(7.6, 54.2, 1.9)], [sheet((u, v) => { const a = u * 2 * PI, r = 2.5 - .7 * v; return [7.2 + r * Math.cos(a) * (1.15 - .15 * v), 54 + r * Math.sin(a) - .4 * v, 2.2 + 2.6 * v]; }, 30, 8), I], ...[-1, 1].map(s => [bolt(.7, 1.4), mul(T(7.6 + s * 3, 54.2 + s * 1.7, 2.4), R(90, 0, 0))])), [-6, 40, 40]],
    // heater valve on the firewall. The cable from the temperature slider turns its little arm
    ['heatervalve', 'trim', merge([lathe([[0, -1.9], [1.5, -1.9], [1.75, -1.5], [1.75, 1.5], [1.5, 1.9], [0, 1.9]], 30), T(-37.8, 52.6, 7)], [box(3.4, .5, 4.4, .2), T(-37.8, 50.6, 7)]), [-10, 60, 20]],
    ['heatervalve', 'steel', merge([box(3.6, .22, .9, .1), T(-37.4, 54.8, 7.9)], [cyl(.35, 1, 16), T(-37.8, 54.9, 7)], [cyl(.22, .7, 12), T(-36.1, 55.1, 7.9)]), [-10, 60, 20], 'arm'],
    ['heatercable', 'cable', tube(curve([[-36.1, 55.2, 7.9], [-37.6, 55.6, 5.6], [-40.2, 56.6, 1], [-42.6, 57, -1.2], [-45.4, 57, -1.6]]), .24), [-14, 60, 24]],
    // banjo fittings at both ends of the fuel hose
    ['fuelhose', 'zinc', merge([ring(.95, .45, .7, 26), T(-28, 70.9, -10)], [bolt(1, 1.6), T(-28, 71.3, -10)], [ring(.95, .45, .7, 26), mul(T(-1.8, 65.2, .4), R(90, 0, 0))], [bolt(1, 1.6), mul(T(-1.8, 65.2, .9), R(90, 0, 0))], [cyl(.52, 1.3, 16), on([-27.7, 71, -9.6], [.4, .3, .5])], [cyl(.52, 1.4, 16), on([-1.9, 66, 1.1], [-.1, .8, .5])]), [-30, 96, 10]],
    // crimped plastic elbow for the booster hose
    ['boosterhose', 'trim', merge([lathe([[0, -1.1], [.9, -1.1], [1.1, -.8], [1.1, .8], [.9, 1.1], [0, 1.1]], 24), on([-22.8, 75.6, -26.4], [5.6, .7, 5.4])], [nut(2.2, 1.1), T(-12.4, 70.4, -17.4)]), [-30, 80, -10]]
  ];
  // everything, as finished pieces for the scene
  const build = LOOK => { const out = [], push = (id, look, g, e, tag) => { const s = { id, g, m: I, c: LOOK[look], e }; if (tag === 'arm') s.hold = () => { const q = 78 * HV.temp / 57.2958, c = Math.cos(q), n = Math.sin(q), m = new Float32Array([c, 0, -n, 0, 0, 1, 0, 0, n, 0, c, 0, 0, 0, 0, 1]); return G.mul(T(-37.8, 0, 7), m, T(37.8, 0, -7)); }; out.push(s); };
    for (const h of engine()) { push(h.id, h.look, tube(h.P, h.r), h.e); const fits = h.f.filter(Boolean).map(([p, d, l]) => barb(p, d, h.r, l)); if (fits.length) push(h.id, 'alu', merge(...fits), h.e); if (h.c) [h.P, [...h.P].reverse()].forEach(P => out.push({ id: 'hoseclamp', g: clamp(h.r), m: clampAt(P, h.r), c: LOOK[h.r < .72 ? 'steel' : 'zinc'], e: h.e })); }
    for (const [id, look, g, e, tag] of metal()) push(id, look, g, e, tag); return out; };
  return { build, clamp, worm, clampAt, curve, on, barb, REPLACED: /^(heaterhose|coolhose|breatherhose|boosterhose|fuelhose|fuelreturn)$/ };
})();
// Engine and gearbox mounts, bellhousing joint, dipstick tube, and block castings, all in world coordinates
const EngineFit = (() => {
  const { T, R, mul, merge, tube, lathe, cyl, ring, box, bolt, nut, sheet, beam } = G, I = T(0, 0, 0), PI = Math.PI, X90 = R(90, 0, 0), Z90 = R(0, 0, 90);
  // rubber bushing along local z: steel shell, rubber web with two gaps so it can flex, inner sleeve
  const bush = (r, l) => ({ shell: merge([ring(r, r - .35, l, 44), X90]), rubber: merge([ring(r - .3, r - 1, l * .82, 40), X90], [ring(1.75, .95, l * .9, 30), X90], [box((r - 1) * 2 + .3, 1.9, l * .8, .5), I], [box(1.8, (r - 1.6), l * .6, .4), T(0, -r * .62, 0)]), sleeve: merge([ring(1, .62, l + .7, 26), X90]) });
  const long = (l, h = 1.7) => [[bolt(h, l), I], [nut(h, 1), T(0, -l + .9, 0)], [ring(h * .85, .55, .22, 28), T(0, -l + 1.9, 0)]];
  const build = LOOK => { const o = [], add = (id, g, look, e, m = I) => o.push({ id, g, m, c: LOOK[look], e });
    const one = (id, c, r, l, rot, e) => { const B = bush(r, l), m = mul(T(...c), rot); add(id, B.shell, 'dark', e, m); add(id, B.rubber, 'rubber', e, m); add(id, B.sleeve, 'zinc', e, m); };
    { // side mount, timing belt end. Bolt runs front to back through the body bracket
      const c = [16.5, 58.3, -52], e = [0, 20, -96], q = R(0, 90, 0); one('sidemount', c, 3.4, 5, q, e);
      add('sidemount', merge([box(5.6, .7, 5.6, .25), T(16.5, 62, -51.8)], [box(4.4, 1.2, 3.6, .3), T(16.5, 61.4, -52)]), 'dark', e);
      for (const x of [14.4, 18.6]) { add('sidemount', cyl(.5, 3.4, 18), 'zinc', e, T(x, 63.9, -51.8)); add('sidemountnut', merge([nut(1.5, 1.05), I], [ring(1.15, .55, .2, 26), T(0, -.6, 0)]), 'gold', [0, 32, -96], T(x, 64.35, -51.8)); }
      add('sidemountnut', merge(...long(8.8)), 'gold', [30, 32, -96], mul(T(21.1, 58.3, -52), R(0, 0, -90)));
      for (const x of [13.4, 19.6]) add('sidemount', beam([[x, 53.8, -52.6], [x, 56, -52.4], [x, 58.3, -52], [x, 60.2, -52]], [8, 6.6, 4.6, 2.6], .5, [1, 0, 0], 6), 'dark', e);
      add('sidemount', box(8.4, .4, 9, .12), 'dark', e, T(17.2, 54.1, -52.8)); add('sidemountnut', bolt(1.2, 1.6), 'gold', [0, 32, -96], T(20.6, 54.7, -56)); add('sidemountnut', bolt(1.2, 1.6), 'gold', [0, 32, -96], T(20.6, 54.7, -49.6));
      // cast arm on the engine
      add('sidemount', merge([box(8, 1.4, 8.6, .5), T(16.5, 62.95, -51.2)], [beam([[16.4, 63.2, -46.6], [16, 58, -46.3], [13.6, 51, -46.1], [11.6, 45, -45.9], [11.4, 42, -45.9]], 1.2, [7.4, 6, 5.4, 6.6, 6.4], [1, 0, 0], 8), I], [beam([[16.5, 62.4, -49.6], [16.3, 60.4, -48], [15.9, 57.4, -47]], [.6, 2, .6], .9, [1, 0, 0], 6), I], ...[[9.6, 45.6], [14, 46.6], [11.6, 42]].map(([x, y]) => [bolt(1.3, 3), mul(T(x, y, -46.5), R(-90, 0, 0))])), 'alu', e); }
    { // gearbox mount on the frame rail
      const c = [4, 50, 41], e = [0, 26, 44], q = R(0, 90, 0); one('transmount', c, 3.5, 5, q, e);
      add('transmount', merge(...[.8, 7.2].map(x => [beam([[x, 43.6, 41], [x, 47, 41], [x, 50, 41], [x, 52, 41]], [9, 8, 5.4, 3], .5, [1, 0, 0], 6), I]), [box(10, .5, 9.4, .15), T(4, 43.95, 41)]), 'dark', e);
      for (const [x, z] of [[-.2, 37.6], [8.2, 37.6], [-.2, 44.4], [8.2, 44.4]].slice(0, 2)) add('transmountbolt', bolt(1.3, 2.4), 'gold', [0, 38, 44], T(x, 44.4, z));
      add('transmountbolt', merge(...long(8.6)), 'gold', [26, 38, 44], mul(T(8.6, 50, 41), R(0, 0, -90)));
      add('transmount', merge([beam([[12.4, 39.2, 31], [11.4, 41, 31.4], [8.6, 46, 33], [5.6, 49.6, 35.6], [4, 50.2, 38.4]], [7.6, 7, 5.4, 4.8, 4.6], [1.7, 1.8, 2, 2.2, 2.4], [0, .4, -1], 6), I], [box(9, 1, 11.4, .4), T(12.4, 38.7, 31)]), 'alu', e);
      [[9.4, 27], [15.4, 27], [12.4, 35]].forEach(([x, z]) => add('transmountbolt', bolt(1.4, 3), 'gold', [0, 38, 44], T(x, 39.4, z))); }
    { // rear mount: rubber in the crossmember bracket, cast T arm to the back of the block
      const c = [-15.4, 26, -8], e = [-34, -20, 0]; one('rearmount', c, 4, 5.6, I, e);
      add('rearmount', merge([box(13, .6, 9, .2), T(-15.4, 20.6, -8)], ...[-1, 1].map(s => [beam([[-15.4, 20.4, -8 + s * 3.7], [-15.4, 23.4, -8 + s * 3.7], [-15.4, 26, -8 + s * 3.7], [-15.4, 28, -8 + s * 3.7]], [11, 9, 6, 3.4], .5, [0, 0, 1], 6), I])), 'dark', e);
      add('rearmountbolt', merge(...long(9.6)), 'gold', [-34, -8, 24], mul(T(-15.4, 26, -3.6), X90));
      [[-20.6, -11], [-20.6, -5], [-10.2, -8]].forEach(([x, z]) => add('rearmountbolt', bolt(1.3, 2.8), 'gold', [-34, -8, 0], T(x, 21.2, z)));
      add('rearmount', merge([beam([[2.2, 30, -8], [-3, 30, -8], [-8, 29.8, -8], [-11.6, 28.6, -8]], [12, 7, 5, 4.8], [2.6, 2.3, 2.6, 2.4], [0, 1, 0], 6), I], [box(1.4, 5.2, 13, .4), T(-.3, 31, -8)]), 'alu', e);
      [-13, -3].forEach(z => add('rearmountbolt', bolt(1.4, 3), 'gold', [-34, -8, 0], mul(T(-1.1, 31, z), Z90))); }
    { // dipstick: steel tube pressed in the block, held to the head by a tab, blade reaches the oil
      const P = HoseKit.curve([[23.4, 33.4, -19], [24.7, 36.6, -19], [24.9, 42, -19], [25.1, 47, -19], [26.8, 52, -19], [27.1, 57, -19], [27.6, 62.6, -19]]), Z = HoseKit.on(P[P.length - 1], [.7, 5.6, 0]);
      add('dipsticktube', merge([tube(P, .5), I], [lathe([[.5, -.3], [.95, .2], [1, .75], [.8, .8], [.55, .3]], 24), Z], [ring(.95, .5, .5, 24), HoseKit.on(P[0], [1, .8, 0])], [box(1.9, .25, 1.6, .06), mul(T(25.7, 55.6, -18.2), Z90)], [box(3.2, 1.7, .25, .06), T(25.4, 55.6, -17.5)]), 'steel', [26, 20, 0]); add('dipsticktube', bolt(1, 1.6), 'gold', [30, 20, 0], mul(T(25.6, 55.6, -16.9), R(0, 0, -90)));
      const B = [[27.7, 63.2, -19], ...[...P].reverse(), [20, 29.4, -19], [16, 24, -19], [13, 16.4, -19]]; add('dipstick', beam(HoseKit.curve(B, 3), .52, .12, [0, 0, 1], 1), 'steel', [20, 60, 0]);
      add('dipstick', merge([lathe([[0, -.6], [.42, -.6], [.5, -.1], [.95, .1], [.95, .7], [.5, 1.1], [.42, 1.8], [0, 1.8]], 24), Z], [tube(Array.from({ length: 33 }, (_, i) => { const a = i / 32 * 2 * PI; return [28.1 + 1.25 * Math.cos(a), 66 + 1.6 * Math.sin(a), -19]; }), .34), I]), 'orange', [20, 60, 0]); }
    { // cast detail on the block: water jacket bulges round the four cylinders, freeze plugs, ribs, and the flange that meets the gearbox
      const zs = [-31.6, -22.8, -13.8, -5], wav = z => { let m = 0; for (const q of zs) m = Math.max(m, Math.sqrt(Math.max(0, 1 - ((z - q) / 4.6) ** 2))); return m; }, face = s => sheet((u, v) => { const z = -36.6 + 36.4 * (s > 0 ? u : 1 - u), y = 38 + v * 11, k = Math.min(1, 3.4 * Math.min(v, 1 - v)), d = -.3 + 1.25 * wav(z) * Math.sqrt(k) + .3 * k; return [13 + s * (8.55 + d), y, z]; }, 120, 14);
      add('block', merge([face(-1), I], ...zs.slice(0, 3).map((z, i) => [cyl(1.5, 1.2, 28), mul(T(22.2, 43.4, (z + zs[i + 1]) / 2), Z90)]), [tube([[23.2, 35.8, -37], [23.2, 35.8, -.6]], .85), I]), 'alu', [0, 0, 0]);
      add('block', merge(...zs.slice(0, 3).map((z, i) => [lathe([[0, -.1], [1.25, -.1], [1.4, .3], [1.62, .3], [1.62, 0], [1.7, 0]], 30), mul(T(22.75, 43.4, (z + zs[i + 1]) / 2), R(0, 0, -90))])), 'zinc', [0, 0, 0]);
    }
    return o; };
  return { build, REPLACED: /^(sidemount|sidemountnut|transmount|transmountbolt|rearmount|rearmountbolt|dipstick)$/ };
})();
