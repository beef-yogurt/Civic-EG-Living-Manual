"""Opens the page three times: built from scratch, then twice from the shapes saved on the device. They must come out the same, number for number."""
import sys,json,http.server,threading,functools
from playwright.sync_api import sync_playwright
app=sys.argv[1] if len(sys.argv)>1 else __import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=app)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),functools.partial(Q,directory=app)); threading.Thread(target=srv.serve_forever,daemon=True).start()
SUM="""()=>{let h=2166136261,n=0;const f=a=>{const u=new Uint32Array(Float32Array.from(a).buffer);for(let i=0;i<u.length;i++)h=Math.imul(h^u[i],16777619);n+=u.length};const o={};for(const s of __v.SCENE){h=2166136261;f(s.g.p);f(s.g.n);f(s.m);(o[s.id]||=[]).push(h)}return {n,o,used:Keep.used,load:Math.round(performance.now())}}"""
with sync_playwright() as p:
    c=p.chromium.launch_persistent_context(__import__('tempfile').mkdtemp(),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--host-resolver-rules=MAP keep.test 127.0.0.1'],viewport={'width':320,'height':240})
    R=[]
    for i in range(3):
        pg=c.new_page(); pg.set_default_timeout(280000); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:300])); pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='warning' and 'saved' in m.text else None); pg.route('**/fonts.*',lambda r:r.abort()); pg.add_init_script("window.__still=1;window.__keep=1;const _b=performance.now();")
        if i==0: pg.goto('http://keep.test:8123/index.html',wait_until='commit'); pg.evaluate("()=>new Promise(r=>{try{localStorage.clear();const q=indexedDB.deleteDatabase('civic-shapes');q.onsuccess=q.onerror=q.onblocked=()=>r()}catch{r()}})")
        pg.goto('http://keep.test:8123/index.html',wait_until='commit'); pg.wait_for_function('window.__v&&__v.G&&!document.getElementById("boot")'); t=pg.evaluate('performance.now()'); r=pg.evaluate(SUM); print('visit',i,'ready',round(t),'from saved' if r['used'] else 'built',er); R.append(r)
        pg.wait_for_timeout(9000); print('  flag',pg.evaluate("localStorage.getItem('cp-shapes')")); pg.close()
    a,b=R[0],R[2]; d=[k for k in a['o'] if a['o'][k]!=b['o'].get(k)]; ok=not d and a['n']==b['n'] and not a['used'] and b['used']; print('same' if ok else ('DIFFERENT',a['n'],b['n'],d[:30])); c.close(); sys.exit(not ok)
