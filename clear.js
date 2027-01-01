// The very last build step on the real car: clears the places where larger parts cut into each other.
// World coordinates. Each line names the part, which pieces (a test on the piece's middle, or all) and what happens to its points.
// tests/pairs.py lists what still overlaps. Add a line here instead of moving things in the older files.
const Clear = (S, LOOK) => { if (!S.some(s => s.id === 'edfc')) return S; const { T, R, mul, merge, tube, ring } = G, I = T(0, 0, 0);
  const st = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, BX = new Map(), box = s => { const o = BX.get(s); if (o && o.g === s.g && o.m === s.m) return o; const p = s.g.p, m = s.m, a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let k = 0; k < p.length; k += 3) { const X = p[k], Y = p[k + 1], Z = p[k + 2]; for (let r = 0; r < 3; r++) { const v = m[r] * X + m[4 + r] * Y + m[8 + r] * Z + m[12 + r]; if (v < a[r]) a[r] = v; if (v > b[r]) b[r] = v; } } const q = { g: s.g, m: s.m, a, b }; BX.set(s, q); return q; }, mid = s => { const { a, b } = box(s); return a.map((v, i) => (v + b[i]) / 2); };
  const pieces = (ids, f) => { const L = ids.split(' '); return S.filter(s => L.includes(s.id) && (!f || f(mid(s), s))); };
  // warp: every point p of the piece goes to fn(p). The piece keeps its own matrix, so moving parts still move
  const warp = (ids, fn, f) => { const w = [0, 0, 0]; for (const s of pieces(ids, f)) { const m = s.m, g = s.g, p = g.p, a0 = m[0], a1 = m[1], a2 = m[2], b0 = m[4], b1 = m[5], b2 = m[6], c0 = m[8], c1 = m[9], c2 = m[10], A = b1 * c2 - b2 * c1, B = b2 * c0 - b0 * c2, C = b0 * c1 - b1 * c0, D = c1 * a2 - c2 * a1, E = c2 * a0 - c0 * a2, F = c0 * a1 - c1 * a0, H = a1 * b2 - a2 * b1, J = a2 * b0 - a0 * b2, K = a0 * b1 - a1 * b0, d = a0 * A + a1 * B + a2 * C || 1; let q = null;
      for (let k = 0; k < p.length; k += 3) { const X = p[k], Y = p[k + 1], Z = p[k + 2], x = a0 * X + b0 * Y + c0 * Z + m[12], y = a1 * X + b1 * Y + c1 * Z + m[13], z = a2 * X + b2 * Y + c2 * Z + m[14]; w[0] = x; w[1] = y; w[2] = z; const t = fn(w, s); if (!t) continue; const e = t[0] - x, h = t[1] - y, l = t[2] - z; if (!e && !h && !l) continue; if (!q) q = new Float32Array(p);
        q[k] += (e * A + h * B + l * C) / d; q[k + 1] += (e * D + h * E + l * F) / d; q[k + 2] += (e * H + h * J + l * K) / d; }
      if (q) { const o = {}; for (const k in g) if (!/^(p|c|h|r|sh|ck)$/.test(k)) o[k] = g[k]; o.p = q; s.g = o; } } };
  // push: a soft dent or bulge, strongest at c and gone at r
  const push = (ids, c, r, d, f) => warp(ids, p => { const w = 1 - st(0, r, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])); return w ? [p[0] + d[0] * w, p[1] + d[1] * w, p[2] + d[2] * w] : null; }, (m, s) => { const { a, b } = box(s); return [0, 1, 2].every(i => c[i] > a[i] - r && c[i] < b[i] + r) && (!f || f(m, s)); }), both = (ids, c, r, d, f) => [-1, 1].forEach(k => push(ids, [c[0], c[1], c[2] * k], r, [d[0], d[1], d[2] * k], f));
  const move = (ids, d, f) => { for (const s of pieces(ids, f)) { const m = new Float32Array(s.m); for (let i = 0; i < 3; i++) m[12 + i] += d[i]; s.m = m; } };
  // cut: drops the triangles whose middle passes the test
  const cut = (ids, bad, f) => { for (const s of pieces(ids, f)) { const m = s.m, g = s.g, P = [], N = [], W = k => [0, 1, 2].map(r => m[r] * g.p[k] + m[4 + r] * g.p[k + 1] + m[8 + r] * g.p[k + 2] + m[12 + r]); for (let k = 0; k < g.p.length; k += 9) { const a = W(k), b = W(k + 3), c = W(k + 6); if (bad(a.map((v, i) => (v + b[i] + c[i]) / 3))) continue; for (let q = 0; q < 9; q++) { P.push(g.p[k + q]); N.push(g.n[k + q]); } } const o = {}; for (const k in g) if (!/^(p|n|c|h|r|sh|ck)$/.test(k)) o[k] = g[k]; o.p = P; o.n = N; s.g = o; } };

  // ---------- suspension
  // front upper arms: the two legs spread around the coil, and on the driver's side the pivot sits clear of the valve cover
  warp('uca', p => { const z = Math.abs(p[2]), w = st(44, 48, z) * (1 - st(55, 60, z)), k = p[2] < 0 ? 1 - st(47.5, 56, z) : 0, x = p[0] + 3.1; return [p[0] + Math.sign(x) * 1.95 * w * st(1, 4, Math.abs(x)), p[1], p[2] - 3.6 * k]; }, c => c[0] > -100);
  // the lower fork's pinch bolt stops short of the damper
  warp('forkpinch', p => p[0] > -7.6 ? [-7.6 + (p[0] + 7.6) * .42, p[1], p[2]] : null);
  // brakes: nothing that stays still may reach the spinning rotor. The dust shield is cut back where the caliper sits
  warp('padbracket caliper', p => { const z = Math.abs(p[2]), x = p[0], y = p[1] - 28.9, q = Math.hypot(x, y); return z > 72.7 && z < 78.4 && q < 12.5 && q > 9 ? [x * 12.5 / q, 28.9 + y * 12.5 / q, p[2]] : null; }, c => c[0] > -100);
  warp('slidepin', p => Math.abs(p[2]) > 72.5 ? [p[0], p[1], Math.sign(p[2]) * 72.5] : null, c => c[0] > -100);
  warp('dustshield', p => p[0] < -7.1 && p[1] > 21.5 && p[1] < 36.5 ? [-7.1, p[1], p[2]] : null, c => c[0] > -100);
  // rear arch lips and liners follow the tire instead of cutting into it
  warp('quarter fenderliner', p => { if (Math.abs(p[2]) < 64 || p[1] < 25) return null; const x = p[0] + 257, y = p[1] - 29.2, r = Math.hypot(x, y); if (r > 30.4 || r < 18) return null; const q = (30.4 - (30.4 - r) * .15) / r; return [-257 + x * q, 29.2 + y * q, p[2]]; }, c => c[0] < -190);
  // the quarter trim ends at the wheelhouse. The hidden part below that ran through the tire
  cut('quartertrim', p => Math.hypot(p[0] + 257, p[1] - 29.2) < 31);

  // ---------- under the hood
  // washer bottle: the body moves forward, out of the fender liner. Its neck stays put
  warp('washertank washerpump washerhose', p => { const w = p[2] < -49 ? st(14, 20, p[0]) : 0; return w ? [p[0] + 6.6 * w * (1 - st(33, 43.5, p[1])), p[1], p[2] + (p[1] > 44 ? .9 * st(44, 52, p[1]) * w : 0)] : null; });
  // coolant bottle: sits on the inner fender instead of through it and the frame rail
  warp('reservoir', p => [p[0] - 4, 44.9 + (p[1] - 33) * .62, p[2] + 2.4]); push('overflowhose', [33.4, 58.2, 49], 13, [-4, 2.6, 2.4]);
  push('upperhose', [20, 58, 23.5], 15, [0, -2.3, 0]);
  warp('headlightadj', p => p[0] < 62.8 ? [62.8 - (62.8 - p[0]) * .68, p[1], p[2]] : null, c => c[0] > 53);
  push('hood', [23, 71.5, -40.6], 10, [0, 1.7, 0]); push('hood', [3.5, 72.9, -56.3], 10, [0, .85, 0]);
  move('drier', [0, 0, 1.6]); push('acline', [56.4, 45.6, -37], 9, [0, 0, 1.6]);
  // the upper tie bar is pocketed for the backs of the headlights
  warp('radsupport', p => { const z = Math.abs(p[2]), w = st(44.5, 46.5, p[0]) * (1 - st(61.5, 63, p[0])) * st(34, 35.4, z) * (1 - st(52, 53.5, z)); return w && p[1] > 53.4 && p[1] < 57.4 ? [p[0], p[1] + (57.4 - p[1]) * .66 * w, p[2]] : null; });
  push('propvalve brakeline', [-34.3, 53.5, 51.8], 13, [0, 4.6, 0]);
  // the radiator's outer end stops short of the frame rail, the headlight and its bracket
  { const f = p => p[2] > 30 ? [p[0], p[1], 30 + (p[2] - 30) * .7] : null; warp('radiator', f); warp('radbush', f, c => c[1] < 20); }
  push('framerail', [-6, 43.6, -47], 5, [0, 0, -.45]); push('fenderliner', [18.8, 53.7, -59.2], 13, [0, 0, -1.5]); push('reservoir', [33.4, 54.8, 52.6], 7, [-1.1, 0, -.6]);
  push('batcable', [-2.8, 42.5, 9.8], 6, [0, .9, 0]); push('condenser', [59.7, 51.6, 0], 6, [0, -1.1, 0]); push('harness', [-38.2, 54.4, 17.6], 6, [-.4, 0, -.9]); push('wiperlink', [-38.8, 79, -57], 8, [0, -.9, 0]); move('crankseal', [0, 0, .55]);
  push('apron', [-4.6, 45, -46.6], 9, [0, 0, -1.5]);
  // room for the cam gears and the bolt heads under the timing covers
  warp('uppercover', p => { let z = p[2]; for (const [x, y] of [[7.8, 64.1], [18.2, 64.1], [19.1, 42.2]]) if (z < -42.6) z -= .85 * (1 - st(1.4, 3.6, Math.hypot(p[0] - x, p[1] - y))); if (z > -42.35 && z < -41.3) z = -42.35; const w = z > -42.9 ? st(57, 59, p[1]) : 0; return [p[0] + (p[0] < 5 ? -1.3 : p[0] > 21 ? 1.3 : 0) * w, p[1], z]; });
  warp('valvecover', p => { const w = (1 - st(-39.4, -37, p[2])) * st(65.5, 68.4, p[1]) * (1 - st(70.4, 72.2, p[1])); return w ? [p[0], p[1] + w, p[2]] : null; });
  push('acidler', [22, 32.6, -45.4], 3, [0, 0, -.7]);
  move('oilfilter', [0, 0, -.7]);
  push('wiperlink', [-37.6, 77.3, -36.6], 15, [0, 2, 0]);
  { const L = pieces('acline'); push('acline', [8, 46, 36], 14, [0, 3.4, 0], (m, s) => s === L[0]); push('acline', [8.7, 45.3, 33.9], 12, [0, 1.2, .8], (m, s) => s === L[3]); } push('controlhose', [-26.2, 59.5, -11.5], 9, [1.3, 0, -.6]); push('throttlecable', [-3.5, 67.8, -23], 10, [0, -.7, 0]); push('purgehose', [-14.5, 68, 1.8], 7, [0, .7, 0]);
  // the idle valve's wires go over the end of the intake, and the injector wiring lies on the fuel rail, not in it
  for (const s of S.filter(s => s.id === 'harness' && s.g.cl)) { const Q = s.g.cl[0], a = Q[0]; if (Math.hypot(a[0] + 24.4, a[1] - 61.1, a[2] + 8.1) < 1 && s.g.p.length > 300) { const c = mid(s); if (Math.abs(c[2] + 6.6) < 1.2 && c[1] > 62) { s.g = tube([[-24.4, 61.1, -8.1], [-23.6, 62.6, -7.4], [-21.4, 67, -5.8], [-17, 70.6, -4.6], [-12, 71, -4.4], [-7, 69.6, -4.6], [-3.4, 67.2, -5], [-1.8, 65.8, -5.1]], .42); s.m = I; } } }
  warp('harness', p => p[0] > -5 && p[0] < 2 && p[1] > 62.6 && p[1] < 67.5 && p[2] > -34 && p[2] < -2 ? [p[0] - .7 * st(62.6, 63.6, p[1]) * (1 - st(66.4, 67.5, p[1])), p[1] + 1.2 * st(63.4, 64.6, p[1]), p[2]] : null, c => c[1] > 55);

  // ---------- under the floor
  // a flat resonator, and the pipe under the crossmember a little lower
  { const w = p => st(-168, -158, p[0]) * (1 - st(-122, -112, p[0])); warp('resonator', p => [p[0], 11.8 + (p[1] - 13.1) * .6, p[2]]); warp('muffler', p => p[0] > -170 && p[0] < -110 ? [p[0], p[1] - 1.2 * w(p), p[2]] : null); }
  // the tank's front top edge steps down with the floor above it
  warp('tank', p => { const w = st(-180, -176.4, p[0]); return w && p[1] > 14 ? [p[0], p[1] - (p[1] - 14) * .62 * w * st(14, 16, p[1]), p[2]] : null; });

  // the four lines under the floor go through the crossmembers in rubber strips
  { const o = S.find(s => s.id === 'brakeline'); if (o) for (const [x, y] of [[-154.6, 16.6], [-145.4, 16.5], [-99.9, 15.75], [-92.1, 15.7]]) S.push({ ...o, g: G.box(.6, 1.6, 7.2, .2), m: T(x, y, -19.35), c: LOOK.rubber }); }

  // ---------- inside
  push('hoodpull', [-62, 56, -61.2], 13, [0, 0, 2.7]);
  { const near = c => c[0] > -72 && c[0] < -44 && c[2] > 60 && c[2] < 70 && c[1] > 34 && c[1] < 54; move('ecu', [0, 0, -.8]); push('harness connector', [-57, 44, 64], 14, [0, 0, -.8], near); }
  warp('cabfuse', p => { const w = st(56, 62, p[1]) * st(-64, -59, p[0]); return w ? [p[0] + 1.2 * w, p[1], p[2] - 4.2 * w] : null; });
  push('brakeline', [-218.4, 37.8, 25.6], 8, [0, -.7, 0]); push('gaspedal', [-58, 70.3, -21.8], 7, [0, 0, 1.2]); push('floorduct', [-61, 46, -12], 5, [0, -.7, 0]); both('bpillar', [-174.4, 59.6, 75.7], 9, [-2.2, 0, 0]);

  // ---------- under the smoother rear shoulder and front fender
  both('pillartrim cargotrim quarterinner', [-297, 90, 69], 15, [2.5, -1.2, -3.4]); both('tailgate', [-309, 88, 56], 7, [1.3, -1, 0], (m, s) => s.c === LOOK.paint && box(s).a[0] > -319.5);
  cut('tailgate', p => Math.abs(p[2]) > 55.4 && p[1] > 89 && p[0] > -304, (m, s) => s.c === LOOK.void); cut('roof', p => p[0] < -292.5 && p[1] < 94.4 && Math.abs(p[2]) > 50);
  both('headlightbracket', [43, 59, 67], 8, [0, -1.5, -1.1]); for (const k of [-1, 1]) { move('headlightbolt', [0, -1.45, -1.05 * k], c => c[2] * k > 64 && c[1] > 57 && c[0] > 38 && c[0] < 47); move('gascap', [0, 0, 1.6 * k], c => c[2] * k > 50); }
  if (globalThis.EGS?.drop) warp('fueldoor', p => p[1] > 78 && p[0] > -290 && p[0] < -260 ? [p[0], p[1], p[2] + EGS.drop(p[0], p[1])] : null);
  both('radsupport', [56.1, 13.4, 48.2], 8, [-.5, .5, 0]);
  move('apron', [0, -1.4, 0], (c, s) => s.c === LOOK.steel && c[0] > 28 && c[0] < 34 && c[1] > 65);

  // ---------- fasteners
  // one of the bell housing bolts was in the same hole as the lower starter bolt, which does both jobs
  { const L = S.filter(s => s.id === 'bellbolt'); if (L.length === 9) S.splice(S.indexOf(L[3]), 1); }
  // one dash bolt was in the middle of the heater duct, holding nothing
  { const q = pieces('dashbolt', c => Math.hypot(c[0] + 60, c[1] - 47, c[2] + 12) < 3)[0]; if (q) S.splice(S.indexOf(q), 1); } move('washerpump', [.15, 0, -.2]); push('washerpump', [39, 28.6, -69.4], 7, [-.2, -1.25, .2], (m, s) => box(s).b[1] - box(s).a[1] > 12);
  // the middle screw of the door latch clears the striker loop, and the oil pickup clears the first main bolt
  for (const k of [-1, 1]) move('latchscrew', [-.04, 0, -1.7 * k], c => c[2] * k > 0 && Math.abs(c[1] - 60) < 1.2);
  // the latch's opening lines up with the loop on the door pillar
  warp('doorlatch', p => { const z = Math.abs(p[2]); return p[0] < -172 && p[1] > 58.8 && p[1] < 62.6 && z > 71 && z < 74.5 ? [p[0], p[1], Math.sign(p[2]) * (z + 2.45)] : null; }, (m, s) => s.g.p.length !== 0);
  push('oilpickup', [9, 23.8, -35.8], 5, [-1, -1.3, -.2]);  warp('oilpickup', p => p[1] > 22 && p[0] > 7.3 ? [7.3, p[1], p[2]] : null);
  // front brake hose fitting: caliper, washer, hose eye, washer, bolt head, in that order and all on one line
  for (const k of [-1, 1]) { const on = c => c[0] > -100 && c[2] * k > 0, X = -11.3, Y = 35.1, at = z => mul(T(X, Y, z * k), R(90, 0, 0)), b = pieces('banjo', on)[0], h = pieces('brakehose', on)[0], cal = pieces('caliper', on)[0], ws = pieces('banjowasher', on); if (!b || !h || !cal || ws.length !== 2) continue;
    const p = b.g.p; let q = 0, y0 = 1e9; for (let i = 0; i < p.length; i += 3) q = Math.max(q, Math.hypot(p[i], p[i + 2])); for (let i = 0; i < p.length; i += 3) if (Math.hypot(p[i], p[i + 2]) > q * .8) y0 = Math.min(y0, p[i + 1]);
    const m = new Float32Array(b.m); m[14] += 67.23 * k - (m[14] + m[6] * y0); b.m = m; [68.47, 67.31].forEach((z, i) => { ws[i].g = ring(.95, .56, .16, 30); ws[i].m = at(z); });
    push('brakehose', [-10.6, 35, 66.7 * k], 9, [-1.9, .1, 1.15 * k], on);
    S.push({ ...cal, g: ring(1.1, .3, .9, 30), m: at(69), rgb: undefined }, { ...h, g: ring(1.02, .5, 1, 30), m: at(67.89), c: b.c }, { ...h, g: G.cyl(.8, 1.7, 22), m: mul(T(X - 1.75, Y, 67.89 * k), R(0, 0, 90)), c: b.c }); }
  // the starter's two bolts sit beside its body, each in its own ear, with room for a socket
  { const L = pieces('starterbolt'), st_ = pieces('starter')[0]; if (L.length === 2 && st_) { const g = []; [[2.7, .5], [0, -1.3]].forEach(([x, y], i) => { move('starterbolt', [x, y, 0], (m, s) => s === L[i]); const b = box(L[i]), c = [(b.a[0] + b.b[0]) / 2, (b.a[1] + b.b[1]) / 2]; g.push([G.box(3, 3, 1.3, 1.1), T(c[0], c[1], 4.1)]); }); S.push({ ...st_, g: merge(...g), m: I }); } }
  // flywheel bolt heads are flat, so they sit below the clutch disc
  warp('flybolt', p => p[2] > 3 ? [p[0], p[1], 3 + (p[2] - 3) * .5] : null);
  move('bleeder', [.5, -.5, 0], c => c[2] < 0); move('bleeder', [.5, -.5, 0], c => c[2] > 0);
  // the passenger side radiator bracket moves in, off the headlight bolt
  move('radbush', [0, 0, -3.4], c => c[1] > 50 && c[2] > 30); push('acline', [55.6, 48.4, -34], 7, [-1.2, 0, 1.6]); move('headlightbolt', [.8, 0, 0], c => c[0] > 55 && c[1] < 50 && c[2] > 0); both('radsupport', [43.6, 47.4, 63.4], 4, [0, -.7, 0]);
  return S; };
