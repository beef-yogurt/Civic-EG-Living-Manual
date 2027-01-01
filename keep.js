// Remembers the slow part of building the car on this device, so the next visit opens faster.
// The slow part is working out the points of curved surfaces. Each one is kept in the order it was made, and read back in the same order.
// STAMP (stamp.js, written by tests/stamp.py) changes whenever a shape file changes, and then the saved copy is dropped.
// Anything wrong with the saved copy means the car is simply built from scratch, like a first visit.
const Keep = (() => {
  const DB = 'civic-shapes', FLAG = 'cp-shapes', VER = typeof STAMP === 'undefined' ? '' : STAMP; let mode = 0, deep = 0, rec = null, got = null, at = null;
  const store = { get: () => { try { return localStorage.getItem(FLAG); } catch { return null; } }, set: v => { try { v ? localStorage.setItem(FLAG, v) : localStorage.removeItem(FLAG); } catch {} } };
  const open = () => new Promise((ok, no) => { const q = indexedDB.open(DB, 1); q.onupgradeneeded = () => q.result.createObjectStore('s'); q.onsuccess = () => ok(q.result); q.onerror = q.onblocked = () => no(q.error); });
  const todo = (how, f) => open().then(d => new Promise((ok, no) => { const t = d.transaction('s', how), q = f(t.objectStore('s')); t.oncomplete = () => { d.close(); ok(q.result); }; t.onerror = t.onabort = () => { d.close(); no(t.error); }; }));
  const drop = () => { got = null; store.set(null); try { todo('readwrite', s => s.clear()).catch(() => {}); } catch {} };
  const bad = () => { throw new Error('saved shapes do not match'); };
  // points and directions of one surface. run() works them out as [points, directions], size long
  const grid = (kind, size, run) => { if (!mode || deep) return pack(run()); if (mode === 2) { if (got.h[at.h++] !== kind || got.h[at.h++] !== size) bad(); const A = got.f.subarray(at.f, at.f += size), B = got.n.subarray(at.f - size, at.f); return [A, unit(B)]; } deep++; let r; try { r = pack(run()); } finally { deep--; } rec.h.push(kind, size); rec.f.push(r[0]); rec.n.push(r[2]); return r; };
  const unit = B => { const o = new Float32Array(B.length); for (let i = 0; i < B.length; i++) o[i] = B[i] / 32767; return o; };
  const pack = ([A, B]) => { const s = new Int16Array(B.length); for (let i = 0; i < B.length; i++) s[i] = Math.round(B[i] * 32767); return [A instanceof Float32Array ? A : new Float32Array(A), unit(s), s]; };
  // a function that gives one number
  const num = f => (a, b) => { if (!mode || deep) return f(a, b); if (mode === 2) return at.x < got.x.length ? got.x[at.x++] : bad(); deep++; let v; try { v = f(a, b); } finally { deep--; } rec.x.push(v); return v; };
  const join = (L, K) => { let n = 0; for (const a of L) n += a.length; const o = new K(n); n = 0; for (const a of L) { o.set(a, n); n += a.length; } return o; };
  const save = () => { const r = rec; rec = null; if (!r) return; const go = () => { const v = { v: VER, h: Int32Array.from(r.h), f: join(r.f, Float32Array), n: join(r.n, Int16Array), x: Float64Array.from(r.x) }; todo('readwrite', s => { s.clear(); return s.put(v, 'car'); }).then(() => store.set(VER)).catch(() => store.set(null)); }; setTimeout(go, 4000); };
  const able = () => !!VER && typeof indexedDB !== 'undefined' && (/^https?:$/.test(location.protocol) || window.__keep) && !/^(localhost|127\.)/.test(location.hostname || (window.__keep ? '' : 'localhost'));
  // build: makes the car. Plays back what was saved, or remembers it for next time
  const run = build => { if (got) { mode = 2; at = { h: 0, f: 0, x: 0 }; try { const S = build(); if (at.h !== got.h.length || at.f !== got.f.length || at.x !== got.x.length) bad(); api.used = 1; return S; } catch (e) { console.warn(e.message); drop(); } finally { mode = 0; deep = 0; got = null; } }
    if (!able()) return build(); mode = 1; rec = { h: [], f: [], n: [], x: [] }; try { return build(); } finally { mode = 0; deep = 0; save(); } };
  // starts the page: at once on a first visit, or as soon as the saved shapes are read
  const start = src => { const add = () => { const s = document.createElement('script'); s.src = src; document.body.append(s); }; if (!able() || store.get() !== VER) { document.write('<script src="' + src + '"></' + 'script>'); return; }
    const w = document.querySelector('#boot span'); if (w) w.textContent = 'Using the shapes saved on this device.'; let on = 0; const go = v => { if (on) return; on = 1; clearTimeout(t); if (v && v.v === VER && v.h && v.f && v.n && v.x) got = v; else if (v) drop(); add(); }, t = setTimeout(() => go(null), 6000); todo('readonly', s => s.get('car')).then(v => go(v), () => go(null)); };
  const api = { grid, num, run, start, drop, used: 0, get mode() { return mode; }, _test: v => { rec = v === undefined ? rec : v; return rec; } }; return api;
})();
