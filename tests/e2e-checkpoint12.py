"""Milestone 12 browser checks: navbar active state/transitions and the infinite strip.

Needs the production build on http://localhost:4173 (npm run build && npx vite preview --port 4173).
Fonts are blocked and missing /media images get a stand-in PNG: this tests behaviour and layout,
not the look of real photographs or real fonts. Set LOOP_SECONDS to also watch the strip in real time.
"""
import os, re, struct, sys, zlib
from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE", "http://localhost:4173")
REAL_SECONDS = int(os.environ.get("LOOP_SECONDS", "20"))

def png(w=400, h=300):
    raw = b"".join(b"\x00" + bytes((150, 190, 150)) * w for _ in range(h))
    def ch(t, d):
        c = struct.pack(">I", len(d)) + t + d
        return c + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress(raw)) + ch(b"IEND", b"")
STAND = png()

total, fails = 0, []
def check(cond, msg):
    global total
    total += 1
    if not cond:
        fails.append(msg); print("FAIL:", msg)

SECTIONS = ["home", "about", "products", "why-us", "gallery", "contact"]

def ctx_for(b, w, h, lang="en", reduced=False):
    ctx = b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce" if reduced else "no-preference")
    ctx.add_init_script("if(!sessionStorage.getItem('s')){sessionStorage.setItem('s','1');localStorage.setItem('manani-lang','%s');}" % lang)
    ctx.route(re.compile(r"fonts\.(googleapis|gstatic)\.com"), lambda r: r.abort())
    ctx.route(re.compile(r"/media/.*\.(png|jpe?g|webp|svg)$"), lambda r: r.fulfill(status=200, content_type="image/png", body=STAND))
    return ctx

ACTIVE = "()=>[...document.querySelectorAll('header nav a[aria-current]')].map(a=>new URL(a.href).hash.slice(1)||'home')"
PILL = "()=>{const p=document.querySelectorAll('header nav span[aria-hidden=true].absolute');return [...p].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.width]})}"

