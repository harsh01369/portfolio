"""Draws one share card for every page into public/og/.

Run the built site first (npx next start -p 3311), then: py scripts/og_cards.py
Needs Python with playwright and pillow. Run again after adding a post or a project.
"""
import asyncio
import html
import math
import pathlib
import re
import sys
import urllib.request

from PIL import Image
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3311"
ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUT = PUBLIC / "og"

# pictures that show the real thing
SHOTS = {
    "projects--bhairav-aaradhyaa": "images/lab/bhairav.jpg",
    "projects--silentgreen": "images/lab/silentgreen.jpg",
    "projects--number-and-verse": "images/lab/numberverse.jpg",
    "projects--auditable": "images/lab/auditable.jpg",
    "projects--previsit": "images/projects/previsit/hero.png",
    "projects--portfolio": "images/projects/portfolio/hero.png",
}
MARK = '<svg viewBox="0 0 32 32"><rect x="1.25" y="1.25" width="29.5" height="29.5" rx="7" fill="#050606" stroke="#2dd4bf" stroke-width="2.5"/><path transform="translate(16 16) scale(.88) translate(-16.2 -16)" fill="#ffffff" d="M4 7h4v7h4V7h4v18h-4v-7H8v7H4zM16 16l7-9h5.4l-7 9 7 9H23z"/></svg>'
SHAPES = {"projects": "lattice", "blog": "stack", "experience": "sphere", "contact": "ring", "solutions": "ring"}
# headings that only make sense on their own page get a plain title on the card
TITLES = {"projects": "Selected work", "blog": "Writing", "experience": "Experience"}
SECTIONS = {"projects": "Project", "blog": "Writing", "about": "About", "experience": "Experience", "contact": "Contact", "solutions": "For local businesses"}


def fetch(path):
    with urllib.request.urlopen(BASE + path, timeout=30) as r:
        return r.read().decode("utf-8")


def paths():
    listed = [re.sub(r"^https://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", fetch("/sitemap.xml"))]
    # the business pages are kept out of the sitemap, so they are found by following their own catalogue
    catalogue = sorted(set(re.findall(r'href="(/solutions/[a-z-]+)"', fetch("/solutions"))))
    industries = re.findall(r'slug: "([a-z-]+)", label:', (ROOT / "data" / "solutions-config.ts").read_text(encoding="utf-8"))
    business = ["/solutions", *catalogue, *[f"{s}/{i}" for s in catalogue for i in industries]]
    return [p for p in [*listed, *business] if p and p != "/"]


def text(page, pattern):
    found = re.search(pattern, page, re.S)
    if not found:
        return ""
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", found.group(1))).split())


def dots(shape):
    """The section's shape, as on the site, kept to the right of the words."""
    pts = []
    if shape == "lattice":
        for x in range(-3, 4):
            for y in range(-3, 4):
                for z in range(-3, 4):
                    if abs(x) + abs(y) + abs(z) < 7:
                        pts.append((x * 0.25 + z * 0.09, y * 0.25 - z * 0.07, z / 3))
    elif shape == "stack":
        for s in range(4):
            for x in range(9):
                for y in range(9):
                    if x in (0, 8) or y in (0, 8) or (y % 2 == 0 and x < 7):
                        pts.append((x / 9 - 0.75 + s * 0.22, y / 6 - 0.75 + s * 0.1, s / 2 - 0.75))
    elif shape == "ring":
        for ring in range(4):
            for i in range(90):
                a, r = i / 90 * math.tau, 0.34 + ring * 0.2
                pts.append((math.cos(a) * r, math.sin(a) * r * 0.62, math.sin(a)))
    else:
        for i in range(420):
            y = 1 - (i / 419) * 2
            r, a = math.sqrt(1 - y * y), i * 2.39996
            pts.append((math.cos(a) * r, y, math.sin(a) * r))
    return "".join(
        f'<circle cx="{1050 + x * 165:.0f}" cy="{315 + y * 190:.0f}" r="{1.2 + (z + 1):.1f}" fill="#2dd4bf" opacity="{0.2 + (z + 1) * 0.3:.2f}"/>'
        for x, y, z in pts)


def card(name, label, title, line, shot):
    size = 76 if len(title) <= 26 else 62 if len(title) <= 52 else 50
    width = 540 if shot else 760
    picture = f'<img src="{(PUBLIC / shot).as_uri()}">' if shot else f'<svg width="1200" height="630">{dots(SHAPES.get(name.split("--")[0], "sphere"))}</svg>'
    return f"""<!doctype html><meta charset="utf-8"><style>
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1200px;height:630px;background:#050606;color:#f2f5f4;font-family:Inter,'Segoe UI',sans-serif;overflow:hidden;position:relative}}
svg{{position:absolute;inset:0}}
img{{position:absolute;right:56px;top:158px;width:520px;height:314px;object-fit:cover;object-position:top left;border:1px solid #34413f}}
.in{{position:absolute;left:68px;top:64px;bottom:56px;width:{width}px;display:flex;flex-direction:column}}
.k{{font:500 19px Consolas,monospace;letter-spacing:.18em;text-transform:uppercase;color:#2dd4bf}}
h1{{font-size:{size}px;line-height:1.04;letter-spacing:-.035em;font-weight:700;margin-top:26px;text-wrap:balance}}
p{{font-size:25px;line-height:1.45;color:#aab6b4;margin-top:22px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}}
.by{{margin-top:auto;font:500 19px Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#f2f5f4}}
.by span{{color:#7e8b89}}
.by svg{{position:static;width:34px;height:34px;vertical-align:-11px;margin-right:16px}}
</style>{picture}<div class="in"><div class="k">{html.escape(label)}</div><h1>{html.escape(title)}</h1><p>{html.escape(line)}</p>
<div class="by">{MARK}Harsh Khetia <span>· harshkhetia.dev</span></div></div>"""


async def main():
    OUT.mkdir(exist_ok=True)
    tmp = OUT / "_card.html"
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="msedge")
        view = await browser.new_page(viewport={"width": 1200, "height": 630})
        done = 0
        for path in paths():
            page = fetch(path)
            name = path.strip("/").replace("/", "--")
            title = text(page, r"<h1[^>]*>(.*?)</h1>")
            line = text(page, r'<meta name="description" content="([^"]*)"')
            label = SECTIONS.get(name.split("--")[0], "Harsh Khetia")
            tab = text(page, r"<title>(.*?)</title>").split(" | ")[0]
            if name.startswith("solutions--") and name.count("--") == 2:
                label = tab
            if name.startswith("projects--"):
                line = text(page, r"</h1>\s*<p[^>]*>(.*?)</p>") or line
            if name.startswith("solutions--") and name.count("--") == 1:
                title = tab
            title = TITLES.get(name, title) or tab
            tmp.write_text(card(name, label, title, line, SHOTS.get(name)), encoding="utf-8")
            await view.goto(tmp.as_uri(), wait_until="load")
            png = await view.screenshot()
            (OUT / "_card.png").write_bytes(png)
            Image.open(OUT / "_card.png").convert("RGB").save(OUT / f"{name}.jpg", quality=86, optimize=True)
            done += 1
        await browser.close()
    tmp.unlink()
    (OUT / "_card.png").unlink()
    print(done, "cards in", OUT)


asyncio.run(main())
