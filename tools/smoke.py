"""Plays the built app in headless Chrome four ways (normal, and with the screen wake lock missing or misbehaving) and
reports the Play button's state, how many distinct pitches were started, and any page error. A healthy run shows STOP,
about a dozen pitches and no errors. A last case plays the touch pad: three held oscillators per touch, a pitch that
rises as the finger slides up, no errors. Run after `npm run build`:  python3 tools/smoke.py dist   (needs Playwright)"""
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
            pg.add_init_script("window.__f=new Set();const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){if(t)__f.add(Math.round(this.frequency.value));else window.__h=(window.__h||0)+1;return s.apply(this,arguments)}")
            pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(400); pg.click("#play"); pg.wait_for_timeout(12000)
            print(f"{wl:28s} button={pg.inner_text('#play'):14s} distinct note pitches={len(pg.evaluate('[...__f]'))} errors={errs[:2]}"); pg.close()
        # the touch pad: without pressing Play, switch to it and drag a finger twice; each touch must start three held
        # oscillators (two voices and a vibrato), move in pitch as it slides, and leave no error
        pg=b.new_page(viewport={'width':412,'height':915}); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:120]))
        pg.add_init_script("const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){if(!t){window.__h=(window.__h||0)+1;(window.__o=window.__o||[]).push(this)}else if(this.type==='triangle')window.__t=(window.__t||0)+1;return s.apply(this,arguments)}")
        pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); pg.wait_for_timeout(400); pg.click("#view")
        box=pg.locator("#cv").bounding_box(); x=box['x']+box['width']*0.5; y0=box['y']+box['height']*0.8; y1=box['y']+box['height']*0.2
        pg.mouse.move(x,y0); pg.mouse.down(); pg.wait_for_timeout(300); base=pg.evaluate("__h"); f0=pg.evaluate("__o[__o.length-2].frequency.value")
        pg.mouse.move(x,y1,steps=12); pg.wait_for_timeout(700); f1=pg.evaluate("__o[__o.length-2].frequency.value"); pg.mouse.up(); pg.wait_for_timeout(200)
        pg.mouse.move(x,y0); pg.mouse.down(); pg.wait_for_timeout(200); after=pg.evaluate("__h"); pg.mouse.up(); pg.wait_for_timeout(900)
        # and with Play pressed on the pad, the rings must stay silent: no timed note may start
        n0=pg.evaluate("(window.__t||0)"); pg.click("#play"); pg.wait_for_timeout(5000); ring_notes=pg.evaluate("(window.__t||0)")-n0
        print(f"{'touch pad, not playing':28s} view={pg.inner_text('#view'):6s} held oscillators per touch={after-base} slid {f0:.0f}Hz -> {f1:.0f}Hz ring notes while on the pad={ring_notes} errors={errs[:2]}"); pg.close()
        b.close(); srv.shutdown()
