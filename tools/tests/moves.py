"""T2 moves: does moving a control make a click? python3 tools/tests/moves.py dist  (after npm run build; needs Playwright and numpy)
Per control a fresh page: play, make the control audible, wait 2 s, record 2 s untouched, move it for 2 s (sliders: min->max->min in 40 steps;
buttons/selects: one press at the start of the window; Play/Stop/Play: stop at 0 s, play at 1 s), record 2 s more. Output goes through an AudioWorklet
that stamps each block with currentFrame; clicks are flagged as in tools/clicks.py (jump >0.02 and >8x the mean jump of the 10 ms before)."""
import sys, os, json, http.server, socketserver, threading, functools
import numpy as np
from playwright.sync_api import sync_playwright
d=sys.argv[1]; ONLY=os.environ.get('ONLY','')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TAP="""
window.__rec=[];window.__ctx=null;
const W=`class R extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage({f:currentFrame,d:i[0][0].slice()});return true}};registerProcessor('rec',R)`;
const oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(dst,...r){
  if(dst instanceof AudioDestinationNode && !this.__t){this.__t=1;const c=this.context,src=this;window.__ctx=c;
    c.audioWorklet.addModule(URL.createObjectURL(new Blob([W],{type:'text/javascript'}))).then(()=>{const n=new AudioWorkletNode(c,'rec',{numberOfOutputs:0});n.port.onmessage=e=>__rec.push(e.data);oc.call(src,n);});}
  return oc.call(this,dst,...r);};
window.__fr=()=>Math.round(__ctx.currentTime*__ctx.sampleRate);
"""
SET="([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}"
CLICK="id=>document.getElementById(id).click()"
SEL="([id,v])=>{const e=document.getElementById(id);e.value=v;e.dispatchEvent(new Event('change'))}"
SWEEP="""async k=>{const e=document.getElementById('s_'+k),lo=+e.min,hi=+e.max,a=__fr();
 for(let i=1;i<=40;i++){const x=i<=20?i/20:(40-i)/20;e.value=lo+(hi-lo)*x;e.dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,50));}
 return [a,__fr()]}"""
# sliders: key -> (extra settings, buttons to click first)
sliders=json.loads(os.environ.get('KEYS','null')) or None
KEYS="rings maxDots spread grid drift probability centre span gap chordLaps glide bass hCentre hSpan hGap loop len pad tone sweep drive chorus phaser wobble echo space noise ncol waves wlen drum dPunch dLen duck dHits dRand dBpm dDrive dTone dRev".split()
DRUM={'dPunch','dLen','duck','dHits','dRand','dBpm','dDrive','dTone','dRev','drum'}
OWN={'dDrive','dTone','dRev'}; NOISE={'ncol','waves','wlen'}
def prep(pg,k):
    s={}
    if k in DRUM-{'drum'}: s['drum']=0.6
    if k in NOISE: s['noise']=0.5
    if k!='dPunch': s['dPunch']=0
    for a,b in s.items(): pg.evaluate(SET,[a,b])
    if k in OWN: pg.evaluate(CLICK,'dOwn')
    if k=='dBpm': pg.evaluate(CLICK,'dSync')
    return s
def mk(pg,sets,clicks=()):
    for a,b in sets.items(): pg.evaluate(SET,[a,b])
    for c in clicks: pg.evaluate(CLICK,c)
BTN_BASE={'drum':0.6,'dPunch':0,'noise':0.5,'waves':0.5}
BUTTONS=[('dSync',lambda pg:pg.evaluate(CLICK,'dSync')),('dOwn',lambda pg:pg.evaluate(CLICK,'dOwn')),('dice',lambda pg:pg.evaluate(CLICK,'dice')),
 ('reset',lambda pg:pg.evaluate(CLICK,'reset')),('view (pad)',lambda pg:pg.evaluate(CLICK,'view')),
 ('root (9->2)',lambda pg:pg.evaluate(SEL,['root','2'])),('scale (minor->major)',lambda pg:pg.evaluate(SEL,['scale','major'])),('prog (->i · iv)',lambda pg:pg.evaluate(SEL,['prog','i · iv']))]
def run(url,b,name,kind,k=None,fn=None):
    pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP); pg.goto(url); pg.wait_for_timeout(500)
    if kind=='slider': prep(pg,k)
    else: mk(pg,BTN_BASE)
    pg.evaluate(CLICK,'play'); pg.wait_for_timeout(2000)
    a=pg.evaluate('__fr()'); pg.wait_for_timeout(2000); m=pg.evaluate('__fr()')
    if kind=='slider': s,e=pg.evaluate(SWEEP,k); m2=e
    elif kind=='button': fn(pg); pg.wait_for_timeout(2000); s=m; m2=pg.evaluate('__fr()')
    else:
        pg.evaluate(CLICK,'play'); pg.wait_for_timeout(1000); pg.evaluate(CLICK,'play'); pg.wait_for_timeout(1000); s=m; m2=pg.evaluate('__fr()')
    pg.wait_for_timeout(2000); z=pg.evaluate('__fr()'); pg.wait_for_timeout(300)
    sr=pg.evaluate('__ctx.sampleRate'); recs=pg.evaluate("__rec.map(r=>[r.f,Array.from(r.d)])"); pg.close()
    N=max(f+len(x) for f,x in recs); x=np.zeros(N)
    for f,v in recs: x[f:f+len(v)]=v
    dx=np.abs(np.diff(x)); w=int(sr*0.01); cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
    hits=np.where((dx>0.02)&(dx>8*(loc+1e-4)))[0]; ev=[]
    for h in hits:
        if not ev or h-ev[-1]>sr*0.05: ev.append(h)
    win=[(a,m),(s,m2),(m2,z)]; cnt=[sum(lo<=e<hi for e in ev) for lo,hi in win]
    jumps=[float(dx[e]) for e in ev if a<=e<z]
    mx=[float(dx[lo:hi].max()) for lo,hi in win]
    return [name]+cnt+[f"{max(jumps):.3f}" if jumps else '-']+[f"{v:.3f}" for v in mx]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
rows=[]
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(H,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start(); url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        jobs=[(k,'slider',k,None) for k in KEYS]+[(n,'button',None,f) for n,f in BUTTONS]+[('play/stop/play','ps',None,None)]
        for n,kind,k,f in jobs:
            if ONLY and n not in ONLY.split(','): continue
            r=run(url,b,n,kind,k,f); rows.append(r); print(' | '.join(map(str,r)),flush=True)
        b.close()
    srv.shutdown()
print('\n| control | before | during | after | largest flagged jump | max jump before | max jump during | max jump after |\n|---|---|---|---|---|---|---|---|')
for r in rows: print('| '+' | '.join(map(str,r))+' |')
