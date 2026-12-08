"""T3 jam: two minutes of someone playing with it. python3 tools/tests/jam.py dist  (after npm run build; needs Playwright and numpy)
Seeded random (SEED, default 7): every 300-1500 ms one random control (any #s_ slider, #root/#scale/#prog, #dSync, #dOwn, #dice) is set to a random value;
at 40 s and 80 s the view is switched to the pad and back 4 s later. Runs clean and with the page frozen 150 ms every 1.3 s. A row every 10 s.
Output through an AudioWorklet stamped with currentFrame (as tools/tests/moves.py); click = jump >0.02 and >8x the mean jump of the 10 ms before.
'Clicks outside moves' = clicks not within 150 ms after a control move or a view switch. Audio thread cost as in T1."""
import sys, os, glob, json, time, http.server, socketserver, threading, functools
import numpy as np
from playwright.sync_api import sync_playwright
d=sys.argv[1]; SECS=int(os.environ.get('SECS','120')); SEED=int(os.environ.get('SEED','7')); HZ=os.sysconf('SC_CLK_TCK')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TAP="""
window.__rec=[];window.__ctx=null;window.__late=[];window.__live=0;window.__moves=[];
const W=`class R extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage({f:currentFrame,d:i[0][0].slice()});return true}};registerProcessor('rec',R)`;
const oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(dst,...r){
  if(dst instanceof AudioDestinationNode && !this.__t){this.__t=1;const c=this.context,src=this;window.__ctx=c;
    c.audioWorklet.addModule(URL.createObjectURL(new Blob([W],{type:'text/javascript'}))).then(()=>{const n=new AudioWorkletNode(c,'rec',{numberOfOutputs:0});n.port.onmessage=e=>__rec.push(e.data);oc.call(src,n);});}
  return oc.call(this,dst,...r);};
const os=OscillatorNode.prototype.start;
OscillatorNode.prototype.start=function(t){const c=this.context;if(t)__late.push([c.currentTime,t-c.currentTime]);__live++;this.addEventListener('ended',()=>{__live--});return os.apply(this,arguments)};
"""
TAP_NOREC=TAP.split("const oc=")[0]+"const oc=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...r){if(d instanceof AudioDestinationNode)window.__ctx=this.context;return oc.call(this,d,...r)};"+"const os="+TAP.split("const os=")[1]
STALL="setInterval(()=>{const t=performance.now();while(performance.now()-t<150);},1300);"
JAM="""async ([secs,seed])=>{
 let s=seed>>>0;const rnd=()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t=(t+Math.imul(t^t>>>7,t|61))^t;return((t^t>>>14)>>>0)/4294967296};
 const sl=[...document.querySelectorAll('input[id^=s_]')],sel=['root','scale','prog'].map(i=>document.getElementById(i)),btn=['dSync','dOwn','dice'];
 const ctrls=[...sl.map(e=>['s',e]),...sel.map(e=>['c',e]),...btn.map(i=>['b',i])];
 const t0=performance.now(),wait=ms=>new Promise(r=>setTimeout(r,ms));const log=(k,v)=>__moves.push([__ctx.currentTime,k,v]);
 let sw=[40,80];
 const view=async()=>{log('view','pad');document.getElementById('view').click();await wait(4000);log('view','radar');document.getElementById('view').click();};
 while(performance.now()-t0<secs*1000){
  const el=(performance.now()-t0)/1000;if(sw.length&&el>=sw[0]){sw.shift();await view();continue;}
  const [kind,e]=ctrls[Math.floor(rnd()*ctrls.length)];
  if(kind==='s'){const lo=+e.min,hi=+e.max,st=+e.step||0;let v=lo+(hi-lo)*rnd();if(st)v=lo+Math.round((v-lo)/st)*st;e.value=v;e.dispatchEvent(new Event('input'));log(e.id.slice(2),+e.value);}
  else if(kind==='c'){const o=[...e.options],v=o[Math.floor(rnd()*o.length)].value;e.value=v;e.dispatchEvent(new Event('change'));log(e.id,v);}
  else{document.getElementById(e).click();log(e,'click');}
  await wait(300+rnd()*1200);
 }
 window.__done=1;}"""
