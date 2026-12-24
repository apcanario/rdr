// Screen. Draws what the clock says is happening: the radar, the touch pad, the bloom side, and the strip of held voices.
// It only reads: it changes no setting and makes no sound. (It forgets hits and thumps once they have faded.)
import { layout, angle } from './engine.js';
import * as H from './harmony.js';
import * as B from './bloom.js';
import * as S from './sound.js';
import { stage } from './engines/stage.js';
import { C, hp, bp, padNow, turnNow, padRange, scalePcs, padPitch } from './clock.js';
export const NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
// The colours are the page's own, from tokens.css. An empty answer (the stylesheet is late or missing) keeps the last good
// value; until each colour has one, nothing is drawn and the next frame reads again. After that they are not read any more.
const css=getComputedStyle(document.documentElement),token=n=>css.getPropertyValue('--'+n).trim(),RGB=[];
export const COL=Array(6).fill('');
let TX='',coloured=false;
function colours(){
  ['red','orange','yellow','green','blue','purple'].map(token).forEach((h,i)=>{if(h){COL[i]=h;RGB[i]=[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));}});
  TX=token('tx')||TX;return coloured=TX!==''&&COL.every(Boolean);}
const rgba=(i,a)=>'rgba('+RGB[i].join(',')+','+a+')';
/** @type {(id: string) => any} */ const $=id=>document.getElementById(id);
/** @type {HTMLCanvasElement} */
export const cv=$('cv');
/** @type {HTMLCanvasElement} */ const sc=$('strip');
const g=cv.getContext('2d'),sg=sc.getContext('2d');
let W=0,CW=0,CH=0;
// The chord as weather: each tone a faint colour cloud over the whole tile. `sets` is [[pitch classes, weight, n]].
function nebula(sets,tt){const ox=(CW-W)/2,oy=(CH-W)/2;
  g.globalCompositeOperation='lighter';
  sets.forEach(([pcs,w,m])=>{if(w<=0.001)return;pcs.slice(0,3).forEach((pc,j)=>{
    const x=ox+W*(0.5+0.34*Math.sin(tt*0.045*(j+1)+j*2.3+m)),y=oy+W*(0.5+0.34*Math.cos(tt*0.037*(j+1.4)+j*1.1-m)),
      rad=Math.max(CW,CH)*(0.55+0.12*Math.sin(tt*0.09+j)),a=w*0.075*(0.55+0.45*Math.sin(tt*0.35-j*2.1)),gr=g.createRadialGradient(x,y,0,x,y,rad);
    gr.addColorStop(0,rgba(pc%6,a));gr.addColorStop(0.5,rgba(pc%6,a*0.35));gr.addColorStop(1,rgba(pc%6,0));g.fillStyle=gr;g.fillRect(0,0,CW,CH);});});
  g.globalCompositeOperation='source-over';}
// The scope lattice across the whole tile, centred on it.
function lattice(){const st=W/16;g.strokeStyle='rgba(236,236,241,.035)';g.beginPath();
  for(let x=(CW/2)%st;x<CW;x+=st){g.moveTo(Math.round(x)+.5,0);g.lineTo(Math.round(x)+.5,CH);}
  for(let y=(CH/2)%st;y<CH;y+=st){g.moveTo(0,Math.round(y)+.5);g.lineTo(CW,Math.round(y)+.5);}g.stroke();}
// The pitches the bloom side can reach: every stage and the start, and where a flip began, with a little room.
const stagesOf=b=>(typeof b.progression==='object'?b.progression:B.PROGRESSIONS[b.progression%B.PROGRESSIONS.length]).stages.length;
function bloomRange(b){const L=stagesOf(b),all=[...B.stage(b,-1)];
  for(let n=0;n<L;n++)all.push(...B.stage(b,n));if(C.manual)all.push(...C.manual.from.slice(0,8));
  return [Math.min(...all)-2,Math.max(...all)+2];}
