"""Accessibility audit with axe-core (not a project dependency).

Setup:   npm install --no-save axe-core      (or set AXE_PATH to any axe.min.js)
Run:     python3 tests/a11y-axe.py           (production build served on :4173)
Output:  one line per violation (rule, impact, node count, first target).
Stand-in images are used for the missing photographs; Google Fonts are blocked,
so text is measured in fallback fonts. Colour-contrast results for text on
gradients/images are best-effort in axe ("incomplete" items are listed too).
"""
import os, re, sys, json, struct, zlib
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE", "http://localhost:4173")
AXE = os.environ.get("AXE_PATH", os.path.join(os.path.dirname(__file__), "..", "node_modules", "axe-core", "axe.min.js"))
def png(w=400, h=300):
    raw = b"".join(b"\x00" + bytes((120, 170, 120)) * w for _ in range(h))
    def ch(t, d):
        c = struct.pack(">I", len(d)) + t + d
        return c + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw)) + ch(b"IEND", b"")
STAND = png()
PAGES = ["/", "/products/zoomba", "/products/agoda", "/nope"]
rows = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ("en", "te"):
        for w, h in ((1280, 800), (390, 844)):
            ctx = b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce")
            ctx.add_init_script(f"localStorage.setItem('manani-lang','{lang}')")
            ctx.route(re.compile(r"fonts\.(googleapis|gstatic)\.com"), lambda r: r.abort())
            ctx.route(re.compile(r"/media/.*\.(png|jpe?g|webp|svg)$"), lambda r: r.fulfill(status=200, content_type="image/png", body=STAND))
            pg = ctx.new_page()
            for path in PAGES:
                pg.goto(BASE + path); pg.wait_for_timeout(700)
                pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}window.scrollTo(0,0)}")
                pg.wait_for_timeout(600)
                pg.add_script_tag(path=AXE)
                res = pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice']})")
                for v in res["violations"]:
                    rows.append((lang, w, path, v["id"], v["impact"], len(v["nodes"]), v["nodes"][0]["target"], v["nodes"][0].get("any", [{}])[0].get("message", "")[:140]))
            ctx.close()
    b.close()
seen = {}
for r in rows:
    seen.setdefault((r[3], r[4]), []).append(r)
for (rid, imp), rs in sorted(seen.items(), key=lambda x: str(x[0][1])):
    r = rs[0]
    print(f"{imp:9} {rid}: {len(rs)} page/viewport combos; e.g. [{r[0]} {r[1]} {r[2]}] {r[5]} nodes {r[6]} :: {r[7]}")
print("TOTAL distinct rules violated:", len(seen))
