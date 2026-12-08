"""T5 phone: checks whether AudioContext has playbackStats in headless Chrome. Usage: PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/tests/phone.py"""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=b.new_page()
    pg.goto("about:blank")
    r=pg.evaluate("""()=>{const c=new AudioContext({latencyHint:'playback'});const o={ua:navigator.userAgent,
      inProto:'playbackStats' in AudioContext.prototype,onInstance:'playbackStats' in c,type:typeof c.playbackStats,
      keys:Object.getOwnPropertyNames(AudioContext.prototype),statsClass:typeof AudioPlaybackStats,sinkId:'sinkId' in c};
      if(c.playbackStats){const s=c.playbackStats;o.stats=Object.getOwnPropertyNames(Object.getPrototypeOf(s));}return o;}""")
    print(r); b.close()
