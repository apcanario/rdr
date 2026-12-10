"""wiggle.py <dist> <key> <a> <b> [sets]: hold key at a for 3 s, then swap a<->b every 50 ms for 3 s. Clicks in each window."""
import sys, json, re, http.server, socketserver, threading, functools
import numpy as np
from playwright.sync_api import sync_playwright
d,key,a,b=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); sets=json.loads(sys.argv[5]) if len(sys.argv)>5 else {}
TAP=re.search(r'TAP="""(.*?)"""',open('tools/tests/moves.py').read(),re.S).group(1)
SET="([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        br=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=br.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP)
        pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(500)
        for k,v in {**sets,key:a}.items(): pg.evaluate(SET,[k,v])
        pg.click('#play'); pg.wait_for_timeout(2500); f0=pg.evaluate('__fr()'); pg.wait_for_timeout(3000); f1=pg.evaluate('__fr()')
        pg.evaluate("""async([k,a,b])=>{const e=document.getElementById('s_'+k);for(let i=0;i<60;i++){e.value=i%2?a:b;e.dispatchEvent(new Event('input'));await new Promise(r=>setTimeout(r,50));}}""",[key,a,b])
        f2=pg.evaluate('__fr()'); pg.wait_for_timeout(300)
        sr=pg.evaluate('__ctx.sampleRate'); recs=pg.evaluate("__rec.map(r=>[r.f,Array.from(r.d)])"); br.close()
N=max(f+len(x) for f,x in recs); x=np.zeros(N)
for f,v in recs: x[f:f+len(v)]=v
dx=np.abs(np.diff(x)); w=int(sr*0.01); cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
def cnt(lo,hi):
    h=np.where((dx[lo:hi]>0.02)&(dx[lo:hi]>8*(loc[lo:hi]+1e-4)))[0]; ev=[]
    for i in h:
        if not ev or i-ev[-1]>sr*0.03: ev.append(i)
    return len(ev), round(float(dx[lo:hi].max()),3)
print(f"{d:5s} {key} {a}<->{b}: held {cnt(f0,f1)}  wiggled {cnt(f1,f2)}  (clicks, largest jump)")
