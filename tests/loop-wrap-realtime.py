"""Watches the strip across a REAL loop restart (not a probe): jumps the animation to
8s before the end, then samples every 250ms for 20s. Fails on any gap, or if the restart is not observed exactly once."""
import re, sys
exec(open(__file__.replace("loop-wrap-realtime.py", "e2e-checkpoint12.py")).read().split("def run():")[0])
bad = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, lang in ((1920, 1080, "en"), (390, 844, "en"), (1280, 800, "te")):
        pg = ctx_for(b, w, h, lang).new_page(); pg.goto(BASE + "/"); pg.wait_for_timeout(900)
        D = pg.evaluate("document.getAnimations()[0].effect.getComputedTiming().duration")
        pg.evaluate(f"document.getAnimations()[0].currentTime={D-8000}")
        prev = None; wraps = 0; n = 0
        for _ in range(80):
            r = pg.evaluate("(()=>{const t=document.querySelector('.feature-marquee__track');const b=t.getBoundingClientRect();const x=[...t.querySelectorAll('li')].map(l=>l.getBoundingClientRect().left).filter(v=>v>20&&v<innerWidth-20);return [b.left,b.right,x,performance.now(),document.getAnimations()[0].effect.getComputedTiming().currentIteration]})()")
            n += 1
            if r[0] > 0.5 or r[1] < w - 0.5: bad.append((w, "gap", r[0], r[1]))
            if prev:
                if r[4] > prev[4]: wraps += 1
            prev = r; pg.wait_for_timeout(250)
        print(f"{w} {lang}: {n} samples, loop restarts observed: {wraps}")
        if wraps != 1: bad.append((w, "expected exactly one restart", wraps))
    b.close()
print("GAPS/PROBLEMS:", bad if bad else "none")
sys.exit(1 if bad else 0)
