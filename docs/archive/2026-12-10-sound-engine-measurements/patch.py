import sys
d=sys.argv[1]; p=d+'/sound.js'; s=open(p).read()
for a,b in zip(sys.argv[2::2],sys.argv[3::2]):
    assert a in s, a; s=s.replace(a,b)
open(p,'w').write(s)
