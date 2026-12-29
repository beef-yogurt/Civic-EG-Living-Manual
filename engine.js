// The sound of the engine, worked out from how a B18C runs. No recordings.
// Four cylinders fire 1-3-4-2, one every half turn. Each one sends a burst down the header and a gulp through the intake.
// Short seamless loops are made at ten engine speeds, all locked to the same crank position, then blended and sped up as you rev.
// Four layers: exhaust and engine bay, each on and off the gas.
// VTEC: a Japanese Type R switches cams at 5,700 to 6,000 rpm, depending on its computer. A GS-R does it near 4,400.
const makeEngineSynth = () => {
  const KNOTS = [850, 1200, 1700, 2400, 3300, 4500, 5650, 5950, 7000, 8300], VT = 5800, TAU = Math.PI * 2;
  const rand = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // small filters
  const lp = (f, fs) => { const a = 1 - Math.exp(-TAU * f / fs); let y = 0; return x => y += a * (x - y); };
  const bp = (f, q, fs) => { const w = TAU * f / fs, al = Math.sin(w) / (2 * q), a0 = 1 + al, b = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return x => { const y = b * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
  // a pipe: sound runs to the open end, flips over, loses its highs and comes back
  const pipe = (sec, back, cut, fs) => { const n = Math.max(2, Math.round(sec * fs)), b = new Float32Array(n), f = lp(cut, fs); let i = 0; return x => { const y = x - back * f(b[i]); b[i] = y; i = (i + 1) % n; return y; }; };
  // one loop. gas: 1 pulling, 0 off the gas
  const loop = (rpm, gas, fs = 44100, cut = null) => {
    const cyc = 120 / rpm, N = Math.max(10, Math.round(1.7 / cyc)), len = Math.round(N * cyc * fs), spc = len / N, r = rand(rpm * 7 + gas), hi = rpm > VT, k = rpm / 8400;
    // every cylinder is a little different, and no two burns are the same. A cammy idle is the least even
    const cyl = [1, .955, 1.03, .975], rough = gas ? .05 + .10 * (1 - k) : .10 + .10 * (1 - k), burn = Array.from({ length: N * 4 }, (_, i) => cyl[i % 4] * (1 + (r() - .5) * 2 * rough)), late = Array.from({ length: N * 4 }, () => (r() - .5) * (.012 - .008 * k));
    const lag = [0, .00022, .00034, .00010];                       // header tubes are not quite the same length
    const noise = new Float32Array(len); for (let i = 0; i < len; i++) noise[i] = r() * 2 - 1;
    const exP = new Float32Array(len), inP = new Float32Array(len), tk = new Float32Array(len);
    const put = (a, at, d, f) => { const s = Math.floor(at), n = Math.ceil(d); for (let i = 0; i < n; i++) a[((s + i) % len + len) % len] += f((i + s + 1 - at) / d); };
    const blow = .0011 + .0009 * (1 - k), dur = Math.min(.5, .30 + .1 * k) * spc;
    for (let i = 0; i < N * 4; i++) { const at = (i / 4 + late[i]) * spc + lag[i % 4] * fs, A = burn[i] * (gas ? .62 + .38 * k : .30 - .06 * k) * (cut ? cut[i][0] : 1); if (cut && cut[i][1]) { /* unburnt fuel lights in the hot header: a hard, short bang */ const B_ = cut[i][1], w0 = spc * r() * .2; put(exP, at + w0, fs * .0075, u => B_ * (1 - Math.exp(-u * 60)) * Math.exp(-u * 7) * (1 + .5 * (r() * 2 - 1))); put(exP, at + w0 + fs * .0045, fs * .012, u => -B_ * .38 * Math.sin(Math.PI * u)); }
      // the valve cracks open: a sharp burst, then the piston pushes the rest out
      const n = blow * fs * 9; put(exP, at, n, u => { const t = u * 9; return A * t * Math.exp(1 - t); }); put(exP, at, dur, u => A * .34 * Math.sin(Math.PI * u) ** 2);
      // intake stroke, half a turn after the exhaust opens
      put(inP, at + spc * .29, spc * (hi ? .36 : .31), u => -(gas ? 1 : .22) * cyl[(i + 2) % 4] * (1 + (r() - .5) * .06) * Math.sin(Math.PI * Math.min(1, u)) ** (hi ? 1.2 : 1.7));
      // valves closing, injectors clicking
      for (const [o, v, w] of [[.08, .5, .0011], [.33, .42, .0010], [.19, .3, .0005]]) put(tk, at + spc * o, w * fs * 6, u => v * (.7 + r() * .6) * (r() * 2 - 1) * Math.exp(-u * 6)); }
    const X = pipe(.0032, .42, 3800, fs), Y = pipe(.0131, .34, 900, fs), M1 = lp(gas ? 1500 + 3000 * k : 900 + 900 * k, fs), M2 = lp(gas ? 2600 + 3400 * k : 1700, fs), body = bp(118, .8, fs), honk = bp(430, 1.4, fs), rasp = bp(2100, .9, fs), hiss = bp(1700, .5, fs), dc = lp(28, fs);
    const run1 = pipe(.0021, .55, 3200, fs), I1 = bp(hi ? 390 : 300, 1.1, fs), I2 = bp(hi ? 980 : 760, 1.5, fs), air = bp(1300, .6, fs), I3 = lp(hi ? 3600 : 2100, fs), T1 = bp(3400, .8, fs), T2 = bp(6200, 1.2, fs), dc2 = lp(40, fs), hum = bp(230, .7, fs);
    // tone, set by comparing with recordings of real four-cylinder cars: less boom, more bark in the middle
    const tone = () => { const a = bp(200, .8, fs), b = bp(720, .9, fs), c = bp(1450, .9, fs), d = bp(2900, .9, fs), G1 = -.55 * k, G2 = 2.6 - 1.2 * k, G3 = 2.1 + .5 * k, G4 = (gas ? .5 : .2) + 1.6 * k; return x => x + G1 * a(x) + G2 * b(x) + G3 * c(x) + G4 * d(x); }, toneE = tone(), toneB = tone();
    const ex = new Float32Array(len), bay = new Float32Array(len);
    // twice around: the first lap settles the pipes, the second one is kept, so the end meets the start
    for (let lap = 0; lap < 2; lap++) for (let i = 0; i < len; i++) { const w = noise[i], p = exP[i];
      const h = X(p), q = Y(h), s = q * 1.5, hard = Math.tanh(s * (gas ? 1.5 : 1.1)) / 1.25, m = M2(M1(hard)); let e = m * .85 + body(m) * .9 + honk(m) * (gas ? .55 : .25) + rasp(hard) * (gas ? .22 + .5 * k + (hi ? .14 : 0) : .10) + hiss(w) * Math.abs(q) * (gas ? .10 + .30 * k : .05); e -= dc(e);
      const g = run1(inP[i]), a = I1(g) * 1.6 + I2(g) * (hi ? 1.5 : .7) + I3(g) * .35 + air(w) * Math.abs(inP[i]) * (gas ? .22 + .3 * k : .08); let b = a * (gas ? .55 + (hi ? .5 : 0) : .5) + (T1(tk[i]) * 1.3 + T2(tk[i]) * .45) * (.09 + .3 * k) + hum(m) * .35; b -= dc2(b);
      e = toneE(e); b = toneB(b); if (lap) { ex[i] = e; bay[i] = b; } }
    return { ex, bay, len, rpm: N * 120 * fs / len, cycles: N }; };
  // two-step: the computer holds one speed by skipping sparks in quick bunches, and the skipped fuel goes bang in the exhaust
  const TWO = 4800, twoStep = fs => { const N = Math.max(10, Math.round(2.4 / (120 / TWO))), n = N * 4, r = rand(77), cut = Array.from({ length: n }, () => [0, 0]); for (let i = 0; i < n;) { const on = 3 + Math.floor(r() * 3), off = 5 + Math.floor(r() * 4); for (let j = 0; j < on && i + j < n; j++) cut[i + j] = [.6 + r() * .2, 0]; i += on; for (let j = 0; j < off && i + j < n; j++) cut[i + j] = [.02, j === 0 || j === 1 && r() < .35 ? 2.4 + r() * 2.2 : 0]; i += off; }
    // one length for the whole loop, the same way the others are built
    const L = loop(TWO, 1, fs, Array.from({ length: Math.max(n, 400) }, (_, i) => cut[i % n])); return { rpm: L.rpm, ch: [level(L.ex, .24), level(L.bay, .10)] }; };
  // even out how loud the loops are, but keep high revs louder than idle
  const level = (a, to) => { let s = 0; for (const x of a) s += x * x; const g = to / Math.sqrt(s / a.length || 1e-9); for (let i = 0; i < a.length; i++) a[i] = Math.tanh(a[i] * g * .9) / .9; return a; };
  const want = (rpm, gas) => { const k = Math.min(1, rpm / 8300); return { ex: gas ? .10 + .16 * k : .085 + .035 * k, bay: (gas ? .05 + .15 * k + (rpm > VT ? .035 : 0) : .042 + .035 * k) }; };
  const knot = (i, fs) => { const rpm = KNOTS[i], on = loop(rpm, 1, fs), off = loop(rpm, 0, fs), a = want(rpm, 1), b = want(rpm, 0); return { rpm: on.rpm, len: on.len, ch: [level(on.ex, a.ex), level(off.ex, b.ex), level(on.bay, a.bay), level(off.bay, b.bay)] }; };
  // how much of each loop to use at a given speed. The cam switch blends over 250 rpm instead of a whole step
  const mix = rpm => { const g = KNOTS.map(() => 0), n = KNOTS.length; if (rpm <= KNOTS[0]) g[0] = 1; else if (rpm >= KNOTS[n - 1]) g[n - 1] = 1; else { let i = 0; while (rpm > KNOTS[i + 1]) i++; const t = Math.log(rpm / KNOTS[i]) / Math.log(KNOTS[i + 1] / KNOTS[i]); g[i] = 1 - t; g[i + 1] = t; } return g; };
  // starting up: the solenoid clunks, the small geared motor whirs, each squeeze drags it down, then a few rough burns catch
  const starter = (sec = 1.25, fs = 44100) => { const n = Math.round(sec * fs), o = new Float32Array(n), r = rand(11), dc = lp(26, fs), room = pipe(.0061, .3, 1500, fs), box = bp(340, .9, fs), thump = lp(120, fs), suck = bp(520, .8, fs), grit = bp(2300, .7, fs), top = lp(5200, fs), pop1 = lp(1500, fs), pop2 = bp(150, .9, fs);
    // the whir is made of gear teeth, not one note: several pitches that all rise and sag together
    const tooth = [[1, .30], [2, .22], [3.02, .10], [4.9, .16], [5.06, .12], [9.8, .06], [14.7, .025]], ph = tooth.map(() => r()); let turn = 0, spd = 0, wob = 0; const fires = [.60, .73, .815, .885, .94, .985].map((f, k) => [f * sec, .35 + k * .13]);
    for (let i = 0; i < n; i++) { const t = i / fs, w = r() * 2 - 1, fire = fires.reduce((a, [f, v]) => t < f ? a : a + v * Math.exp(-(t - f) * 34) * Math.min(1, (t - f) * 900), 0), c = turn % 1, load = Math.exp(-(((c - .5) / .17) ** 2)), aim = (1 - .34 * load) * (1 + (t > fires[1][0] ? (t - fires[1][0]) * 1.1 : 0));
      spd += (aim - spd) * (1 - Math.exp(-(t < .16 ? 22 : 70) / fs)); turn += 8.6 * spd / fs; wob += (w - wob) * .0006; const f0 = 196 * spd * (1 + wob * .8); let whir = 0; tooth.forEach(([m, a], q) => { ph[q] += f0 * m / fs; whir += a * Math.sin(TAU * ph[q] + 1.1 * Math.sin(TAU * ph[q] * .5)); });
      const squeeze = Math.max(0, Math.sin(TAU * (c - .28))) ** 2, puff = Math.exp(-(((c - .74) / .06) ** 2)); let y = whir * (.42 + .34 * load) * (.88 + .24 * w) + grit(w) * .16 * spd + box(whir + w * .4) * .35 + thump(squeeze * 1.5 + w * .5 * load) * .9 + suck(w * puff) * 1.1;
      y += pop1(w * fire * .9 + fire * 1.4) * 1.3 + pop2(fire * 2.2 + w * fire) * 1.6; if (t < .05) y += grit(w) * Math.exp(-t * 130) * 3.4 + thump(1) * Math.exp(-t * 60) * 1.8;
      y = top(room(y)); y -= dc(y); o[i] = Math.tanh(y * 1.5) * .46 * Math.min(1, t * 200) * Math.min(1, (sec - t) * 14); } return o; };
  return { KNOTS, VT, TWO, loop, knot, mix, starter, twoStep };
};
const EngineSynth = makeEngineSynth();
if (typeof module !== 'undefined') module.exports = EngineSynth;
// plays it: follows the key, the gas pedal, the lessons and where you're looking from
const EngineSound = typeof document === 'undefined' ? null : (() => {
  let ac = null, K = [], ready = false, making = false, live = null, was = false, crank = null, rpm = 0, load = 0, last = 0, shown = 0, wob = 0, off = 0, bar = null, seat = [0, 0, 0];
  let hook = null, app = null; // what the rest of the page is doing, set up in app.js
  // worked out in the background, or a piece at a time where that isn't allowed, so the picture doesn't stutter
  const slow = () => { let i = 0; const next = () => { while (K[i]) i++; if (i >= EngineSynth.KNOTS.length) { ready = true; return; } K[i] = EngineSynth.knot(i, 44100); setTimeout(next, 30); }; next(); };
  const make = () => { if (making) return; making = true; const n = EngineSynth.KNOTS.length; try { const u = URL.createObjectURL(new Blob([`const S=(${makeEngineSynth})();for(let i=0;i<${n};i++){const k=S.knot(i,44100);postMessage([i,k],k.ch.map(c=>c.buffer))}`], { type: 'text/javascript' })), w = new Worker(u); let got = 0, bad = false; const fail = () => { if (bad || got) return; bad = true; w.terminate(); slow(); }; w.onmessage = e => { if (bad) return; K[e.data[0]] = e.data[1]; if (++got === n) { ready = true; w.terminate(); URL.revokeObjectURL(u); } }; w.onerror = fail; setTimeout(fail, 6000); } catch { slow(); } };
  const ctx = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch {} make(); return ac; };
  // browsers only allow sound after a tap, so get ready on the first one
  for (const e of ['pointerup', 'keydown']) addEventListener(e, () => { if (app?.mine && Snd.on()) ctx(); }, { passive: true });
  const buf = (d, rate = 44100) => { const b = ac.createBuffer(d.length, d[0].length, rate); d.forEach((x, i) => b.copyToChannel(x, i)); return b; };
  const start = () => { const t = ac.currentTime + .03, sum = ac.createGain(), sp = ac.createChannelSplitter(4), out = ac.createGain(), tone = ac.createBiquadFilter(), lim = ac.createDynamicsCompressor(), G4 = [0, 1, 2, 3].map(() => ac.createGain()), src = [], g = [];
    for (const n of [sum, ...K.map(() => { const q = ac.createGain(); g.push(q); return q; })]) { n.channelCount = 4; n.channelCountMode = 'explicit'; n.channelInterpretation = 'discrete'; } G4.forEach((n, i) => { n.gain.value = 0; sp.connect(n, i); n.connect(tone); }); sum.connect(sp); tone.type = 'lowpass'; tone.frequency.value = 9000; tone.connect(out).connect(lim).connect(ac.destination); lim.threshold.value = -9; lim.ratio.value = 6; out.gain.value = 0;
    K.forEach((k, i) => { const s = ac.createBufferSource(); k.buf ||= buf(k.ch); s.buffer = k.buf; s.loop = true; g[i].gain.value = 0; s.playbackRate.value = rpm / k.rpm; s.connect(g[i]).connect(sum); s.start(t); src.push(s); }); live = { src, g, G4, out, tone }; };
  // two-step button: up to the limit on full gas, then the limiter's bang-bang-bang until you let go
  let two = false, lim2 = null; const limOn = () => { if (lim2 || !live) return; K.two ||= (() => { const k = EngineSynth.twoStep(44100); k.buf = buf(k.ch); return k; })(); const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = K.two.buf; s.loop = true; v.gain.value = 0; v.gain.setTargetAtTime(1, ac.currentTime, .012); const sp = ac.createChannelSplitter(2), a = ac.createGain(), b = ac.createGain(), c = ac.createDynamicsCompressor(); c.threshold.value = -6; s.connect(sp); sp.connect(a, 0); sp.connect(b, 1); a.connect(v); b.connect(v); v.connect(c).connect(ac.destination); s.start(0, Math.random() * K.two.buf.duration); lim2 = { s, v, a, b }; }, limOff = () => { if (!lim2) return; const l = lim2; lim2 = null; l.v.gain.setTargetAtTime(0, ac.currentTime, .02); try { l.s.stop(ac.currentTime + .25); } catch {} };
  const stop = () => { limOff(); if (!live) return; const l = live; live = null; l.src.forEach(s => { try { s.stop(); } catch {} s.disconnect(); }); l.g.forEach(n => n.disconnect()); l.out.disconnect(); };
  const go = () => { if (crank || !ac) return; const s = ac.createBufferSource(), v = ac.createGain(); go.b ||= buf([EngineSynth.starter()]); s.buffer = go.b; v.gain.value = .8; s.connect(v).connect(ac.destination); s.start(); crank = { s, v }; };
  const noGo = () => { if (!crank) return; const c = crank; crank = null; c.v.gain.setTargetAtTime(0, ac.currentTime, .03); try { c.s.stop(ac.currentTime + .2); } catch {} };
  // what should be heard right now. Lessons that show a slowed-down engine stay quiet
  const now = () => { const scene = GA.rpm != null; if (scene) return { rpm: GA.rpm, on: GA.rpm > 300, scene }; const k = !!KEY.eng && app.run && !app.learn && !app.walk; if (two && THR.rpm > EngineSynth.TWO) THR.rpm = EngineSynth.TWO - 60 + 110 * Math.sin(performance.now() / 11); return { rpm: THR.rpm || 850, on: !!k }; };
  const tick = () => { requestAnimationFrame(tick); const t = performance.now(), dt = Math.min(.1, (t - last) / 1000 || .016); last = t; if (!hook) return; try { app = hook(); } catch { return; } buttons(); if (window.__still || !ac) return;
    const ok = Snd.on() && !document.hidden && app.mine && ac.state === 'running', w = now(), cr = KEY.at === 'ign' && KEY.st === 3; if (ok && cr) go(); else noGo();
    if (w.on && !was && !w.scene) { /* catches, flares up, then settles */ THR.rpm = 2150; rpm = 420; } if (w.on && !was && w.scene) rpm = w.rpm; was = w.on;
    if (!w.on && !live) return; if (w.on && !live) { if (!ok || !ready) return; off = 0; start(); }
    // speed: follows the needle, with the small wander every idle has
    const prev = rpm; wob += dt; if (w.on) { off = 0; const aim = w.rpm * (1 + (w.rpm < 1100 ? .009 : .002) * (Math.sin(wob * 5.1) + .6 * Math.sin(wob * 8.7 + 1))); rpm += (aim - rpm) * (1 - Math.exp(-dt * 16)); } else { off += dt; rpm = Math.max(170, rpm - rpm * dt * 2.6); if (off > .75) { stop(); return; } }
    // load: the engine pulls hardest while it's gaining speed
    const gain = (rpm - prev) / Math.max(dt, .004), pull = w.scene ? (gain > 60 ? .55 : gain < -60 ? 0 : .22) : THR.v > .02 ? Math.min(1, .3 + THR.v * .5 + Math.max(0, gain) / 9000) : gain < -250 ? 0 : .16; load += (pull - load) * (1 - Math.exp(-dt * (pull > load ? 14 : 9)));
    const at = ac.currentTime, m = EngineSynth.mix(rpm), set = (p, v, s = .02) => p.setTargetAtTime(v, at, s); live.src.forEach((s, i) => set(s.playbackRate, rpm / K[i].rpm)); live.g.forEach((g, i) => set(g.gain, m[i]));
    // where you're standing: tailpipe behind, intake in front, hood shut or open, or sitting inside
    let b = .5, near = 1, inside = 0; try { const e = app.eye; b = Math.max(0, Math.min(1, .5 + (-128 - e[0]) / 620)); near = Math.max(.45, Math.min(1.15, 430 / Math.max(260, app.d))); inside = e[0] < -45 && e[0] > -240 && Math.abs(e[2]) < 66 && e[1] < 118 && e[1] > 40 ? 1 : 0; } catch {}
    const hood = Motion.isOn('hood') || app.view === 1 ? 1 : .62, E = (.55 + .75 * b) * (inside ? .6 : 1), B = (1.15 - .75 * b) * hood * (inside ? .8 : 1), v = [load * E, (1 - load) * E, load * B, (1 - load) * B]; seat = [E, B, near]; live.G4.forEach((g, i) => set(g.gain, v[i], .03)); set(live.tone.frequency, inside ? 1500 : 4200 + 5800 * Math.max(b, hood), .08);
    const T2 = EngineSynth.TWO; if (two && ok && w.on && !w.scene && rpm > T2 - 260) limOn(); else limOff(); if (lim2) { set(lim2.a.gain, E * near * .95, .03); set(lim2.b.gain, B * near * .8, .03); } set(live.out.gain, (ok ? (w.on ? 1 : Math.max(0, 1 - off / .6)) * near * (w.scene ? .32 : .85) : 0) * (lim2 ? .16 : 1), lim2 ? .015 : .04); };
  // one button to start it, then hold to rev
  const buttons = () => { const t = performance.now(); if (t - shown < 120) return; shown = t; if (!bar) { const st = document.getElementById('stage'); if (!st) return; bar = document.createElement('div'); bar.id = 'revbar'; bar.innerHTML = '<button id="engbtn" type="button">Start engine</button><button id="revbtn" type="button" hidden>Hold to rev</button><button id="twobtn" type="button" hidden>Two-step</button><output id="revnum" hidden></output>'; st.append(bar); const [a, r, tw] = bar.children; tw.title = 'Hold it. The engine sits at one speed and pops, like a car waiting to launch.';
      a.onclick = () => { if (Snd.on()) ctx(); if (KEY.at === 'ign' && KEY.st > 2) { KEY.st = 4; KEY.tap('ign'); } else { if (KEY.at !== 'ign') KEY.tap('ign'); while (KEY.st < 3) KEY.tap('ign'); } Grab.X.changed?.(); };
      const hold = (v, r = bar.children[1]) => { if (v ? !KEY.eng : !r.dn) return; r.dn = v; two = v && r === tw; r.classList.toggle('on', v); const q = Motion.st.thr ||= { v: 0, to: 0 }; q.to = v ? 1 : 0; q.d = v ? .35 : .18; Motion.start(); Grab.X.changed?.(); };
      for (const q of [r, tw]) { q.onpointerdown = e => { e.preventDefault(); q.setPointerCapture?.(e.pointerId); hold(true, q); }; for (const k of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) q.addEventListener(k, () => hold(false, q)); q.oncontextmenu = e => e.preventDefault(); q.onkeydown = e => { if (/^( |Enter)$/.test(e.key)) { e.preventDefault(); if (!e.repeat) hold(true, q); } }; q.onkeyup = () => hold(false, q); } }
    const [a, r, tw, n] = bar.children, hide = !app.mine || app.learn || app.walk || app.busy, run = !!KEY.eng && app.run, cr = KEY.at === 'ign' && KEY.st === 3; if (bar.hidden !== hide) bar.hidden = hide; const s = cr ? 'Starting' : run ? 'Turn off' : 'Start engine'; if (a.textContent !== s) a.textContent = s; r.hidden = tw.hidden = n.hidden = !run; if (run) { n.textContent = (Math.round((THR.rpm || 850) / 50) * 50).toLocaleString('en-US') + ' rpm'; n.classList.toggle('vtec', THR.rpm > EngineSynth.VT); } };
  requestAnimationFrame(tick);
  return { hook: f => { hook = f; }, get state() { return { two: !!lim2, rpm, load, seat, live: !!live, ready, ac: ac?.state }; } };
})();
