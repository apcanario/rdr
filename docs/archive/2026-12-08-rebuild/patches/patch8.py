import re
def rep(s,a,b):
    assert s.count(a)==1,(a,s.count(a)); return s.replace(a,b)
h=open('index.html').read()
h=rep(h,"import * as H from './harmony.js';","import * as H from './harmony.js';\nimport * as K from './pulse.js';")
h=rep(h,'  <button role="tab" data-tab="fx" aria-selected="false">FX</button>','  <button role="tab" data-tab="fx" aria-selected="false">FX</button>\n  <button role="tab" data-tab="drum" aria-selected="false">Drum</button>')
h=rep(h,'<div class="card" id="t_fx" hidden></div>','<div class="card" id="t_fx" hidden></div>\n<div class="card" id="t_drum" hidden>\n  <div class="row" style="margin:0"><button id="dSync" style="flex:1"></button><button id="dOwn" style="flex:1"></button></div>\n</div>')
h=rep(h,"padding:0 4px;font-size:15px;font-weight:500;","padding:0 2px;font-size:14px;font-weight:500;")
h=rep(h,".sl{display:grid;grid-template-columns:96px 1fr 64px;",".sl{display:grid;grid-template-columns:96px 1fr 72px;")
h=rep(h,"noise:0,ncol:0.2,","noise:0,ncol:0.2,waves:0,wlen:10,drum:0,dHits:4,dRand:0,dSync:1,dBpm:100,dPunch:0.4,dLen:0.3,dOwn:0,dDrive:0,dTone:0.6,dRev:0.1,")
h=rep(h,"['ncol','Noise colour',0,1,0.01,v=>v<0.35?'brown':v<0.7?'soft':'white','fx']];",
"""['ncol','Noise colour',0,1,0.01,v=>v<0.35?'brown':v<0.7?'soft':'white','fx'],
 ['waves','Waves',0,1,0.01,v=>v?Math.round(v*100)+'%':'static','fx'],['wlen','Wave length',3,24,1,v=>v+'s','fx'],
 ['drum','Level',0,1,0.01,off,'drum',0,'Thump'],['dPunch','Punch',0,1,0.01,v=>v<0.35?'soft':v<0.7?'round':'punchy','drum'],['dLen','Length',0.08,0.8,0.01,v=>v.toFixed(2)+'s','drum'],
 ['dHits','Hits',1,32,1,v=>P.dSync?v+' · '+Math.round(v/P.loop*60)+'bpm':v+' / bar','drum',0,'Pattern'],['dRand','Random',0,1,0.01,v=>v?Math.round(v*100)+'%':'even','drum'],
 ['dBpm','Tempo',40,160,1,v=>v+' bpm','drum',0,'',()=>!P.dSync],
 ['dDrive','Drive',0,1,0.01,v=>!v?'off':v<0.5?'warm':'fuzz','drum',0,'Own effects',()=>P.dOwn],['dTone','Tone',0,1,0.01,v=>v<0.35?'dark':v<0.7?'warm':'bright','drum',0,'',()=>P.dOwn],['dRev','Reverb',0,1,0.01,off,'drum',0,'',()=>P.dOwn]];""")
h=rep(h,"for(const [k,label,min,max,step,fmt,tab,glides,head] of DEF){","for(const [k,label,min,max,step,fmt,tab,glides,head,show] of DEF){")
h=rep(h,"if(head){const s=document.createElement('div');s.className='sub';s.textContent=head;box.append(s);}","let hd=null;if(head){hd=document.createElement('div');hd.className='sub';hd.textContent=head;box.append(hd);}")
h=rep(h,"if(glides)change(()=>{P[k]=v});else{P[k]=v;o.textContent=fmt(v);}","if(glides)change(()=>{P[k]=v});else{P[k]=v;for(const q in ui)ui[q][1].textContent=ui[q][2](P[q]);}")
h=rep(h,"r.append(l,i,o);box.append(r);ui[k]=[i,o,fmt];","r.append(l,i,o);box.append(r);ui[k]=[i,o,fmt,r,show,hd];")
h=rep(h,"function sync(){for(const k in ui){ui[k][0].value=P[k];ui[k][1].textContent=ui[k][2](P[k]);}","function sync(){for(const k in ui){const u=ui[k];u[0].value=P[k];u[1].textContent=u[2](P[k]);if(u[4]){u[3].hidden=!u[4]();if(u[5])u[5].hidden=!u[4]();}}\n  $('dSync').textContent=P.dSync?'Tempo: synced':'Tempo: free';$('dOwn').textContent=P.dOwn?'Effects: own':'Effects: song';")
h=rep(h,"$('prog').onchange=e=>change(()=>{progKey=e.target.value});","$('prog').onchange=e=>change(()=>{progKey=e.target.value});\n$('dSync').onclick=()=>{P.dSync=P.dSync?0:1;D=0;sync();};\n$('dOwn').onclick=()=>{P.dOwn=P.dOwn?0:1;sync();};")
h=rep(h,"flashes=[],manual=null;","flashes=[],thumps=[],manual=null,D=0,wavePh=0,waveN=0;")
# audio: drum bus with two exits, and the handles applyFx needs
h=rep(h,"  fx={shaper,level,chWet,phWet,tone,eSend,eD,nLP,nG};applyFx();",
"""  // drum: one bus, two exits. "Song" sends it through everything above; "own" gives it a private drive, tone and reverb.
  const dBus=G(0),dSong=G(1),dPriv=G(0),dSh=ac.createWaveShaper(),dLev=G(1),dLP=ac.createBiquadFilter(),dRv=ac.createConvolver(),dWet=G(0);
  dLP.type='lowpass';dRv.buffer=buf;dBus.connect(dSong);dSong.connect(out);dBus.connect(dPriv);dPriv.connect(dSh);dSh.connect(dLev);dLev.connect(dLP);dLP.connect(comp);dLP.connect(dRv);dRv.connect(dWet);dWet.connect(comp);
  fx={shaper,level,chWet,phWet,tone,eSend,eD,nLP,nG,dBus,dSong,dPriv,dSh,dLev,dLP,dWet};applyFx();""")
