# Finds the pieces nobody can see from outside while the car is shut, and writes unseen.js.
# Run it again whenever a shape changes: python3 tests/unseen.py (about 15 minutes without a graphics card).
# If you skip it the page still works, it just draws everything.
import base64, os, sys
from playwright.sync_api import sync_playwright
ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """([a,e,d,x])=>{const v=__v,cv=document.getElementById('gl');v.cam_({t:[x,55,0],a,e:Math.abs(e),d});v.snap();const S=v.shown.filter(i=>i.a>=.999&&i.id);
 let VP=v.VP;if(e<0){VP=new Float32Array(VP);for(let r=0;r<4;r++)VP[4+r]=-VP[4+r]}
 const w=cv.width,h=cv.height,k=h-1,f=window.__seen||=[new Set(),new Set()];for(let c=h/2;;c+=k){const x=Math.min(c,w-h/2);for(const i of v.RD.pick(S,VP,Math.round(x),h>>1,k))if(i)f[e<0?1:0].add(i-1);if(x<c||c+h/2>=w)break}return [f[0].size,f[1].size]}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'])
    pg = b.new_page(viewport={'width': 1500, 'height': 900}); pg.set_default_timeout(280000); er = []; pg.on('pageerror', lambda e: er.append(str(e)[:200])); pg.route('**/fonts.*', lambda r: r.abort())
    pg.add_init_script("window.__still=1;window.__all=1"); pg.goto('file://' + ROOT + '/index.html'); pg.wait_for_timeout(1000)
    pg.evaluate("()=>{const c=document.getElementById('gl');c.style.cssText='position:fixed;inset:0;width:1500px;height:900px'}"); pg.evaluate("__v.snap()"); pg.evaluate("window.__fast=1")
    n = 0
    for d, xs in ((310, (20, -130, -280)), (560, (-128,))):
        for e in (2, 9, 18, 30, 46, 66, 86):
            for a in range(0, 360, 60 if e == 86 else 20 if d == 310 else 12):
                for x in xs: r = pg.evaluate(JS, [a + e % 7, e, d, x])
                n += 1
            print(d, e, r, flush=True)
    for e in (-2, -10, -25, -50, -80):
        for a in range(0, 360, 24): r = pg.evaluate(JS, [a, e, 560, -128])
        print('mirror', e, r, flush=True)
    N, key, A, B = pg.evaluate("[__v.SCENE.length,__v.sceneKey(),[...__seen[0]],[...__seen[1]]]"); b.close()
def bits(L):
    o = bytearray((N + 7) // 8); L = set(L)
    for i in range(N):
        if i not in L: o[i >> 3] |= 1 << (i & 7)
    return base64.b64encode(bytes(o)).decode()
open(os.path.join(ROOT, 'unseen.js'), 'w').write("// Made by tests/unseen.py. One bit per piece: a can't be seen from outside, b can't be seen in the floor's reflection\nconst UNSEEN = { key: %d, a: '%s', b: '%s' };\n" % (key, bits(A), bits(B)))
print('pieces', N, 'hidden outside', N - len(A), 'hidden in the floor', N - len(B), er)
