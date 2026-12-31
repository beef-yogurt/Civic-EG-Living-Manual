// What has to come off before what. Every part and fastener on the car is a point in this graph.
// Two kinds of link: 'bolt' (this fastener holds it, from HOLDS in holds.js) and 'way' (this part is in the way, from OFF in tree.js).
// The walkthroughs, the part page and the Bolt check all ask here, so a rule only has to be right in one place.
const Graph = (() => {
  const FAST = /bolt$|nut$|screw$|clip$|clamp$/, isFast = id => FAST.test(id) && id !== 'donut', need = {}, frees = {};
  const parse = id => (OFF[id] || []).filter(s => s[0] === ':').map(s => { const [x, ...r] = s.slice(1).split(' '); return { id: x.replace('~', ''), hang: x.endsWith('~'), note: r.join(' ') }; });
  const all = new Set([...Object.values(TREE).flatMap(c => c.g.flatMap(g => g.ids)), ...Object.keys(OFF), ...Object.keys(HOLDS)]);
  const boltsOf = {}; for (const f in HOLDS) for (const p of HOLDS[f].frees) (boltsOf[p] ||= []).push(f);
  for (const id of all) { const L = parse(id).filter(q => q.id !== id), held = HOLDS[id]?.frees || [], out = new Map();
    const put = (q, k, note, hang, for_) => { if (q === id) return; const o = out.get(q); if (o) { if (for_) o.for?.add(for_); return; } out.set(q, { id: q, k, note, hang, for: for_ ? new Set([for_]) : null }); };
    // a fastener never waits for the part it holds. It needs whatever covers that part first
    for (const q of L) if (!held.includes(q.id)) put(q.id, isFast(q.id) ? 'bolt' : 'way', q.note, q.hang);
    if (held.length && isFast(id)) for (const p of held) { const M = parse(p), i = M.findIndex(q => q.id === id); for (const q of i < 0 ? M : M.slice(0, i)) if (!isFast(q.id) && !held.includes(q.id)) put(q.id, 'way', q.note, q.hang, p); }
    if (!isFast(id)) for (const f of boltsOf[id] || []) put(f, 'bolt', '');
    // a bolt type that holds several parts only waits for a cover when it's that part's turn
    need[id] = [...out.values()]; if (isFast(id)) for (const q of need[id]) if (q.for && held.filter(p => OFF[p]).every(p => q.for.has(p))) q.for = null; }
  for (const id in need) for (const q of need[id]) (frees[q.id] ||= []).push(id);
  const on = (q, by) => !q.for || q.for.has(by);
  // everything that has to come off first, in an order that works. gone: ids already off
  const order = (id, gone = new Set(), has = () => true) => { const out = [], seen = new Set([id]), go = (d, by) => { for (const q of need[d] || []) if (on(q, by) && !seen.has(q.id) && !gone.has(q.id) && has(q.id)) { seen.add(q.id); go(q.id, d); out.push(q.id); } }; go(id); return out; };
  const left = (id, gone = new Set(), has = () => true, by) => (need[id] || []).filter(q => on(q, by) && !gone.has(q.id) && has(q.id));
  // loops would mean two parts each waiting for the other
  const loops = () => { const st = {}, bad = [], go = (id, path) => { if (st[id] === 2) return; if (st[id] === 1) { bad.push([...path.slice(path.indexOf(id)), id].join(' > ')); return; } st[id] = 1; for (const q of need[id] || []) go(q.id, [...path, id]); st[id] = 2; }; for (const id in need) go(id, []); return bad; };
  return { need, frees, all, isFast, boltsOf: id => boltsOf[id] || [], order, left, loops };
})();
if (typeof module !== 'undefined') module.exports = Graph;
