"""Checks the tools in every repair job, off and back on: does the shaft or handle go through something that is still on the car?
python3 tests/tools.py [folder]                 every job (about 40 minutes without a graphics card)
python3 tests/tools.py [folder] starter caliper  only these jobs
A line says: step, direction, tool, how many of 19 moments it cuts in, and what it cuts into. Trim tools slip behind panels, so a few moments there are fine."""
import json, os, sys
from playwright.sync_api import sync_playwright
here = os.path.dirname(os.path.abspath(__file__)); A = sys.argv[1:]; app = os.path.abspath(A.pop(0)) if A and os.path.isdir(A[0]) else os.path.dirname(here)
JS = r"""()=>{ // every repair job, every step with a tool: does the tool's shaft or handle go through what is still on the car?
const W=__v.Walk,S=W.S,bad={},seen=new Set(),t0=performance.now();let n=0,jobs=0,cur=null,smp=0;
window.__tool=o=>{cur=o};
const tri=(a,b,A,B,C)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e1=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],e2=[C[0]-A[0],C[1]-A[1],C[2]-A[2]],p=[d[1]*e2[2]-d[2]*e2[1],d[2]*e2[0]-d[0]*e2[2],d[0]*e2[1]-d[1]*e2[0]],D=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(Math.abs(D)<1e-9)return -1;const t=[a[0]-A[0],a[1]-A[1],a[2]-A[2]],u=(t[0]*p[0]+t[1]*p[1]+t[2]*p[2])/D;if(u<0||u>1)return -1;const q=[t[1]*e1[2]-t[2]*e1[1],t[2]*e1[0]-t[0]*e1[2],t[0]*e1[1]-t[1]*e1[0]],v=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/D;if(v<0||u+v>1)return -1;const w=(e2[0]*q[0]+e2[1]*q[1]+e2[2]*q[2])/D;return w>=0&&w<=1?w:-1};
const X=(m,p)=>[0,1,2].map(r=>m[r]*p[0]+m[4+r]*p[1]+m[8+r]*p[2]+m[12+r]);
const geo={};
const ids=window.__ids||[...new Set(__v.SCENE.map(s=>s.id))].filter(i=>W.can(i));
for(const id of ids){ if(performance.now()-t0>(window.__max||520000)){bad.STOP=[id];break} for(const back of [false,true]){ try{W.start(id,back)}catch(e){bad[id+back]=['start '+e.message];continue} jobs++;if(jobs%10===0)console.log('TL jobs '+jobs+' '+Object.keys(bad).length+' bad '+Math.round((performance.now()-t0)/1000)+'s');
 for(let i=0;i<S.steps.length;i++){const c=S.steps[i];if(window.__re&&!window.__re.test(c.id||''))continue;const key=[c.id,c.a,c.k,c.t&&!c.id?c.t:'',back].join('|');if(seen.has(key))continue;seen.add(key);
  let any=0;try{W.at(i,.5)}catch(e){};for(let q=1;q<20;q++){cur=null;try{S.p=q/20;W.props([])}catch(e){bad[key]=['err '+e.message];break}if(!cur){if(q>6&&!any)break;continue}any=1;if(cur.al<.5)continue;smp++;
   const P=cur.probe(cur.k,cur.e).filter(p=>p[4]>=2),w=P.map(p=>X(cur.m,p)),o=w.reduce((a,p)=>a.map((v,r)=>v+p[r]/w.length),[0,0,0]);const R=Math.max(...w.map(p=>Math.hypot(...p.map((v,r)=>v-o[r]))))+2;
   const L=cur.nearby(o,R);const hits={};
   for(const [T,m,r,sid] of L){if(/^(wheel|centercap|tire)$/.test(sid)&&/axle nut/i.test(c.t))continue;const g=geo[sid]; // segments in the piece's own space
     const d=m[0]**2+m[1]**2+m[2]**2||1,inv=p=>{const a=p[0]-m[12],b=p[1]-m[13],e=p[2]-m[14];return[(m[0]*a+m[1]*b+m[2]*e)/d,(m[4]*a+m[5]*b+m[6]*e)/d,(m[8]*a+m[9]*b+m[10]*e)/d]};const s=w.map(inv);const lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];s.forEach(p=>p.forEach((v,r)=>{lo[r]=Math.min(lo[r],v);hi[r]=Math.max(hi[r],v)}));const sc=T instanceof Int16Array?1/32767:1;
     for(let k=0;k<T.length;k+=9){let out=false;for(let r=0;r<3;r++){const a=T[k+r]*sc,b=T[k+3+r]*sc,e=T[k+6+r]*sc;if((a<lo[r]&&b<lo[r]&&e<lo[r])||(a>hi[r]&&b>hi[r]&&e>hi[r])){out=true;break}}if(out)continue;
      const A=[T[k]*sc,T[k+1]*sc,T[k+2]*sc],B=[T[k+3]*sc,T[k+4]*sc,T[k+5]*sc],C=[T[k+6]*sc,T[k+7]*sc,T[k+8]*sc];for(let j=1;j<s.length;j++){if(tri(s[j-1],s[j],A,B,C)>=0){hits[sid]=Math.min(hits[sid]??99,j)}}}}
   for(const h in hits){const b=(bad[key]||={k:cur.k,e:cur.e,job:id,i,n:0,by:{}});if(cur.rides){b.r=(b.r||0)+1;continue}b.by[h]=(b.by[h]||0)+1;b.at=w[hits[h]].map(v=>+v.toFixed(0));(b.ps||=new Set()).add(q)}
   if(Object.keys(hits).length&&!cur.rides)bad[key].n++;
  }if(bad[key]&&bad[key].n){bad[key].s=Object.entries(c._s||{}).map(([k,v])=>k.replace(/[-\d,]+$/,'')+(v.e||'')+':'+(v.s?.toFixed(1)??v)).slice(0,14).join(' ')}n++}
 }}
W.stop();window.__tool=null;
for(const k in bad){const b=bad[k];if(Array.isArray(b))continue;} return jobs+' jobs '+n+' steps '+smp+' tool samples '+Object.keys(bad).length+' bad\n'+Object.entries(bad).map(([k,b])=>Array.isArray(b)?k+' '+b:`${k}  ${b.k} e${b.e} x${b.n} ride${b.r||0} p${[...(b.ps||[])].join(',')} job ${b.job}#${b.i} at ${b.at}  [${b.s||''}] ${Object.entries(b.by).map(([a,c])=>a+':'+c).join(' ')}`).join('\n')}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files']); pg = b.new_page(viewport={'width': 320, 'height': 240}); pg.set_default_timeout(7000000)
    pg.on('console', lambda m: print(m.text, flush=True) if m.text.startswith('TL') else None); pg.route('**/fonts.*', lambda r: r.abort()); pg.add_init_script('window.__still=1;window.__max=6e6;' + ('window.__ids=' + json.dumps(A) if A else '')); pg.goto('file://' + app + '/index.html'); pg.wait_for_timeout(500)
    print('\n'.join(l for l in pg.evaluate(JS).split('\n') if ' x0 ' not in l)); b.close()