def thread():
    for c in glob.glob('/proc/*/task/*/comm'):
        try:
            if open(c).read().startswith('AudioOutputDevi'): return c[:-5]
        except OSError: pass
def ticks(t):
    f=open(t+'/stat').read(); f=f[f.rindex(')')+2:].split(); return int(f[11])+int(f[12])
def run(url,b,stall,tap=True):
    pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP if tap else TAP.replace("if(dst instanceof AudioDestinationNode","if(0&&dst instanceof AudioDestinationNode").replace("window.__ctx=c;","window.__ctx=c;") if False else TAP_NOREC)
    if stall: pg.add_init_script(STALL)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(url); pg.wait_for_timeout(500); pg.click('#play'); pg.wait_for_timeout(1500)
    th=thread(); t0=pg.evaluate('__ctx.currentTime'); pg.evaluate(f"({JAM})([{SECS},{SEED}])") if False else None
    pg.evaluate(f"(a)=>{{window.__p=({JAM})(a)}}",[SECS,SEED]); w0=time.time(); tk=ticks(th) if th else 0
    rows=[]
    for i in range(SECS//10):
        pg.wait_for_timeout(10000-int(((time.time()-w0)-10*i)*1000) if False else 10000)
        w=time.time(); tk2=ticks(th) if th else 0
        cost=100*(tk2-tk)/HZ/(w-w0) if th else None; tk=tk2; w0=w
        heap=pg.evaluate('performance.memory.usedJSHeapSize/1048576'); live=pg.evaluate('__live'); rows.append([cost,heap,live])
    pg.wait_for_timeout(1500)
    if not tap:
        pg.close(); return [dict(cost=None if r[0] is None else round(r[0],1),heap=round(r[1],1),live=r[2]) for r in rows],errs
    sr=pg.evaluate('__ctx.sampleRate'); recs=pg.evaluate("__rec.map(r=>[r.f,Array.from(r.d)])"); late=pg.evaluate('__late'); mv=pg.evaluate('__moves'); fin=pg.evaluate('__ctx.currentTime'); pg.close()
    N=max(f+len(x) for f,x in recs); x=np.zeros(N)
    for f,v in recs: x[f:f+len(v)]=v
    dx=np.abs(np.diff(x)); w=int(sr*0.01); cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
    hits=np.where((dx>0.02)&(dx>8*(loc+1e-4)))[0]; ev=[]
    for h in hits:
        if not ev or h-ev[-1]>sr*0.05: ev.append(h)
    ev=np.array(ev)/sr; mt=np.array([m[0] for m in mv]); out=[]
    for i,(cost,heap,live) in enumerate(rows):
        a,z=t0+10*i,t0+10*(i+1); seg=np.abs(x[int(a*sr):int(z*sr)])
        lt=[l for c,l in late if a<=c<z]; ce=[e for e in ev if a<=e<z]
        outside=[e for e in ce if not ((mt<=e)&(e<mt+0.15)).any()]
        sets=[f"{m[1]}={m[2] if isinstance(m[2],str) else round(m[2],2)}" for m in mv if a<=m[0]<z]
        out.append(dict(win=f"{10*i}-{10*i+10}",notes=len(lt),late=sum(l<0 for l in lt),minlead=round(min(lt)*1000) if lt else None,peak=round(float(seg.max()),2),o06=round(float((seg>0.6).mean()*100),2),o09=round(float((seg>0.9).mean()*100),3),clicks=len(ce),outside=len(outside),cost=None if cost is None else round(cost,1),heap=round(heap,1),live=live,sets=sets))
    return out,errs
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start(); url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"; res={}
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--enable-precise-memory-info"])
        for name,stall in (('clean',0),('frozen',1)):
            out,errs=run(url,b,stall); c,e2=run(url,b,stall,False)
            for r,q in zip(out,c): r['cost']=q['cost']; r['heap']=q['heap']; r['live_norec']=q['live']
            res[name]=dict(rows=out,errors=errs+e2)
            for r in out: print(name,{k:v for k,v in r.items() if k!='sets'},flush=True)
        b.close()
json.dump(res,open(os.environ.get('OUT','/tmp/jam.json'),'w'),indent=1)
