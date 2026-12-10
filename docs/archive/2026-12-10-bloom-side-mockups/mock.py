import http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
OUT='/home/claude/rdr/docs/archive/2026-12-10-bloom-side-mockups/'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
MOCK=r"""(edit)=>{
const $=id=>document.getElementById(id),cv=$('cv'),st=cv.parentElement;
// view button: third state
const vb=$('view');vb.textContent='Radar';vb.className='on';
// tab: Harmony becomes Bloom
const tb=document.querySelector('button[data-tab=harmony]');tb.dataset.full='Bloom';tb.click();
const card=$('t_harmony');card.style.setProperty('--c','var(--orange)');
const sl=(l,v,o)=>`<div class="sl"><label>${l}</label><input type="range" min="0" max="1" step="0.01" value="${v}"><output>${o}</output></div>`;
card.innerHTML=`<div class="row"><select><option>Line cliché · A minor</option></select></div>`+
 (edit?`<div class="grp"><div class="sub">Stage 3 of 6 · voice 6</div><div class="row"><button class="on">− ½</button><button class="on">+ ½</button><button>Copy</button><button>Add</button><button>Del</button></div></div>`:'')+
 `<div class="grp"><div class="sub">Movement</div>${sl('Stage length',0.45,'4 laps')}${sl('Glide',0.3,'2 laps')}${sl('Stagger',0.6,'60%')}</div>`+
 `<div class="row"><select><option>Order · largest leap last</option></select></div>`+
 `<div class="grp"><div class="sub">Start</div><div class="row"><button class="on">Unison start</button><button>Rings over it</button><button>Saw</button></div></div>`;
card.querySelectorAll('button.on').forEach(b=>b.style.setProperty('--c','var(--orange)'));
// canvas overlay
const o=document.createElement('canvas'),d=window.devicePixelRatio||1,CW=cv.clientWidth,CH=cv.clientHeight;
o.style.cssText=`position:absolute;left:0;top:0;width:${CW}px;height:${CH}px;background:#0a0a0c;border:1px solid #26262d`;o.width=CW*d;o.height=CH*d;st.insertBefore(o,cv.nextSibling);
const g=o.getContext('2d');g.setTransform(d,0,0,d,0,0);
const COL=['#ff6b6b','#f4a261','#e9c46a','#14b383','#5d95b8','#aa75e9'],rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)).join(',');
const S=[[57,57,57,57,57,57,57,57],[45,52,57,60,64,69,72,76],[45,52,57,60,64,68,72,76],[45,52,57,60,64,67,72,76],[45,52,57,60,64,66,72,76],[41,53,57,60,64,65,72,77],[40,52,56,59,62,64,71,76]];
const N=S.length,lo=37,hi=80,padL=10,padR=10,X=t=>padL+(CW-padL-padR)*t/(N-0.35),Y=p=>CH-14-(CH-40)*(p-lo)/(hi-lo),ss=x=>x*x*(3-2*x);
// nebula
g.globalCompositeOperation='lighter';[[0.3,0.35,0],[0.7,0.6,1],[0.5,0.85,3]].forEach(([x,y,c])=>{const gr=g.createRadialGradient(x*CW,y*CH,0,x*CW,y*CH,CW*0.6);gr.addColorStop(0,`rgba(${rgb(COL[c])},.07)`);gr.addColorStop(1,`rgba(${rgb(COL[c])},0)`);g.fillStyle=gr;g.fillRect(0,0,CW,CH);});g.globalCompositeOperation='source-over';
// lattice
const stp=CW/16;g.lineWidth=1;g.strokeStyle='rgba(236,236,241,.035)';g.beginPath();for(let x=stp/2;x<CW;x+=stp){g.moveTo(Math.round(x)+.5,0);g.lineTo(Math.round(x)+.5,CH);}for(let y=stp/2;y<CH;y+=stp){g.moveTo(0,Math.round(y)+.5);g.lineTo(CW,Math.round(y)+.5);}g.stroke();
// stage rules and ticks
const sel=3;
if(edit){g.fillStyle='rgba(244,162,97,.05)';g.fillRect(X(sel)-1,0,X(sel+1)-X(sel),CH);}
g.setLineDash([2,5]);g.strokeStyle='rgba(236,236,241,.10)';for(let s=1;s<N;s++){const x=Math.round(X(s))+.5;g.beginPath();g.moveTo(x,0);g.lineTo(x,CH);g.stroke();}g.setLineDash([]);
for(let s=1;s<N;s++){g.fillStyle=edit&&s===sel?'rgba(244,162,97,.9)':'rgba(255,255,255,.28)';g.fillRect(X(s)-3,CH-8,7,3);}
// voices
const GL=0.5,STG=0.6,pos=edit?sel+0.75:3.42;
const pitch=(k,t)=>{const s=Math.min(N-1,Math.floor(t)),f=t-s;if(s===0)return S[0][k];const a=S[s-1][k],b=S[s][k];
  const leaps=S[s].map((p,j)=>Math.abs(p-S[s-1][j])),rank=leaps.map((v,j)=>leaps.filter((w,i)=>w<v||(w===v&&i<j)).length)[k];
  const off=STG*GL*rank/7,x=Math.max(0,Math.min(1,(f-off)/(GL*(1-STG)+0.12)));return a+(b-a)*ss(x);};
for(let k=0;k<8;k++){const c=COL[k%6];
  for(const [t0,t1,al,lw] of [[0,pos,0.95,edit&&k===5?2.5:1.4],[pos,N-0.35,0.28,edit&&k===5?2.5:1]]){g.strokeStyle=c;g.globalAlpha=al;g.lineWidth=lw;g.beginPath();
    for(let t=t0;t<=t1+1e-6;t+=0.01){const x=X(t),y=Y(pitch(k,t));t===t0?g.moveTo(x,y):g.lineTo(x,y);}g.stroke();}
  g.globalAlpha=1;}
// playhead
const px=Math.round(X(pos))+.5;g.strokeStyle='rgba(236,236,241,.22)';g.lineWidth=1;g.beginPath();g.moveTo(px,0);g.lineTo(px,CH);g.stroke();
for(let k=0;k<8;k++){const y=Y(pitch(k,pos)),c=COL[k%6];const gr=g.createRadialGradient(px,y,0,px,y,14);gr.addColorStop(0,`rgba(${rgb(c)},.55)`);gr.addColorStop(1,`rgba(${rgb(c)},0)`);g.fillStyle=gr;g.fillRect(px-14,y-14,28,28);g.fillStyle=c;g.fillRect(px-3,y-3,6,6);}
if(edit){const y=Y(pitch(5,pos));g.strokeStyle='#ececf1';g.strokeRect(px-7.5,Math.round(y)-7.5,15,15);}
}"""
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory='/home/claude/rdr/dist')) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for name,edit in (('1-radar-today',None),('2-bloom-play',False),('3-bloom-edit',True)):
            pg=b.new_page(viewport={'width':412,'height':915},device_scale_factor=2)
            pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(500); pg.click('#play'); pg.wait_for_timeout(3300)
            if edit is not None: pg.evaluate(MOCK,edit); pg.wait_for_timeout(200)
            pg.screenshot(path=OUT+name+'.jpg',type='jpeg',quality=88); pg.close()
        b.close()
