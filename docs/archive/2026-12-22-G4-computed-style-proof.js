// usage: node dump.js <dist> <outdir>. Computed styles (all non-custom properties), canvas pixels, full-page PNGs.
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const [dist,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const CLOCK=`(()=>{let t=0,frames=[];const ticks=[],stops=new Map();
Object.defineProperty(BaseAudioContext.prototype,'currentTime',{get:()=>t});
const stop=OscillatorNode.prototype.stop;OscillatorNode.prototype.stop=function(w){stops.set(this,w);stop.call(this,w)};
window.setInterval=f=>ticks.push(f);window.requestAnimationFrame=f=>frames.push(f);performance.now=()=>t*1000;
let r=1;Math.random=()=>(r=(r*16807)%2147483647)/2147483647;
window.__run=n=>{for(let i=0;i<n;i++){t+=0.025;for(const[o,w]of stops)if(w<=t){stops.delete(o);if(o.onended)o.onended();o.onended=null}
ticks.forEach(f=>f());const d=frames;frames=[];d.forEach(f=>f())}}})();`;
const BLOCK="window.AudioContext=window.webkitAudioContext=function(){throw new Error('blocked')};";
const DUMP=()=>{const rows=[],els=[document.documentElement,...document.body.parentNode.querySelectorAll('body, body *')];
const P=[null,'::before','::after','::placeholder','::selection','::-webkit-scrollbar','::-webkit-slider-thumb','::-webkit-slider-runnable-track'];
els.forEach((e,i)=>{for(const p of P){const s=getComputedStyle(e,p);const v=[...s].filter(k=>!k.startsWith('--')).sort().map(k=>k+':'+s.getPropertyValue(k));
rows.push(i+' '+e.tagName+(e.id?'#'+e.id:'')+(p||'')+' | '+v.join('; '))}});
document.querySelectorAll('canvas').forEach(c=>rows.push('CANVAS '+c.id+' '+c.width+'x'+c.height+' '+c.toDataURL()));
return rows};
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.png':'image/png','.webmanifest':'application/manifest+json'};
const tab=(pg,t)=>pg.click(`#tabsL [data-tab=${t}]`), run=(pg,n)=>pg.evaluate(n=>__run(n),n);
const play=async pg=>{await pg.click('#play');await run(pg,144);};
const bloom=async pg=>{await pg.click('#view');await pg.click('#view');await tab(pg,'harmony');};
const at=async(pg,fx,fy)=>{const b=await pg.locator('#cv').boundingBox();return [b.x+b.width*fx,b.y+b.height*fy];};
const STATES={
 radar:async pg=>{}, play, harmony:async pg=>{await tab(pg,'harmony');await play(pg);},
 sound:pg=>tab(pg,'sound'), fx:pg=>tab(pg,'fx'), drum:pg=>tab(pg,'drum'),
 'drum-selected':async pg=>{await tab(pg,'drum');await pg.click('#dSync');await pg.click('#dOwn');await play(pg);},
 pad:async pg=>{await pg.click('#view');const [x,y]=await at(pg,.6,.4);await pg.mouse.move(x,y+40);await pg.mouse.down();await pg.mouse.move(x,y,{steps:5});await run(pg,40);},
 'bloom-disabled':async pg=>{await bloom(pg);await play(pg);},
 'bloom-selected':async pg=>{await bloom(pg);await play(pg);const [x,y]=await at(pg,.5,.5);await pg.mouse.click(x,y);await run(pg,4);},
 'bloom-toggles':async pg=>{await bloom(pg);for(const i of ['#unison','#rover','#saw'])await pg.click(i);await play(pg);},
 'bloom-mine':async pg=>{await bloom(pg);const [x,y]=await at(pg,.5,.5);await pg.mouse.click(x,y);await pg.click('#bcopy');await run(pg,4);},
 'focus-button':async pg=>{await pg.focus('#play');await pg.keyboard.press('Tab');},
 'focus-select':async pg=>{await tab(pg,'harmony');await pg.focus('#root');await pg.keyboard.press('Tab');},
 'focus-range':async pg=>{await pg.focus('#s_rings');await pg.keyboard.press('ArrowRight');},
 active:async pg=>{const b=await pg.locator('#reset').boundingBox();await pg.mouse.move(b.x+5,b.y+5);await pg.mouse.down();},
 scrolled:async pg=>{await tab(pg,'fx');await pg.evaluate("document.querySelector('#panel').scrollTop=9999");},
 error:pg=>pg.click('#play'),
};
(async()=>{
 const srv=http.createServer((q,r)=>{const f=path.join(dist,q.url==='/'?'index.html':q.url.split('?')[0]);
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});r.end(d);});}).listen(8765);
 const b=await chromium.launch();let n=0,bad=0;
 for(const [w,h] of [[375,812],[1280,800],[768,1024]]){let i=0;for(const [name,st] of Object.entries(STATES)){
  const cx=await b.newContext({viewport:{width:w,height:h}}),pg=await cx.newPage(),errs=[];
  pg.on('pageerror',e=>errs.push(String(e)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await pg.addInitScript(CLOCK);if(name==='error')await pg.addInitScript(BLOCK);
  await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForSelector('#s_rings',{state:'attached'});
  await pg.evaluate(async()=>{await document.fonts.load('400 12px "Space Mono"');await document.fonts.load('700 12px "Space Mono"');await document.fonts.ready;dispatchEvent(new Event('resize'));});
  await st(pg);const id=`${w}-${String(i++).padStart(2,'0')}-${name}`;
  fs.writeFileSync(`${out}/${id}.txt`,(await pg.evaluate(DUMP)).join('\n')+`\nerrors=${JSON.stringify(errs)}\n`);
  await pg.screenshot({path:`${out}/${id}.png`,fullPage:true});n++;if(errs.length){bad++;console.log(id,errs);}await cx.close();
 }}
 await b.close();srv.close();console.log(n,'states,',bad,'with errors');
})();