// The bloom side's geometry: x to turns and back, pitch to y. Six stages fit across; the playhead is in the middle.
function bloomGeo(b,Tn){const L=b.stageLaps,span=6*L,x0=CW/2,[lo,hi]=bloomRange(b),m=CH*0.08;
  return {L,span,x0,lo,hi,X:t=>x0+(t-Tn)/span*CW,T:x=>Tn+(x-x0)/CW*span,Y:p=>m+(CH-2*m)*(hi-p)/(hi-lo)};}
// A tap on the bloom side: the stage under the finger, and the voice whose line is within 14 px of it (or -1).
export function bloomHit(px,py){const b=bp(),G=bloomGeo(b,turnNow()),t=G.T(px),n=Math.floor(t/G.L),len=stagesOf(b),vs=padNow(t);
  let v=-1,d=14;for(let k=0;k<8;k++){const e=Math.abs(G.Y(vs[k])-py);if(e<d){d=e;v=k;}}
  return {s:((n%len)+len)%len,v};}
// The bloom side: time left to right, pitch bottom to top, one line per voice. The past is bright, the future dim.
// Six stages fit across; the playhead is in the middle. The lines are the pad's own pitches (padNow), so a flip is drawn as it sounds.
function drawBloom(now,Tn){
  const b=bp(),L=b.stageLaps,n=Math.floor(Tn/L),lag=b.order==='together'?0:b.stagger,gl=B.glideLaps(b)*(1+lag),
    x=gl>0?Math.min(1,Math.max(0,(Tn-n*L)/gl)):1,ge=x*x*(3-2*x),{span,x0,X,Y}=bloomGeo(b,Tn),sel=C.sel,len=stagesOf(b);
  C.flashes=[];C.thumps=C.thumps.filter(t=>now-t<0.45);   // the rings are heard here, not drawn
  nebula([[B.pcs(b,n-1),1-ge,n-1],[B.pcs(b,n),ge,n]],now*0.7);
  lattice();
  // the selected stage: a 4% tint wherever it comes round
  if(sel){g.fillStyle=rgba(1,0.04);for(let k=Math.floor((Tn-span/2)/L);k*L<=Tn+span/2;k++)if(((k%len)+len)%len===sel.s)g.fillRect(X(k*L),0,X((k+1)*L)-X(k*L),CH);}
  // stage rules: a dotted line where each stage begins, and a short mark at the foot
  g.setLineDash([2,5]);g.strokeStyle='rgba(236,236,241,.09)';g.beginPath();
  for(let k=Math.floor((Tn-span/2)/L);k*L<=Tn+span/2;k++){const sx=Math.round(X(k*L))+.5;g.moveTo(sx,0);g.lineTo(sx,CH);}g.stroke();g.setLineDash([]);
  g.fillStyle='rgba(141,141,153,.45)';for(let k=Math.floor((Tn-span/2)/L);k*L<=Tn+span/2;k++)g.fillRect(Math.round(X(k*L))-6,CH-16,12,3);
  // the lines: one sample every 3 px, each voice drawn twice, the part already played bright and the part to come dim
  const N=Math.max(2,Math.ceil(CW/3)),vs=padNow(Tn),past=[],next=[[x0,vs]];
  for(let i=0;i<=N;i++){const t=Tn-span/2+span*i/N;(t<Tn?past:next).push([X(t),padNow(t)]);}past.push([x0,vs]);
  g.lineJoin='round';
  /** @type {[any[], number, number][]} */ const parts=[[past,0.9,1.6],[next,0.28,1.2]];
  for(let k=0;k<8;k++)for(const [pts,a,w0] of parts){const w=sel&&sel.v===k?w0+1.4:w0;g.strokeStyle=COL[k%6];g.globalAlpha=a;g.lineWidth=w;g.beginPath();
    pts.forEach(([px,p],i)=>{const py=Y(p[k]);i?g.lineTo(px,py):g.moveTo(px,py);});g.stroke();}
  g.globalAlpha=1;g.lineWidth=1;
  // the playhead, and a glowing square where each voice is now
  g.strokeStyle='rgba(236,236,241,.25)';g.beginPath();g.moveTo(Math.round(x0)+.5,0);g.lineTo(Math.round(x0)+.5,CH);g.stroke();
  for(let k=0;k<8;k++){const y=Y(vs[k]),c=k%6,gr=g.createRadialGradient(x0,y,0,x0,y,18);
    gr.addColorStop(0,rgba(c,0.32));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.fillRect(x0-18,y-18,36,36);
    g.fillStyle=COL[c];g.fillRect(Math.round(x0)-3,Math.round(y)-3,7,7);}
  // the selected voice: a square outline round its mark on the playhead
  if(sel&&sel.v>=0){g.strokeStyle=TX;g.strokeRect(Math.round(x0)-8.5,Math.round(Y(vs[sel.v]))-8.5,17,17);}
}
function drawPad(now){
  const P=C.P,[lo,hi]=padRange(),Y=n=>CH*(hi-n)/(hi-lo),sc=scalePcs(),h0=hp(),ch=H.chordPcs(h0,H.progress(h0,turnNow()).n);
  g.font='9px "Space Mono",monospace';g.textBaseline='middle';
  // one line per note of the scale; the current chord's notes are brighter and named
  for(let n=Math.ceil(lo);n<=hi;n++){const pc=((n%12)+12)%12;if(!sc.includes(pc))continue;const y=Math.round(Y(n))+.5,inCh=ch.includes(pc);
    g.strokeStyle=inCh?'rgba(255,255,255,.30)':'rgba(255,255,255,.09)';g.beginPath();g.moveTo(inCh?34:0,y);g.lineTo(CW,y);g.stroke();
    if(inCh&&y>8&&y<CH-8){g.fillStyle='rgba(141,141,153,.9)';g.fillText(NAMES[pc]+(Math.floor(n/12)-1),8,y);}}
  C.flashes=[];  C.thumps=C.thumps.filter(t=>now-t<0.45);
  // fingers: a fading trail, a ring where the finger is, and a short bar at the pitch that is actually sounding
  for(const t of C.touches.values()){const col=COL[t.col];g.strokeStyle=col;g.lineWidth=2;
    for(let k=1;k<t.trail.length;k++){const a=t.trail[k-1],b=t.trail[k],v=1-(now-b[2])/0.7;if(v<=0)continue;g.globalAlpha=v*0.8;g.beginPath();g.moveTo(a[0]*CW,a[1]*CH);g.lineTo(b[0]*CW,b[1]*CH);g.stroke();}
    g.globalAlpha=1;g.lineWidth=1;const x=t.x*CW,y=t.y*CH,ys=Y(padPitch(t,now));
    g.beginPath();g.arc(x,y,13,0,7);g.stroke();g.fillStyle=col;g.fillRect(x-22,Math.round(ys)-1,44,3);}
}
// Each canvas has the size of its box. Only the size is taken here: the frames are asked for in main.js, and both canvases are drawn in one.
const radar=stage(cv,{draw}),strip=stage(sc,{draw,box:()=>[sc.clientWidth,28]});
export function size(){if(!cv.clientWidth)return;const d=window.devicePixelRatio||1;
  cv.width=cv.width;   // the pen starts new, also when the size is the same: else the round joins of the bloom side stay on the rings
  const {w,h}=radar.size();CW=w;CH=h;W=Math.min(CW,CH);g.setTransform(d,0,0,d,0,0);strip.size();sg.setTransform(d,0,0,d,0,0);draw();}
