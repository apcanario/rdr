#!/usr/bin/env python3
"""Makes every icon file of rdr from the one drawing, design/icon.svg, and draws the Play feature graphic.

The drawing is fixed (tests/page.test.mjs holds its hash): change nothing in it. Two forms are made from it:
  square  the drawing as it is, with its ground
  round   for launchers that cut a shape: the letters and the circle at 0.8 of their size, moved to the middle

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground: round, no ground
  .../ic_launcher_monochrome.png                                                     the same in one colour (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons: square, round
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml
  store/icon-512.png                    Play Store icon: square, no alpha
  store/feature-graphic-1024x500.png    Play Store feature graphic: the app's radar, not the icon
  icons/icon-192.png, icon-512.png      favicon and home-screen icons for the web app: square
Run from the repo root: python3 tools/make_icon.py   (needs Pillow)
"""
import math
import os
import re

from PIL import Image, ImageChops, ImageDraw, ImageFont

BG = (10, 10, 12)
WHITE = (236, 236, 241)
RINGS = [(255, 107, 107), (244, 162, 97), (233, 196, 106), (20, 179, 131), (93, 149, 184)]  # centre outwards
DOT_AT = [0.58, 0.36, 0.09, 0.80, 0.22]  # where each ring's dot sits, in turns clockwise from the top
HIT = 2  # the ring that has just fired
REST = 0.5  # opacity of a ring at rest

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, LEGACY_DP = 108, 48
ICON_DP = 88  # the 96 units of the round form on the 108 dp foreground, so that all of it is in the 66 dp that no launcher cuts
R_DP = 25.0  # radius of the radar's outer ring on the feature graphic, of 108
SS = 4  # supersampling of the radar
ICON_SS = 8  # supersampling of the icon

RES = "android/app/src/main/res"
SVG = open("design/icon.svg").read()
UNITS = 96  # the drawing's viewBox
GROUND = re.search(r'<rect[^>]* fill="(#\w+)"', SVG)[1]
LETTERS, LETTERS_FILL = re.search(r'<path fill="(#\w+)" d="([^"]+)"', SVG).group(2, 1)
CIRCLE = [float(v) for v in re.search(r'<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"', SVG).groups()]
CIRCLE_FILL = re.search(r'<circle[^>]* fill="(#\w+)"', SVG)[1]


def outlines(d):
    """The closed outlines of an SVG path that has only the commands M, H, V, L, Q and Z, as lists of points."""
    out, x, y = [], 0.0, 0.0
    for cmd, rest in re.findall(r"([A-Za-z])([^A-Za-z]*)", d):
        n = [float(v) for v in rest.split()]
        if cmd == "M":
            (x, y), pts = n, []
        elif cmd == "H":
            x, = n
        elif cmd == "V":
            y, = n
        elif cmd == "L":
            x, y = n
        elif cmd == "Q":
            x0, y0, (cx, cy, x, y) = x, y, n
            pts += [((1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y)
                    for t in (i / 16 for i in range(1, 16))]
        elif cmd == "Z":
            out.append(pts)
            continue
        else:
            raise ValueError(f"path command {cmd} is not known")
        pts.append((x, y))
    return out


def ring(cx, cy, r):
    return [(cx + r * math.cos(i * math.pi / 180), cy + r * math.sin(i * math.pi / 180)) for i in range(360)]


def fill(size, lines):
    """The mask of the outlines, given in supersampled pixels, on a `size` px square; an outline inside another is a hole.

    Row by row, a sample is in when its middle is in: ImageDraw.polygon paints one sample too many at the right and the bottom.
    """
    S = size * ICON_SS
    rows = [[] for _ in range(S)]
    for pts in lines:
        for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]):
            if y0 > y1:
                x0, y0, x1, y1 = x1, y1, x0, y0
            for row in range(max(0, math.ceil(y0 - 0.5)), min(S, math.ceil(y1 - 0.5))):
                rows[row].append(x0 + (row + 0.5 - y0) * (x1 - x0) / (y1 - y0))
    mask = Image.new("L", (S, S))
    d = ImageDraw.Draw(mask)
    for row, xs in enumerate(rows):
        xs.sort()
        for a, b in zip(xs[::2], xs[1::2]):
            a, b = math.ceil(a - 0.5), math.ceil(b - 0.5) - 1
            if a <= b:
                d.line([a, row, b, row], fill=255)
    return mask.resize((size, size), Image.BOX)


def icon(size, round_form=False, ground=True, one_colour=False, units=UNITS, cut=False):
    """The drawing on a `size` px square that is `units` of its units wide, centred. `cut` keeps only the round middle."""
    S, k = size * ICON_SS, size * ICON_SS / units

    def at(x, y):
        if round_form:  # translate(48 48) scale(.8) translate(-48 -57)
            x, y = 48 + 0.8 * (x - 48), 48 + 0.8 * (y - 57)
        return (x - UNITS / 2) * k + S / 2, (y - UNITS / 2) * k + S / 2

    letters = fill(size, [[at(*p) for p in line] for line in outlines(LETTERS)])
    circle = fill(size, [[at(*p) for p in ring(*CIRCLE)]])
    if ground:
        img = Image.new("RGB", (size, size), GROUND)
        for mask, colour in ((letters, LETTERS_FILL), (circle, CIRCLE_FILL)):
            img.paste(Image.new("RGB", (size, size), colour), mask=mask)
    else:  # letters and circle do not touch, so each pixel has one colour and only its alpha is soft
        img = Image.new("RGBA", (size, size), LETTERS_FILL)
        if not one_colour:
            img.paste(Image.new("RGBA", (size, size), CIRCLE_FILL), mask=circle.point(lambda v: 255 if v else 0))
        img.putalpha(ImageChops.lighter(letters, circle))
    if cut:
        img.putalpha(fill(size, [ring(S / 2, S / 2, S / 2)]))
    return img


def _xy(c, r, turn):
    a = turn * 2 * math.pi - math.pi / 2
    return c + math.cos(a) * r, c + math.sin(a) * r


def radar(size, scale=1.0):
    """The radar on a `size` px square. `scale` enlarges the art about the centre."""
    S = size * SS
    img = Image.new("RGBA", (S, S), BG + (255,))
    u = S / ADAPTIVE_DP * scale
    c, R, w = S / 2, R_DP * u, max(SS, 1.5 * u)

    def layer(colour, alpha, paint):
        lay = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        paint(ImageDraw.Draw(lay), colour + (round(255 * alpha),))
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
    return img.resize((size, size), Image.LANCZOS)


def feature_graphic():
    W, H = 1024, 500
    img = Image.new("RGB", (W, H), BG)
    img.paste(radar(H, scale=1.5).convert("RGB"), (40, 0))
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
        layer = dict(round_form=True, ground=False, units=UNITS * ADAPTIVE_DP / ICON_DP)
        save(icon(fg, **layer), f"{RES}/mipmap-{name}/ic_launcher_foreground.png")
        save(icon(fg, one_colour=True, **layer), f"{RES}/mipmap-{name}/ic_launcher_monochrome.png")
        save(icon(legacy), f"{RES}/mipmap-{name}/ic_launcher.png")
        save(icon(legacy, round_form=True, cut=True), f"{RES}/mipmap-{name}/ic_launcher_round.png")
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
        f'    <color name="ic_launcher_background">{GROUND.upper()}</color>\n</resources>\n')
    save(icon(512), "store/icon-512.png")
    save(icon(512), "icons/icon-512.png")   # the web app's home-screen icons (manifest.webmanifest)
    save(icon(192), "icons/icon-192.png")
    save(feature_graphic(), "store/feature-graphic-1024x500.png")
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
