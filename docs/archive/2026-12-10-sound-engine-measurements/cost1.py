"""cost1.py <dist> <label> <sets-json> <mode> [runs]  -> audio thread % of one core"""
import sys, os, glob, json, time, http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
d,label,sets,mode=sys.argv[1],sys.argv[2],json.loads(sys.argv[3]),sys.argv[4]; RUNS=int(sys.argv[5]) if len(sys.argv)>5 else 2
WARM=3; SECS=8; HZ=os.sysconf('SC_CLK_TCK')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def thread():
    for c in glob.glob('/proc/*/task/*/comm'):
        try:
            if open(c).read().startswith('AudioOutputDevi'): return c[:-5]
        except OSError: pass
def ticks(t):
    f=open(t+'/stat').read(); f=f[f.rindex(')')+2:].split(); return int(f[11])+int(f[12])
def one(url):
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg=b.new_page(viewport={'width':412,'height':915}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(url); pg.wait_for_timeout(500)
        for k,v in sets.items(): pg.evaluate("([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
        if 'own' in mode: pg.evaluate("document.getElementById('dOwn').click()")
        pg.click('#play')
        if 'stop' in mode: pg.wait_for_timeout(500); pg.click('#play'); pg.wait_for_timeout(1500)
        pg.wait_for_timeout(WARM*1000)
        t=thread(); a=ticks(t); w=time.time(); pg.wait_for_timeout(SECS*1000); a2=ticks(t); w2=time.time()
        b.close()
        if errs: print('ERR',errs[:2])
    return 100*(a2-a)/HZ/(w2-w)
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"
    rs=sorted(one(url) for _ in range(RUNS))
    print(f"{label:38s} {' '.join('%.1f'%r for r in rs)}",flush=True)
