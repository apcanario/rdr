h=open('index.html').read()
a="select{color:var(--tx);text-transform:none;letter-spacing:0;appearance:none;-webkit-appearance:none;padding:0 10px}"
assert h.count(a)==1
h=h.replace(a,a[:-1]+""";background:transparent url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='6'%3E%3Cpath d='M0 0h9L4.5 6z' fill='%238d8d99'/%3E%3C/svg%3E") no-repeat right 10px center}""")
open('index.html','w').write(h)
