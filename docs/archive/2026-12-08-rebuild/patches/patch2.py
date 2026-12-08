def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
e=open('engine.js').read()
e=rep(e,"velocity: 0.6 + 0.4 * rand(p.seed + 7, i, k, m) });","velocity: (n > 1 ? 0.6 : 1) * (0.6 + 0.4 * rand(p.seed + 7, i, k, m)) }); // shaped rings sit under the melody")
open('engine.js','w').write(e)
h=open('index.html').read()
K='1 2 3 4 5 …'; M='Mixed: melody + pulse'
h=rep(h,"const DOTS={","const DOTS={'"+M+"':[1,1,3,1,2,1,1,1,1,1,1,1],")
h=rep(h,"rings:5,fan:0,dots:DOTS['"+K+"'],","rings:10,fan:0.5,dots:DOTS['"+M+"'],")
assert h.count("dotsKey='"+K+"'")==2; h=h.replace("dotsKey='"+K+"'","dotsKey='"+M+"'")
h=rep(h,"P.rings=DOTS[dotsKey]?3+","P.rings=dotsKey==='"+M+"'?8+Math.floor(Math.random()*5):DOTS[dotsKey]?3+")
h=rep(h,'<b>Try:</b> each ring is a shape: 3 dots a triangle, 4 a square. A ring with n dots plays n times a lap. Fan staggers the shapes; Speed makes outer shapes turn faster. "One each" is the earlier spiral.',
'<b>Default is the mix:</b> single dots fanned out play the melody; the triangle and the line underneath are the pulse, played quieter. The other entries in the shape picker are the two extremes, kept for comparison.')
open('index.html','w').write(h)
import re
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