def sample_active(pg, ms=1800, step=40, target=None):
    """Samples the highlighted link(s). With `target`, first waits (max 800ms) for the
    highlight to reach it, so the click -> render latency is excluded from the "only ever
    the target" check but is itself asserted."""
    if target:
        try:
            pg.wait_for_function("t=>[...document.querySelectorAll('header nav a[aria-current]')].some(a=>(new URL(a.href).hash.slice(1)||'home')===t)", arg=target, timeout=800)
        except Exception:
            check(False, f"highlight reached {target} within 800ms of the click")
    else:
        pg.wait_for_timeout(80)
    seen = []
    for _ in range(ms // step):
        a = pg.evaluate(ACTIVE)
        seen.append(tuple(a))
        pg.wait_for_timeout(step)
    return seen

def desktop_nav(p, lang="en"):
    b = p.chromium.launch()
    ctx = ctx_for(b, 1280, 800, lang); pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(BASE + "/"); pg.wait_for_timeout(900)
    tag = f"[{lang}]"

    check(pg.evaluate(ACTIVE) == ["home"], f"{tag} Home active on load: {pg.evaluate(ACTIVE)}")
    check(len(pg.evaluate(PILL)) == 1, f"{tag} exactly one active pill element")

    # --- click each link: active updates immediately; highlight never passes through other sections
    for sec in SECTIONS[1:] + ["home"]:
        pg.click(f"header nav a[href='/#{sec}']")
        seen = sample_active(pg, 1800, target=sec)
        singles = {s[0] for s in seen if len(s) == 1}
        check(all(len(s) == 1 for s in seen), f"{tag} one active link at all times when going to {sec}")
        check(singles == {sec}, f"{tag} click {sec}: highlight only ever {sec}, saw {singles}")
        pos = pg.evaluate(f"document.getElementById('{sec}').getBoundingClientRect().top")
        check(abs(pos) < 160 or sec == "contact", f"{tag} page scrolled to {sec} (top {pos:.0f})")

    # --- pill glide: Home -> Why Us, sampled every ~25ms
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(700)
    pg.click("header nav a[href='/#why-us']")
    xs = []
    for _ in range(40):
        pl = pg.evaluate(PILL)
        if len(pl) == 1: xs.append(pl[0][0])
        pg.wait_for_timeout(25)
    check(len(xs) > 10, f"{tag} pill sampled during glide")
    moving = [b - a for a, b in zip(xs, xs[1:])]
    check(all(d >= -1.5 for d in moving), f"{tag} pill glides one way, no jitter/rebound: min step {min(moving):.1f}")
    check(max(xs) - min(xs) > 100, f"{tag} pill actually travels ({max(xs)-min(xs):.0f}px)")
    # settled: pill sits exactly over the active link
    pg.wait_for_timeout(1200)
    geo = pg.evaluate("""()=>{const a=document.querySelector('header nav a[aria-current]').getBoundingClientRect();const p=document.querySelector('header nav span[aria-hidden=true].absolute').getBoundingClientRect();return [a.left-p.left,a.width-p.width,a.top-p.top]}""")
    check(all(abs(v) < 1.5 for v in geo), f"{tag} pill settles exactly on the active link {geo}")
    # overshoot check: no sample beyond the final position by more than 2px
    final = pg.evaluate(PILL)[0][0]
    check(max(xs) <= final + 2, f"{tag} no overshoot past target ({max(xs):.0f} vs {final:.0f})")

    # --- scroll-spy: instant jumps to each section update the highlight
    for sec in SECTIONS:
        pg.evaluate(f"(()=>{{const el=document.getElementById('{sec}');window.scrollTo({{top: el.getBoundingClientRect().top+scrollY-60, behavior:'instant'}})}})()")
        pg.wait_for_timeout(450)
        a = pg.evaluate(ACTIVE)
        check(a == [sec], f"{tag} scroll-spy at {sec}: {a}")
    pg.evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior:'instant'})"); pg.wait_for_timeout(450)
    check(pg.evaluate(ACTIVE) == ["contact"], f"{tag} bottom of page -> Contact")

    # --- keyboard: Tab to a link, Enter, focus ring visible, state follows
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})"); pg.wait_for_timeout(600)
    pg.focus("header nav a[href='/#about']")
    pg.keyboard.press("Tab")  # to Products
    ring = pg.evaluate("(()=>{const e=document.activeElement;const c=getComputedStyle(e);return [e.getAttribute('href'),c.outlineStyle,parseFloat(c.outlineWidth)]})()")
    check(ring[0] == "/#products" and ring[1] != "none" and ring[2] > 0, f"{tag} keyboard focus ring visible on nav link {ring}")
    pg.keyboard.press("Enter"); seen = sample_active(pg, 1600, target="products")
    check({s[0] for s in seen if s} == {"products"}, f"{tag} keyboard activation highlights Products only")

    # --- product page keeps Products highlighted; Back-to-home link works
    pg.goto(BASE + "/products/zoomba"); pg.wait_for_timeout(800)
    check(pg.evaluate(ACTIVE) == ["products"], f"{tag} product page highlights Products: {pg.evaluate(ACTIVE)}")
    pg.click("header nav a[href='/#gallery']")
    seen = sample_active(pg, 2200, target="gallery")
    check({s[0] for s in seen if s} == {"gallery"}, f"{tag} product page -> Gallery highlights only Gallery: { {s[0] for s in seen if s} }")
    check(pg.evaluate("location.pathname") == "/" , f"{tag} landed on home")

    # --- direct load with hash: only the target is ever highlighted
    pg.goto(BASE + "/#why-us")
    seen = sample_active(pg, 2000, 30)
    vals = {s[0] for s in seen if s}
    check(vals <= {"why-us"} or vals <= {"home", "why-us"} and seen[-1] == ("why-us",), f"{tag} direct /#why-us highlights {vals}")
    check(seen[-1] == ("why-us",), f"{tag} direct /#why-us ends on Why Us")
    check(not [v for v in vals if v not in ("home", "why-us")], f"{tag} direct load never flickers through other sections: {vals}")

    # --- back/forward
    pg.click("header nav a[href='/#about']"); pg.wait_for_timeout(1500)
    pg.go_back(); pg.wait_for_timeout(1500)
    check(pg.evaluate(ACTIVE) == ["why-us"], f"{tag} browser Back restores Why Us: {pg.evaluate(ACTIVE)}")
    check(not errs, f"{tag} no page errors: {errs[:2]}")
    b.close()

def reduced_nav(p):
    b = p.chromium.launch()
    ctx = ctx_for(b, 1280, 800, reduced=True); pg = ctx.new_page()
    pg.goto(BASE + "/"); pg.wait_for_timeout(800)
    pg.click("header nav a[href='/#why-us']")
    xs = []
    for _ in range(16):
        pl = pg.evaluate(PILL)
        if pl: xs.append(round(pl[0][0]))
        pg.wait_for_timeout(20)
    check(len(set(xs)) <= 2, f"[reduced motion] pill does not glide (positions seen {sorted(set(xs))[:5]})")
    b.close()

