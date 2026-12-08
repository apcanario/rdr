import re
e=open('engine.js').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(a,s.count(a)); return s.replace(a,b)
e=rep(e,"//   fire    ring i crosses bar b (b = k/8) at turn  T = (m + b + o_i) / v_i   for every integer m",
"//   dots    ring i carries n_i evenly spaced dots (a polygon); all of them play the ring's note\n//   fire    a dot of ring i crosses bar b (b = k/8) at turn  T = (m/n_i + b + o_i) / v_i   for every integer m")
e=rep(e,"  rings: 12,              // N\n","  rings: 12,              // N\n  dots: null,             // dots per ring, e.g. [1,2,3,4]; cycled if shorter than rings; null = 1 each\n")
e=rep(e,"// Where ring i is at turn T, 0..1 around the circle. For drawing only.\nexport const angle = (p, i, T) => (((speed(p, i) * T - delay(p, i)) % 1) + 1) % 1;",
"export const count = (p, i) => (p.dots && p.dots.length ? Math.max(1, p.dots[i % p.dots.length] | 0) : 1);\n\n// Where dot j of ring i is at turn T, 0..1 around the circle. For drawing only.\nexport const angle = (p, i, T, j = 0) => (((speed(p, i) * T - delay(p, i) + j / count(p, i)) % 1) + 1) % 1;")
e=rep(e,"    const v = speed(p, i), o = delay(p, i);","    const v = speed(p, i), o = delay(p, i), n = count(p, i);")
e=rep(e,"      for (let m = Math.ceil(v * T0 - b - o); (m + b + o) / v < T1; m++) {","      for (let m = Math.ceil(n * (v * T0 - b - o)); (m / n + b + o) / v < T1; m++) {")
e=rep(e,"out.push({ turn: (m + b + o) / v, ring: i, bar: k,","out.push({ turn: (m / n + b + o) / v, ring: i, dot: ((-m % n) + n) % n, bar: k,")
open('engine.js','w').write(e)

h=open('index.html').read()
K='1 2 3 4 5 …'
h=rep(h,"import { events, angle, pitch, SCALES, COLLECTIONS, DEFAULTS } from './engine.js';","import { events, angle, count, SCALES, COLLECTIONS, DEFAULTS } from './engine.js';")
h=rep(h,"const fresh=()=>({...DEFAULTS,bars:[...DEFAULTS.bars],loop:12,len:2.5,space:0.5});\nlet P=fresh(),scaleKey='minorPent',collKey='min11';",
"const DOTS={'"+K+"':[1,2,3,4,5,6,7,8,9,10,11,12],'3 4 5 6 …':[3,4,5,6,7,8,9,10,11,12],'Odd 1 3 5 7':[1,3,5,7,9,11],'Primes 2 3 5 7':[2,3,5,7,11,13],'3 against 4':[3,4],'One each (spiral)':null};\nconst fresh=()=>({...DEFAULTS,bars:[...DEFAULTS.bars],rings:5,fan:0,dots:DOTS['"+K+"'],loop:12,len:2.5,space:0.5});\nlet P=fresh(),scaleKey='minorPent',collKey='min11',dotsKey='"+K+"';")
h=rep(h,'<div class="row"><select id="root"','<div class="row"><select id="dots" aria-label="Dots per ring"></select></div>\n<div class="row"><select id="root"')
h=rep(h,"opts($('coll'),Object.keys(COLLECTIONS));","opts($('coll'),Object.keys(COLLECTIONS));opts($('dots'),Object.keys(DOTS));")
h=rep(h,"$('coll').value=collKey;P.scale","$('coll').value=collKey;$('dots').value=dotsKey;P.dots=DOTS[dotsKey];P.scale")
h=rep(h,"$('coll').onchange=e=>{collKey=e.target.value;sync()};","$('coll').onchange=e=>{collKey=e.target.value;sync()};\n$('dots').onchange=e=>{dotsKey=e.target.value;sync()};")
h=rep(h,"flashes.push({ring:ev.ring,at:when,note:ev.note,bar:ev.bar});","flashes.push({ring:ev.ring,dot:ev.dot,at:when,note:ev.note});")
h=rep(h,"P=fresh();scaleKey='minorPent';collKey='min11';T=0;sync();","P=fresh();scaleKey='minorPent';collKey='min11';dotsKey='"+K+"';T=0;sync();")
h=rep(h,"P.rings=6+Math.floor(Math.random()*13);","dotsKey=pick(Object.keys(DOTS));P.rings=DOTS[dotsKey]?3+Math.floor(Math.random()*4):6+Math.floor(Math.random()*13);")
a=h.index("  const pts=[];"); b=h.index("  if(playing)$('log')")
new='''  const glow={};let last=null;
  flashes=flashes.filter(f=>{const age=now-f.at;if(age>0.7)return false;if(age>=0){glow[f.ring+':'+f.dot]=1-age/0.7;glow[f.ring]=Math.max(glow[f.ring]||0,1-age/0.7);last=f;}return true;});
  const spiral=[];
  for(let i=0;i<P.rings;i++){const rr=R*(i+1)/P.rings,n=count(P,i),col=COL[i%6],gr=glow[i]||0;
    g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=1;g.beginPath();g.arc(c,c,rr,0,7);g.stroke();
    const pts=[];for(let j=0;j<n;j++){const an=angle(P,i,Tn,j)*2*Math.PI-Math.PI/2;pts.push([c+Math.cos(an)*rr,c+Math.sin(an)*rr]);}
    if(n>1){g.strokeStyle=col;g.globalAlpha=0.45+gr*0.55;g.lineWidth=1.5+gr*1.5;g.beginPath();pts.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.stroke();g.globalAlpha=1;}
    else spiral.push(pts[0]);
    pts.forEach((p,j)=>{const gl=glow[i+':'+j]||0;g.beginPath();g.arc(p[0],p[1],4+gl*7,0,7);g.fillStyle=col;g.globalAlpha=0.8+gl*0.2;g.fill();g.globalAlpha=1;});}
  if(!P.dots&&spiral.length>1){g.strokeStyle='rgba(233,196,106,.25)';g.lineWidth=1;g.beginPath();spiral.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}
'''
h=h[:a]+new+h[b:]
h=rep(h,"Rings with one dot each and eight trigger points","Rings of dots joined as polygons, and eight trigger points")
h=rep(h,"<b>Try:</b> Speed 0 + one bar = arpeggio. Groups 3 = three chords a lap. Speed +0.25 = the order drifts every lap. Add the opposite bar = canon.",
'<b>Try:</b> each ring is a shape: 3 dots a triangle, 4 a square. A ring with n dots plays n times a lap. Fan staggers the shapes; Speed makes outer shapes turn faster. "One each" is the earlier spiral.')
h=rep(h,"Dots orbit on concentric rings and play a note when they cross a trigger bar;","Each ring carries evenly spaced dots joined as a polygon (triangle, square, pentagon) that rotates and plays its note whenever a corner crosses a trigger bar;")
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
