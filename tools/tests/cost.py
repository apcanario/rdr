"""T1 cost: audio-thread CPU per setting. python3 tools/tests/cost.py dist  (after npm run build; needs Playwright)
Reads utime+stime of the thread whose comm starts 'AudioOutputDevi' before and after 10 s of playing; 3 runs per row, middle one reported."""
import sys, os, glob, json, time, http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
d=sys.argv[1]; WARM=3; SECS=10; RUNS=3; HZ=os.sysconf('SC_CLK_TCK')
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
COUNT="window.__n=0;const os=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(){__n++;return os.apply(this,arguments)};"
def thread():
    for c in glob.glob('/proc/*/task/*/comm'):
        try:
            if open(c).read().startswith('AudioOutputDevi'): return c[:-5]
        except OSError: pass
def ticks(t):
    f=open(t+'/stat').read(); f=f[f.rindex(')')+2:].split(); return int(f[11])+int(f[12])
FX={'tone':0.3,'sweep':1,'drive':1,'chorus':1,'phaser':1,'wobble':1,'echo':1,'space':1,'noise':1,'waves':1}
D6={'drum':0.6}
ALLFX={**FX,'drum':0.6,'dHits':32,'rings':12,'maxDots':4,'len':6,'loop':4,'dDrive':1,'dTone':1,'dRev':1}
ROWS=[('stopped (context made, not playing)',{},'stop'),('defaults',{},''),
 *[(f'fx {k} {v}',{k:v},'') for k,v in FX.items()],
 ('drum 0.6, 4 hits',{**D6,'dHits':4},''),('drum 0.6, 16 hits',{**D6,'dHits':16},''),('drum 0.6, 32 hits',{**D6,'dHits':32},''),
 ('drum 0.6, 4 hits, own effects (drive 1, tone 1, reverb 1)',{**D6,'dHits':4,'dDrive':1,'dTone':1,'dRev':1},'own'),
 ('rings 12',{'rings':12},''),('max dots 4',{'maxDots':4},''),('note length 6, loop 4',{'len':6,'loop':4},''),
 ('pad 0',{'pad':0},''),('bass 0',{'bass':0},''),('reverb 0',{'space':0},''),
 ('touch pad, 4 fingers held',{},'pad'),('everything at once',ALLFX,'own'),
 *[(f'growth: rings {r}, max dots {m}',{'rings':r,'maxDots':m},'') for r in (2,6,12) for m in (1,4)],
 ('growth: rings 12, max dots 4, len 6',{'rings':12,'maxDots':4,'len':6},''),
 ('growth: rings 12, max dots 4, len 6, no reverb',{'rings':12,'maxDots':4,'len':6,'space':0},'')]
def one(url,sets,mode):
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        pg=b.new_page(viewport={'width':412,'height':915}); pg.add_init_script(COUNT)
        pg.goto(url); pg.wait_for_timeout(500)
        for k,v in sets.items(): pg.evaluate("([k,v])=>{const e=document.getElementById('s_'+k);e.value=v;e.dispatchEvent(new Event('input'))}",[k,v])
        if mode=='own': pg.evaluate("document.getElementById('dOwn').click()")
        pg.click('#play')
        if mode=='pad':
            pg.click('#view'); r=pg.evaluate("(()=>{const r=document.getElementById('cv').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
            for i in range(4):
                pg.evaluate("([i,x,y])=>(document.querySelector('[data-part=touch-pad] [data-el=surface]')||document.getElementById('cv')).dispatchEvent(new PointerEvent('pointerdown',{pointerId:i+1,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch'}))",[i,r[0]+r[2]*(0.2+0.2*i),r[1]+r[3]*(0.8-0.15*i)])
        if mode=='stop': pg.wait_for_timeout(500); pg.click('#play'); pg.wait_for_timeout(1500)
        pg.wait_for_timeout(WARM*1000)
        t=thread(); 
        if not t: b.close(); return None
        n0=pg.evaluate('__n'); a=ticks(t); w=time.time(); pg.wait_for_timeout(SECS*1000); a2=ticks(t); w2=time.time(); n1=pg.evaluate('__n')
        fing=pg.evaluate("document.getElementById('play').textContent")
        b.close()
    return 100*(a2-a)/HZ/(w2-w),(n1-n0)/SECS,fing
ROWS=ROWS[int(os.environ.get('START','0')):]   # resume after a crash
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=d)) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{srv.server_address[1]}/index.html"; res=[]
    for name,sets,mode in ROWS:
        rs=[one(url,sets,mode) for _ in range(RUNS)]
        if None in rs: res.append((name,None)); print(name,'no audio thread',flush=True); continue
        rs.sort(key=lambda r:r[0]); m=rs[1]
        res.append((name,{'pct':round(m[0],1),'all':[round(r[0],1) for r in rs],'osc_starts_per_s':round(m[1],1)}))
        print(name,res[-1][1],flush=True)
json.dump(res,open(os.environ.get('OUT','/tmp/cost.json'),'w'),indent=1)