def mobile_nav(p):
    b = p.chromium.launch()
    for w, h in ((390, 844), (768, 1024)):
        ctx = ctx_for(b, w, h); pg = ctx.new_page()
        pg.goto(BASE + "/"); pg.wait_for_timeout(800)
        btn = pg.locator("button[aria-controls='mobile-nav']"); btn.click(); pg.wait_for_timeout(300)
        act = pg.evaluate("[...document.querySelectorAll('#mobile-nav a[aria-current]')].map(a=>a.textContent.trim())")
        check(act == ["Home"], f"[{w}] mobile menu shows Home active: {act}")
        pg.click("#mobile-nav a[href='/#products']"); pg.wait_for_timeout(300)
        check(pg.locator("#mobile-nav").count() == 0, f"[{w}] menu closes after choosing a section")
        seen = sample_active(pg, 1800)  # desktop nav hidden: read via re-opening
        btn.click(); pg.wait_for_timeout(300)
        act = pg.evaluate("[...document.querySelectorAll('#mobile-nav a[aria-current]')].map(a=>a.textContent.trim())")
        check(act == ["Products"], f"[{w}] mobile menu now shows Products active: {act}")
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        check(pg.locator("#mobile-nav").count() == 0, f"[{w}] Escape closes mobile menu (M11 kept)")
        ctx.close()
    b.close()

# ---------------------------------------------------------------- the strip
TRACK = """()=>{const t=document.querySelector('.feature-marquee__track');const r=t.getBoundingClientRect();
const groups=[...t.children].map(g=>g.getBoundingClientRect());
return {left:r.left,right:r.right,g0:groups[0].width,n:groups.length,vw:innerWidth,
 hidden:[...t.children].map(g=>g.getAttribute('aria-hidden')),
 dur:getComputedStyle(t).animationDuration,
 firstItemX:(()=>{const xs=[...t.querySelectorAll('li')].map(li=>li.getBoundingClientRect().left).filter(x=>x>=-1);return Math.min(...xs)})()}}"""

