"""Browser checks added in Checkpoint 11 (Playwright for Python, Chromium).

Needs the production build served on http://localhost:4173 (npm run build &&
npx vite preview --port 4173). Optional second server on :4174 built with
VITE_SITE_URL set (see tests/README.md) enables the canonical/og:url checks.

Product photographs are NOT shipped in this ZIP. Unless a check says otherwise,
image requests are answered with a tiny stand-in PNG so layouts can be tested;
this proves nothing about the real photographs.
"""
import json, os, re, struct, sys, zlib
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE", "http://localhost:4173")
BASE_URL_BUILD = os.environ.get("BASE_URL_BUILD", "")  # e.g. http://localhost:4174
EXPECT_SITE_URL = os.environ.get("EXPECT_SITE_URL", "")  # e.g. https://test.invalid

def png(w=40, h=40):
    raw = b"".join(b"\x00" + bytes((120, 170, 120)) * w for _ in range(h))
    def ch(t, d):
        c = struct.pack(">I", len(d)) + t + d
        return c + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    return (b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
            + ch(b"IDAT", zlib.compress(raw)) + ch(b"IEND", b""))
STAND = png(400, 300)

total = 0
fails = []
def check(cond, msg):
    global total
    total += 1
    if not cond:
        fails.append(msg)
        print("FAIL:", msg)

PRODUCTS = [("zoomba", "ZOOMBA"), ("manani-666", "MANANI 666"), ("rudraksha", "RUDRAKSHA"),
            ("chota-zoomba", "CHOTA ZOOMBA"), ("agoda", "AGODA")]

def new_ctx(p, lang="en", width=1280, height=800, standins=True, reduced=False, base_script=True):
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": width, "height": height},
                        reduced_motion="reduce" if reduced else "no-preference")
    if base_script:
        ctx.add_init_script("if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('manani-lang','%s');}" % lang)
    ctx.route(re.compile(r"fonts\.(googleapis|gstatic)\.com"), lambda r: r.abort())
    if standins:
        ctx.route(re.compile(r"/media/.*\.(png|jpe?g|webp|svg)$"), lambda r: r.fulfill(status=200, content_type="image/png", body=STAND))
    else:
        ctx.route(re.compile(r"/media/.*"), lambda r: r.fulfill(status=404, body=""))
    return b, ctx

META = """()=>({
  title: document.title,
  desc: document.querySelector('meta[name=description]')?.content ?? null,
  ogTitle: document.querySelector('meta[property="og:title"]')?.content ?? null,
  ogDesc: document.querySelector('meta[property="og:description"]')?.content ?? null,
  ogUrl: document.querySelector('meta[property="og:url"]')?.content ?? null,
  ogImage: document.querySelector('meta[property="og:image"]')?.content ?? null,
  canonical: document.querySelector('link[rel=canonical]')?.href ?? null,
  robots: document.querySelector('meta[name=robots]')?.content ?? null,
  jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>s.textContent),
  lang: document.documentElement.lang,
})"""

