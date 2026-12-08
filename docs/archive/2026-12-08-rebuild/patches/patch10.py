import re
def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
h=open('index.html').read()
h=rep(h,".stage{flex:0 0 auto;width:min(100%,46vh);margin:0 auto;display:flex;flex-direction:column;gap:8px}",".stage{flex:0 0 auto;display:flex;flex-direction:column;gap:8px}")
h=rep(h,"#cv{aspect-ratio:1}","#cv{aspect-ratio:1;max-height:46vh}")
h=rep(h,"let W=0,ac=null,","let W=0,CW=0,CH=0,ac=null,")
h=rep(h,"const d=window.devicePixelRatio||1,w=cv.clientWidth;if(!w)return;W=w;cv.width=cv.height=Math.round(w*d);g.setTransform(d,0,0,d,0,0);","const d=window.devicePixelRatio||1,w=cv.clientWidth;if(!w)return;CW=w;CH=cv.clientHeight;W=Math.min(CW,CH);cv.width=Math.round(CW*d);cv.height=Math.round(CH*d);g.setTransform(d,0,0,d,0,0);")
h=rep(h,"  g.clearRect(0,0,W,W);g.lineWidth=1;","  g.clearRect(0,0,CW,CH);g.save();g.translate((CW-W)/2,(CH-W)/2);g.lineWidth=1;")
h=rep(h,"  // pad strip: a pitch ruler","  g.restore();\n  // pad strip: a pitch ruler")
h=rep(h,"if(Math.hypot(x,y)<r.width*0.3)return;","if(Math.hypot(x,y)<Math.min(r.width,r.height)*0.3)return;")
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
