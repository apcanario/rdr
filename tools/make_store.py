#!/usr/bin/env python3
"""Takes the Play Store phone screenshots (1080 x 1920) from the built app in dist/.

Run from the repo root after `npm run build`:  python3 tools/make_store.py   (needs Playwright with Chromium)
Each shot presses Play, opens one tab, waits for a few notes, and saves store/phone/NN-name.png.
"""
import http.server, socketserver, threading, functools
from playwright.sync_api import sync_playwright

SHOTS = [("01-melody", "melody", []), ("02-harmony", "harmony", []), ("03-fx", "fx", []), ("04-drum", "drum", ["#dSync", "#dOwn"])]

def main():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory="dist")
    with socketserver.TCPServer(("127.0.0.1", 0), handler) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{srv.server_address[1]}/index.html"
        with sync_playwright() as p:
            b = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"])
            for name, tab, extra in SHOTS:
                pg = b.new_page(viewport={"width": 360, "height": 640}, device_scale_factor=3)
                pg.goto(url); pg.wait_for_timeout(800)
                pg.click(f"button[data-tab={tab}]")
                for sel in extra: pg.click(sel)
                pg.click("#play"); pg.wait_for_timeout(3600)
                pg.screenshot(path=f"store/phone/{name}.png"); pg.close()
                print("store/phone/" + name + ".png")
            b.close()
        srv.shutdown()

if __name__ == "__main__":
    main()