h=rep(h,"  if(P.drive>0){const k=1+P.drive*40,c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k);}fx.shaper.curve=c;}else fx.shaper.curve=null;",
"  const curve=d=>{if(!(d>0))return null;const k=1+d*40,c=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;c[i]=Math.tanh(k*x)/Math.tanh(k);}return c;};\n  fx.shaper.curve=curve(P.drive);")
h=rep(h,"  set(fx.nLP.frequency,150*Math.pow(80,P.ncol));set(fx.nG.gain,playing?P.noise*0.1:0);\n}",
"""  if(!playing){set(fx.nG.gain,0);}                                  // while playing, the noise level and colour are driven by waves() below
  set(fx.dBus.gain,P.drum);set(fx.dSong.gain,P.dOwn?0:1);set(fx.dPriv.gain,P.dOwn?1:0);
  fx.dSh.curve=curve(P.dDrive);set(fx.dLev.gain,1/(1+P.dDrive*5));set(fx.dLP.frequency,80*Math.pow(100,P.dTone));set(fx.dWet.gain,P.dRev);
}
// Noise that breathes: each wave rises quickly and falls slowly, louder and brighter at the crest, and no two are quite alike.
const wr=n=>{let h=Math.imul(n+1,2654435761);h^=h>>>15;return((h>>>0)%1000)/1000;};
function waves(dt,end){
  wavePh+=dt/(P.wlen*(0.8+0.4*wr(waveN)));if(wavePh>=1){wavePh-=1;waveN++;}
  const x=wavePh,r=0.3,shape=(x<r?Math.pow(x/r,2):Math.pow((1-x)/(1-r),1.6))*(0.6+0.4*wr(waveN+77)),amt=(1-P.waves)+P.waves*shape;
  fx.nG.gain.setTargetAtTime(P.noise*0.1*amt,end,0.08);fx.nLP.frequency.setTargetAtTime(150*Math.pow(80,P.ncol)*(1+P.waves*shape*2.5),end,0.08);
}
// The thump: a sine that drops in pitch, short and dark.
function thump(ev,when){
  const o=ac.createOscillator(),lp=ac.createBiquadFilter(),g1=ac.createGain();
  o.frequency.setValueAtTime(48+P.dPunch*170,when);o.frequency.exponentialRampToValueAtTime(42,when+0.09);
  lp.type='lowpass';lp.frequency.value=90+P.dPunch*900;
  g1.gain.setValueAtTime(0.0001,when);g1.gain.exponentialRampToValueAtTime(0.9*ev.velocity,when+0.004);g1.gain.exponentialRampToValueAtTime(0.0001,when+P.dLen);
  o.connect(lp);lp.connect(g1);g1.connect(fx.dBus);o.start(when);o.stop(when+P.dLen+0.05);o.onended=()=>g1.disconnect();
  thumps.push(when);
}""")
h=rep(h,"  T+=dT;tS=end;\n","""  // drum: synced, a cycle is one melody lap; free, a cycle is one bar at its own tempo and it drifts against the melody
  const cyc=P.dSync?P.loop:240/P.dBpm,c0=P.dSync?T:D,dC=dt/cyc;
  if(P.drum>0)for(const ev of K.events({hits:P.dHits,random:P.dRand,seed:P.seed+100},c0,c0+dC))thump(ev,tS+(ev.cycle-c0)*cyc);
  D+=dC;waves(dt,end);
  T+=dT;tS=end;
""")
h=rep(h,"T=0;manual=null;sync();","T=0;D=0;manual=null;sync();")
h=rep(h,"  // pad strip","  thumps=thumps.filter(t=>now-t<0.3);const th=Math.max(0,...thumps.map(t=>now>=t?1-(now-t)/0.3:0));\n  if(th>0){g.beginPath();g.arc(c,c,4+th*W*0.05,0,7);g.fillStyle='#ececf1';g.globalAlpha=th*0.8;g.fill();g.globalAlpha=1;}\n  // pad strip")
h=rep(h,"Echo is timed to the loop.</p>","Echo is timed to the loop. <b>Waves</b> makes the noise swell and fall like surf. <b>Drum</b> is off until you raise its Level: Tempo switches between following the melody's lap and its own bpm, Effects between the song's FX and three of its own. Dice reshuffles the drum's Random pattern too.</p>")
h=rep(h,"Controls sit in four tabs, Melody, Harmony, Sound and FX (tone, drive, chorus, phaser, echo, reverb, noise),","Controls sit in five tabs: Melody, Harmony, Sound, FX (tone, drive, chorus, phaser, echo, reverb, noise that can swell like waves) and Drum (a soft bass-drum thump, synced or at its own tempo),")
open('index.html','w').write(h)
open('/tmp/bench.mjs','w').write(re.findall(r'<script type="module">(.*?)</script>',h,re.S)[0])
