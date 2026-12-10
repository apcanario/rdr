"""jam2.py <dist> [secs] [seed]: jam with every click classified."""
import sys, os, json, http.server, socketserver, threading, functools, re
import numpy as np
from playwright.sync_api import sync_playwright
sys.path.insert(0,'.')
d=sys.argv[1]; SECS=int(sys.argv[2]) if len(sys.argv)>2 else 60; SEED=int(sys.argv[3]) if len(sys.argv)>3 else 7; VERB=os.environ.get('VERB','1')=='1'
src=open('tools/tests/jam.py').read()
TAP=re.search(r'TAP="""(.*?)"""',src,re.S).group(1)+"""
window.__punch=[];window.__osc=[];const bs=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t,o){if(o!==undefined)__punch.push(t);return bs.apply(this,arguments)};
"""
JAM=re.search(r'JAM="""(.*?)"""',src,re.S).group(1)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start(); url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(TAP)
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(url); pg.wait_for_timeout(500); pg.click('#play'); pg.wait_for_timeout(1500)
        pg.evaluate(f"(a)=>{{window.__p=({JAM})(a)}}",[SECS,SEED]); pg.wait_for_timeout(SECS*1000+1500)
        sr=pg.evaluate('__ctx.sampleRate'); recs=pg.evaluate("__rec.map(r=>[r.f,Array.from(r.d)])"); mv=pg.evaluate('__moves'); punch=np.array(pg.evaluate('__punch') or [0.0]); late=pg.evaluate('__late'); b.close()
N=max(f+len(x) for f,x in recs); x=np.zeros(N)
for f,v in recs: x[f:f+len(v)]=v
dx=np.abs(np.diff(x)); w=int(sr*0.01); cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
hits=np.where((dx>0.02)&(dx>8*(loc+1e-4)))[0]; ev=[]
for h in hits:
    if not ev or h-ev[-1]>sr*0.05: ev.append(h)
state={}; mi=0; kinds={}
for e in ev:
    t=e/sr
    while mi<len(mv) and mv[mi][0]<=t: state[mv[mi][1]]=mv[mi][2]; last=mv[mi]; mi+=1
    dp=t-punch; dp=dp[(dp>-0.005)]; near_p=dp.min() if len(dp) else 9
    dm=t-last[0] if mi else 9
    kind='punch' if near_p<0.03 else ('move:'+str(last[1]) if dm<0.25 else 'other')
    kinds[kind]=kinds.get(kind,0)+1
    if VERB and kind!='punch': print(f"  t={t:6.2f} jump={dx[e]:.3f} {kind:14s} since move {dm:5.2f}s ({last[1]}={last[2]}) since punch {near_p:5.2f}  drum={state.get('drum',0)} drive={state.get('drive',0)} dDrive={state.get('dDrive',0)} duck={state.get('duck',0)} noise={state.get('noise',0)} ncol={state.get('ncol','')} echo={state.get('echo',0)}")
print(d,'clicks',len(ev),kinds,'late',sum(l[1]<0 for l in late),'peak',round(float(np.abs(x).max()),2),'errs',errs[:2])
