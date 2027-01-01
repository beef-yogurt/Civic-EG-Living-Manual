"""Lists larger parts that cut into each other on the real car.
python3 tests/pairs.py [folder]          prints only what is new or deeper than tests/pairs_ok.txt allows (takes about 2 minutes)
python3 tests/pairs.py [folder] --save   writes today's list as the allowed one, after you have looked at it
The allowed list is mostly real joints: plugs in sockets, hubs in knuckles, hoses on necks, welds, screens set into the dash.
Fix a new one with a line in clear.js."""
import os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); A = [a for a in sys.argv[1:] if a != '--save']; app = os.path.abspath(A[0]) if A else os.path.dirname(here); OK = os.path.join(here, 'pairs_ok.txt')
JS = r"""()=>{ // pairs of parts whose surfaces cross, with how deep
const S=__v.SCENE,W=S.map(s=>s.abs?s.abs():s.m),SK=/bolt$|nut$|screw$|clip$|stud$|washer$|clamp$|^plug$|bleeder$|banjo$|label|sticker|decal/;
const V=S.map((s,i)=>{if(SK.test(s.id)||s.g.tx)return null;const m=W[i],p=s.g.p,o=new Float32Array(p.length);for(let k=0;k<p.length;k+=3)for(let r=0;r<3;r++)o[k+r]=m[r]*p[k]+m[4+r]*p[k+1]+m[8+r]*p[k+2]+m[12+r];return o});
const bb=V.map(p=>{if(!p)return null;const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let k=0;k<p.length;k+=3)for(let r=0;r<3;r++){const v=p[k+r];if(v<b[r])b[r]=v;if(v>b[r+3])b[r+3]=v}return b});
// solid test: vertices of A that lie inside B, by parity of crossings along x, y and z (all three must agree). depth = how far to B's nearest surface vertex
const C=.5,out={};
const col=B=>{if(B.G)return B.G;const G=[new Map(),new Map(),new Map()];const p=B.p;for(let k=0;k<p.length;k+=9)for(let a=0;a<3;a++){const u=(a+1)%3,v=(a+2)%3;const u0=Math.floor(Math.min(p[k+u],p[k+3+u],p[k+6+u])/C),u1=Math.floor(Math.max(p[k+u],p[k+3+u],p[k+6+u])/C),v0=Math.floor(Math.min(p[k+v],p[k+3+v],p[k+6+v])/C),v1=Math.floor(Math.max(p[k+v],p[k+3+v],p[k+6+v])/C);for(let x=u0;x<=u1;x++)for(let y=v0;y<=v1;y++){const q=x*8192+y;let l=G[a].get(q);if(!l)G[a].set(q,l=[]);l.push(k)}}return B.G=G};
const obj=V.map((p,i)=>p?{p,i}:null);
const inside=(B,P)=>{const G=col(B),p=B.p;let near=1e9;for(let a=0;a<3;a++){const u=(a+1)%3,v=(a+2)%3,l=G[a].get(Math.floor(P[u]/C)*8192+Math.floor(P[v]/C));if(!l)return 0;let up=0,dn=0;for(const k of l){const x0=p[k+u]-P[u],y0=p[k+v]-P[v],x1=p[k+3+u]-P[u],y1=p[k+3+v]-P[v],x2=p[k+6+u]-P[u],y2=p[k+6+v]-P[v];const a0=x0*y1-x1*y0,a1=x1*y2-x2*y1,a2=x2*y0-x0*y2;if((a0>0&&a1>0&&a2>0)||(a0<0&&a1<0&&a2<0)){const s=a0+a1+a2,h=(p[k+a]*a1+p[k+3+a]*a2+p[k+6+a]*a0)/s-P[a];if(h>0)up++;else dn++;near=Math.min(near,Math.abs(h))}}if(!(up&1)||!(dn&1))return 0}return near};
const n=S.length;for(let i=0;i<n;i++){if(!obj[i])continue;const a=bb[i],p=V[i],st=Math.max(1,Math.floor(p.length/3/2500))*3;for(let j=0;j<n;j++){if(i===j||!obj[j]||S[i].id===S[j].id)continue;const b=bb[j];let ok=true;for(let r=0;r<3;r++)if(a[r]>b[r+3]-.3||a[r+3]<b[r]+.3){ok=false;break}if(!ok)continue;let c=0,d=0,at=null,t=0;for(let k=0;k<p.length;k+=st){const P=[p[k],p[k+1],p[k+2]];if(P[0]<b[0]||P[0]>b[3]||P[1]<b[1]||P[1]>b[4]||P[2]<b[2]||P[2]>b[5]){t++;continue}t++;const q=inside(obj[j],P);if(q>.25){c++;if(q>d){d=q;at=P}}}
 if(c>3){const K=[S[i].id,S[j].id].sort().join(' + '),e=out[K]||={c:0,d:0,t:0};e.c+=c;e.t=Math.max(e.t,c/t);if(d>e.d){e.d=d;e.at=at.map(v=>+v.toFixed(1));e.in=S[i].id+' in '+S[j].id}}}}
return Object.entries(out).sort((x,y)=>y[1].d-x[1].d).map(([k,e])=>[e.d.toFixed(2),(e.t*100).toFixed(0)+'%',e.in,e.at.join(',')].join('  ')).join('\n')}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 320, 'height': 240}); pg.set_default_timeout(580000)
    pg.route('**/fonts.*', lambda r: r.abort()); pg.add_init_script('window.__still=1'); pg.goto('file://' + app + '/index.html'); pg.wait_for_timeout(500); L = [l.split('  ') for l in pg.evaluate(JS).split('\n')]; b.close()
now = {' + '.join(sorted(l[2].split(' in '))): (float(l[0]), l[3]) for l in L}
if '--save' in sys.argv: open(OK, 'w').write(''.join('%s: %.2f\n' % (k, v[0]) for k, v in sorted(now.items()))); print('saved', len(now)); sys.exit()
ok = {l.rsplit(': ', 1)[0]: float(l.rsplit(': ', 1)[1]) for l in open(OK)}
bad = [(k, v) for k, v in now.items() if v[0] > ok.get(k, 0) + .12]
for k, v in bad: print('%s: %.2f cm deep at %s (allowed %.2f)' % (k, v[0], v[1], ok.get(k, 0)))
print(len(now), 'pairs touch,', len(bad), 'of them need a look'); sys.exit(1 if bad else 0)
