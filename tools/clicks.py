"""Click detector: records what reaches the destination through an AudioWorklet, logs how late each note is scheduled,
and flags sample-to-sample jumps that stand out from the audio around them. stall_ms freezes the page for that long
every 1.3 s, the way a busy phone does. A healthy run shows no note scheduled late. With Punch above zero the thump's own
20 ms noise click is counted as a click; that one is meant. Settings and length come from the environment:
SETS='{"drum":1}' SECS=16 python3 tools/clicks.py dist 200   (after `npm run build`; needs Playwright and numpy)"""
import sys, http.server, socketserver, threading, functools, json, os
import numpy as np
from playwright.sync_api import sync_playwright
d=sys.argv[1]; stall=int(sys.argv[2]) if len(sys.argv)>2 else 0; secs=int(os.environ.get('SECS','24')); sets=json.loads(os.environ.get('SETS','{}'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TAP="""
window.__rec=[];window.__late=[];
const W=`class R extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage(i[0][0].slice());return true}};registerProcessor('rec',R)`;
const oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(dst,...r){
  if(dst instanceof AudioDestinationNode && !this.__t){this.__t=1;const c=this.context,src=this;
    c.audioWorklet.addModule(URL.createObjectURL(new Blob([W],{type:'text/javascript'}))).then(()=>{const n=new AudioWorkletNode(c,'rec',{numberOfOutputs:0});n.port.onmessage=e=>__rec.push(e.data);oc.call(src,n);window.__sr=c.sampleRate;});}
  return oc.call(this,dst,...r);};
const os=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){if(t)__late.push(t-this.context.currentTime);return os.apply(this,arguments)};
"""
STALL="setInterval(()=>{const t=performance.now();while(performance.now()-t<%d);},1300);"
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP)
        if stall: pg.add_init_script(STALL%stall)
        pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(500)
        for k,v in sets.items(): pg.evaluate("([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
        pg.click("#play"); pg.wait_for_timeout(secs*1000)
        late=pg.evaluate("__late"); sr=pg.evaluate("__sr"); x=np.array(pg.evaluate("__rec.flatMap(a=>Array.from(a))"),dtype=np.float64); b.close()
    srv.shutdown()
x=x[int(sr*0.3):]
dx=np.abs(np.diff(x)); w=int(sr*0.01)
# local level of the jumps: median of |diff| over the 10 ms before
cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
hits=np.where((dx>0.02)&(dx>8*(loc+1e-4)))[0]
ev=[];
for h in hits:
    if not ev or h-ev[-1]>sr*0.05: ev.append(h)
late=np.array(late)
print(f"stall {stall} ms  sets {sets}  {len(x)/sr:.1f}s  peak {np.abs(x).max():.2f}  notes {len(late)}  scheduled late (<0): {(late<0).sum()}  under 10 ms ahead: {(late<0.01).sum()}  min lead {late.min()*1000:.0f} ms  clicks {len(ev)}  at s: {[round(e/sr,2) for e in ev[:12]]}  jump sizes: {[round(float(dx[e]),3) for e in ev[:12]]}")
