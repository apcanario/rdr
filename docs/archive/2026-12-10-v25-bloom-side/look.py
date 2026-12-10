import sys, http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
OUT=sys.argv[2]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=sys.argv[1])) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for size,vp,scale in (('phone',{'width':412,'height':915},2),('tablet-side',{'width':1280,'height':800},1)):
            for side in ('radar','bloom'):
                pg=b.new_page(viewport=vp,device_scale_factor=scale); errs=[]
                pg.on('pageerror',lambda e: errs.append(str(e)[:160])); pg.on('console',lambda m: errs.append(m.text[:160]) if m.type=='error' else None)
                pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(500)
                if side=='bloom':
                    pg.click('#view'); pg.wait_for_timeout(100); pg.click('#view'); pg.wait_for_timeout(100)
                    t=pg.locator('[data-tab=harmony]:visible').first; t.click()
                pg.click('#play'); pg.wait_for_timeout(9000)
                pg.screenshot(path=f"{OUT}/{size}-{side}.jpg",type='jpeg',quality=85)
                print(size,side,'view=',pg.inner_text('#view'),'play=',pg.inner_text('#play'),'errors=',errs); pg.close()
        b.close()
