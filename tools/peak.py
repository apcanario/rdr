"""Measures what reaches the speaker: taps every connection into the audio destination and records the peak, in four
settings from defaults to everything up. Nothing should go over 1.0. Run after `npm run build`:  python3 tools/peak.py dist"""
import sys, http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
d=sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TAP="""
window.__pk={max:0,over:0,n:0};
const oc=AudioNode.prototype.connect;
AudioNode.prototype.connect=function(dst,...r){
  if(dst instanceof AudioDestinationNode && !this.__tapped){this.__tapped=1;const c=this.context,sp=c.createScriptProcessor(2048,2,1),z=c.createGain();z.gain.value=0;
    if(!c.__sum){c.__sum=c.createGain();oc.call(c.__sum,sp);oc.call(sp,z);oc.call(z,c.destination);
      sp.onaudioprocess=e=>{for(let ch=0;ch<e.inputBuffer.numberOfChannels;ch++){const b=e.inputBuffer.getChannelData(ch);for(let i=0;i<b.length;i++){const a=Math.abs(b[i]);if(a>__pk.max)__pk.max=a;if(a>1)__pk.over++;__pk.n++;}}};}
    oc.call(this,c.__sum);}
  return oc.call(this,dst,...r);};
"""
def setv(pg,k,v): pg.evaluate("([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for name,sets in [("defaults, no drum",{}),("drum level 100%, 8 hits",{"drum":1,"dHits":8}),("drum 100% punchy long + pad 100% + drive 60%",{"drum":1,"dHits":16,"dPunch":1,"dLen":0.6,"pad":1,"drive":0.6}),("drum 100% own fx + reverb",{"drum":1,"dHits":8,"dRev":0.6,"own":1}),("drum 100% full punch + duck 100% + bass 100%",{"drum":1,"dHits":8,"dPunch":1,"duck":1,"bass":1})]:
            pg=b.new_page(); pg.add_init_script(TAP); pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(500)
            for k,v in sets.items():
                if k=="own": pg.evaluate("document.getElementById('dOwn').click()")
                else: setv(pg,k,v)
            pg.click("#play"); pg.wait_for_timeout(9000)
            r=pg.evaluate("__pk"); print(f"{name:48s} peak {r['max']:.2f}  samples over 1.0: {r['over']} of {r['n']}"); pg.close()
        b.close()
    srv.shutdown()