export function draw(){
  if(!W||!(coloured||colours()))return;const c=W/2,R=W*0.4,P=C.P,now=S.now(),Tn=turnNow(),lay=layout(P),TAU=2*Math.PI,A=t=>t*TAU-Math.PI/2;
  g.clearRect(0,0,CW,CH);g.lineWidth=1;
  if(C.view==='pad')drawPad(now);else if(C.view==='bloom')drawBloom(now,Tn);else{
  // the chord as weather: where we are in the progression, how far through the glide, which way it bends
  const h0=hp(),pg=H.progress(h0,Tn),ge=pg.g*pg.g*(3-2*pg.g),warp=pg.g<1?Math.sin(Math.PI*pg.g)*(pg.n%2?1:-1):0,ox=(CW-W)/2,oy=(CH-W)/2,tt=now*0.7;
  nebula([[H.chordPcs(h0,pg.n-1),1-ge,pg.n-1],[H.chordPcs(h0,pg.n),ge,pg.n]],tt);
  lattice();
  g.save();g.translate(ox,oy);
  // chart furniture: rim scale, cross hairs, dashed range rings, bearing spokes, a slow sweep
  for(let k=0;k<64;k++){const a=A(k/64),r0=R+W*0.022,r1=r0+(k%8?W*0.008:W*0.02);g.strokeStyle=k%8?'rgba(255,255,255,.10)':'rgba(255,255,255,.22)';g.beginPath();g.moveTo(c+Math.cos(a)*r0,c+Math.sin(a)*r0);g.lineTo(c+Math.cos(a)*r1,c+Math.sin(a)*r1);g.stroke();}
  g.strokeStyle='rgba(255,255,255,.05)';g.beginPath();g.moveTo(c-R,c);g.lineTo(c+R,c);g.moveTo(c,c-R);g.lineTo(c,c+R);g.stroke();
  g.setLineDash([2,5]);g.strokeStyle='rgba(236,236,241,.07)';for(let q=1;q<8;q+=2){g.beginPath();g.arc(c,c,R*q/8,0,TAU);g.stroke();}g.setLineDash([]);
  g.beginPath();for(let q=0;q<24;q++){const a=q/24*TAU;g.moveTo(c+Math.cos(a)*R*0.06,c+Math.sin(a)*R*0.06);g.lineTo(c+Math.cos(a)*R,c+Math.sin(a)*R);}g.strokeStyle='rgba(236,236,241,.035)';g.stroke();
  {const sa=(Tn*4%1)*TAU-Math.PI/2;if(g.createConicGradient){const cg=g.createConicGradient(sa-0.7,c,c);
    cg.addColorStop(0,'rgba(236,236,241,0)');cg.addColorStop(0.11,'rgba(236,236,241,.022)');cg.addColorStop(0.112,'rgba(236,236,241,0)');cg.addColorStop(1,'rgba(236,236,241,0)');
    g.save();g.beginPath();g.arc(c,c,R,0,TAU);g.clip();g.fillStyle=cg;g.fillRect(0,0,W,W);g.restore();}
    g.strokeStyle='rgba(236,236,241,.12)';g.beginPath();g.moveTo(c,c);g.lineTo(c+Math.cos(sa)*R,c+Math.sin(sa)*R);g.stroke();}
  // trigger bars: a hairline to the rim and a square marker, softened so the notes stay the brightest thing
  for(let k=0;k<8;k++){const a=A(k/8),mr=R+W*0.065,x=c+Math.cos(a)*mr,y=c+Math.sin(a)*mr,s=P.bars[k]?9:7;
    if(P.bars[k]){g.strokeStyle='rgba(236,236,241,.22)';g.beginPath();g.moveTo(c,c);g.lineTo(c+Math.cos(a)*(R+W*0.022),c+Math.sin(a)*(R+W*0.022));g.stroke();g.fillStyle='rgba(236,236,241,.38)';g.fillRect(x-s/2,y-s/2,s,s);}
    else{g.strokeStyle='rgba(255,255,255,.28)';g.strokeRect(Math.round(x-s/2)+.5,Math.round(y-s/2)+.5,s,s);}}
  // a hit lives as long as its note: the ring brightens and breathes, the dot's tail swells and thins back
  const life=Math.min(4,Math.max(0.6,P.len)),ringGlow={},dotGlow={};
  C.flashes=C.flashes.filter(f=>now-f.at<life);
  for(const f of C.flashes){const age=now-f.at;if(age<0)continue;const v=1-age/life;ringGlow[f.ring]=Math.max(ringGlow[f.ring]||0,v);dotGlow[f.ring+':'+f.dot]=Math.max(dotGlow[f.ring+':'+f.dot]||0,v);}
  // rings: outlines that breathe with their notes and warp while the chord glides
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings,gl=ringGlow[i]||0,amp=gl*R*0.018,wp=warp*R*0.014;
    g.strokeStyle=COL[i%6];g.globalAlpha=0.2+gl*gl*0.5;g.beginPath();
    if(amp||wp){for(let k=0;k<=144;k++){const th=k/144*TAU,r=rr+amp*Math.sin(6*th+tt*1.3+i*1.7)+wp*Math.sin(3*th-tt*2+i);const x=c+Math.cos(th)*r,y=c+Math.sin(th)*r;k?g.lineTo(x,y):g.moveTo(x,y);}}
    else g.arc(c,c,rr,0,TAU);
    g.stroke();g.globalAlpha=1;}
  // comet tails: every dot trails an arc; a hit thickens it, and it thins back over the length of the note
  g.lineCap='round';
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings;lay[i].forEach((a,j)=>{const v=dotGlow[i+':'+j]||0,e=v*v*(3-2*v),head=angle(P,i,Tn,a),len=0.07+0.05*e,lw=1.2+3.6*e,M=20;
    g.strokeStyle=COL[i%6];
    for(let s=0;s<M;s++){const f=(s+1)/M;g.globalAlpha=f*f*(0.45+0.5*e);g.lineWidth=lw*(0.35+0.65*f);g.beginPath();g.arc(c,c,rr,A(head-len*(1-s/M)),A(head-len*(1-(s+1)/M))+0.002);g.stroke();}});}
  g.globalAlpha=1;g.lineWidth=1;g.lineCap='butt';
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings;
    lay[i].forEach((a,j)=>{const an=A(angle(P,i,Tn,a)),d=dotGlow[i+':'+j]||0;g.beginPath();g.arc(c+Math.cos(an)*rr,c+Math.sin(an)*rr,3.5+d*2.5,0,7);g.fillStyle=COL[i%6];g.fill();});}
  // the thump: a hairline ripple from the centre
  C.thumps=C.thumps.filter(t=>now-t<0.45);for(const t of C.thumps){if(now<t)continue;const v=1-(now-t)/0.45;g.strokeStyle=TX;g.globalAlpha=v*0.7;g.beginPath();g.arc(c,c,2+(1-v)*R/P.rings*0.8,0,7);g.stroke();g.globalAlpha=1;}
  g.restore();}
  // pad strip: a pitch ruler, chord notes marked taller, one square per voice
  // on the bloom side the marks are the stage's notes and the ruler spans the progression
  const h0=hp(),bl=C.view==='bloom',b=bp(),br=bl?bloomRange(b):[h0.centre-h0.span*6,h0.centre+h0.span*6],vs=padNow(Tn),lo=Math.min(...vs,br[0])-3,hi=Math.max(...vs,br[1])+3,sw=sc.clientWidth,X=p=>10+(sw-20)*(p-lo)/(hi-lo),
    pcs=bl?B.poolAt(b,Tn):H.chordPcs(h0,H.progress(h0,Tn).n);
  sg.clearRect(0,0,sw,28);
  for(let n=Math.ceil(lo);n<=hi;n++){const on=pcs.includes(((n%12)+12)%12);sg.fillStyle=on?'rgba(255,255,255,.30)':'rgba(255,255,255,.09)';sg.fillRect(Math.round(X(n)),on?6:11,1,on?16:6);}
  vs.forEach((p,k)=>{sg.fillStyle=k<8?COL[k%6]:TX;k<8?sg.fillRect(Math.round(X(p))-3,10,7,7):sg.fillRect(Math.round(X(p))-4,5,9,18);});   // the tall white mark is the bass note
}
