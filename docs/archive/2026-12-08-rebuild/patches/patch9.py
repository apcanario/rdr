import re
def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
h=open('index.html').read()
h=rep(h,'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Space+Mono&display=swap">','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap">')
a=h.index("<style>"); b=h.index("</style>")+8
h=h[:a]+"""<style>
/* plan: one dark world. Space Mono throughout, square corners, 1px rules, pastel layer colours.
   The radar stays fixed on top; one colour-coded panel of controls scrolls beneath it. */
:root{color-scheme:dark;--bg:#0a0a0c;--rule:#26262d;--tx:#ececf1;--mut:#8d8d99;
  --red:#ff6b6b;--orange:#f4a261;--yellow:#e9c46a;--green:#14b383;--blue:#5d95b8;--purple:#aa75e9;--c:var(--red);
  --mono:"Space Mono",ui-monospace,Menlo,monospace}
*{box-sizing:border-box;border-radius:0!important;-webkit-tap-highlight-color:transparent}
html,body{height:100%;margin:0;background:var(--bg);color:var(--tx);overflow:hidden}
body{font:400 12px/1.4 var(--mono);-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%}
main{height:100%;max-width:560px;margin:0 auto;padding:12px 12px 0;display:flex;flex-direction:column;gap:8px}
.stage{flex:0 0 auto;width:min(100%,46vh);margin:0 auto;display:flex;flex-direction:column;gap:8px}
canvas{display:block;width:100%;border:1px solid var(--rule);touch-action:manipulation}
#cv{aspect-ratio:1}#strip{height:28px}
.row{display:flex;gap:8px}
button,select{font:400 12px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--mut);background:transparent;border:1px solid var(--rule);min-height:44px;padding:0 8px;min-width:0;flex:1;cursor:pointer}
select{color:var(--tx);text-transform:none;letter-spacing:0;appearance:none;-webkit-appearance:none;padding:0 10px}
button.on,.tabs button[aria-selected=true],#play{color:var(--c);border-color:var(--c);background:color-mix(in srgb,var(--c) 5%,var(--bg))}
button:active{background:color-mix(in srgb,var(--c) 10%,var(--bg))}
button:focus-visible,select:focus-visible,input:focus-visible{outline:1px solid var(--tx);outline-offset:2px}
#play{flex:2;font-weight:700}
.tabs button{padding:0 2px;font-size:11px;letter-spacing:.06em}
.panel{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;padding:2px 0 28px}
.panel::-webkit-scrollbar{display:none}
.card{display:flex;flex-direction:column;gap:2px}
.card .row{margin:8px 0 4px}
.sub{display:flex;align-items:center;gap:10px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--c);margin:12px 0 2px}
.sub::after{content:"";flex:1;height:1px;background:var(--rule)}
.sl{display:grid;grid-template-columns:104px 1fr 76px;align-items:center;gap:12px;min-height:38px}
.sl label{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--mut)}
.sl output{font-size:11px;color:var(--tx);text-align:right;white-space:nowrap}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:36px;margin:0;background:transparent;cursor:pointer}
input[type=range]::-webkit-slider-runnable-track{height:1px;background:var(--mut)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;margin-top:-5px;background:var(--c);border:0}
input[type=range]::-moz-range-track{height:1px;background:var(--mut)}
input[type=range]::-moz-range-thumb{width:11px;height:11px;background:var(--c);border:0}
[hidden]{display:none!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>"""+h[b:]
# markup
a=h.index("<main>"); b=h.index('<div class="card" id="t_melody">')
h=h[:a]+"""<main>
<div class="stage">
  <canvas id="cv" aria-label="Radar: concentric rings with one to three dots each, and eight trigger points on the rim"></canvas>
  <canvas id="strip" aria-label="The eight pad voices; left is low, right is high"></canvas>
</div>
<div class="row"><button id="play">Play</button><button id="dice" style="--c:var(--purple)">Dice</button><button id="reset">Reset</button></div>
<div class="row tabs" role="tablist">
  <button role="tab" data-tab="melody" style="--c:var(--red)" aria-selected="true">Melody</button>
  <button role="tab" data-tab="harmony" style="--c:var(--orange)" aria-selected="false">Harmony</button>
  <button role="tab" data-tab="sound" style="--c:var(--yellow)" aria-selected="false">Sound</button>
  <button role="tab" data-tab="fx" style="--c:var(--green)" aria-selected="false">FX</button>
  <button role="tab" data-tab="drum" style="--c:var(--blue)" aria-selected="false">Drum</button>
</div>
<div class="panel" id="panel">
"""+h[b:]
a=h.index('<p class="mut"><b>Range</b>'); b=h.index("</main>")
h=h[:a]+"</div>\n"+h[b:]
h=rep(h,'<div class="row" style="margin:0"><select id="prog"','<div class="row"><select id="prog"')
h=rep(h,'<div class="row" style="margin:0"><button id="dSync" style="flex:1"></button><button id="dOwn" style="flex:1"></button></div>','<div class="row"><button id="dSync"></button><button id="dOwn"></button></div>')
# js
h=rep(h,"import { events, layout, angle, SCALES, DEFAULTS } from './engine.js';","import { events, layout, angle, speed, SCALES, DEFAULTS } from './engine.js';")
h=rep(h,"const COL=['#ff6b6b','#f4a261','#e9c46a','#2a9d8f','#457b9d','#9b5de5'];","const COL=['#ff6b6b','#f4a261','#e9c46a','#14b383','#5d95b8','#aa75e9'];")
h=rep(h,"document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('t_'+x.dataset.tab).hidden=!on;});});",
"document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('t_'+x.dataset.tab).hidden=!on;});$('panel').style.setProperty('--c',b.style.getPropertyValue('--c'));$('panel').scrollTop=0;});")
h=rep(h,"$('dSync').textContent=P.dSync?'Tempo: synced':'Tempo: free';$('dOwn').textContent=P.dOwn?'Effects: own':'Effects: song';","$('dSync').textContent=P.dSync?'Tempo: synced':'Tempo: free';$('dOwn').textContent=P.dOwn?'Effects: own':'Effects: song';$('dSync').className=P.dSync?'':'on';$('dOwn').className=P.dOwn?'on':'';")
h=rep(h,"flashes.push({ring:ev.ring,dot:ev.dot,at:when,note:ev.note});","flashes.push({ring:ev.ring,dot:ev.dot,at:when,turn:ev.turn});")
h=rep(h,"sc.height=Math.round(40*d);","sc.height=Math.round(28*d);")
a=h.index("function draw(){"); b=h.index("function frame()")
h=h[:a]+"""function draw(){
  if(!W)return;const c=W/2,R=W*0.4,now=ac?ac.currentTime:0,Tn=playing?T-(tS-now)/P.loop:T,lay=layout(P),TAU=2*Math.PI,A=t=>t*TAU-Math.PI/2;
  g.clearRect(0,0,W,W);g.lineWidth=1;
  // chart furniture: rim scale, cross hairs
  for(let k=0;k<64;k++){const a=A(k/64),r0=R+W*0.022,r1=r0+(k%8?W*0.008:W*0.02);g.strokeStyle=k%8?'rgba(255,255,255,.10)':'rgba(255,255,255,.22)';g.beginPath();g.moveTo(c+Math.cos(a)*r0,c+Math.sin(a)*r0);g.lineTo(c+Math.cos(a)*r1,c+Math.sin(a)*r1);g.stroke();}
  g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(c-R,c);g.lineTo(c+R,c);g.moveTo(c,c-R);g.lineTo(c,c+R);g.stroke();
  // trigger bars: a hairline to the rim and a square marker
  for(let k=0;k<8;k++){const a=A(k/8),mr=R+W*0.065,x=c+Math.cos(a)*mr,y=c+Math.sin(a)*mr,s=P.bars[k]?9:7;
    if(P.bars[k]){g.strokeStyle='rgba(236,236,241,.38)';g.beginPath();g.moveTo(c,c);g.lineTo(c+Math.cos(a)*(R+W*0.022),c+Math.sin(a)*(R+W*0.022));g.stroke();g.fillStyle='#ececf1';g.fillRect(x-s/2,y-s/2,s,s);}
    else{g.strokeStyle='rgba(255,255,255,.28)';g.strokeRect(Math.round(x-s/2)+.5,Math.round(y-s/2)+.5,s,s);}}
  // a hit lives as long as its note: the ring brightens, an echo ring spreads, and the dot leaves a fading trail
  const life=Math.min(4,Math.max(0.6,P.len)),ringGlow={},dotGlow={};
  flashes=flashes.filter(f=>now-f.at<life);
  for(const f of flashes){const age=now-f.at;if(age<0)continue;const v=1-age/life;f.v=v;ringGlow[f.ring]=Math.max(ringGlow[f.ring]||0,v);dotGlow[f.ring+':'+f.dot]=Math.max(dotGlow[f.ring+':'+f.dot]||0,v);}
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings,col=COL[i%6],gl=ringGlow[i]||0;
    g.strokeStyle=col;g.globalAlpha=0.2+gl*gl*0.6;g.beginPath();g.arc(c,c,rr,0,7);g.stroke();
    if(gl>0){g.globalAlpha=gl*0.35;g.beginPath();g.arc(c,c,rr+(1-gl)*R/P.rings*0.45,0,7);g.stroke();}
    g.globalAlpha=1;}
  for(const f of flashes){if(!(f.v>0)||f.ring>=P.rings||lay[f.ring][f.dot]===undefined)continue;
    const rr=R*(f.ring+1)/P.rings,head=angle(P,f.ring,Tn,lay[f.ring][f.dot]),len=Math.min(0.6,Math.max(0,speed(P,f.ring)*(Tn-f.turn))),N=14;
    g.strokeStyle=COL[f.ring%6];g.lineWidth=2;
    for(let s=0;s<N;s++){g.globalAlpha=f.v*((s+1)/N)*0.9;g.beginPath();g.arc(c,c,rr,A(head-len*(1-s/N)),A(head-len*(1-(s+1)/N))+0.002);g.stroke();}
    g.globalAlpha=1;g.lineWidth=1;}
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings;
    lay[i].forEach((a,j)=>{const an=A(angle(P,i,Tn,a)),d=dotGlow[i+':'+j]||0;g.beginPath();g.arc(c+Math.cos(an)*rr,c+Math.sin(an)*rr,3.5+d*2.5,0,7);g.fillStyle=COL[i%6];g.fill();});}
  // the thump: a hairline ripple from the centre
  thumps=thumps.filter(t=>now-t<0.45);for(const t of thumps){if(now<t)continue;const v=1-(now-t)/0.45;g.strokeStyle='#ececf1';g.globalAlpha=v*0.7;g.beginPath();g.arc(c,c,2+(1-v)*R/P.rings*0.8,0,7);g.stroke();g.globalAlpha=1;}
  // pad strip: a pitch ruler, chord notes marked taller, one square per voice
  const h0=hp(),pr=H.progress(h0,Tn),vs=padNow(Tn),lo=Math.min(...vs,h0.centre-h0.span*6)-3,hi=Math.max(...vs,h0.centre+h0.span*6)+3,sw=sc.clientWidth,X=p=>10+(sw-20)*(p-lo)/(hi-lo),pcs=H.chordPcs(h0,pr.n);
  sg.clearRect(0,0,sw,28);
  for(let n=Math.ceil(lo);n<=hi;n++){const on=pcs.includes(((n%12)+12)%12);sg.fillStyle=on?'rgba(255,255,255,.30)':'rgba(255,255,255,.09)';sg.fillRect(Math.round(X(n)),on?6:11,1,on?16:6);}
  vs.forEach((p,k)=>{sg.fillStyle=COL[k%6];sg.fillRect(Math.round(X(p))-3,10,7,7);});
}
"""+h[b:]
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
