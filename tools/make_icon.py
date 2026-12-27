#!/usr/bin/env python3
"""Makes every icon file of rdr from the one drawing, design/icon.svg, the Play feature graphic too.

The drawing is fixed (tests/page.test.mjs holds its hash): change nothing in it. Two forms are made from it:
  square  the drawing as it is, with its ground
  round   for launchers that cut a shape: the letters and the circle at 0.8 of their size, moved to the middle

Writes:
  android/app/src/main/res/mipmap-{m,h,xh,xxh,xxxh}dpi/ic_launcher_foreground.png   108 dp adaptive foreground: round, no ground
  .../ic_launcher_monochrome.png                                                     the same in one colour (Android 13)
  .../ic_launcher.png, ic_launcher_round.png                                         48 dp legacy icons: square, round
  android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml, ic_launcher_round.xml
  android/app/src/main/res/values/ic_launcher_background.xml
  fastlane/metadata/android/en-US/images/icon.png             Play Store icon: square, 32 bit, all of it opaque
  fastlane/metadata/android/en-US/images/featureGraphic.png   Play Store feature graphic: the letters large, one circle, no alpha
  icons/icon-192.png, icon-512.png      favicon and home-screen icons for the web app: square
Run from the repo root: python3 tools/make_icon.py   (needs Pillow), or `npm run store`, which
also takes the screenshots and writes media.lock
"""
import math
import os
import re

from PIL import Image, ImageChops, ImageDraw

DENSITIES = {"mdpi": 1.0, "hdpi": 1.5, "xhdpi": 2.0, "xxhdpi": 3.0, "xxxhdpi": 4.0}
ADAPTIVE_DP, LEGACY_DP = 108, 48
ICON_DP = 88  # the 96 units of the round form on the 108 dp foreground, so that all of it is in the 66 dp that no launcher cuts
ICON_SS = 8  # supersampling

RES = "android/app/src/main/res"
LISTING = "fastlane/metadata/android/en-US/images"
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


def fill(width, height, lines):
    """The mask of the outlines, given in supersampled pixels, on `width` x `height` px; an outline inside another is a hole.

    Row by row, a sample is in when its middle is in: ImageDraw.polygon paints one sample too many at the right and the bottom.
    """
    H = height * ICON_SS
    rows = [[] for _ in range(H)]
    for pts in lines:
        for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]):
            if y0 > y1:
                x0, y0, x1, y1 = x1, y1, x0, y0
            for row in range(max(0, math.ceil(y0 - 0.5)), min(H, math.ceil(y1 - 0.5))):
                rows[row].append(x0 + (row + 0.5 - y0) * (x1 - x0) / (y1 - y0))
    mask = Image.new("L", (width * ICON_SS, H))
    d = ImageDraw.Draw(mask)
    for row, xs in enumerate(rows):
        xs.sort()
        for a, b in zip(xs[::2], xs[1::2]):
            a, b = math.ceil(a - 0.5), math.ceil(b - 0.5) - 1
            if a <= b:
                d.line([a, row, b, row], fill=255)
    return mask.resize((width, height), Image.BOX)


def icon(size, round_form=False, ground=True, one_colour=False, units=UNITS, cut=False):
    """The drawing on a `size` px square that is `units` of its units wide, centred. `cut` keeps only the round middle."""
    S, k = size * ICON_SS, size * ICON_SS / units

    def at(x, y):
        if round_form:  # translate(48 48) scale(.8) translate(-48 -57)
            x, y = 48 + 0.8 * (x - 48), 48 + 0.8 * (y - 57)
        return (x - UNITS / 2) * k + S / 2, (y - UNITS / 2) * k + S / 2

    letters = fill(size, size, [[at(*p) for p in line] for line in outlines(LETTERS)])
    circle = fill(size, size, [[at(*p) for p in ring(*CIRCLE)]])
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
        img.putalpha(fill(size, size, [ring(S / 2, S / 2, S / 2)]))
    return img


def feature_graphic(width=1024, height=500):
    def at(x, y):  # translate(72 285) scale(6.3889) translate(-10 -58)
        return (72 + 6.3889 * (x - 10)) * ICON_SS, (285 + 6.3889 * (y - 58)) * ICON_SS

    img = Image.new("RGB", (width, height), GROUND)
    letters = fill(width, height, [[at(*p) for p in line] for line in outlines(LETTERS)])
    circle = fill(width, height, [ring(755.6 * ICON_SS, 400 * ICON_SS, 34 * ICON_SS)])
    for mask, colour in ((letters, LETTERS_FILL), (circle, CIRCLE_FILL)):
        img.paste(Image.new("RGB", (width, height), colour), mask=mask)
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
    save(icon(512).convert("RGBA"), f"{LISTING}/icon.png")
    save(icon(512), "icons/icon-512.png")   # the web app's home-screen icons (manifest.webmanifest)
    save(icon(192), "icons/icon-192.png")
    save(feature_graphic(), f"{LISTING}/featureGraphic.png")
    print(f"{len(written)} images written")


if __name__ == "__main__":
    main()
