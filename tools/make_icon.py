#!/usr/bin/env python3
"""Draws the rdr icon and writes it as Android adaptive icon resources, the Play Store icon and the feature graphic.

The icon is the app's radar: five rings in the layer colours, one dot on each, the white trigger bar running from
the centre to its square marker at the top, and the middle ring just hit, lit, with the dot's trail behind it.
Background #0a0a0c. Every position is fixed; nothing is random.

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground
  .../ic_launcher_monochrome.png                                                     themed-icon mask (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml
  store/icon-512.png                    Play Store icon, full bleed, no alpha
  store/feature-graphic-1024x500.png    Play Store feature graphic
  icons/icon-192.png, icon-512.png      home-screen icons for the web app
Run from the repo root: python3 tools/make_icon.py   (needs Pillow)
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

BG = (10, 10, 12)
WHITE = (236, 236, 241)
RINGS = [(255, 107, 107), (244, 162, 97), (233, 196, 106), (20, 179, 131), (93, 149, 184)]  # centre outwards
DOT_AT = [0.58, 0.36, 0.09, 0.80, 0.22]  # where each ring's dot sits, in turns clockwise from the top
HIT = 2  # the ring that has just fired
REST = 0.5  # opacity of a ring at rest

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, VISIBLE_DP, LEGACY_DP = 108, 72, 48
R_DP = 25.0  # outer ring radius; the marker above it ends at 30.5 dp, inside the 33 dp safe circle
SS = 4  # supersampling

RES = "android/app/src/main/res"


def _xy(c, r, turn):
    a = turn * 2 * math.pi - math.pi / 2
    return c + math.cos(a) * r, c + math.sin(a) * r


def draw(size, mono=False, with_bg=False, round_mask=False, scale=1.0):
    """The radar on a `size` px square. `scale` enlarges the art about the centre."""
    S = size * SS
    img = Image.new("RGBA", (S, S), BG + (255,) if with_bg else (0, 0, 0, 0))
    u = S / ADAPTIVE_DP * scale
    c, R, w = S / 2, R_DP * u, max(SS, 1.5 * u)

    def layer(colour, alpha, paint):
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        paint(ImageDraw.Draw(lay), (WHITE if mono else colour) + (round(255 * alpha),))
        img.alpha_composite(lay)

    for i, col in enumerate(RINGS):
        r = R * (i + 1) / len(RINGS)
        layer(col, 1.0 if i == HIT else REST, lambda d, f, r=r: d.ellipse([c - r, c - r, c + r, c + r], outline=f, width=round(w)))
    # the trail: an arc from the bar to the dot that just crossed it, fading towards the bar
    r = R * (HIT + 1) / len(RINGS)
    for s in range(12):
        t0, t1 = DOT_AT[HIT] * s / 12, DOT_AT[HIT] * (s + 1) / 12
        layer(RINGS[HIT], (s + 1) / 12, lambda d, f, t0=t0, t1=t1: d.arc([c - r, c - r, c + r, c + r], t0 * 360 - 90, t1 * 360 - 90 + 3, fill=f, width=round(w * 2.2)))
    # the trigger bar and its square marker
    m = 3.4 * u
    layer(WHITE, 1.0, lambda d, f: d.line([c, c, c, c - R - 2.2 * u], fill=f, width=round(w * 0.8)))
    layer(WHITE, 1.0, lambda d, f: d.rectangle([c - m / 2, c - R - 2.2 * u - m, c + m / 2, c - R - 2.2 * u], fill=f))
    for i, col in enumerate(RINGS):
        x, y = _xy(c, R * (i + 1) / len(RINGS), DOT_AT[i])
        k = (2.5 if i == HIT else 1.9) * u
        layer(col, 1.0, lambda d, f, x=x, y=y, k=k: d.ellipse([x - k, y - k, x + k, y + k], fill=f))
    img = img.resize((size, size), Image.LANCZOS)
    if round_mask:
        mask = Image.new("L", (size * SS, size * SS), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, size * SS, size * SS], fill=255)
        img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


def store_icon(size=512):
    return draw(size, with_bg=True, scale=1.55).convert("RGB")


def feature_graphic():
    W, H = 1024, 500
    img = Image.new("RGB", (W, H), BG)
    radar = draw(H, with_bg=True, scale=1.5)
    img.paste(radar.convert("RGB"), (40, 0))
    d = ImageDraw.Draw(img)
    try:
        big = ImageFont.truetype("tools/SpaceMono-Bold.ttf", 190)
        small = ImageFont.truetype("tools/SpaceMono-Regular.ttf", 26)
        d.text((560, 110), "rdr", font=big, fill=WHITE)
        d.text((568, 350), "RINGS THAT PLAY THEMSELVES", font=small, fill=(141, 141, 153))
    except OSError:
        pass  # no font file: the graphic is the radar alone
    for k, col in enumerate(RINGS):  # a scale bar in the layer colours, as on a chart legend
        d.rectangle([568 + k * 34, 410, 568 + k * 34 + 26, 418], fill=col)
    return img


def main():
    written = []

    def save(img, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        img.save(path)
        written.append(path)

    for name, k in DENSITIES.items():
        fg, legacy = round(ADAPTIVE_DP * k), round(LEGACY_DP * k)
        save(draw(fg), f"{RES}/mipmap-{name}/ic_launcher_foreground.png")
        save(draw(fg, mono=True), f"{RES}/mipmap-{name}/ic_launcher_monochrome.png")
        # a legacy icon shows the adaptive layer's middle 72 dp
        save(draw(legacy, with_bg=True, scale=ADAPTIVE_DP / VISIBLE_DP), f"{RES}/mipmap-{name}/ic_launcher.png")
        save(draw(legacy, with_bg=True, round_mask=True, scale=ADAPTIVE_DP / VISIBLE_DP), f"{RES}/mipmap-{name}/ic_launcher_round.png")
    xml = ('<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n'
           '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
           '    <background android:drawable="@color/ic_launcher_background"/>\n'
           '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
           '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n</adaptive-icon>\n')
    for f in ("ic_launcher.xml", "ic_launcher_round.xml"):
        os.makedirs(f"{RES}/mipmap-anydpi-v26", exist_ok=True)
        open(f"{RES}/mipmap-anydpi-v26/{f}", "w").write(xml)
    open(f"{RES}/values/ic_launcher_background.xml", "w").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<!-- Written by tools/make_icon.py. -->\n<resources>\n'
        '    <color name="ic_launcher_background">#0A0A0C</color>\n</resources>\n')
    save(store_icon(512), "store/icon-512.png")
    save(store_icon(512), "icons/icon-512.png")   # the web app's home-screen icons (manifest.webmanifest)
    save(store_icon(192), "icons/icon-192.png")
    save(feature_graphic(), "store/feature-graphic-1024x500.png")
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
