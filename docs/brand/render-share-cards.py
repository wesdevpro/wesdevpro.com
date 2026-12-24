"""Render the wesdevpro share cards (og:image) and app icons with headless Chrome.

Usage (from the repo root, Python 3 standard library only):
    python -I docs/brand/render-share-cards.py src

Writes 1200x630 PNGs (og-*.png) and the 180px/512px icons into
src/public/images/, using the self-hosted fonts in src/public/fonts and the
logo in src/app/assets/images. The navy field and enlarged mark match
the homepage hero (--color-band in src/app/assets/styles/tokens.css). Edit CARDS below to change a card's
headline; keep headlines to about 50 characters so they stay
above the name. Set CHROME if Chrome lives elsewhere.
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
LOGO = (SRC / "app" / "assets" / "images" / "wesdevpro-profile-logo.svg").as_uri()
# Light-theme mark only: strip the dark-mode media block so Chrome's own
# color scheme can't change the rendered colors.
MARK_LIGHT = MARK.split("@media")[0] + "}\n</style>" + MARK.split("</style>")[1]

CARDS = {
    "og-default": "Software built around your business.",
    "og-custom-software": "Custom software for small businesses.",
    "og-systems-integration": "Systems integration and automation.",
    "og-web-development": "Websites for small businesses.",
    "og-about": "Wesley Ford, the engineer behind wesdevpro.",
}

CARD_HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face {{ font-family: "SG"; src: url("{fonts}/space-grotesk-latin-var.woff2") format("woff2"); font-weight: 300 700; }}
@font-face {{ font-family: "IN"; src: url("{fonts}/inter-latin-var.woff2") format("woff2"); font-weight: 100 900; }}
html, body {{ margin: 0; width: 1200px; height: 630px; overflow: hidden; }}
body {{ background: #002F5A; color: #FAF8F4; font-family: "IN"; position: relative; }}
.field img {{ position: absolute; width: 860px; height: 860px; top: -115px; left: 590px; }}
.wrap {{ position: absolute; inset: 84px 96px 72px 80px; display: flex; flex-direction: column; }}
h1 {{ font-family: "SG"; font-weight: 600; font-size: 76px; line-height: 1.08; letter-spacing: -0.02em; margin: 0; max-width: 11.5ch; text-wrap: balance; }}
.foot {{ margin-top: auto; display: flex; align-items: center; gap: 18px; }}
.word {{ font-family: "SG"; font-weight: 700; font-size: 40px; letter-spacing: -0.02em; color: #FAF8F4; }}
</style></head><body>
<div class="field"><img src="{logo}" alt=""></div>
<div class="wrap">
  <h1>{headline}</h1>
  <div class="foot"><div class="word">wesdevpro.com</div></div>
</div>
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


for name, headline in CARDS.items():
    shoot(CARD_HTML.format(fonts=FONTS, headline=headline, logo=LOGO), name, 1200, 630)

for name, size in (("apple-touch-icon", 180), ("icon-512", 512)):
    pad = round(size * 0.14)
    shoot(ICON_HTML.format(s=size, inner=size - 2 * pad, pad=pad, mark=MARK_LIGHT), name, size, size)
