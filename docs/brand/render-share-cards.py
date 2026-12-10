"""Render the wesdevpro share cards (og:image) and app icons with headless Chrome.

Usage (from the repo root, Python 3 standard library only):
    python -I docs/brand/render-share-cards.py src

Writes 1200x630 PNGs (og-*.png) and the 180px/512px icons into
src/public/images/, using the self-hosted fonts in src/public/fonts and the
diamond mark in src/public/favicon.svg. Colors are the light-theme tokens
from src/app/assets/styles/tokens.css. Edit CARDS below to change a card's
eyebrow or headline; keep headlines to about 50 characters so they stay
above the divider. Set CHROME if Chrome lives elsewhere.
"""
import os
import pathlib
import subprocess
import sys
import tempfile

CHROME = os.environ.get("CHROME", r"C:/Program Files/Google/Chrome/Application/chrome.exe")
SRC = pathlib.Path(sys.argv[1]).resolve()
OUT = SRC / "public" / "images"
WORK = pathlib.Path(tempfile.mkdtemp(prefix="wesdevpro-cards-"))

FONTS = (SRC / "public" / "fonts").as_uri()
MARK = (SRC / "public" / "favicon.svg").read_text(encoding="utf-8")
# Light-theme mark only: strip the dark-mode media block so Chrome's own
# color scheme can't change the rendered colors.
MARK_LIGHT = MARK.split("@media")[0] + "}\n</style>" + MARK.split("</style>")[1]

CARDS = {
    "og-default": ("Software Engineering for Small Businesses",
                   "Custom software and automation for small businesses."),
    "og-custom-software": ("Custom Software",
                           "Software built around the way your business already works."),
    "og-systems-integration": ("Systems Integration",
                               "Get the tools you already pay for talking to each other."),
    "og-web-development": ("Web Development",
                           "A website that explains what you do and makes it easy to hire you."),
    "og-about": ("About",
                 "Wesley Ford, software engineer and Buefy maintainer."),
}

CARD_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: "SG"; src: url("{fonts}/space-grotesk-latin-var.woff2") format("woff2"); font-weight: 300 700; }}
@font-face {{ font-family: "IN"; src: url("{fonts}/inter-latin-var.woff2") format("woff2"); font-weight: 100 900; }}
@font-face {{ font-family: "MO"; src: url("{fonts}/inconsolata-latin-var.woff2") format("woff2"); font-weight: 200 900; }}
html, body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; }}
body {{ background: #FAF8F4; color: #14181C; font-family: "IN"; position: relative; }}
.keyline {{ position: absolute; top: 0; left: 0; right: 0; height: 8px; background: #0F756D; }}
.wrap {{ position: absolute; inset: 88px 96px 80px 96px; display: flex; flex-direction: column; }}
.eyebrow {{ font-family: "MO"; font-weight: 600; font-size: 28px; letter-spacing: 0.14em; text-transform: uppercase; color: #585C62; }}
.eyebrow b {{ color: #0F756D; margin-right: 0.45em; }}
h1 {{ font-family: "SG"; font-weight: 700; font-size: 68px; line-height: 1.08; letter-spacing: -0.02em; margin: 28px 0 0; max-width: 16ch; text-wrap: balance; }}
.foot {{ margin-top: auto; display: flex; align-items: center; gap: 18px; }}
.foot svg {{ width: 64px; height: 64px; }}
.word {{ font-family: "SG"; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #002F5A; }}
.word span {{ color: #006089; }}
.url {{ margin-left: auto; font-family: "MO"; font-size: 26px; color: #585C62; }}
.rule {{ position: absolute; left: 96px; right: 96px; bottom: 176px; border-top: 2px solid #DDD8CF; }}
</style></head><body>
<div class="keyline"></div>
<div class="wrap">
  <div class="eyebrow"><b>/</b>{eyebrow}</div>
  <h1>{headline}</h1>
  <div class="foot">{mark}<div class="word">wesdev<span>pro</span></div><div class="url">wesdevpro.com</div></div>
</div>
<div class="rule"></div>
</body></html>"""

ICON_HTML = """<!doctype html><html><head><style>
html, body {{ margin: 0; width: {s}px; height: {s}px; overflow: hidden; background: #FAF8F4; }}
svg {{ display: block; width: {inner}px; height: {inner}px; margin: {pad}px; }}
</style></head><body>{mark}</body></html>"""


def shoot(html: str, name: str, w: int, h: int) -> None:
    page = WORK / f"{name}.html"
    page.write_text(html, encoding="utf-8")
    target = OUT / f"{name}.png"
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=1", "--allow-file-access-from-files",
        f"--window-size={w},{h}", f"--screenshot={target}",
        "--virtual-time-budget=3000", page.as_uri(),
    ], check=True, capture_output=True)
    print("wrote", target, target.stat().st_size, "bytes")


for name, (eyebrow, headline) in CARDS.items():
    shoot(CARD_HTML.format(fonts=FONTS, eyebrow=eyebrow, headline=headline, mark=MARK_LIGHT), name, 1200, 630)

for name, size in (("apple-touch-icon", 180), ("icon-512", 512)):
    pad = round(size * 0.14)
    shoot(ICON_HTML.format(s=size, inner=size - 2 * pad, pad=pad, mark=MARK_LIGHT), name, size, size)
