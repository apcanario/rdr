import re
def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
h=open('index.html').read()
# state + helpers
h=rep(h,"const hz=p=>440*Math.pow(2,(p-69)/12);",
"""const hz=p=>440*Math.pow(2,(p-69)/12);
// A change made by hand (root, scale, progression) is not a jump: the pad glides from where it is to where the
// new settings put it, over the Glide time, and the rings switch over low to high, exactly as at a chord change.
let manual=null;
const ease=g=>g*g*(3-2*g);
function manualG(t){if(!manual)return 1;const g=(t-manual.T0)/manual.dur;if(g>=1){return 1;}return Math.max(0,g);}
function padNow(t){const to=H.voicesAt(hp(),t),g=manualG(t);if(g>=1)return to;const e=ease(g);return manual.from.map((p,k)=>p+(to[k]-p)*e);}
function change(apply){const from=padNow(T),old=hp();apply();manual={from,old,T0:T,dur:Math.max(P.glide,0.25)};sync();}""")
h=rep(h,"$('root').onchange=e=>{P.root=+e.target.value;sync()};","$('root').onchange=e=>change(()=>{P.root=+e.target.value});")
h=rep(h,"$('scale').onchange=e=>{scaleKey=e.target.value;sync()};","$('scale').onchange=e=>change(()=>{scaleKey=e.target.value});")
h=rep(h,"$('prog').onchange=e=>{progKey=e.target.value;sync()};","$('prog').onchange=e=>change(()=>{progKey=e.target.value});")
h=rep(h,"P.chord=(turn,ring)=>H.poolAt(hp(),turn,ring,P.rings);","P.chord=(turn,ring)=>manualG(turn)>=ring/P.rings?H.poolAt(hp(),turn,ring,P.rings):H.poolAt(manual.old,turn,ring,P.rings);")
assert h.count("H.voicesAt(hp(),T).forEach((p,k)=>pads[k].frequency.linearRampToValueAtTime(hz(p),end));")==1
h=h.replace("H.voicesAt(hp(),T).forEach((p,k)=>pads[k].frequency.linearRampToValueAtTime(hz(p),end));","padNow(T).forEach((p,k)=>pads[k].frequency.linearRampToValueAtTime(hz(p),end));")
h=rep(h,"tS=ac.currentTime+0.05;H.voicesAt(hp(),T).forEach(","tS=ac.currentTime+0.05;padNow(T).forEach(")
h=rep(h,"pr=H.progress(h0,Tn),vs=H.voicesAt(h0,Tn),","pr=H.progress(h0,Tn),vs=padNow(Tn),mg=manualG(Tn),")
h=rep(h,"(pr.g<1?' · gliding '+Math.round(pr.g*100)+'%':'');","(mg<1?' · gliding to your change '+Math.round(mg*100)+'%':pr.g<1?' · gliding '+Math.round(pr.g*100)+'%':'');")
h=rep(h,"progKey='i · VI · III · VII';T=0;sync();","progKey='i · VI · III · VII';T=0;manual=null;sync();")
h=rep(h,"Reset replays the bloom.</p>","Changing root, scale or progression by hand glides the same way, over the Glide time. Reset replays the bloom.</p>")
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
