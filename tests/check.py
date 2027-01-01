"""Opens the page in Chromium with several mycar.js settings and fails on any script error.
Run from anywhere: python3 tests/check.py"""
import pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = (ROOT / 'mycar.js').read_text(encoding='utf-8')
ON = BASE.replace('use: false,', 'use: true,', 1)
car = lambda t: ON.replace("car: 'civic',\n", 'car: ' + t + ',\n', 1)
CASES = {
    'original': (BASE, 2500), 'own civic': (ON, 2500),
    'listed car': (car("{ year: 1995, make: 'Mazda', model: 'MX-5 Miata', engine: '1.8L' }"), 250),
    'unlisted car': (car("{ year: 1987, make: 'Buick', model: 'Regal', engine: '5.0L V8', body: 'coupe', doors: 2, drive: 'RWD' }"), 250),
    'empty settings': ('const MYCAR = { use: true };', 2500),
    'bad values': (ON.replace("paint: '#1c4c9c'", "paint: 'blue'").replace("car: 'civic'", "car: 'Civic'").replace("leaveOff: [", "leaveOff: true, was: [").replace("at: [0, 0, 0] }", "at: ['x', 1, 2] }, { id: 'battery', shape: { box: [5] } }"), 2500),
    'broken file': ('const MYCAR = { use: true, name: "x" oops', 2500),
}
STEPS = """() => { const bad = []; let n = 0; for (const g of PATH) for (const l of g.L) for (let i = 0; i < l.s.length; i++) { n++; try { __v.G.player(l, 'learn', i); } catch (e) { bad.push(l.t + ' step ' + (i + 1) + ': ' + e.message); } } return [n, bad]; }"""
PARTS = """() => [...new Set(__v.SCENE.map(s => s.id))].flatMap(i => { try { __v.byId(i); return []; } catch (e) { return [i + ': ' + e.message]; } })"""
# the removal order: no loops, no step before what it needs, and every part can be freed
ORDER = r"""()=>{const o=[],W=__v.Walk,ids=[...new Set(__v.SCENE.map(s=>s.id))];let n=0,bad=0;o.push(...Graph.loops().map(l=>'loop: '+l));
for(const id of ids){if(!W.can(id))continue;for(const side of [[true,-1]]){W.S.side=side;const P=W.plan(id),at=new Map();P.forEach((c,i)=>{if(c.k==='off'&&!at.has(c.id))at.set(c.id,i)});n++;for(const [d,i] of at){const by=P.find(x=>x.k==='off'&&Graph.boltsOf(x.id).includes(d))?.id;for(const q of Graph.left(d,new Set(),x=>ids.includes(x),by)){const j=at.get(q.id);if(j===undefined||j>i){bad++;o.push(id+': '+d+' at '+i+' before '+q.id+' '+(j??'missing')+' '+q.k)}}}}}

// strip: clear to every part, then it must come free
const S=__v.Strip;S.start();let st=0,stuck=0;for(const id of ids){if(Graph.isFast(id))continue;S.gone.clear();const s=__v.SCENE.find(q=>q.id===id);S.clearTo(s);const L=S.left(s);st++;if(L.length){stuck++;if(stuck<15)o.push('stuck '+id+' '+L.map(q=>q.id).join(','))}}S.stop();return o.filter(l=>!l.startsWith('cowlclip'))}"""
import subprocess
fails = [] if subprocess.run([sys.executable, str(ROOT / 'tests' / 'stamp.py'), '--check']).returncode == 0 else ['stamp.js is out of date: run tests/stamp.py']
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'])
    for name, (text, least) in CASES.items():
        errs = []; pg = b.new_page(viewport={'width': 900, 'height': 600}); pg.set_default_timeout(300000)
        pg.on('pageerror', lambda e: errs.append(str(e)[:200])); pg.route('**/fonts.*', lambda r: r.abort()); pg.emulate_media(reduced_motion='reduce'); pg.add_init_script('window.__still = 1')
        def serve(body): return lambda r: r.fulfill(body=body, content_type='text/javascript')
        pg.route('**/mycar.js', serve(text)); pg.goto((ROOT / 'index.html').as_uri()); pg.wait_for_timeout(800)
        try:
            n = pg.evaluate('__v.SCENE.length'); bad = pg.evaluate(PARTS); steps = pg.evaluate(STEPS) if name in ('original', 'listed car') else [0, []]; bad += pg.evaluate(ORDER) if name == 'original' else []
        except Exception as e: n, bad, steps = 0, [str(e)[:200]], [0, []]
        if name == 'broken file': errs = [e for e in errs if 'Unexpected identifier' not in e]
        problems = errs + bad + steps[1] + ([] if n >= least else [f'only {n} pieces drawn'])
        print(('ok   ' if not problems else 'FAIL ') + f'{name}: {n} pieces, {steps[0]} lesson steps', *problems[:8], sep='\n     ' if problems else ' ', flush=True)
        fails += problems; pg.close()
    b.close()
sys.exit(1 if fails else 0)
