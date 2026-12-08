import re
def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
h=open('index.html').read()
# 1. the status line goes: nothing under the rings changes height any more
h=rep(h,'<div id="log">stopped</div>\n','')
h=rep(h,".sl label{font-size:14px}.sl output,#log{font-family",".sl label{font-size:14px}.sl output{font-family")
h=rep(h,"#log{text-align:left;min-height:18px;margin:0 0 10px}\n","")
h=rep(h,"catch(e){$('log').textContent='audio blocked: '+e.message}","catch(e){$('play').textContent='Audio blocked'}")
a=h.index("  $('log').textContent='seed '"); b=h.index("}\nfunction frame()")
h=h[:a]+h[b:]
# 2. FX tab
h=rep(h,'  <button role="tab" data-tab="sound" aria-selected="false">Sound</button>','  <button role="tab" data-tab="sound" aria-selected="false">Sound</button>\n  <button role="tab" data-tab="fx" aria-selected="false">FX</button>')
h=rep(h,'<div class="card" id="t_sound" hidden></div>','<div class="card" id="t_sound" hidden></div>\n<div class="card" id="t_fx" hidden></div>')
h=rep(h,".tabs button{flex:1;font-weight:500;color:var(--mut)}",".tabs button{flex:1;min-width:0;padding:0 4px;font-size:15px;font-weight:500;color:var(--mut)}")
h=rep(h,"loop:8,len:2.5,space:0.5,pad:0.5,","loop:8,len:2.5,space:0.5,pad:0.5,tone:1,drive:0,chorus:0,phaser:0,echo:0,noise:0,ncol:0.2,")
h=rep(h," ['pad','Pad level',0,1,0.01,pct,'sound'],['space','Reverb',0,1,0.01,pct,'sound']];",
""" ['pad','Pad level',0,1,0.01,pct,'sound'],
 ['tone','Tone',0,1,0.01,v=>v>=0.98?'open':v<0.35?'dark':v<0.7?'warm':'bright','fx',0,'Colour'],['drive','Drive',0,1,0.01,v=>!v?'off':v<0.5?'warm':'fuzz','fx'],
 ['chorus','Chorus',0,1,0.01,off,'fx',0,'Movement'],['phaser','Phaser',0,1,0.01,off,'fx'],
 ['echo','Echo',0,1,0.01,off,'fx',0,'Space'],['space','Reverb',0,1,0.01,off,'fx'],
 ['noise','Noise',0,1,0.01,off,'fx',0,'Texture'],['ncol','Noise colour',0,1,0.01,v=>v<0.35?'brown':v<0.7?'soft':'white','fx']];""")
