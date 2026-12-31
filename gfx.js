// Picture settings: lighting moods with 360 degree HDR surroundings, quality levels, and the live tuning panel.
// render.js reads Gfx.S every frame. Nothing here touches the car itself.
const Gfx = (() => {
  const KEY = 'cp-gfx', load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  // on/off switches, then amounts. Every number is a multiplier or a plain value, and 'def' is the look the page ships with
  const DEF = { q: 'high', mood: 'garage', env: 1, envI: 1, bg: 1, key: 1, sh: 1, soft: 1, bias: 1, hard: 1, ao: 1, aoI: 1, aoR: 1, tone: 'aces', exp: 1, grade: 1, con: 1, sat: 1, temp: 0, tint: 0, vig: .12, bloom: 1, blI: 1, blT: 1, mat: 1, det: 1, peel: 1, spk: 1, dust: 0, fx: 1, mote: .5, beam: .5, gi: 1, rim: .5, fr: 1, fb: 1, dof: 0, dofA: 1, glide: 1 };
  const S = { ...DEF, ...load() };
  // dpr sharpness cap (wide screen, phone), msaa edge smoothing, sn shadow map size, ss shadow samples, fs floor shadow samples, na shading samples x 2, rf floor mirror, fr frames blended once the picture is still
  const Q = { low: { dpr: [1, 1], msaa: 2, sn: 1024, ss: 6, fs: 10, na: 4, rf: 0, fr: 8, pcss: 0, gi: 0, air: 0, motes: 90 }, medium: { dpr: [1.5, 1.3], msaa: 4, sn: 2048, ss: 10, fs: 16, na: 6, rf: 1, fr: 16, pcss: 1, gi: 1, air: 2, motes: 160 }, high: { dpr: [2, 1.6], msaa: 4, sn: 3072, ss: 14, fs: 24, na: 9, rf: 1, fr: 24, pcss: 1, gi: 1, air: 4, motes: 260 } };
  // id: which picture env() paints. 0 is the original studio, worked out by formula. k key light, r second light, dir points at the light, fl floor tint, w how wide shadows spread, ei brightness of the surroundings
  const MOODS = {
    studio: { n: 'Studio', id: 0, kd: [.34, .86, .38], k: [2.35, 2.291, 2.209], rd: [-.6, .38, -.62], r: [.76, .855, .95], fl: [1, 1, 1], w: 1, ei: 1, beam: 0 },
    garage: { n: 'Garage', id: 1, kd: [.26, .90, .34], k: [2.15, 2.13, 2.05], rd: [.86, .30, -.18], r: [1.0, 1.12, 1.3], fl: [1.02, 1.02, 1], w: 1.35, ei: 1 },
    sunset: { n: 'Sunset', id: 2, kd: [.58, .42, .62], k: [3.5, 2.15, 1.12], rd: [-.6, .5, -.6], r: [.36, .5, .85], fl: [1.05, .86, .74], w: .8, ei: 1, beam: 1.2 },
    cloudy: { n: 'Cloudy', id: 3, kd: [.15, .96, .2], k: [1.15, 1.2, 1.26], rd: [-.5, .7, -.5], r: [.5, .56, .62], fl: [.96, 1, 1.05], w: 2.6, ei: 1, beam: 0.25 },
    night: { n: 'Night', id: 4, kd: [.35, .82, -.42], k: [.95, 1.12, 1.55], rd: [-.75, .3, .5], r: [1.25, .45, .95], fl: [.42, .46, .62], w: 1, ei: 1, beam: 0.8 }
  };
  const own = { n: 'My photo', id: 9, kd: [.34, .86, .38], k: [2, 1.97, 1.9], rd: [-.6, .38, -.62], r: [.5, .55, .6], fl: [1, 1, 1], w: 1, ei: 1 }; let photo = null, rev = 0;
  const mood = () => S.mood === 'own' ? (photo ? own : MOODS.garage) : MOODS[S.mood] || MOODS.garage;
  // the surroundings, painted in real light units: a lamp is many times brighter than a wall, so it makes a crisp highlight
  const ENV = `float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return nz(p)*.5+nz(p*2.1)*.27+nz(p*4.3)*.15+nz(p*9.)*.08;}
  float bx(vec2 q,vec2 h,float s){vec2 d=abs(q)-h;return (1.-smoothstep(-s,s,d.x))*(1.-smoothstep(-s,s,d.y));}
  vec3 garage(vec3 d){vec3 lo=vec3(-520.,-110.,-400.),hi=vec3(520.,210.,400.),t=max(lo/d,hi/d);float m=min(t.x,min(t.y,t.z));vec3 p=d*m,c;
    if(m==t.y){if(d.y>0.){c=vec3(.40,.41,.42);float r=0.;for(int i=-1;i<=1;i++){vec2 q=p.xz-vec2(0.,float(i)*190.);q.x=mod(q.x+130.,260.)-130.;r+=bx(q,vec2(104.,9.),2.5);c+=vec3(.5)*exp(-abs(q.y)/46.);}c+=vec3(1.,.985,.95)*15.*r;}
      else c=vec3(.13,.132,.136);}
    else if(m==t.x){float h=(p.y+110.)/320.;c=mix(vec3(.30,.30,.31),vec3(.52,.53,.54),h);
      if(d.x>0.){float o=bx(p.zy-vec2(0.,-12.),vec2(235.,96.),3.);c=mix(c,mix(vec3(1.5,1.6,1.5),vec3(4.2,4.9,5.9),smoothstep(-70.,50.,p.y)),o);}
      else{c=mix(c,vec3(.34,.03,.02),bx(p.zy-vec2(-150.,-62.),vec2(95.,48.),2.));c=mix(c,vec3(.03),bx(p.zy-vec2(-150.,-62.),vec2(95.,1.2),1.)+bx(p.zy-vec2(-150.,-38.),vec2(95.,1.2),1.));c=mix(c,vec3(.05,.052,.056),bx(p.zy-vec2(140.,-30.),vec2(110.,80.),2.));}}
    else{float h=(p.y+110.)/320.;c=mix(vec3(.28,.285,.29),vec3(.50,.505,.51),h);float s=d.z>0.?1.:-1.;c=mix(c,vec3(.045,.047,.05),bx(p.xy-vec2(-170.*s,-60.),vec2(190.,50.),2.));c=mix(c,vec3(.45,.33,.2),bx(p.xy-vec2(-170.*s,-6.),vec2(196.,4.),1.5));
      if(s<0.)c=mix(c,vec3(3.,3.5,4.2),bx(p.xy-vec2(210.,95.),vec2(95.,34.),2.)*(.55+.45*step(4.,abs(p.x-210.))));else c=mix(c,vec3(.55,.10,.02),bx(p.xy-vec2(190.,70.),vec2(70.,26.),2.));}
    return c;}
  vec3 sunset(vec3 d){float y=d.y,az=dot(normalize(d.xz+1e-5),normalize(vec2(.58,.62)));vec3 s=mix(vec3(1.25,.62,.30),vec3(.20,.32,.62),smoothstep(-.02,.55,y));s=mix(s,vec3(2.6,1.05,.34),pow(max(az,0.),3.)*exp(-max(y,0.)*5.));vec2 u=d.xz/(max(y,0.)+.16);float c=smoothstep(.48,.78,fb(u*1.3+3.));s=mix(s,mix(vec3(.55,.38,.42),vec3(3.2,1.45,.62),pow(max(az,0.),2.)),c*.75*smoothstep(.02,.16,y));
    vec3 sd=normalize(vec3(.58,.42,.62));float g=max(dot(d,sd),0.);s+=vec3(1.,.62,.28)*(38.*smoothstep(.9955,.9985,g)+1.1*pow(g,60.)+.35*pow(g,8.));float hl=.035+.05*fb(vec2(atan(d.z,d.x)*3.,1.));if(y<hl)s=mix(vec3(.11,.085,.08),vec3(.16,.135,.13),smoothstep(0.,-.5,y));return s;}
  vec3 cloudy(vec3 d){float y=d.y;vec2 u=d.xz/(max(y,0.)+.22);float c=fb(u*.9)*.6+fb(u*2.3+5.)*.4;vec3 s=mix(vec3(.74,.78,.83),vec3(1.42,1.48,1.55),smoothstep(-.05,.9,y))*(.70+.62*c);float hl=.02+.05*fb(vec2(atan(d.z,d.x)*4.,3.));if(y<hl)s=mix(vec3(.20,.22,.20),vec3(.25,.255,.26),smoothstep(0.,-.4,y));return s;}
  vec3 night(vec3 d){float y=d.y,a=atan(d.z,d.x);vec3 s=mix(vec3(.085,.075,.13),vec3(.012,.02,.05),smoothstep(-.02,.5,y));float b=.05+.22*floor(nz(vec2(floor(a*7.),2.))*4.)/4.;if(y<b&&y>-.02){s=vec3(.018,.02,.03);vec2 w=vec2(a*46.,y*52.),i=floor(w),f=fract(w)-.5;s+=vec3(1.,.72,.36)*1.6*step(.74,hh(i))*bx(f,vec2(.28,.3),.05);}
    if(y>.02){vec2 t=d.xz/y;s+=vec3(.75,.9,1.)*11.*bx(t-vec2(.3,-.1),vec2(1.5,.07),.025);s+=vec3(.2,.85,1.)*7.*bx(t-vec2(-.4,2.3),vec2(2.4,.07),.04);s+=vec3(1.,.16,.6)*7.*bx(t-vec2(-.3,-2.2),vec2(2.4,.07),.04);}
    if(y<=-.02)s=vec3(.022,.024,.034);return s;}
  vec3 env(vec3 d,int m){return m==1?garage(d):m==2?sunset(d):m==3?cloudy(d):night(d);}`;
  // a .hdr photo (Radiance format) from this device. It stays in memory only
  const readHdr = buf => { const a = new Uint8Array(buf); let i = 0; const line = () => { let s = ''; while (i < a.length && a[i] !== 10) s += String.fromCharCode(a[i++]); i++; return s; }; if (!/^#\?/.test(line())) throw Error('not hdr'); let l; while ((l = line()) !== '') if (i >= a.length) throw Error('cut off'); else if (/^FORMAT=/.test(l) && !/rgbe/.test(l)) throw Error('format'); const m = /^-Y (\d+) \+X (\d+)$/.exec(line().trim()); if (!m) throw Error('size'); const h = +m[1], w = +m[2]; if (w < 8 || w > 8192 || h < 4 || h > 4096) throw Error('size');
    const row = new Uint8Array(w * 4), W = Math.min(1024, w), H = Math.min(512, h), out = new Float32Array(W * H * 4), n = new Float32Array(W * H);
    for (let y = 0; y < h; y++) { if (a[i] === 2 && a[i + 1] === 2 && (a[i + 2] << 8 | a[i + 3]) === w) { i += 4; for (let c = 0; c < 4; c++) for (let x = 0; x < w;) { let k = a[i++]; if (k === undefined) throw Error('cut off'); if (k > 128) { k -= 128; const v = a[i++]; while (k-- && x < w) row[x++ * 4 + c] = v; } else while (k-- && x < w) row[x++ * 4 + c] = a[i++]; } } else { row.set(a.subarray(i, i + w * 4)); i += w * 4; }
      const Y = Math.min(H - 1, y * H / h | 0); for (let x = 0; x < w; x++) { const e = row[x * 4 + 3]; const X = Math.min(W - 1, x * W / w | 0), o = Y * W + X; n[o]++; if (!e) continue; const f = Math.pow(2, e - 136); out[o * 4] += row[x * 4] * f; out[o * 4 + 1] += row[x * 4 + 1] * f; out[o * 4 + 2] += row[x * 4 + 2] * f; } }
    let sum = 0, ws = 0, best = 0, bi = 0; for (let o = 0; o < W * H; o++) { for (let c = 0; c < 3; c++) out[o * 4 + c] /= n[o] || 1; out[o * 4 + 3] = 1; const y = o / W | 0, s = Math.sin((y + .5) / H * Math.PI), q = out[o * 4] * .3 + out[o * 4 + 1] * .59 + out[o * 4 + 2] * .11; sum += Math.min(q, 20) * s; ws += s; if (y < H * .46 && q > best) { best = q; bi = o; } }
    // evened out so a dark or bright photo lights the car about the same, and the key light comes from the brightest spot
    const g = .62 / Math.max(1e-4, sum / ws); for (let o = 0; o < out.length; o++) if (o % 4 < 3) out[o] = Math.min(60, out[o] * g); const v = Math.PI * ((bi / W | 0) + .5) / H, u = ((bi % W + .5) / W - .5) * 2 * Math.PI, col = [0, 1, 2].map(c => out[bi * 4 + c]), mx = Math.max(...col, 1e-4), up = Math.max(.35, Math.cos(v)), k = Math.sqrt(1 - up * up); own.kd = [Math.cos(u) * k, up, Math.sin(u) * k]; own.k = col.map(c => 2.1 * (.45 + .55 * c / mx)); photo = { w: W, h: H, d: out }; rev++; };
  let hook = () => {}; const save = () => { const o = {}; for (const k in DEF) if (S[k] !== DEF[k]) o[k] = S[k]; if (o.mood === 'own') delete o.mood; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} }, set = (k, v) => { S[k] = v; save(); hook(); sync(); };
  // ---- speed counter. The page only draws when something moves, so it counts drawn frames
  let fT = [], last = 0; const tick = ms => { const t = performance.now(); fT.push(t); while (fT.length && t - fT[0] > 1000) fT.shift(); last = ms; }, fps = () => { const t = performance.now(); while (fT.length && t - fT[0] > 1000) fT.shift(); return fT.length > 3 && t - fT[fT.length - 1] < 300 ? Math.round((fT.length - 1) * 1000 / (fT[fT.length - 1] - fT[0])) : 0; };
  // ---- panel
  let box = null, el = null, timer = 0; const syncs = []; const sync = () => syncs.forEach(f => f());
  const chips = (k, L) => { const d = el('div', { class: 'gchips', role: 'group' }), B = L.map(([v, n]) => { const b = el('button', { type: 'button', text: n, onclick: () => set(k, v) }); d.append(b); return [v, b]; }); syncs.push(() => B.forEach(([v, b]) => b.setAttribute('aria-pressed', S[k] === v))); return d; };
  const moods = () => { const d = chips('mood', Object.entries(MOODS).map(([k, m]) => [k, m.n])), f = el('input', { type: 'file', accept: '.hdr', hidden: '' }), msg = el('small', { class: 'gmsg', role: 'status' }), b = el('button', { type: 'button', text: 'My .hdr photo', onclick: () => photo && S.mood !== 'own' ? set('mood', 'own') : f.click() }); f.addEventListener('change', async () => { const q = f.files[0]; f.value = ''; if (!q) return; try { readHdr(await q.arrayBuffer()); msg.textContent = ''; set('mood', 'own'); } catch { msg.textContent = 'I couldn\'t read that file. It needs to be a 360 photo saved as .hdr.'; } }); syncs.push(() => b.setAttribute('aria-pressed', S.mood === 'own')); d.append(b); return el('div', {}, d, f, msg); };
  const sl = (k, n, a, b, st = .05) => { const o = el('output', {}), i = el('input', { type: 'range', min: a, max: b, step: st, 'aria-label': n }); i.addEventListener('input', () => set(k, +i.value)); syncs.push(() => { i.value = S[k]; o.textContent = (+S[k]).toFixed(2); }); return el('label', { class: 'gs' }, el('span', { text: n }), i, o); };
  const sw = (k, n) => { const i = el('input', { type: 'checkbox', 'aria-label': n + ' on or off' }); i.addEventListener('change', () => set(k, i.checked ? 1 : 0)); syncs.push(() => { i.checked = !!S[k]; }); return i; };
  const sec = (n, k, ...kids) => { const h = el('div', { class: 'gh' }, el('b', { text: n }), k ? sw(k, n) : null); return el('section', {}, h, ...kids); };
  const open = () => { if (box) { box.hidden = false; box.classList.remove('min'); loop(); return; }
    const f = el('b', { class: 'gfps', text: 'Still' }), sub = el('small', { text: 'Drag the car to measure' }), min = el('button', { type: 'button', text: 'Fold', 'aria-expanded': 'true', onclick: () => { const m = box.classList.toggle('min'); min.textContent = m ? 'Unfold' : 'Fold'; min.setAttribute('aria-expanded', !m); } }), x = el('button', { type: 'button', text: 'Close', onclick: () => { box.hidden = true; clearInterval(timer); timer = 0; } }), test = el('button', { type: 'button', text: 'Speed test', onclick: () => api.test?.((n, ms) => { sub.textContent = `Last test: ${n} FPS, ${ms} ms to send each frame`; }) });
    box = el('div', { id: 'gfx', role: 'region', 'aria-label': 'Picture tuning' }, el('div', { class: 'gtop' }, el('div', {}, f, sub), min, x), el('div', { class: 'gbody' },
      sec('Quality', null, chips('q', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']]), test),
      sec('Lighting mood', null, moods()),
      sec('Surroundings', 'env', sl('envI', 'Brightness', 0, 2), sl('bg', 'Backdrop', 0, 1), sl('key', 'Main light', 0, 2)),
      sec('Shadows', 'sh', sl('soft', 'Softness', .2, 4), sl('bias', 'Gap fix', 0, 4)),
      sec('Corner shading', 'ao', sl('aoI', 'Strength', 0, 2), sl('aoR', 'Reach', .3, 3)),
      sec('Materials', 'mat', sl('det', 'Surface grain', 0, 2.5), sl('peel', 'Paint ripple', 0, 4), sl('spk', 'Paint sparkle', 0, 3), sl('dust', 'Road dust', 0, 1)),
      sec('Air and light', 'fx', sl('mote', 'Floating dust', 0, 2), sl('beam', 'Light beams', 0, 2), sl('gi', 'Bounced color', 0, 2), sl('rim', 'Edge light', 0, 2)),
      sec('Floor reflection', null, sl('fr', 'Strength', 0, 2), sl('fb', 'Blur', 0, 2)),
      sec('Background blur', 'dof', el('small', { text: 'Shows once the picture is still.' }), sl('dofA', 'Amount', .2, 3)),
      sec('Camera', null, sl('glide', 'Glide after a drag', 0, 2)),
      sec('Brightness curve', null, chips('tone', [['aces', 'ACES'], ['agx', 'AgX']]), sl('exp', 'Exposure', .3, 2.5)),
      sec('Color', 'grade', sl('con', 'Contrast', .6, 1.5, .02), sl('sat', 'Color strength', 0, 2), sl('temp', 'Cool to warm', -1, 1), sl('tint', 'Green to pink', -1, 1), sl('vig', 'Dark edges', 0, 1)),
      sec('Glow', 'bloom', sl('blI', 'Strength', 0, 3), sl('blT', 'Only brighter than', .5, 3)),
      api.model ? sec('Your own 3D model', null, api.model()) : null,
      el('button', { type: 'button', class: 'gre', text: 'Put everything back', onclick: () => { Object.assign(S, DEF); save(); hook(); sync(); } })));
    api.host.append(box); box.addEventListener('pointerdown', e => e.stopPropagation()); box.addEventListener('wheel', e => e.stopPropagation()); sync();
    const loop_ = () => { const n = fps(); f.textContent = n ? n + ' FPS' : 'Still'; }; api.loop = loop_; loop(); };
  const loop = () => { if (!timer) timer = setInterval(() => api.loop?.(), 250); };
  const setup = o => { el = o.el; hook = o.go; api.host = o.host; api.test = o.test; api.model = o.model; o.quality.append(chips('q', [['low', 'Low'], ['medium', 'Medium'], ['high', 'High']])); o.moods.append(moods()); sync(); };
  const api = { S, Q, DEF, MOODS, ENV, mood, set, open, setup, tick, fps, readHdr, get last() { return last; }, get photo() { return photo; }, get rev() { return rev; }, q: () => Q[S.q] || Q.high }; return api;
})();
