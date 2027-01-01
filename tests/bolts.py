"""Checks how every bolt, nut and screw sits on the part it holds (the list is HOLDS in holds.js).
python3 tests/bolts.py [folder]     prints heads that are buried in metal, hang in the air, or touch another part.
--all also prints the ones in FINE. Fix a line by changing BSEAT in bolts.js (cm along the bolt, plus is out). Some lines are fine as they are: cone seats
(lug and spacer nuts), cup washers (plug cover, valve cover) and bolts whose part has no surface of its own."""
import json, os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); A = [a for a in sys.argv[1:] if a != '--all']; app = os.path.abspath(A[0]) if A else os.path.dirname(here)
JS = r"""()=>{const S=__v.SCENE,FX=/bolt$|nut$|screw$|bleeder$|banjo$/,ANY=/bolt$|nut$|screw$|clip$|stud$|clamp$|^plug$|bleeder$|banjo$/,W=S.map(s=>s.abs?s.abs():s.m);
const bb=S.map((s,i)=>{const m=W[i],p=s.g.p,b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let k=0;k<p.length;k+=3)for(let r=0;r<3;r++){const v=m[r]*p[k]+m[4+r]*p[k+1]+m[8+r]*p[k+2]+m[12+r];if(v<b[r])b[r]=v;if(v>b[r+3])b[r+3]=v}return b});
const out=[],cnt={};
S.forEach((s,i)=>{if(!FX.test(s.id))return;const n=cnt[s.id]=(cnt[s.id]??-1)+1;const m=W[i],p=s.g.p,b=bb[i];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,lo=1e9,hi=-1e9;for(let k=0;k<p.length;k+=3){lo=Math.min(lo,p[k+1]);hi=Math.max(hi,p[k+1]);x0=Math.min(x0,p[k]);x1=Math.max(x1,p[k]);z0=Math.min(z0,p[k+2]);z1=Math.max(z1,p[k+2])}
 const rad=(x1-x0)/2,ox=(x0+x1)/2,oz=(z0+z1)/2;if(rad>2.4||hi-lo>20){out.push({i,n,id:s.id,odd:1,at:[0,1,2].map(r=>+((b[r]+b[r+3])/2).toFixed(1))});return}
 let hb=1e9;for(let k=0;k<p.length;k+=3)if(Math.hypot(p[k]-ox,p[k+2]-oz)>rad*.8)hb=Math.min(hb,p[k+1]);
 const inv=(x,y,z)=>{const d0=x-m[12],d1=y-m[13],d2=z-m[14];return [m[0]*d0+m[1]*d1+m[2]*d2-ox,m[4]*d0+m[5]*d1+m[6]*d2,m[8]*d0+m[9]*d1+m[10]*d2-oz]};
 const ys=[],oth={},seatS=new Set([...(HOLDS[s.id]?.seat||[]),'coverwasher','detentwasher','banjowasher','drainwasher','camplug_']),R=rad*.9,M=3.2,hist={};
 S.forEach((o,j)=>{if(j===i||o.id===s.id||ANY.test(o.id)||o.g.tx)return;const c=bb[j];for(let r=0;r<3;r++)if(c[r]>b[r+3]+M||c[r+3]<b[r]-M)return;const q=W[j],g=o.g.p;for(let k=0;k<g.length;k+=9){const A=[];let far=false;for(let v=0;v<3;v++){const x=q[0]*g[k+v*3]+q[4]*g[k+v*3+1]+q[8]*g[k+v*3+2]+q[12],y=q[1]*g[k+v*3]+q[5]*g[k+v*3+1]+q[9]*g[k+v*3+2]+q[13],z=q[2]*g[k+v*3]+q[6]*g[k+v*3+1]+q[10]*g[k+v*3+2]+q[14];A.push(inv(x,y,z))}
   for(const t of [0,2]){const a=A[0][t],e=A[1][t],f=A[2][t];if((a>R&&e>R&&f>R)||(a<-R&&e<-R&&f<-R)){far=true;break}}if(far)continue;const a=A[0][1],e=A[1][1],f=A[2][1];if(Math.min(a,e,f)>hi+M||Math.max(a,e,f)<hb-M)continue;
   const L=Math.max(Math.hypot(A[1][0]-A[0][0],A[1][1]-A[0][1],A[1][2]-A[0][2]),Math.hypot(A[2][0]-A[0][0],A[2][1]-A[0][1],A[2][2]-A[0][2]),Math.hypot(A[2][0]-A[1][0],A[2][1]-A[1][1],A[2][2]-A[1][2])),K=Math.min(160,Math.max(1,Math.ceil(L/.12)));
   for(let u=0;u<=K;u++)for(let v=0;v<=K-u;v++){const U=u/K,V=v/K,x=A[0][0]+(A[1][0]-A[0][0])*U+(A[2][0]-A[0][0])*V,z=A[0][2]+(A[1][2]-A[0][2])*U+(A[2][2]-A[0][2])*V,rr=x*x+z*z;if(rr>R*R)continue;const y=A[0][1]+(A[1][1]-A[0][1])*U+(A[2][1]-A[0][1])*V;if(y<hb-M||y>hi+M)continue;if(seatS.has(o.id))ys.push([y,Math.sqrt(rr)/rad,o.id]);else if(y>hb+.1&&y<hi-.05&&rr<R*R*.8)oth[o.id]=(oth[o.id]||0)+1}}});
 ys.sort((a,b)=>a[0]-b[0]);
 // head volume free? smallest lift so nothing is between its underside and top
 const H=hi-hb,free=o=>{let c=0;for(const y of ys)if(y[0]>hb+o+.04&&y[0]<hi+o-.02&&++c>2)return false;return true};let lift=null;for(let o=0;o<=M;o+=.02)if(free(o)){lift=o;break}
 // the surface right under the head's rim
 const at=hb+(lift||0);let und=null;for(let k=ys.length-1;k>=0;k--)if(ys[k][0]<=at+.045&&ys[k][1]>.45){und=ys[k];break}
 const inHead={};for(const y of ys)if(y[0]>hb+.04&&y[0]<hi-.02)inHead[y[2]]=(inHead[y[2]]||0)+1;
 out.push({i,n,id:s.id,at:[0,1,2].map(r=>+((b[r]+b[r+3])/2).toFixed(1)),rad:+rad.toFixed(2),H:+H.toFixed(2),lift:lift==null?null:+lift.toFixed(2),gap:und?+(at-und[0]).toFixed(2):null,on:und?und[2]:null,inHead,oth,ax:[m[4],m[5],m[6]].map(v=>+v.toFixed(2))})});
return JSON.stringify(out)}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 320, 'height': 240}); pg.set_default_timeout(580000)
    pg.route('**/fonts.*', lambda r: r.abort()); pg.add_init_script('window.__still=1'); pg.goto('file://' + app + '/index.html'); pg.wait_for_timeout(500); L = json.loads(pg.evaluate(JS)); b.close()
# looked at and fine as they are, with the reason
FINE = {'cambolt': 'hidden cover inside', 'plugcoverbolt': 'cup washer', 'covernut': 'cup washer', 'distbolt': 'in a slot', 'flybolt': 'set into the flywheel', 'starterbolt': 'seat is cast into the block', 'axlenut': 'set into the hub', 'lugnut': 'cone seat',
        'spacernut': 'cone seat', 'rotorscrew': 'countersunk', 'locknut': 'under the damper motor', 'lipscrew': 'rubber washer', 'pedalnut': 'under the carpet', 'heaternut': 'under the carpet', 'seatbolt': 'under the carpet', 'airbagbolt': 'under its cap',
        'exhbolt': 'spring under the head', 'regbolt': 'behind the plastic sheet', 'speakerscrew': 'through the door skin', 'sidemountnut': 'on the mount stud', 'bleeder': 'threaded into the caliper'}
ok = 0; fine = 0; rows = {}
for f in L:
    if f.get('odd'): ok += 1; continue
    o = [a for a, n in f['oth'].items() if n > 4]; w = []
    if f['lift'] and f['lift'] > .06: w.append('buried %.2f' % f['lift'])
    if f['gap'] and f['gap'] > .08: w.append('floats %.2f' % f['gap'])
    if o: w.append('touches ' + ' '.join(o))
    if not w: ok += 1; continue
    if f['id'] in FINE and '--all' not in sys.argv: fine += 1; continue
    rows.setdefault(f['id'] + ': ' + ', '.join(w), []).append(f['n'])
for k, v in rows.items(): print(k, '  #' + ','.join(map(str, v)))
print(ok, 'of', len(L), 'sit right,', fine, 'more are fine as they are (see FINE),', len(L) - ok - fine, 'need a look')
