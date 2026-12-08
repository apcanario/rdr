"""T4 level: where does stacking push the output into the ceiling? python3 tools/tests/level.py dist  (after npm run build; needs Playwright and numpy)
Grid: pad {0.5,1} x bass {0.5,1} x (chorus=phaser=echo=space) {0,0.5,1} x drive {0,0.6} x drum {0,1}, 12 s each, fresh page, all other settings at defaults.
Output recorded through an AudioWorklet on what reaches the destination (after the soft ceiling). Writes docs/tests/level.json and prints a markdown table."""
import sys, os, json, itertools, http.server, socketserver, threading, functools
import numpy as np
from playwright.sync_api import sync_playwright
d=sys.argv[1]; SECS=int(os.environ.get('SECS','12'))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TAP="""
window.__rec=[];
const W=`class R extends AudioWorkletProcessor{process(i){if(i[0][0])this.port.postMessage(i[0][0].slice());return true}};registerProcessor('rec',R)`;
const oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(dst,...r){
  if(dst instanceof AudioDestinationNode && !this.__t){this.__t=1;const c=this.context,src=this;
    c.audioWorklet.addModule(URL.createObjectURL(new Blob([W],{type:'text/javascript'}))).then(()=>{const n=new AudioWorkletNode(c,'rec',{numberOfOutputs:0});n.port.onmessage=e=>__rec.push(e.data);oc.call(src,n);});}
  return oc.call(this,dst,...r);};
"""
SET="([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}"
rows=[]
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for pad,bass,fx,drive,drum in itertools.product([0.5,1],[0.5,1],[0,0.5,1],[0,0.6],[0,1]):
            pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP); pg.goto(url); pg.wait_for_timeout(500)
            s={'pad':pad,'bass':bass,'chorus':fx,'phaser':fx,'echo':fx,'space':fx,'drive':drive,'drum':drum}
            for k,v in s.items(): pg.evaluate(SET,[k,v])
            pg.evaluate("document.getElementById('play').click()"); pg.wait_for_timeout(SECS*1000)
            x=np.array(pg.evaluate("__rec.flatMap(a=>Array.from(a))"),dtype=np.float64); pg.close()
            a=np.abs(x)
            rows.append(dict(pad=pad,bass=bass,fx=fx,drive=drive,drum=drum,secs=len(x)/48000,peak=float(a.max()),o06=float((a>0.6).mean()),o09=float((a>0.9).mean()),o10=float((a>1.0).mean())))
            print(rows[-1],flush=True)
        b.close()
    srv.shutdown()
json.dump(rows,open('docs/tests/level.json','w'))
