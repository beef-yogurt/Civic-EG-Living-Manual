"""Looks for modeling mistakes on the car: pieces that touch nothing, broken shapes, and pieces under the floor.
Run from anywhere: python3 tests/lint.py        Add --all to see small gaps too.
A piece is fine if a chain of touching pieces links it to the body."""
import pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
GAP = .25 if '--all' in sys.argv else .5   # cm. Pieces further apart than about this count as not touching
JS = """GAP => { const S = __v.SCENE, C = GAP, own = new Map(), up = S.map((_, i) => i), find = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, bad = [], low = [], box = [];
  const key = (x, y, z) => ((x + 1024) * 2048 + (y + 1024)) * 2048 + (z + 1024);
  S.forEach((s, n) => { const P = s.g.p, m = s.abs ? s.abs() : s.m, B = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], q = new Float64Array(9), seen = new Set(); let nan = false;
    for (let i = 0; i < P.length; i += 9) { for (let v = 0; v < 3; v++) for (let r = 0; r < 3; r++) { const w = m[r] * P[i + v * 3] + m[4 + r] * P[i + v * 3 + 1] + m[8 + r] * P[i + v * 3 + 2] + m[12 + r]; q[v * 3 + r] = w; if (w !== w) nan = true; if (w < B[r]) B[r] = w; if (w > B[r + 3]) B[r + 3] = w; }
      if (nan) break; const a = Math.hypot(q[3] - q[0], q[4] - q[1], q[5] - q[2]), b = Math.hypot(q[6] - q[0], q[7] - q[1], q[8] - q[2]), c = Math.hypot(q[6] - q[3], q[7] - q[4], q[8] - q[5]), k = Math.min(220, Math.max(1, Math.ceil(Math.max(a, b, c) / (C * .8))));
      for (let u = 0; u <= k; u++) for (let v = 0; v <= k - u; v++) { const x = Math.floor((q[0] + (q[3] - q[0]) * u / k + (q[6] - q[0]) * v / k) / C), y = Math.floor((q[1] + (q[4] - q[1]) * u / k + (q[7] - q[1]) * v / k) / C), z = Math.floor((q[2] + (q[5] - q[2]) * u / k + (q[8] - q[2]) * v / k) / C), t = key(x, y, z); if (seen.has(t)) continue; seen.add(t);
        for (let d = 0; d < 27; d++) { const o = own.get(key(x + d % 3 - 1, y + (d / 3 | 0) % 3 - 1, z + (d / 9 | 0) - 1)); if (o !== undefined) { const f = find(o), g = find(n); if (f !== g) up[f] = g; } } own.has(t) || own.set(t, n); } }
    box[n] = B; if (nan) bad.push(s.id); else if (B[1] < -.6) low.push([s.id, +B[1].toFixed(1)]); });
  const G = new Map(); S.forEach((s, i) => { const f = find(i); G.has(f) || G.set(f, []); G.get(f).push(i); }); const L = [...G.values()].sort((a, b) => b.length - a.length);
  return { pieces: S.length, main: L[0].length, bad, low, loose: L.slice(1).map(g => { const b = [0, 1, 2].map(k => Math.min(...g.map(i => box[i][k]))), e = [3, 4, 5].map(k => Math.max(...g.map(i => box[i][k]))); return { ids: [...new Set(g.map(i => S[i].id))].slice(0, 5), n: g.length, look: S[g[0]].nm || '', at: b.map((v, k) => Math.round((v + e[k]) / 2)), size: +Math.max(...e.map((v, k) => v - b[k])).toFixed(1) }; }) }; }"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 900, 'height': 600}); pg.set_default_timeout(600000)
    pg.route('**/fonts.*', lambda r: r.abort()); pg.emulate_media(reduced_motion='reduce'); pg.add_init_script('window.__still = 1'); pg.goto((ROOT / 'index.html').as_uri()); pg.wait_for_timeout(800); r = pg.evaluate(JS, GAP); b.close()
print(f"{r['pieces']} pieces, {r['main']} joined to the body"); print('broken shapes:', r['bad'] or 'none'); print('under the floor:', r['low'] or 'none'); print(f"touching nothing: {len(r['loose'])}")
for q in sorted(r['loose'], key=lambda q: -q['size']): print(f"  {', '.join(q['ids'])}  x{q['n']}  {q['size']} cm wide  at {q['at']}")
sys.exit(1 if r['bad'] else 0)