def strip_checks(p, w, h, lang="en", reduced=False):
    b = p.chromium.launch()
    ctx = ctx_for(b, w, h, lang, reduced); pg = ctx.new_page()
    pg.goto(BASE + "/"); pg.wait_for_timeout(1000)
    tag = f"[strip {lang} {w}{' reduced' if reduced else ''}]"
    info = pg.evaluate(TRACK)
    check(info["n"] == 10, f"{tag} 10 copies (2 halves of 5): {info['n']}")
    half = info["g0"] * 5
    check(half >= w * 1.2, f"{tag} one half ({half:.0f}px) is wider than the viewport ({w})")
    check(info["hidden"][0] is None and all(h == "true" for h in info["hidden"][1:]), f"{tag} only first copy exposed to assistive tech")
    if reduced:
        st = pg.evaluate("getComputedStyle(document.querySelector('.feature-marquee__track')).animationPlayState")
        check(st == "paused", f"{tag} animation paused under reduced motion ({st})")
        b.close(); return
    # --- deterministic wrap test with the Web Animations API: pause, then probe times around loop ends
    pg.evaluate("document.getAnimations().forEach(a=>a.pause())")
    D = pg.evaluate("document.getAnimations()[0].effect.getComputedTiming().duration")
    speed = half / (D / 1000)
    check(33 <= speed <= 43, f"{tag} constant speed target ~38px/s: {speed:.1f}px/s (duration {D/1000:.0f}s)")
    probes = [0, 1, D * 0.25, D * 0.5, D - 2000, D - 1000, D - 100, D - 1, D, D + 1, D + 100, D + 1000, D * 1.5, 2 * D - 50, 2 * D + 50]
    gaps, positions = [], {}
    for t in probes:
        pg.evaluate(f"document.getAnimations()[0].currentTime={t}")
        pg.wait_for_timeout(40)
        r = pg.evaluate(TRACK)
        positions[t] = r["firstItemX"]
        if r["left"] > 0.5 or r["right"] < w - 0.5:
            gaps.append((round(t), round(r["left"]), round(r["right"])))
    check(not gaps, f"{tag} strip covers the whole viewport at every probe incl. loop ends; gaps: {gaps[:3]}")
    # continuity across the restart: every item sits where it should, +-0.1px/2ms of travel
    LI = "[...document.querySelectorAll('.feature-marquee__track li')].map(li=>li.getBoundingClientRect().left).filter(x=>x>40&&x<innerWidth-40)"
    def lefts(t):
        pg.evaluate(f"document.getAnimations()[0].currentTime={t}"); pg.wait_for_timeout(40)
        return pg.evaluate(LI)
    before, after = lefts(D - 1), lefts(D + 1)
    ok = len(before) == len(after) and all(abs(x - y) < 1.0 for x, y in zip(before, after))
    check(ok, f"{tag} no jump at the restart: item positions 1ms before/after wrap differ by max {max((abs(x-y) for x,y in zip(before,after)), default=-1):.2f}px ({len(before)} vs {len(after)} items)")
    # whole-animation sanity: iteration count infinite, easing linear
    tm = pg.evaluate("(()=>{const t=document.getAnimations()[0].effect.getComputedTiming();return [t.iterations,t.easing]})()")
    check(tm[0] == "Infinity" or tm[0] == float("inf") or str(tm[0]).lower() in ("infinity", "inf"), f"{tag} infinite iterations ({tm[0]})")
    check(tm[1] == "linear", f"{tag} linear easing ({tm[1]})")
    # --- real-time run: sample the actual animation for a while, no gaps, steady speed
    pg.evaluate("document.getAnimations().forEach(a=>a.play())")
    last = None; speeds = []; bad = 0
    n = max(5, REAL_SECONDS * 2)
    for _ in range(n):
        r = pg.evaluate("(()=>{const r=document.querySelector('.feature-marquee__track').getBoundingClientRect();return [r.left,r.right,performance.now()]})()")
        if r[0] > 0.5 or r[1] < w - 0.5: bad += 1
        if last: speeds.append((last[0] - r[0]) / ((r[2] - last[2]) / 1000))
        last = r; pg.wait_for_timeout(500)
    check(bad == 0, f"{tag} real-time {REAL_SECONDS}s: no gap in {n} samples")
    good = [s for s in speeds if s > 0]
    check(len(good) >= len(speeds) - 1 and max(good) - min(good) < 6, f"{tag} real-time speed steady {min(good):.1f}-{max(good):.1f}px/s")
    # no horizontal overflow of the page
    check(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"{tag} no horizontal page overflow")
    b.close()

def overflow_checks(p):
    b = p.chromium.launch()
    for lang in ("en", "te"):
        for w, h in ((320, 640), (360, 740), (390, 844), (430, 932), (768, 1024), (1024, 768), (1280, 800), (1440, 900), (1920, 1080)):
            ctx = ctx_for(b, w, h, lang); pg = ctx.new_page()
            pg.goto(BASE + "/"); pg.wait_for_timeout(700)
            check(pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"[{lang} {w}] no horizontal overflow on load")
            hdr = pg.evaluate("(()=>{const r=document.querySelector('header').getBoundingClientRect();const nav=document.querySelector('header > div');return [r.width,[...document.querySelectorAll('header *')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.right>innerWidth+1}).length]})()")
            check(hdr[1] == 0, f"[{lang} {w}] nothing in the header sticks out of the viewport")
            if w >= 1024:
                nav_clip = pg.evaluate("[...document.querySelectorAll('header nav a')].filter(a=>a.scrollWidth>a.clientWidth+1).length")
                check(nav_clip == 0, f"[{lang} {w}] nav labels not clipped")
                act = pg.evaluate(ACTIVE)
                check(len(act) == 1, f"[{lang} {w}] one active link")
            ctx.close()
    b.close()

def run():
    with sync_playwright() as p:
        desktop_nav(p, "en"); desktop_nav(p, "te")
        reduced_nav(p); mobile_nav(p)
        for w, h in ((1920, 1080), (1280, 800), (1024, 768), (768, 1024), (390, 844), (320, 640)):
            strip_checks(p, w, h)
        strip_checks(p, 1920, 1080, "te"); strip_checks(p, 390, 844, "te")
        strip_checks(p, 1280, 800, "en", reduced=True)
        overflow_checks(p)
    print(f"TOTAL {total} FAILS {len(fails)}")
    for f in fails: print(" -", f)
    sys.exit(1 if fails else 0)

run()