def run():
    with sync_playwright() as p:
        # ------------------------------------------------------------ meta (EN)
        b, ctx = new_ctx(p, "en")
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "ERR_FAILED" not in m.text else None)  # ERR_FAILED = the deliberately blocked Google Fonts requests
        pg.goto(BASE + "/"); pg.wait_for_timeout(600)
        m = pg.evaluate(META)
        check(m["title"] == "Manani Seeds — Seeds with a New Skill", f"home title {m['title']}")
        check(m["desc"] and m["desc"].startswith("Manani Seeds develops and delivers"), "home description (EN)")
        check(m["ogTitle"] == m["title"], "og:title equals title")
        check(m["canonical"] is None and m["ogUrl"] is None, "no canonical/og:url when no site URL configured")
        check(m["ogImage"] is None, "no og:image when no site URL configured")
        check(m["robots"] is None, "home is indexable")
        check(len(m["jsonld"]) == 1, "exactly one JSON-LD block")
        ld = json.loads(m["jsonld"][0]) if m["jsonld"] else {}
        check(ld.get("@type") == "Organization" and ld.get("name") == "Manani Seeds", "JSON-LD Organization name")
        check(ld.get("telephone") == "+919010566100" and ld.get("email") == "mananiseeds@gmail.com", "JSON-LD contact details")
        check(ld.get("slogan") == "Seeds with a New Skill", "JSON-LD slogan")
        check("url" not in ld and "address" not in ld and "sameAs" not in ld, "JSON-LD contains no invented url/address/social links")

        # ---- language switch updates and restores meta
        pg.evaluate("localStorage.setItem('manani-lang','te')"); pg.reload(); pg.wait_for_timeout(500)
        m = pg.evaluate(META)
        check(re.search(r"[\u0C00-\u0C7F]", m["desc"] or "") is not None, "home description (TE) has Telugu")
        check(re.search(r"[\u0C00-\u0C7F]", m["ogDesc"] or "") is not None, "og:description (TE) has Telugu")
        check(m["lang"] == "te", "html lang te")
        pg.click("[role=group] button[lang='en']"); pg.wait_for_timeout(300)
        m = pg.evaluate(META)
        check(m["desc"].startswith("Manani Seeds develops and delivers") and m["lang"] == "en", "switching back to English restores description")
        check(pg.evaluate("localStorage.getItem('manani-lang')") == "en", "language choice stored")
        check(len(m["jsonld"]) == 1, "JSON-LD not duplicated after language switches")

        # ---------------------------------------------------- product pages meta
        descs = []
        for slug, name in PRODUCTS:
            pg.goto(f"{BASE}/products/{slug}"); pg.wait_for_timeout(500)
            m = pg.evaluate(META)
            check(m["title"].endswith("— Manani Seeds") and name in m["title"], f"{slug} title {m['title']}")
            check(bool(m["desc"]) and m["desc"].startswith(name), f"{slug} description starts with product name: {m['desc']}")
            check(m["ogTitle"] == m["title"], f"{slug} og:title")
            check(m["ogDesc"] == m["desc"], f"{slug} og:description")
            check(len(m["jsonld"]) == 1, f"{slug} JSON-LD count")
            descs.append(m["desc"])
        check(len(set(descs)) == 5, "each product page has its own description")
        pg.goto(BASE + "/products/agoda"); pg.wait_for_timeout(400)
        check("AGODA – Hybrid Maize Seeds" in pg.title(), "AGODA title mentions Hybrid Maize Seeds")

        # --------------------------------------------------------- routes/redirects
        def final(path):
            pg.goto(BASE + path); pg.wait_for_timeout(700)
            return pg.evaluate("location.pathname + location.hash")
        check(final("/products/ZOOMBA") == "/products/ZOOMBA" and pg.inner_text("h1").strip() == "ZOOMBA", "upper-case product address renders the product")
        check(final("/products/Manani-666") == "/products/Manani-666" and pg.inner_text("h1").strip() == "MANANI 666", "mixed-case product address renders the product")
        check(final("/products/rudhraksha") == "/products/rudraksha", "legacy rudhraksha redirect")
        check(final("/products/maize") == "/products/agoda", "legacy maize redirect")
        check(final("/products/unknown-seed") == "/#products", "unknown product goes to catalogue")
        check(final("/products/bhoomi") == "/#products", "removed BHOOMI route goes to catalogue")
        check(final("/products") == "/#products", "/products goes to catalogue")
        check(final("/products/") == "/#products", "/products/ goes to catalogue")
        check(final("/products/zoomba/") == "/products/zoomba/" and pg.inner_text("h1").strip() == "ZOOMBA", "trailing slash product address")

        # ------------------------------------------------------------- 404 page
        pg.goto(BASE + "/this/does/not/exist"); pg.wait_for_timeout(500)
        m = pg.evaluate(META)
        check("404" in pg.inner_text("main") and m["robots"] == "noindex", "404 page is noindex")
        check(m["title"].startswith("Page not found"), f"404 title {m['title']}")
        pg.click("main a[href='/']"); pg.wait_for_timeout(500)
        check(pg.evaluate(META)["robots"] is None, "noindex removed after leaving 404")

        # ------------------------------------------------- bad hash does not crash
        pg.goto(BASE + "/#%E0%A4%A"); pg.wait_for_timeout(600)
        check(pg.locator("h1").count() >= 1, "malformed hash does not break the page")
        check(not errs, f"console/page errors in EN pass: {errs[:3]}")
        b.close()

        # ----------------------------------------------------------- skip link
        b, ctx = new_ctx(p, "en", 1280, 800)
        pg = ctx.new_page()
        pg.goto(BASE + "/"); pg.wait_for_timeout(600)
        pg.keyboard.press("Tab")
        info = pg.evaluate("""()=>{const a=document.activeElement;const r=a.getBoundingClientRect();return {text:a.textContent.trim(),href:a.getAttribute('href'),visible:r.width>20&&r.height>20&&r.top>=0}}""")
        check(info["href"] == "#main-content" and info["text"] == "Skip to main content", f"first Tab focuses skip link {info}")
        check(info["visible"], "skip link visible when focused")
        pg.keyboard.press("Enter"); pg.wait_for_timeout(400)
        check(pg.evaluate("document.activeElement.id") == "main-content", "skip link moves focus to main content")
        for path in ["/products/zoomba", "/nope"]:
            pg.goto(BASE + path); pg.wait_for_timeout(500)
            check(pg.locator("main#main-content").count() == 1, f"{path} has main#main-content")
        pg.goto(BASE + "/"); pg.wait_for_timeout(300)
        pg.evaluate("localStorage.setItem('manani-lang','te')"); pg.reload(); pg.wait_for_timeout(500)
        pg.keyboard.press("Tab")
        t = pg.evaluate("document.activeElement.textContent.trim()")
        check(re.search(r"[\u0C00-\u0C7F]", t) is not None, f"skip link translated in Telugu: {t}")
        b.close()

        # ---------------------------------------------- mobile menu Escape (390)
        b, ctx = new_ctx(p, "en", 390, 844)
        pg = ctx.new_page()
        pg.goto(BASE + "/"); pg.wait_for_timeout(600)
        btn = pg.locator("button[aria-controls='mobile-nav']")
        btn.click(); pg.wait_for_timeout(300)
        check(btn.get_attribute("aria-expanded") == "true" and pg.locator("#mobile-nav").count() == 1, "mobile menu opens")
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        check(btn.get_attribute("aria-expanded") == "false" and pg.locator("#mobile-nav").count() == 0, "Escape closes the mobile menu")
        check(pg.evaluate("document.activeElement.getAttribute('aria-controls')") == "mobile-nav", "focus returns to menu button")
        b.close()

        # --------------------- missing image files: no broken-image icons visible
        b, ctx = new_ctx(p, "en", 1280, 800, standins=False)
        pg = ctx.new_page()
        for path in ["/", "/products/zoomba", "/products/agoda"]:
            pg.goto(BASE + path); pg.wait_for_timeout(500)
            pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}window.scrollTo(0,0)}")
            pg.wait_for_timeout(800)
            broken = pg.evaluate("""()=>[...document.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0).filter(i=>{const r=i.getBoundingClientRect();const cs=getComputedStyle(i);return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&!i.closest('[hidden]')&&!i.closest('.image-corridor')&&!i.closest('.mobile-hero-sticker')&&!i.closest('[role=dialog]')}).map(i=>i.getAttribute('src'))""")
            check(broken == [], f"{path}: visible broken <img> with files missing: {broken[:4]}")
        check(pg.locator("[role=img]").count() > 0, "placeholders (role=img) shown instead")
        b.close()

        # --------------------------------------------------------- reduced motion
        b, ctx = new_ctx(p, "en", 1280, 800, reduced=True)
        pg = ctx.new_page()
        pg.goto(BASE + "/"); pg.wait_for_timeout(500)
        pg.evaluate("window.scrollTo(0, 600)"); pg.wait_for_timeout(400)
        body = pg.evaluate("document.body.innerText")
        check(re.search(r"50,000\+", body) is not None, "reduced motion: stats show final values (50,000+)")
        check(pg.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches") is True, "reduced-motion emulation active")
        pg.click("a[href='/#contact']"); pg.wait_for_timeout(500)
        check(pg.evaluate("document.getElementById('contact').getBoundingClientRect().top < 300"), "reduced motion: hash link jumps to contact")
        b.close()

        # ---------------------------------------------- normal motion stat counter
        b, ctx = new_ctx(p, "en", 1280, 800)
        pg = ctx.new_page()
        pg.goto(BASE + "/"); pg.wait_for_timeout(400)
        pg.evaluate("(async()=>{for(let y=0;y<1600;y+=100){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}})()")
        pg.wait_for_timeout(3500)
        body = pg.evaluate("document.body.innerText")
        for s in ["50,000+", "12,500+", "98%", "6+"]:
            check(s in body, f"stat reaches final value: {s}")
        b.close()

        # ------------------------------ build WITH a site URL (optional 2nd server)
        if BASE_URL_BUILD and EXPECT_SITE_URL:
            b, ctx = new_ctx(p, "en")
            pg = ctx.new_page()
            pg.goto(BASE_URL_BUILD + "/"); pg.wait_for_timeout(500)
            m = pg.evaluate(META)
            check(m["canonical"] == EXPECT_SITE_URL + "/", f"home canonical {m['canonical']}")
            check(m["ogUrl"] == EXPECT_SITE_URL + "/", "home og:url")
            check(m["ogImage"] == EXPECT_SITE_URL + "/media/logo/manani-seeds-logo.png", f"og:image absolute {m['ogImage']}")
            check(json.loads(m["jsonld"][0]).get("url") == EXPECT_SITE_URL, "JSON-LD url set")
            for slug, _ in PRODUCTS:
                pg.goto(f"{BASE_URL_BUILD}/products/{slug}"); pg.wait_for_timeout(400)
                m = pg.evaluate(META)
                check(m["canonical"] == f"{EXPECT_SITE_URL}/products/{slug}", f"{slug} canonical {m['canonical']}")
                check(m["ogUrl"] == m["canonical"], f"{slug} og:url")
            pg.goto(BASE_URL_BUILD + "/nope"); pg.wait_for_timeout(400)
            m = pg.evaluate(META)
            check(m["canonical"] is None and m["robots"] == "noindex", "404 has no canonical and is noindex")
            r = pg.request.get(BASE_URL_BUILD + "/sitemap.xml")
            check(r.status == 200 and EXPECT_SITE_URL + "/products/agoda" in r.text(), "sitemap.xml served")
            r = pg.request.get(BASE_URL_BUILD + "/robots.txt")
            check(r.status == 200 and f"Sitemap: {EXPECT_SITE_URL}/sitemap.xml" in r.text(), "robots.txt has Sitemap line")
            b.close()

    print(f"TOTAL {total} FAILS {len(fails)}")
    for f in fails:
        print(" -", f)
    sys.exit(1 if fails else 0)

run()
