// Planted faults: a change of the app that a person could see, hear or feel. `npm run front -- plant` puts each one in the app that
// the test serves (never on the disk) and looks if the record finds it. see: states to look at; feel: cases of behaviour.
const file = name => (from, to) => ({ [name]: t => t.replace(from, to) });
const page = file('index.html'), screen = file('screen.js'), sound = file('sound.js'), clock = file('clock.js'), token = file('tokens.css'), saw = file('saw.js'), css = rule => page('[hidden]{display:none!important}', `[hidden]{display:none!important}\n${rule}`);
export const PLANTS = [
  // ---- the look ----
  { name: 'a row of a range is 1 px higher', files: page('gap:12px;min-height:38px', 'gap:12px;min-height:39px'), see: ['p390 home'] },
  { name: 'a tab has 1 px less at its sides on a tablet upright', files: css('main.port .tabs button{padding:0 1px}'), see: ['port fx'] },
  { name: 'the thumb of a range is 12 px and not 11', files: page('-webkit-appearance:none;width:11px', '-webkit-appearance:none;width:12px'), see: ['p390 home'] },
  { name: 'the track of a range has another grey', files: page('runnable-track{height:1px;background:var(--mut)', 'runnable-track{height:1px;background:#8d8d9a'), see: ['port sound'] },
  { name: 'one layer colour, one step', files: token('--green: #14b383', '--green: #14b384'), see: ['p390 fx'] },
  { name: 'the focus mark of a tab is gone', files: css('.tabs button:focus-visible{outline:0}'), see: ['p390 focus-tab'] },
  { name: 'a pressed button is not tinted', files: page('button:active{background:color-mix(in srgb,var(--c) 10%,var(--bg))}', ''), see: ['p390 press-dice'] },
  { name: 'a hover rule for a mouse', files: css('@media (hover:hover){button:hover{border-color:#fff}}'), see: ['desk hover-tab'] },
  { name: 'the chosen tab of the right side is not lit', files: page('.tabs button[aria-selected=true]', '#tabsL button[aria-selected=true]'), see: ['land home'] },
  { name: 'the tabs of two sides say the whole word', files: page('main.land .tabs button::after{content:attr(data-short)}', ''), see: ['land home'] },
  { name: 'the tint of the right panel is that of the left', files: page("$('panelR').style.setProperty('--c',tint(tabR))", "$('panelR').style.setProperty('--c',tint(tabL))"), see: ['land home'] },
  { name: 'a fade of 100 ms on the tabs', files: css('.tabs button{transition:color .1s}'), feel: ['tabs: a tap on each'] },
  { name: 'an off button is a little lighter', files: page('button:disabled,input:disabled{opacity:.35', 'button:disabled,input:disabled{opacity:.36'), see: ['p390 bloom'] },
  // ---- the canvas ----
  { name: 'one dot is drawn 1 px to the right', files: screen('g.fillRect(Math.round(x0)-3,Math.round(y)-3,7,7)', 'g.fillRect(Math.round(x0)-2,Math.round(y)-3,7,7)'), see: ['p390 bloom'] },
  { name: 'one canvas call more in a picture', files: screen("g.globalAlpha=1;g.lineWidth=1;g.lineCap='butt';", "g.globalAlpha=1;g.globalAlpha=1;g.lineWidth=1;g.lineCap='butt';"), see: ['p390 home'] },
  { name: 'one canvas call less in a picture', files: screen("nebula([[B.pcs(b,n-1),1-ge,n-1],[B.pcs(b,n),ge,n]],now*0.7);\n  lattice();", 'nebula([[B.pcs(b,n-1),1-ge,n-1],[B.pcs(b,n),ge,n]],now*0.7);'), see: ['p390 bloom'] },
  { name: 'a colour stop of the clouds moves by 0.01', files: screen('gr.addColorStop(0.5,', 'gr.addColorStop(0.51,'), see: ['p390 playing'] },
  { name: 'the picture is drawn two times after a tab', files: page("b.onclick=()=>{buzz(10);pick(side,b.dataset.tab);}", "b.onclick=()=>{buzz(10);pick(side,b.dataset.tab);draw();}"), feel: ['tabs: a tap on each'] },
  { name: 'a frame is lost at the start of the music', files: page('function kick(){if(!looping){looping=true;requestAnimationFrame(frame);}}', 'function kick(){if(!looping){looping=true;requestAnimationFrame(()=>requestAnimationFrame(frame));}}'), feel: ['play: on, off'] },
  { name: 'the canvas forgets the pixels of a fine screen', files: screen('const d=window.devicePixelRatio||1', 'const d=1'), see: ['p412 home'] },
  { name: 'the canvas is not measured again after a turn', files: page("addEventListener('resize',()=>{arrange();size();})", "addEventListener('resize',()=>{arrange();})"), feel: ['page: a tablet'] },
  // ---- vibration ----
  { name: 'a tab vibrates 11 ms and not 10', files: page("b.onclick=()=>{buzz(10)", "b.onclick=()=>{buzz(11)"), feel: ['tabs: a tap on each'] },
  { name: 'a second tap on the chosen tab does not vibrate', files: page("b.onclick=()=>{buzz(10)", "b.onclick=()=>{if(b.getAttribute('aria-selected')!=='true')buzz(10)"), feel: ['tabs: a tap on each'] },
  { name: 'the pause between two vibrations is 31 ms and not 30', files: page('if(n-buzzAt<30)return', 'if(n-buzzAt<31)return'), feel: ['vibration:'] },
  { name: 'a switch of the drum vibrates', files: page("$('dSync').onclick=()=>{", "$('dSync').onclick=()=>{buzz(12);"), feel: ['switches: drum'] },
  // ---- the sound ----
  { name: 'one audio call less: the reverb does not follow its range', files: sound('set(wet.gain,P.space);', ''), feel: ['ranges: fx, a tap'] },
  { name: 'one audio call two times', files: sound("if(k==='pad')padGain", "if(k==='pad')padGain.gain.setTargetAtTime(P.pad*0.3,ac.currentTime,0.1);if(k==='pad')padGain"), feel: ['ranges: sound, a tap'] },
  { name: 'the music is worked out every 26 ms and not every 25', files: clock('setInterval(tick,25)', 'setInterval(tick,26)'), feel: ['play: on, off'] },
  { name: 'the saw goes 1 ms later', files: saw('GONE=650', 'GONE=651'), feel: ['switches: the saw'] },
  { name: 'a hand change does not glide', files: page('const hand=apply=>{change(apply);sync();}', 'const hand=apply=>{apply();sync();}'), feel: ['lists: with music'] },
  { name: 'the type of the filter on the melody', files: sound("mel.type='lowpass'", "mel.type='bandpass'"), feel: ['play: on, off'] },
  { name: 'the screen may sleep while it plays', files: page("navigator.wakeLock.request('screen')", 'null'), feel: ['play: on, off'] },
  // ---- what the controls do ----
  { name: 'a range gives its number as text', files: page('const v=parseFloat(i.value)', 'const v=i.value'), feel: ['ranges: melody, a tap and'] },
  { name: 'the word of another range is not written again', files: page("for(const q in ui)ui[q][1].textContent=ui[q][2](C.P[q]);", 'ui[k][1].textContent=fmt(v);'), feel: ['ranges: sound, a tap'] },
  { name: 'the panel stays where it is after a tab', files: page("$(side==='R'?'panelR':'panel').scrollTop=0;", ''), feel: ['tabs: the panel goes'] },
  { name: 'the same layer can be on both sides', files: page('if(t===tabL)tabL=tabR;tabR=t;', 'tabR=t;'), feel: ['tabs: two sides, each'] },
  { name: 'an edited progression is not stored', files: page("  keep();}", '  }'), feel: ['editor: a stage'] },
  { name: 'two taps on the tabs in 0.05 s: the second is lost', files: page("b.onclick=()=>{buzz(10);", "b.onclick=()=>{if(Date.now()-(window.q??0)<50)return;window.q=Date.now();buzz(10);"), feel: ['tabs: two taps'] },
  { name: 'a range takes a finger that wants to scroll', files: css('input[type=range]{touch-action:none}'), feel: ['ranges: a finger that moves up'] },
  { name: 'the tablet begins at 901 px', files: page('w>=900', 'w>=901'), feel: ['page: every size'] },
  // ---- the start, and what a screen reader is told ----
  { name: 'a tab says its short word to a screen reader', files: page('aria-label="Sound" ', ''), feel: ['names: two sides'] },
  { name: 'an error at the start', files: page("console.log('release: page ready');", "console.log('release: page ready');console.error('x');"), feel: ['vibration:'] },
  { name: 'a new file that the build does not copy', files: page("import * as W from './saw.js';", "import * as W from './saw.js';import './lib/core.js';"), feel: ['vibration:'], breaks: true },
];
