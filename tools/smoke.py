"""Plays the built app in headless Chrome four ways (normal, and with the screen wake lock missing or misbehaving) and
reports the Play button's state, how many distinct pitches were started, and any page error. A healthy run shows STOP,
about a dozen pitches and no errors. Run after `npm run build`:  python3 tools/smoke.py dist   (needs Playwright)"""
import sys, http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
with socketserver.TCPServer(("127.0.0.1",0),functools.partial(Q,directory=sys.argv[1])) as srv:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
        for wl in ["normal","no wakeLock","wakeLock returns undefined","wakeLock throws"]:
            pg=b.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:120])); pg.on('console',lambda m: errs.append(m.text[:120]) if m.type=='error' else None)
            if wl=="no wakeLock": pg.add_init_script("Object.defineProperty(navigator,'wakeLock',{value:undefined})")
            if wl=="wakeLock returns undefined": pg.add_init_script("Object.defineProperty(navigator,'wakeLock',{value:{request(){}}})")
            if wl=="wakeLock throws": pg.add_init_script("Object.defineProperty(navigator,'wakeLock',{value:{request(){throw new Error('NotAllowed')}}})")
            # count distinct melody notes by wrapping oscillator starts
            pg.add_init_script("window.__f=new Set();const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){if(t)__f.add(Math.round(this.frequency.value));return s.apply(this,arguments)}")
            pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(400); pg.click("#play"); pg.wait_for_timeout(12000)
            print(f"{wl:28s} button={pg.inner_text('#play'):14s} distinct note pitches={len(pg.evaluate('[...__f]'))} errors={errs[:2]}"); pg.close()
        b.close(); srv.shutdown()