h=rep(h,"pct=v=>Math.round(v*100)+'%';","pct=v=>Math.round(v*100)+'%',off=v=>v?Math.round(v*100)+'%':'off';")
h=rep(h,"    if(k==='space'&&wet)wet.gain.value=P.space;if(k==='pad'&&padGain&&playing)padGain.gain.setTargetAtTime(P.pad*0.3,ac.currentTime,0.1);draw();});",
"    if(k==='pad'&&padGain&&playing)padGain.gain.setTargetAtTime(P.pad*0.3,ac.currentTime,0.1);applyFx();draw();});")
h=rep(h,"  if(wet)wet.gain.value=P.space;draw();}","  applyFx();draw();}")
h=rep(h,"let W=0,ac=null,out=null,wet=null,padGain=null,","let W=0,ac=null,out=null,wet=null,fx=null,padGain=null,")
# 3. audio graph: sources -> out -> drive -> chorus -> phaser -> tone -> master -> (dry, reverb, echo)
a=h.index("  const comp=ac.createDynamicsCompressor();"); b=h.index("  // pad: eight held voices")
h=h[:a]+"""  const G=v=>{const n=ac.createGain();n.gain.value=v;return n},lfo=(rate,depth,param)=>{const o=ac.createOscillator(),d=G(depth);o.frequency.value=rate;o.connect(d);d.connect(param);o.start();};
  const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
  out=G(0.9);                                                   // every voice and the pad arrive here
  const shaper=ac.createWaveShaper(),level=G(1);shaper.oversample='2x';out.connect(shaper);shaper.connect(level);          // drive
  const mix1=G(1),chD=ac.createDelay(0.1),chWet=G(0);chD.delayTime.value=0.022;lfo(0.31,0.004,chD.delayTime);
  level.connect(mix1);level.connect(chD);chD.connect(chWet);chWet.connect(mix1);                                            // chorus
  const mix2=G(1),phWet=G(0);let node=mix1;mix1.connect(mix2);
  for(let k=0;k<4;k++){const ap=ac.createBiquadFilter();ap.type='allpass';ap.frequency.value=500+k*350;lfo(0.13,300,ap.frequency);node.connect(ap);node=ap;}
  node.connect(phWet);phWet.connect(mix2);                                                                                  // phaser
  const tone=ac.createBiquadFilter(),master=G(1);tone.type='lowpass';tone.Q.value=0.5;mix2.connect(tone);tone.connect(master);master.connect(comp);   // tone
  const len=Math.floor(ac.sampleRate*4),buf=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=buf.getChannelData(c);for(let k=0;k<len;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/len,3);}
  const rv=ac.createConvolver();rv.buffer=buf;wet=G(P.space);master.connect(rv);rv.connect(wet);wet.connect(comp);            // reverb
  const eSend=G(0),eD=ac.createDelay(4),eFb=G(0.45);master.connect(eSend);eSend.connect(eD);eD.connect(eFb);eFb.connect(eD);eD.connect(comp);   // echo
  const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),nd=nb.getChannelData(0);for(let k=0;k<nd.length;k++)nd[k]=Math.random()*2-1;
  const ns=ac.createBufferSource(),nLP=ac.createBiquadFilter(),nG=G(0);ns.buffer=nb;ns.loop=true;nLP.type='lowpass';ns.connect(nLP);nLP.connect(nG);nG.connect(master);ns.start();   // noise
  fx={shaper,level,chWet,phWet,tone,eSend,eD,nLP,nG};applyFx();
"""+h[b:]
h=rep(h,"function voice(ev,when){","""// Every effect is one slider from off to full, so it can be slid in and out while playing.
function applyFx(){
  if(!fx)return;const t=ac.currentTime,set=(p,v)=>p.setTargetAtTime(v,t,0.05);
  if(P.drive>0){const k=1+P.drive*40,c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k);}fx.shaper.curve=c;}else fx.shaper.curve=null;
  set(fx.level.gain,1/(1+P.drive*5));
  set(fx.chWet.gain,P.chorus*0.7);set(fx.phWet.gain,P.phaser*0.9);
  set(fx.tone.frequency,200*Math.pow(100,P.tone));
  set(fx.eSend.gain,P.echo*0.6);set(fx.eD.delayTime,Math.min(3.9,P.loop/16));
  set(wet.gain,P.space);
  set(fx.nLP.frequency,150*Math.pow(80,P.ncol));set(fx.nG.gain,playing?P.noise*0.1:0);
}
function voice(ev,when){""")
h=rep(h,"playing=true;timer=setInterval(tick,25);$('play').textContent='Stop';","playing=true;applyFx();timer=setInterval(tick,25);$('play').textContent='Stop';")
h=rep(h,"padGain.gain.setTargetAtTime(0,ac.currentTime,0.15);$('play').textContent='Play';draw();}","padGain.gain.setTargetAtTime(0,ac.currentTime,0.15);applyFx();$('play').textContent='Play';draw();}")
h=rep(h,"Any Harmony change glides over the Glide time; Reset replays the bloom.</p>","Any Harmony change glides over the Glide time; Reset replays the bloom. <b>FX</b> sliders all start at off and can be slid in and out while it plays; Echo is timed to the loop.</p>")
h=rep(h,"Controls sit in three tabs, Melody, Harmony and Sound,","Controls sit in four tabs, Melody, Harmony, Sound and FX (tone, drive, chorus, phaser, echo, reverb, noise),")
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
