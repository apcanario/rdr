import os
from playwright.sync_api import sync_playwright
from PIL import Image
O='/home/claude/rebuild/out'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for v in sorted(os.listdir(O)):
        pg=b.new_page(viewport={'width':412,'height':915},device_scale_factor=2)
        errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.goto(f'http://localhost:8766/{v}/index.html'); pg.wait_for_timeout(700)
        try: pg.click('#play'); pg.wait_for_timeout(3300)
        except Exception as e: errs.append('play: '+str(e)[:60])
        txt=pg.inner_text('#play')
        pg.screenshot(path=f'{O}/{v}/shot.png'); Image.open(f'{O}/{v}/shot.png').convert('RGB').save(f'{O}/{v}/shot.jpg',quality=86); os.remove(f'{O}/{v}/shot.png')
        print(v,'play button now:',txt,'| errors:',errs); pg.close()
    b.close()
