"""saw.py <dist> cost|rec [side] [runs]  (run from the repo root; uses tools/tests/moves.py's recorder and wiggle.py's click count)
cost: audio thread % of one core at the defaults, Saw off then on (as cost1.py: 3 s warm, 8 s measured).
rec:  record the output; 4 s held with Saw off, then the switch flipped ten times, 1 s apart; then 6 s held with Saw on.
      Peak and clicks for each window. side: radar (default) or bloom."""
import sys, os, glob, re, time, http.server, socketserver, threading, functools
import numpy as np
from playwright.sync_api import sync_playwright
d,mode=sys.argv[1],sys.argv[2]; side=sys.argv[3] if len(sys.argv)>3 else 'radar'; RUNS=int(sys.argv[4]) if len(sys.argv)>4 else 2
HZ=os.sysconf('SC_CLK_TCK'); TAP=re.search(r'TAP="""(.*?)"""',open('tools/tests/moves.py').read(),re.S).group(1)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def thread():
    for c in glob.glob('/proc/*/task/*/comm'):
        try:
            if open(c).read().startswith('AudioOutputDevi'): return c[:-5]
        except OSError: pass
def ticks(t):
    f=open(t+'/stat').read(); f=f[f.rindex(')')+2:].split(); return int(f[11])+int(f[12])
def page(p,url,rec):
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=b.new_page(viewport={'width':412,'height':915})
    if rec: pg.add_init_script(TAP)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.goto(url); pg.wait_for_timeout(500)
    if side=='bloom': pg.click('#view'); pg.click('#view')
    return b,pg,errs
FLIP="document.getElementById('saw').click()"
def cost(url,saw):
    with sync_playwright() as p:
        b,pg,errs=page(p,url,False)
        if saw: pg.evaluate(FLIP)
        pg.click('#play'); pg.wait_for_timeout(3000)
        t=thread(); a=ticks(t); w=time.time(); pg.wait_for_timeout(8000); a2=ticks(t); w2=time.time()
        n=pg.evaluate("document.getElementById('saw').className"); b.close()
    return 100*(a2-a)/HZ/(w2-w),n,errs
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start(); url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    if mode=='cost':
        for saw in (0,1):
            rs=[cost(url,saw) for _ in range(RUNS)]
            print(f"{side} defaults, Saw {'on ' if saw else 'off'}: {' '.join('%.1f'%r[0] for r in sorted(rs))}  button={rs[0][1]!r} errs={[e for r in rs for e in r[2]][:2]}",flush=True)
    else:
        with sync_playwright() as p:
            b,pg,errs=page(p,url,True); pg.click('#play'); pg.wait_for_timeout(1500)
            f0=pg.evaluate('__fr()'); pg.wait_for_timeout(4000); f1=pg.evaluate('__fr()')
            for i in range(10): pg.evaluate(FLIP); pg.wait_for_timeout(1000)
            f2=pg.evaluate('__fr()'); pg.evaluate(FLIP); pg.wait_for_timeout(1000); f3=pg.evaluate('__fr()'); pg.wait_for_timeout(6000); f4=pg.evaluate('__fr()')
            on=pg.evaluate("document.getElementById('saw').className"); pg.wait_for_timeout(300)
            sr=pg.evaluate('__ctx.sampleRate'); recs=pg.evaluate("__rec.map(r=>[r.f,Array.from(r.d)])"); b.close()
        N=max(f+len(x) for f,x in recs); x=np.zeros(N)
        for f,v in recs: x[f:f+len(v)]=v
        dx=np.abs(np.diff(x)); w=int(sr*0.01); cs=np.concatenate([[0],np.cumsum(dx)]); loc=np.zeros_like(dx); loc[w:]=(cs[w:-1]-cs[:-w-1])/w
        def win(lo,hi):
            h=np.where((dx[lo:hi]>0.02)&(dx[lo:hi]>8*(loc[lo:hi]+1e-4)))[0]; ev=[]
            for i in h:
                if not ev or i-ev[-1]>sr*0.03: ev.append(i)
            if os.environ.get("VERB"): print("   at s:",[round(i/sr,3) for i in ev],"jumps",[round(float(dx[lo+i]),3) for i in ev])
            return f"clicks {len(ev)}, largest jump {float(dx[lo:hi].max()):.3f}, peak {float(np.abs(x[lo:hi]).max()):.3f}, over 0.9: {int((np.abs(x[lo:hi])>0.9).sum())}"
        print(f"{side}: Saw off, held 4 s:     {win(f0,f1)}")
        print(f"{side}: flipped 10 times:     {win(f1,f2)}")
        print(f"{side}: Saw on, held 6 s:      {win(f3,f4)}  (button at end: {on!r})")
        print('errors',errs[:2])
