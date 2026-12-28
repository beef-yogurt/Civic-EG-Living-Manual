// The outside of every simple car. Panels are cut out of one smooth body shape, so neighbours always meet.
// The shape: a rounded outline seen from above (plan), with a side profile that pulls it in at the bottom and the top (inset).
const SimpleBody = (add, q) => {
  const { C, W2, WB, xF, xR, ws, OH, sill, belt0, TRad, drop, truck, EV, topH, rt, xb, deck, beltR } = q, wt = C.body === 'convertible' ? ws - (ws - q.wt) * .7 : q.wt, { box, lathe, cyl, tube, ring, sheet, T, R, S, mul, merge } = G, I = T(0, 0, 0), PI = Math.PI;
  const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); }, both = f => [-1, 1].forEach(f), Z90 = R(0, 0, 90);
  const pk = C.body === 'pickup', conv = C.body === 'convertible', jeep = C.body === 'jeep', tall = /^(suv|wagon|hatch)$/.test(C.body), old = C.years[1] < 1975, four = C.doors === 4;
  // a smooth line through points, x going down
  const line = P => { const n = P.length, d = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; return (b[1] - a[1]) / ((b[0] - a[0]) || 1); }); return x => { if (x >= P[0][0]) return P[0][1]; if (x <= P[n - 1][0]) return P[n - 1][1]; let i = 1; while (x < P[i][0]) i++; const a = P[i - 1], b = P[i], h = b[0] - a[0], t = (x - a[0]) / h, t2 = t * t, t3 = t2 * t; return a[1] * (2 * t3 - 3 * t2 + 1) + d[i - 1] * h * (t3 - 2 * t2 + t) + b[1] * (3 * t2 - 2 * t3) + d[i] * h * (t3 - t2); }; };

  // ---- the outline from above
  const x0f = 6, x0r = -WB - 8, aF = xF - x0f, aR = x0r - xR, nF = jeep ? 7 : truck ? 4.4 : old ? 3.6 : 2.9, nR = pk || jeep ? 8 : tall ? 4.6 : 3.7;
  const plan = x => x > x0f ? W2 * Math.max(0, 1 - Math.min(1, (x - x0f) / aF) ** nF) ** (1 / nF) : x < x0r ? W2 * Math.max(0, 1 - Math.min(1, (x0r - x) / aR) ** nR) ** (1 / nR) : W2;
  const phX = (end, x) => { const n = end > 0 ? nF : nR, u = cl(end > 0 ? (x - x0f) / aF : (x0r - x) / aR); return Math.atan2((1 - u ** n) ** (1 / n), u); }, phZ = (end, z) => { const n = end > 0 ? nF : nR, u = cl(Math.abs(z) / W2); return Math.atan2(u, (1 - u ** n) ** (1 / n)); };
  // ---- heights along the car
  const hf = belt0 * (jeep ? .97 : truck ? .93 : C.body === 'suv' ? .84 : C.fast ? .79 : .77), hump = C.fast ? 3 : 1.5;
  const belt = line([[xF, hf], [xF - 26, hf + (belt0 - hf) * .34], [lerp(xF, ws, .62), hf + (belt0 - hf) * .8], [ws, belt0 - .6], [ws - 100, belt0 + .8], [-WB + 20, lerp(belt0, beltR, .8) + hump * .4], [-WB - 20, beltR], [xR + 8, beltR - (deck ? 2.5 : 0)], [xR, beltR - (deck ? 3 : 0)]]);
  const AR = TRad + (truck || C.body === 'suv' ? 6 : 4.4), ay = TRad + drop, arch = x => { for (const c of [0, -WB]) { const d = AR ** 2 - (x - c) ** 2; if (d > 0) return Math.max(sill, ay + Math.sqrt(d)); } return sill; };
  // ---- how far the side leans in at each height. t: 0 at the sill, 1 at the bottom of the windows
  const sideIn = t => (truck ? 1.5 : 3.4) * cl((.34 - t) / .34) ** 1.6 + (jeep ? 1 : truck ? 3 : 5.6) * cl((t - .6) / .4) ** 2.2 + .5 * ss(.655, .7, t) * (jeep ? 0 : 1) + 1.1 * (jeep ? 0 : 1) * ss(.16, .2, t) * (1 - ss(.24, .42, t));
  const noseIn = t => (truck ? 3 : 7) * cl((.3 - t) / .3) ** 1.5 + (jeep ? 1 : truck ? 3 : C.fast ? 15 : 10) * cl((t - .5) / .5) ** 1.9;
  const tailTop = Math.max(2, (tall ? xb - xR : 4)), tailIn = t => 5 * cl((.3 - t) / .3) ** 1.5 + (pk || jeep ? .6 : tailTop) * cl((t - .62) / .38) ** 2;
  // a point on the body: which end, the angle around it, and the height
  const P = (end, ph, y, out = 0) => { const n = end > 0 ? nF : nR, a = end > 0 ? aF : aR, c = Math.max(0, Math.cos(ph)), s = Math.sin(ph), r = (c ** n + Math.abs(s) ** n) ** (-1 / n), u = c * r, w = s * r, x = end > 0 ? x0f + a * u : x0r - a * u; let nx = u ** (n - 1) / a, nz = Math.abs(w) ** (n - 1) / W2; const l = Math.hypot(nx, nz); nx /= l; nz /= l; const t = (y - sill) / (belt(x) - sill), k = nx * nx, d = lerp(sideIn(t), end > 0 ? noseIn(t) : tailIn(t), k) - out; return [x - end * nx * d, y, Math.sign(s || 1) * (W2 * Math.abs(w) - nz * d)]; };
  // the same by position along the car, for the sides
  const side = (x, y, s, out = 0) => x > x0f ? P(1, s * phX(1, x), y, out) : x < x0r ? P(-1, s * phX(-1, x), y, out) : [x, y, s * (W2 - sideIn((y - sill) / (belt(x) - sill)) + out)];
  const GP = .3, skin = (a, b, lo, hi, s, nu = 40, nv = 18) => { const cut = [a, ...[AR, -AR, AR - WB, -AR - WB].filter(x => x < a - 1 && x > b + 1), b]; return merge(...cut.slice(1).map((e, i) => [skin_(cut[i] - (i ? .01 : 0), e + (i < cut.length - 2 ? .01 : 0), lo, hi, s, Math.max(6, Math.round(nu * (cut[i] - e) / (a - b)) + 4), nv), I])); }, skin_ = (a, b, lo, hi, s, nu, nv) => sheet((u, v) => { const x = lerp(a, b, u), l = lo(x), h = Math.max(l, hi(x)); return side(x, lerp(l, h, v), s); }, nu, nv);
  const strip = (a, b, lo, hi, s, out) => sheet((u, v) => { const x = lerp(a, b, u), l = lo(x); return side(x, lerp(l, Math.max(l, hi(x)), v), s, out); }, 24, 4);

  // ---- roof line and windows
  const roof = line(conv ? [[ws - 5, belt0 + .6], [wt, OH - 3], [wt - 20, OH - 3]] : [[ws - 4, belt(ws) + .4], [lerp(ws, wt, .5), lerp(belt0, OH, .56)], [wt + 1, OH - 4], [wt - 16, OH - 1.2], [lerp(wt, rt, .42), OH - .2], [rt + 14, OH - (C.fast ? 4.5 : 2.4)], [rt, OH - (C.fast ? 7 : 4.6)], [lerp(rt, xb, .5), lerp(OH - 4.6, beltR, .5)], [xb, belt(xb) + .4]]);
  const zc = (x, y) => { const b = belt(x), t = cl((y - b) / Math.max(1, OH - b)); return lerp(Math.min(plan(x), side(x, b, 1)[2]) - (jeep ? 1 : 2.4), Math.min(topH, plan(x) - 4), t ** 1.12); };
  const TH = jeep ? 7 : 5, slopeAt = x => Math.hypot(1, (roof(x + 1) - roof(x - 1)) / 2), rail = x => Math.max(belt(x) + .6, roof(x) - TH * Math.min(2.2, slopeAt(x)));
  const pane = (a, b, lo, hi, s, out, look, id, e, nu = 26, nv = 8) => add(id, sheet((u, v) => { const x = lerp(a, b, u), l = lo(x), y = lerp(l, Math.max(l, hi(x)), v); return [x, y, s * (zc(x, y) + out)]; }, nu, nv), I, look, e);

  // ---- where the panels are cut
  const d0 = ws - 8, dEnd = pk ? xb + 4 : -WB + AR + 5, d1 = four ? lerp(ws - 4, dEnd - (pk ? 0 : 18), .53) : pk ? xb + .6 : Math.max(ws - 134, dEnd), d2 = pk ? xb + .6 : -WB + AR * .5, qs = four ? d2 : d1, bed0 = xb - 2;
  const byF = lerp(sill, hf, truck ? .6 : .52), xl = xF - (jeep ? 4 : truck ? 13 : 34), pl = phX(1, xl), zl = W2 * (jeep ? .52 : truck ? .6 : .5), p0 = phZ(1, zl);
  const lampLo = ph => byF + (truck || old ? 0 : 5.5 * ss(p0, pl, Math.abs(ph))), lampX = x => lampLo(phX(1, x));
  const ty0 = pk ? lerp(sill, belt0, .46) : lerp(sill, beltR, .5), ty1 = beltR - (tall ? 7 : 6), xt = xR + (pk ? 7 : tall ? 16 : 25), pt = phX(-1, xt), zt = W2 * (pk ? .8 : tall ? .7 : .58), pz = phZ(-1, zt);
  const DOOR = s => [0, 0, s * 96], FEN = s => [24, 0, s * 60], QUA = s => [-10, 0, s * 60], NOSE = [76, 0, 0], TAIL = [-96, 0, 0], sk = sill + 7.6;

  both(s => {
    // front fender: over the wheel, then along the top of the bumper up to the headlight
    const fLo = x => x > 0 ? Math.max(arch(x), x > AR * .5 ? Math.min(lampX(x), belt(x) - .4) : 0) : arch(x); add('fender', skin(xl - GP, d0 + GP, fLo, belt, s, 60, 20), I, 'paint', FEN(s));
    // doors
    const door = (a, b) => { add('door', skin(a, b, x => Math.max(sk + .3, arch(x)), belt, s, 34, 22), I, 'paint', DOOR(s)); add('door', skin(a, b, x => Math.max(sill, Math.min(sk, arch(x))), () => sk, s, 16, 4), I, 'black', DOOR(s));
      const hx = b + 13, hy = belt(hx) - 10.5, h0 = side(hx, hy, s, 1.5); add('handle', merge([box(14, 2.3, 1.5, .7), T(...h0)], ...[-5.4, 5.4].map(o => { const h = side(hx + o, hy, s, .4); return [box(2, 1.8, 2.4, .5), T(...h)]; })), I, 'paint', DOOR(s)); };
    door(d0 - GP, d1 + GP); if (four) door(d1 - GP, d2 + GP);
    // rear quarter, and the narrow bit around the tail light
    if (!pk) { add('quarter', skin(qs - GP, xt + GP, x => Math.max(arch(x), x < -WB - AR * .5 ? Math.min(ty0, belt(x)) : 0), belt, s, 60, 20), I, 'paint', QUA(s)); add('quarter', sheet((u, v) => { const ph = lerp(pt, pz, u); return P(-1, s * ph, lerp(ty1 + .3, belt(P(-1, ph, ty1)[0]), v)); }, 20, 6), I, 'paint', QUA(s)); }
    else { add('bed', skin(bed0, xt + GP, x => Math.max(arch(x), x < -WB - AR * .5 ? ty0 - 14 : 0), belt, s, 60, 20), I, 'paint', [-60, 40, 0]); }
    // dark behind the gaps between panels
    const jamb = (x, id, e) => add(id, strip(x + 1.8, x - 1.8, arch, belt, s, -1.1), I, 'black', e); jamb(d0, 'fender', FEN(s)); add('fender', strip(xl + 1.6, xl - 1.8, () => byF - 1, x => belt(x) - .4, s, -.9), I, 'black', FEN(s)); if (!pk) jamb(qs, 'quarter', QUA(s)); else jamb(xb - .8, 'frame', [0, 0, 0]); if (four) jamb(d1, 'frame', [0, 0, 0]);
    // wheel openings: a rolled edge, and the liner behind it
    for (const c of [0, -WB]) { const A0 = Math.asin(cl((sill - ay) / AR, -1, 1)), id = c ? pk ? 'bed' : 'quarter' : 'fender', e = c ? pk ? [-60, 40, 0] : QUA(s) : FEN(s), ap = u => { const a = lerp(A0, PI - A0, u); return [c + AR * Math.cos(a), ay + AR * Math.sin(a)]; };
      add(id, sheet((u, v) => { const [x, y] = ap(u), p = side(x, y, s, .25); return [x, y, p[2] - s * 2.6 * v]; }, 44, 2), I, truck && !pk || C.body === 'suv' ? 'black' : 'paint', e);
      if (C.body === 'suv' || jeep) add(id, sheet((u, v) => { const a = lerp(A0, PI - A0, u), r = AR + 5 * v, x = c + r * Math.cos(a), y = ay + r * Math.sin(a), b = Math.min(y, belt(x) - 1); return side(x, b, s, .3 + .9 * Math.sin(PI * cl(v, .02, .98)) + (jeep ? 9 * (1 - v) : 0)); }, 44, 6), I, 'black', e);
      add('fenderliner', sheet((u, v) => { const [x, y] = ap(u); return [x, y + .4, side(x, y, s, -1)[2] - s * (c && !truck ? 26 : 21) * v]; }, 30, 3), I, 'dark', e);
      add('fenderliner', sheet((u, v) => { const [x, y] = ap(u), f = lerp(1, .58, v), X = c + (x - c) * f, Y = ay + (y - ay) * f; return [X, Y, side(x, y, s, -1)[2] - s * (c && !truck ? 26 : 21)]; }, 30, 3), I, 'dark', e); }
    // mirror
    { const mx = d0 - 9, my = belt(mx) + 6.5, mz = zc(mx, my); add('mirror', merge([lathe([[0, 5.6], [4.6, 5], [7.4, 2.6], [8, 0], [7.6, -2.6], [7, -3.2], [0, -3.2]], 26), mul(T(mx - 1, my + 1, s * (mz + 12)), S(1, .74, 1.22), R(0, 0, -90))], [G.beam([[mx + 1, my - 5.6, s * (mz + .6)], [mx, my - 4, s * (mz + 5)], [mx, my - 1, s * (mz + 10)]], 4, 2), I]), I, 'paint', DOOR(s)); add('mirror', cyl(6.4, .3, 26), mul(T(mx - 4.4, my + 1, s * (mz + 12)), S(1, .74, 1.22), R(0, 0, -90)), 'chrome', DOOR(s)); }
    // windows
    if (!conv) { const wF = ws - 12, rEnd = pk || jeep ? xb + 7 : tall ? lerp(rt, xb, .3) + 3 : lerp(rt, xb, deck ? .42 : .3), lo = x => belt(x) + .5;
      // roof rail with the windshield post, all one strip
      add('roof', sheet((u, v) => { const x = lerp(ws - 4.2, xb + .3, u), r = roof(x), y = lerp(Math.min(rail(x), r), r, v); return [x, y, s * (zc(x, y) + .4)]; }, 90, 5), I, 'paint', [0, 60, 0]);
      // the post behind the last side window
      const cx = pk ? xb + 6 : jeep ? xb + 5 : rEnd, cl_ = x => belt(x) + .2; add('roof', sheet((u, v) => { const x0 = lerp(cx, xb + .3, u), y = lerp(cl_(x0), Math.max(cl_(x0), rail(x0) + .1), v); return [x0, y, s * (zc(x0, y) + .4)]; }, 16, 10), I, 'paint', [0, 60, 0]);
      const post = x => pane(x + 3.4, x - 3.4, lo, rail, s, .1, 'black', 'roof', [0, 60, 0], 3, 8), W = (a, b, id, e) => pane(a, b, lo, x => rail(x) + .3, s, -.5, 'glass', id, e);
      W(wF, d1 + 2, 'glass', DOOR(s)); post(d1); if (four) { W(d1 - 2, Math.max(d2 - 1, cx - 1), 'glass', DOOR(s)); if (!pk && d2 - 8 > cx) { post(d2 - 4); W(d2 - 6, cx - 1, 'glass', QUA(s)); } } else if (!pk && d1 - 8 > cx) W(d1 - 2, cx - 1, 'glass', QUA(s));
      // black trim at the bottom and around the glass
      add('door', sheet((u, v) => { const x = lerp(ws - 9, cx, u), b = belt(x), a = side(x, b, s), z = s * (zc(x, b + .8) + .25); return [x, b + 1.1 * v ** .6, lerp(a[2], z, v)]; }, 50, 4), I, 'black', DOOR(s)); add('roof', sheet((u, v) => { const x = lerp(ws - 9, cx, u), y = rail(x) - .9 + 1.2 * v; return [x, Math.max(belt(x) + .5, y), s * (zc(x, Math.max(belt(x) + .5, y)) + .5)]; }, 60, 2), I, 'black', [0, 60, 0]);
    } else { add('roof', merge([tube(Array.from({ length: 14 }, (_, i) => { const x = lerp(ws - 4, wt, i / 13), y = roof(x); return [x, y, s * zc(x, y)]; }), 1.9), I], ...(s > 0 ? [[tube(Array.from({ length: 15 }, (_, i) => { const z = lerp(-1, 1, i / 14); return [wt + 5 * (1 - z * z), roof(wt) + 1.4 * (1 - z * z), z * zc(wt, roof(wt))]; }), 1.9), I]] : [])), I, 'paint', [0, 60, 0]); add('door', sheet((u, v) => { const x = lerp(ws - 9, d1 - 2, u), b = belt(x), a = side(x, b, s); return [x, b + .8 * Math.sin(PI * v), a[2] - s * 7 * v]; }, 30, 4), I, 'black', DOOR(s)); add('quarter', sheet((u, v) => { const x = lerp(d1 - 2, xb + 1, u), b = belt(x), a = side(x, b, s); return [x, b + 1.2 * Math.sin(PI * v), a[2] - s * 14 * v]; }, 20, 5), I, 'paint', QUA(s)); }
    // headlight: clear lens, bright bowl behind it, turn signal at the outer end
    if (old || jeep) { const z = W2 * (jeep ? .6 : .74), y = lerp(byF, hf, .52), p = P(1, phZ(1, z), y); add('headlight', merge([lathe([[0, 2.2], [5.6, 1.6], [8, .3], [8.8, 0], [8.8, -3], [0, -3]], 36), R(0, 0, -90)]), T(p[0] + 1, y, s * z), 'lamp', [60, 14, 0]); add('headlight', ring(9.6, 8.6, 1.6, 40), mul(T(p[0] + .8, y, s * z), Z90), 'chrome', [60, 14, 0]); add('fbumper', sheet((u, v) => { const ph = lerp(p0, pl, u); return P(1, s * ph, lerp(byF, belt(P(1, ph, byF)[0]), v)); }, 16, 8), I, 'paint', NOSE); }
    else { const top = ph => belt(P(1, ph, byF)[0]) - .5, L = (a, b, y0, y1, out, look, nu = 24, nv = 10) => add('headlight', sheet((u, v) => { const ph = lerp(a, b, u); return P(1, s * ph, lerp(lampLo(ph) + y0, Math.max(lampLo(ph) + y0, top(ph) - y1), v), out - (out < -1 ? 4 * Math.sin(PI * u) * Math.sin(PI * v) : 0)); }, nu, nv), I, look, [60, 14, 0]);
      L(p0, lerp(p0, pl, .8), .4, .2, 0, 'lamp'); L(lerp(p0, pl, .8), pl, .4, .2, -.05, 'amber', 8, 8); L(p0, pl, 0, 0, -2.4, 'chrome', 26, 10); bowls(s, top); }
    // tail light, wrapped around the corner
    { const L = (a, b, y0, y1, out, look, nu = 18, nv = 8) => add('taillight', sheet((u, v) => { const ph = lerp(a, b, u); return P(-1, s * ph, lerp(y0, y1, v), out); }, nu, nv), I, look, [-56, 10, 0]), m = lerp(ty0, ty1, .34); if (pk) { L(pz, pt, ty0, belt0 - 6, 0, 'tail'); add('bed', sheet((u, v) => { const ph = lerp(pt, pz, u); return P(-1, s * ph, lerp(belt0 - 5.7, belt(xR), v)); }, 12, 3), I, 'paint', [-60, 40, 0]); } else { L(pz, pt, m + .3, ty1, 0, 'tail'); L(pz, pt, ty0 + .3, m - .3, 0, 'lamp'); L(pz, pt, m, ty1, -1.2, 'tail', 12, 4); L(pz, pt, ty0, m, -1.2, 'chrome', 12, 4); } }
  });
  // the two round reflectors inside a wrapped headlight
  function bowls(s, top) { for (const k of [.24, .56]) { const ph = lerp(p0, pl, k), y = lerp(lampLo(ph), top(ph), .5), p = P(1, s * ph, y, -3.4), r = Math.min(5.2, (top(ph) - lampLo(ph)) * .36); if (r > 1.6) add('headlight', merge([lathe([[0, .2], [r * .5, .5], [r * .82, 1.4], [r, 2.6], [r * 1.08, 2.6], [r * 1.08, 1.6]], 30), R(0, 0, -90)]), T(...p), 'chrome', [60, 14, 0]); } }

  // a chrome blade that stands off the body, for old cars
  function blade(end, pm, y0, y1, e, id) { add(id, sheet((u, v) => { const ph = lerp(-pm, pm, u), a = v * PI; return P(end, ph, lerp(y0, y1, (1 - Math.cos(a)) / 2), 1 + 4.5 * Math.sin(a) ** .6); }, 70, 12), I, 'chrome', e); }
  // ---- front end
  const pA = phX(1, AR * .62), nose = (z0, z1, y0, y1, out, nu, nv) => sheet((u, v) => { const z = lerp(z0, z1, u), ph = Math.sign(z || 1) * phZ(1, z); return P(1, ph, lerp(y0(z), y1(z), v), out); }, nu, nv), K = v => () => v;
  const yf = sill + (truck ? 6 : -1), bumpTop = ph => { const a = Math.abs(ph); return a < p0 ? byF : Math.min(lampLo(a), belt(P(1, a, byF)[0]) - .4); }, bmp = truck ? lerp(sill, byF, .12) : yf;
  add('fbumper', sheet((u, v) => { const ph = lerp(-pA, pA, u), xp = x0f + aF * Math.cos(ph) * ((Math.cos(ph) ** nF + Math.abs(Math.sin(ph)) ** nF) ** (-1 / nF)), hi = bumpTop(ph), lo = Math.min(hi, Math.max(bmp, xp < AR ? arch(xp) : 0)); return P(1, ph, lerp(lo, hi - .2, v), truck ? 3 * ss(0, .1, v) * (1 - ss(.86, 1, v)) : 0); }, 110, 26), I, truck && !jeep ? 'chrome' : jeep ? 'black' : 'paint', NOSE); if (old) blade(1, pA, lerp(sill, byF, .3), lerp(sill, byF, .72), NOSE, 'fbumper');
  const top0 = z => belt(P(1, phZ(1, z), byF)[0]), gz = W2 * (truck ? .56 : .4), gy0 = byF + (truck ? 1 : 1.6), gy1 = z => top0(z) - (truck ? 3 : 4.2);
  // the painted band the grille sits in
  both(s => add('fbumper', nose(s * gz, s * zl, K(byF), top0, 0, 10, 10), I, 'paint', NOSE)); add('fbumper', nose(-gz, gz, gy1, top0, 0, 40, 5), I, 'paint', NOSE); add('fbumper', nose(-gz, gz, K(byF), K(gy0), 0, 40, 3), I, 'paint', NOSE);
  if (EV) add('fbumper', nose(-gz, gz, K(gy0), gy1, 0, 40, 8), I, 'paint', NOSE); else { add('fbumper', nose(-gz, gz, K(gy0), gy1, -2.6, 30, 6), I, 'black', NOSE); const N = jeep ? 0 : truck ? 4 : 3, gh = gy1(0) - gy0; for (let i = 0; i < N; i++) { const y = gy0 + gh * (i + .5) / N; add('fbumper', nose(-gz, gz, K(y - .55), K(y + .55), -.3, 34, 2), I, truck || old ? 'chrome' : 'dark', NOSE); add('fbumper', sheet((u, v) => { const z = lerp(-gz, gz, u); return P(1, Math.sign(z || 1) * phZ(1, z), y + .55, -.3 - 2.2 * v); }, 34, 2), I, 'dark', NOSE); }
    if (jeep) for (let i = 0; i < 7; i++) { const z = lerp(-gz * .92, gz * .92, i / 6); add('fbumper', nose(z - 1.9, z + 1.9, K(gy0), gy1, 0, 4, 8), I, 'paint', NOSE); }
    both(s => add('fbumper', sheet((u, v) => { const y = lerp(gy0, gy1(gz), u), p = P(1, s * phZ(1, gz), y); return [p[0] - 2.8 * v, y, p[2]]; }, 8, 2), I, 'dark', NOSE)); }
  // lower air intake, fog lights and a chin
  if (!truck && !old) { const y0 = lerp(yf, byF, .16), y1 = lerp(yf, byF, .5), iw = W2 * .5; add('fbumper', sheet((u, v) => { const z = lerp(-iw, iw, u), e = Math.sqrt(1 - Math.abs(z / iw) ** 5), m = (y0 + y1) / 2; return P(1, Math.sign(z || 1) * phZ(1, z), lerp(m - (m - y0) * e, m + (y1 - m) * e, v), .12); }, 50, 6), I, 'black', NOSE); for (let i = 1; i < 3; i++) add('fbumper', nose(-iw * .93, iw * .93, K(lerp(y0, y1, i / 3) - .35), K(lerp(y0, y1, i / 3) + .35), .4, 34, 2), I, 'dark', NOSE);
    both(s => { const z = W2 * .67, y = lerp(yf, byF, .34), p = P(1, phZ(1, z), y, .1); add('fbumper', cyl(4.6, .8, 30), mul(T(p[0] - .2, y, s * z), R(0, -s * 30, 0), Z90), 'black', NOSE); add('fbumper', cyl(3.3, 1.1, 30), mul(T(p[0] + .1, y, s * z), R(0, -s * 30, 0), Z90), 'lamp', NOSE); });
    add('fbumper', sheet((u, v) => { const ph = lerp(-pA * .97, pA * .97, u), p = P(1, ph, yf + .6), b = P(1, ph, yf + .6, 1.6); return v < .5 ? [lerp(p[0], b[0], v * 2), yf + .5, lerp(p[2], b[2], v * 2)] : [b[0], yf + .5 - (v - .5) * 5, b[2]]; }, 60, 4), I, 'black', NOSE); }

  // ---- a lid whose edges follow the body: front rows follow the nose, the far row follows the glass
  const lid = (end, zCorner, xFar, bow, crown, line_) => { const pc = phZ(end, zCorner), topAt = ph => { return P(end, ph, belt(end > 0 ? x0f + aF * bas(end, ph) : x0r - aR * bas(end, ph))); }, xc = end > 0 ? x0f + aF * bas(1, pc) : x0r - aR * bas(-1, pc), far = side(xFar, belt(xFar), 1), near = topAt(pc);
    return sheet((u, v) => { const k = lerp(-1, 1, v), z = k * zCorner, a = topAt(Math.sign(k || 1) * phZ(end, z)), b = [xFar + bow * (1 - k * k), far[1], k * far[2]], ex = lerp(xc, xFar, u), e = side(ex, belt(ex), 1), l = [0, 1, 2].map(i => lerp(near[i], far[i], u)), g = .4, j = ss(0, .3, u), q4 = 1 - k ** 4; return [lerp(a[0], b[0], u) + e[0] - l[0], lerp(a[1], b[1], u) + e[1] - l[1] + crown * q4 * (.3 + .7 * j) + (line_ ? .55 * j * (ss(.5, .56, Math.abs(k)) - ss(.6, .72, Math.abs(k))) : 0), lerp(a[2], b[2], u) + k * (e[2] - l[2]) - k * g]; }, 44, 48); };
  function bas(end, ph) { const n = end > 0 ? nF : nR, c = Math.max(0, Math.cos(ph)), s = Math.abs(Math.sin(ph)); return c * (c ** n + s ** n) ** (-1 / n); }
  add('hood', lid(1, W2 * .8, ws + 1, 7, truck ? 4 : 4.6, true), I, 'paint', [-30, 110, 0]);
  // dark tray under the hood's rear edge, so there is no slot in front of the glass
  add('frame', sheet((u, v) => { const k = lerp(-1, 1, v), f = side(ws, belt(ws), 1); return [lerp(ws + 3, ws - 9, u) + 7 * (1 - k * k), belt(ws) + 3.6 * (1 - k ** 4) - 1 - 1.5 * Math.sin(PI * u), k * (f[2] - 1.5)]; }, 6, 24), I, 'black', [-10, 90, 0]);

  // ---- roof and glass
  const across = (x, z, y) => z * zc(x, y);
  if (!conv) { add('roof', sheet((u, v) => { const x = lerp(wt + 1, rt - 1, u), z = lerp(-1, 1, v), y = roof(x); return [x + 5 * (1 - z * z) * (1 - u) ** 3 - 4 * (1 - z * z) * u ** 3, y + 2.4 * (1 - z * z) + .05, across(x, z, y) * 1.004]; }, 40, 28), I, 'paint', [0, 60, 0]); }
  const bowF = truck ? 4 : 8; add('glass', sheet((u, v) => { const x = lerp(ws - 3, wt + .4, u), z = lerp(-1, 1, v), y = roof(x); return [x + (bowF - (bowF - 5) * u) * (1 - z * z), y + (.4 + 2 * u) * (1 - z * z) - .1, z * (zc(x, y) - .2)]; }, 20, 24), I, 'glass', [30, 70, 0]);
  if (!conv) { const bowR = pk || jeep ? 0 : 5; add('glass', sheet((u, v) => { const x = lerp(rt - .4, xb + 1, u), z = lerp(-1, 1, v), y = roof(x); return [x - (4 + (bowR - 4) * u) * (1 - z * z), y + 2.4 * (1 - u) * (1 - z * z), z * (zc(x, y) - .2)]; }, 20, 24), I, 'glass', [-60, 60, 0]);
    // dark ceramic edge around both screens
    for (const [a, b, w, e] of [[ws - 3, wt + .4, bowF, [30, 70, 0]], [rt - .4, xb + 1, -5, [-60, 60, 0]]]) for (const t of [0, 1]) add('glass', sheet((u, v) => { const f = t ? 1 - .06 * u : .06 * u, x = lerp(a, b, f), z = lerp(-1, 1, v), y = roof(x); return [x + (w > 0 ? w - (w - 5) * f : pk || jeep ? -4 * (1 - f) : -4 - f) * (1 - z * z), y + (w > 0 ? .4 + 2 * f : 2.4 * (1 - f)) * (1 - z * z) + .12, z * (zc(x, y) - .1)]; }, 2, 24), I, 'black', e); }

  // ---- back end
  const tail = (z0, z1, y0, y1, out, nu, nv) => sheet((u, v) => { const z = lerp(z0, z1, u); return P(-1, Math.sign(z || 1) * phZ(-1, z), lerp(y0(z), y1(z), v), out); }, nu, nv), topR = z => belt(x0r - aR * bas(-1, phZ(-1, z)));
  if (!pk) { const id = deck ? 'trunk' : 'tailgate', E = [-72, 0, 0]; add(id, tail(-zt + .3, zt - .3, K(ty0 + .3), topR, 0, 44, 22), I, 'paint', E); if (deck) add('trunk', lid(-1, W2 * .8, conv ? xb + 2 : xb - 1, conv ? 0 : -5, 2.2, false), I, 'paint', [-30, 90, 0]);
    if (!deck) add('tailgate', sheet((u, v) => { const k = lerp(-1, 1, v), z = k * W2 * .86, p = P(-1, Math.sign(k || 1) * phZ(-1, z), topR(z)), f = [xb + 1 - 5 * (1 - k * k), belt(xb) + .4, k * (zc(xb, belt(xb)) - .2)]; return [0, 1, 2].map(i => lerp(p[i], f[i], u)); }, 5, 40), I, 'paint', E);
    // plate: a blank panel with a light bar over it
    const py = lerp(ty0, ty1, .42), pp = P(-1, 0, py)[0]; add(id, box(.6, 13, 31, .3), T(pp - .5, py, 0), 'steel', E); add(id, box(2, 1.6, 36, .6), T(P(-1, 0, py + 9)[0] - .6, py + 9, 0), old ? 'chrome' : 'black', E);
    if (C.fast && !old) add(id, merge([G.beam([[xR + 11, belt(xR) + 6, -W2 * .6], [xR + 9, belt(xR) + 7, 0], [xR + 11, belt(xR) + 6, W2 * .6]], [11, 13, 11], [1.8, 2.2, 1.8], [0, 1, 0], 4), I], ...[-1, 1].map(s => [box(6, 6.4, 1.6, .6), T(xR + 11, belt(xR) + 2.7, s * W2 * .5)])), I, 'paint', E); }
  else { const fl = lerp(sill, belt0, .42), iw = W2 - 9, top = belt0; both(s => { add('bed', sheet((u, v) => { const x = lerp(bed0, xR + 4, u), a = side(x, belt(x), 1)[2]; return [x, belt(x) + .9 * Math.sin(PI * v), s * lerp(a, iw, v)]; }, 24, 4), I, 'black', [-60, 40, 0]); add('bed', sheet((u, v) => [lerp(bed0, xR + 4, u), lerp(fl, top, v), s * iw], 6, 3), I, 'paint', [-60, 40, 0]); add('bed', box(AR * 2.1, ay + AR - fl + 2, 18, 3), T(-WB, (fl + ay + AR + 2) / 2, s * (iw - 9)), 'paint', [-60, 40, 0]); });
    add('bed', merge([box(bed0 - xR - 4, 1.6, iw * 2, .4), T((bed0 + xR + 4) / 2, fl, 0)], ...Array.from({ length: 13 }, (_, i) => [box(bed0 - xR - 8, .8, 4.4, .3), T((bed0 + xR + 4) / 2, fl + 1.1, lerp(-iw + 8, iw - 8, i / 12))])), I, 'dark', [-60, 40, 0]); add('bed', box(3, top - fl, iw * 2 + 6, .8), T(bed0 - 1.6, (top + fl) / 2, 0), 'paint', [-60, 40, 0]);
    add('tailgate', tail(-zt + .4, zt - .4, K(ty0 - 2), topR, 0, 40, 14), I, 'paint', [-110, 40, 0]); add('tailgate', box(1, top - fl, zt * 2 - 1, .3), T(xR + 4.4, (top + fl) / 2, 0), 'paint', [-110, 40, 0]); add('tailgate', box(5, 1.2, zt * 2 - 1, .5), T(xR + 2.4, top + .3, 0), 'black', [-110, 40, 0]); add('tailgate', box(1.4, 5, 20, 1), T(P(-1, 0, top - 14)[0] - .3, top - 14, 0), 'black', [-110, 40, 0]);
    // back wall of the cab
    add('roof', sheet((u, v) => { const z = lerp(-1, 1, u), y = lerp(sill + 6, belt(xb) + .4, v); return [xb + .4, y, z * (side(xb, y, 1)[2] - .3)]; }, 12, 8), I, 'paint', [0, 60, 0]); }
  const pB = phX(-1, -WB - AR * .62), rTop = pk ? ty0 - 14.3 : ty0 - .3, rLo = pk ? sill + 4 : sill - 1;
  if (pk) { add('rbumper', sheet((u, v) => { const ph = lerp(-pt * 1.02, pt * 1.02, u); return P(-1, ph, lerp(rLo + 2, ty0 - 4, v), 3.4 * ss(0, .12, v) * (1 - ss(.86, 1, v)) + 1); }, 60, 14), I, 'chrome', TAIL); add('rbumper', sheet((u, v) => { const ph = lerp(-pt, pt, u), a = P(-1, ph, ty0 - 4, 2); return [a[0] + 9 * v, ty0 - 3.8, a[2] * (1 - .05 * v)]; }, 40, 2), I, 'black', TAIL); }
  else { add('rbumper', sheet((u, v) => { const ph = lerp(-pB, pB, u), xp = x0r - aR * bas(-1, ph), lo = Math.min(rTop, Math.max(rLo, xp > -WB - AR ? arch(xp) : 0)); return P(-1, ph, lerp(lo, rTop, v), ss(.1, .3, v) * (1 - ss(.82, 1, v))); }, 110, 24), I, jeep ? 'black' : 'paint', TAIL); if (old) blade(-1, pB * .96, lerp(sill, ty0, .42), lerp(sill, ty0, .74), TAIL, 'rbumper');
    if (!old && !jeep) { add('rbumper', tail(-W2 * .6, W2 * .6, K(rLo + .4), K(lerp(rLo, rTop, .3)), .7, 40, 4), I, 'black', TAIL); both(s => add('rbumper', tail(s * W2 * .62, s * W2 * .84, K(lerp(rLo, rTop, .4)), K(lerp(rLo, rTop, .5)), 1.3, 12, 2), I, 'tail', TAIL)); } }
  if (jeep) { add('tailgate', merge([lathe([[AR - 6, 9], [AR - 5, 8], [AR - 5, -8], [AR - 6, -9], [20, -8], [20, 8], [AR - 6, 9]], 44), Z90]), T(xR - 9, belt0 - 14, -8), 'rubber', [-120, 0, 0]); add('tailgate', merge([lathe([[0, 3], [19.6, 1], [20.4, 6], [20.4, -6], [0, -4]], 34), Z90]), T(xR - 11, belt0 - 14, -8), 'black', [-120, 0, 0]); }
  if (truck) both(s => add('frame', merge([tube([[xF - 14, TRad + 6, s * 36], [-20, TRad + 6, s * 38], [-60, TRad - 2, s * 44], [-WB + 60, TRad - 2, s * 44], [-WB + 10, TRad + 15, s * 44], [xR + 10, TRad + 10, s * 44]], 4), I], ...(s > 0 ? [-90, -170, -WB + 60].map(x => [box(8, 6, 88, 1.5), T(x, TRad - 2, 0)]) : [])), I, 'dark', [0, -44, 0]));
};
