import os, shutil, subprocess, sys, hashlib
B='/home/claude/rebuild/base'; W='/home/claude/rebuild/work'; O='/home/claude/rebuild/out'; T='/home/claude/tools'; CUR='/home/claude/engine'
os.chdir(W)
for f in os.listdir(W): os.remove(f)
def snap(v):
    d=f'{O}/{v}'; shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    for f in os.listdir(W):
        if f.endswith(('.js','.html')): shutil.copy(f,d)
def run(p): subprocess.run([sys.executable,'-I',f'{T}/{p}'],check=True,cwd=W)
cp=lambda a,b: shutil.copy(f'{B}/{a}',b)
cp('engine_v1.js','engine.js'); cp('index_v1.html','index.html'); snap('v01')
run('patch.py'); snap('v02')
run('patch2.py'); snap('v03')
cp('engine_v4.js','engine.js'); cp('index_v4.html','index.html'); snap('v04')
# harmony.js as first written = today's file with patch5's four replacements undone
h=open(f'{CUR}/harmony.js').read()
pairs=[("//   voices   a fixed set of sustained voices. Voice k has a home pitch spread evenly from low to high.","//   voices   a fixed set of sustained voices. Voice k has a home pitch:  x = 2k/(K-1) - 1,\n//            home_k = centre + sign(x) * |x|^(1 - 0.75*gap) * span * 6     (same range formula as the melody rings)"),
("  low: 45, high: 84,             // range the pad voices spread across","  centre: 57, span: 3, gap: 0,   // where the voices sit: middle pitch, octaves covered, hollow middle"),
("  if (n < 0) { const c = nearest((h.low + h.high) / 2, pcs);","  if (n < 0) { const c = nearest(h.centre, pcs);"),
("    const home = h.low + ((h.high - h.low) * k) / Math.max(1, h.voices - 1);","    const x = h.voices > 1 ? (2 * k) / (h.voices - 1) - 1 : 0;\n    const home = h.centre + Math.sign(x) * Math.pow(Math.abs(x), 1 - 0.75 * h.gap) * h.span * 6;")]
for a,b in pairs:
    assert h.count(b)==1; h=h.replace(b,a)
open('harmony.js','w').write(h)
run('patch3.py'); snap('v05')
run('patch4.py'); snap('v06')
run('patch5.py'); run('patch6.py'); cp('index_v7.html','index.html'); snap('v07')
run('patch7.py'); snap('v08')
shutil.copy(f'{CUR}/pulse.js','pulse.js'); run('patch8.py'); snap('v09')
run('patch9.py'); run('caret.py'); snap('v10')
run('patch10.py'); snap('v11')
sha=lambda p: hashlib.sha256(open(p,'rb').read()).hexdigest()[:12]
for f in ['index.html','engine.js','harmony.js','pulse.js']:
    print(f, 'IDENTICAL' if sha(f)==sha(f'{CUR}/{f}') else 'DIFFERENT', sha(f))
