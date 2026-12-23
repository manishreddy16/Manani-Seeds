import re, json, sys, urllib.parse, struct, zlib
from playwright.sync_api import sync_playwright
BASE="http://localhost:4173"
import os
WIDTHS=[int(x) for x in os.environ.get("W","360,390,430,768,1024,1280,1440,1920").split(",")]
HEIGHT={320:640,360:740,390:844,430:932,768:1024,1024:768,1280:800,1440:900,1920:1080}
PRODUCTS=[("zoomba","ZOOMBA"),("manani-666","MANANI-666"),("rudraksha","MANANI RUDHRAKSHA"),("chota-zoomba","Chota Zoomba"),("bhoomi","BHOOMI"),("agoda","AGODA")]
def png(w=40,h=40,rgb=(120,170,120)):
    raw=b''.join(b'\x00'+bytes(rgb)*w for _ in range(h))
    def ch(t,d):
        c=struct.pack(">I",len(d))+t+d
        return c+struct.pack(">I",zlib.crc32(t+d)&0xffffffff)
    return b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack(">IIBBBBB",w,h,8,2,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b'')
STAND=png(400,300)
total=0; fails=[]; 
def check(cond,msg):
    global total
    total+=1
    if not cond: fails.append(msg)
OVERFLOW_JS="""()=>{
 const de=document.documentElement; const bad=[];
 if(de.scrollWidth>de.clientWidth+1) bad.push('page-x-overflow '+de.scrollWidth+'>'+de.clientWidth);
 const vw=de.clientWidth;
 document.querySelectorAll('h1,h2,h3,h4,p,a,button,label,span,li,legend,figcaption').forEach(e=>{
   const r=e.getBoundingClientRect(); if(!r.width||!r.height) return;
   const cs=getComputedStyle(e); if(cs.visibility==='hidden'||cs.display==='none') return;
   if(e.closest('[aria-hidden="true"]')) return; if(/(^|\\s)(lg:)?sr-only/.test(e.className||'')||cs.clip==='rect(0px, 0px, 0px, 0px)'||cs.position==='absolute'&&r.width<=1.5) return;
   if(e.children.length===0 && e.textContent.trim() && (e.scrollWidth>e.clientWidth+2) && cs.overflowX!=='visible' && cs.overflowX!=='auto' && cs.overflowX!=='scroll')
      bad.push('text-clipped:'+e.textContent.trim().slice(0,40));
   if(e.closest('[class*="overflow-x-auto"]')||e.closest('.marquee')||e.closest('[class*="marquee"]')) return;
   const rg=document.createRange(); rg.selectNodeContents(e); const tr=[...rg.getClientRects()].reduce((m,x)=>Math.max(m,x.right),0); if(tr>vw+2 && r.left<vw && e.textContent.trim() && !e.closest('[data-allow-offscreen]')) bad.push('beyond-viewport:'+e.tagName+':'+e.textContent.trim().slice(0,30)+':'+Math.round(tr));
 });
 return bad;}"""
def run(lang,w,pw):
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={"width":w,"height":HEIGHT[w]},locale="te-IN" if lang=="te" else "en-IN")
    ctx.add_init_script("""if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');localStorage.setItem('manani-lang','%s');}
      window.__opened=[];window.open=(u)=>{window.__opened.push(u);return null;};
      document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a');if(a&&a.dataset.x!=='1'&&(a.href.startsWith('https://wa.me')||a.href.startsWith('mailto:'))&&!a.closest('[data-keep]')){window.__opened.push(a.href);e.preventDefault();}},true);"""%lang)
    # stand-in images only (not shipped)
    ctx.route(re.compile(r"/media/.*\.(png|jpe?g|webp|svg)$"),lambda r:r.fulfill(status=200,content_type="image/png",body=STAND))
    ctx.route(re.compile(r"/media/videos/.*"),lambda r:r.fulfill(status=404,body=""))
    ctx.route(re.compile(r"fonts\.(googleapis|gstatic)\.com"),lambda r:r.abort())
    pg=ctx.new_page(); errs=[]; cons=[]; bad4=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.on("console",lambda m:cons.append(m.text) if m.type=="error" else None)
    pg.on("response",lambda r:bad4.append((r.status,r.url)) if r.status>=400 and "/media/videos" not in r.url else None)
    tag=f"[{lang}@{w}]"
    def scroll_all():
        pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,40));}window.scrollTo(0,0)}")
        pg.wait_for_timeout(300)
    # HOME
    pg.goto(BASE+"/"); pg.wait_for_timeout(700); scroll_all()
    check(pg.evaluate("document.documentElement.lang")==lang,f"{tag} html lang")
    ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} home layout {ov[:4]}")
    title=pg.title(); 
    check(("MANANI SEEDS" in title) if lang=="te" else title.startswith("Manani Seeds"),f"{tag} home title {title}")
    desc=pg.evaluate("document.querySelector('meta[name=description]').content")
    check(bool(re.search(r"[\u0C00-\u0C7F]",desc))==(lang=="te"),f"{tag} meta description language")
    # product cards order
    names=pg.evaluate("""()=>[...document.querySelectorAll('#products a[href^="/products/"]')].map(a=>a.getAttribute('href')).filter((h,i,arr)=>arr.indexOf(h)===i)""")
    check(names==["/products/"+s for s,_ in PRODUCTS],f"{tag} product order {names}")
    body=pg.inner_text("body")
    check("coming soon" not in body.lower() and "త్వరలో" not in body,f"{tag} coming soon text")
    # section presence
    for sid in ["about","products","gallery","contact"]:
        check(pg.locator("#"+sid).count()>=1,f"{tag} section #{sid}")
    # internal links valid
    hrefs=pg.evaluate("[...new Set([...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')))]")
    for h in hrefs:
        if h.startswith("/"):
            path=h.split("#")[0]
            check(path in ["","/"] or path in ["/products/"+s for s,_ in PRODUCTS],f"{tag} unknown internal link {h}")
        elif h.startswith("#"):
            check(h=="#" or pg.locator(h).count()>=1,f"{tag} anchor target {h}")
    # mobile menu
    if w<1024:
        btn=pg.locator('button[aria-controls="mobile-nav"]')
        check(btn.count()==1,f"{tag} hamburger")
        if btn.count():
            btn.click(); pg.wait_for_timeout(350)
            check(pg.locator("#mobile-nav").is_visible(),f"{tag} mobile nav visible")
            ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} mobile menu layout {ov[:3]}")
            vis_switch=pg.locator('#mobile-nav [role=group] button').count()
            check(vis_switch==2,f"{tag} switcher in mobile menu")
            lab=pg.locator('button[aria-controls="mobile-nav"]').get_attribute("aria-label")
            check(bool(re.search(r"[\u0C00-\u0C7F]",lab or ""))==(lang=="te"),f"{tag} menu button label '{lab}'")
            btn.click(); pg.wait_for_timeout(250)
    # language switcher + persistence (only a subset of widths for reload, but cheap)
    other="te" if lang=="en" else "en"
    sw=pg.locator('header [role=group] button, nav [role=group] button').filter(has_text="తెలుగు" if other=="te" else "EN")
    if w>=768:
        sw.first.click(); pg.wait_for_timeout(300)
        check(pg.evaluate("localStorage.getItem('manani-lang')")==other,f"{tag} switch to {other} stored")
        check(pg.evaluate("document.documentElement.lang")==other,f"{tag} html lang after switch")
        pg.reload(); pg.wait_for_timeout(500)
        check(pg.evaluate("document.documentElement.lang")==other,f"{tag} persists after reload")
        pg.goto(BASE+"/products/bhoomi"); pg.wait_for_timeout(400)
        check(pg.evaluate("document.documentElement.lang")==other,f"{tag} persists on product nav")
        # back
        pg.evaluate("localStorage.setItem('manani-lang','%s')"%lang); pg.reload(); pg.wait_for_timeout(400)
        pg.goto(BASE+"/"); pg.wait_for_timeout(500)
    # gallery + lightbox
    pg.locator("#gallery").scroll_into_view_if_needed(); pg.wait_for_timeout(500)
    figs=pg.locator('#gallery button[aria-label]').filter(has=pg.locator("img"))
    n=figs.count(); check(n>=1,f"{tag} gallery figure buttons ({n})")
    if n:
        lab=figs.first.get_attribute("aria-label")
        check(bool(re.search(r"[\u0C00-\u0C7F]",lab or ""))==(lang=="te"),f"{tag} gallery plate label '{lab}'")
        figs.first.click(); pg.wait_for_timeout(500)
        dlg=pg.locator('[role=dialog]'); check(dlg.count()==1,f"{tag} lightbox opens")
        if dlg.count():
            dl=dlg.get_attribute("aria-label"); 
            check(bool(re.search(r"[\u0C00-\u0C7F]",dl or ""))==(lang=="te"),f"{tag} dialog label {dl}")
            labels=pg.evaluate("[...document.querySelectorAll('[role=dialog] [aria-label]')].map(e=>e.getAttribute('aria-label'))")
            for l in labels:
                if lang=="te": check(bool(re.search(r"[\u0C00-\u0C7F]",l)),f"{tag} lightbox label not Telugu: {l}")
            ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} lightbox layout {ov[:3]}")
            nxt=dlg.locator('button[aria-label]').filter(has=pg.locator("svg")).all()
            nb=[x for x in nxt if x.get_attribute("aria-label") in ("Next photo","తదుపరి ఫోటో") and x.is_visible()]
            if nb:
                before=pg.inner_text('[role=dialog]'); nb[0].click(); pg.wait_for_timeout(350)
                check(pg.inner_text('[role=dialog]')!=before,f"{tag} lightbox next changes")
            pg.keyboard.press("Escape"); pg.wait_for_timeout(1200)
            check(pg.locator('[role=dialog]').count()==0,f"{tag} lightbox Escape closes")
    # contact form
    pg.locator("#contact").scroll_into_view_if_needed(); pg.wait_for_timeout(400)
    wa_btn=pg.locator("form button").filter(has_text="WhatsApp").first
    check(wa_btn.count()==1,f"{tag} form WhatsApp button")
    wa_btn.click(); pg.wait_for_timeout(300)
    alert=pg.locator("form [role=alert]")
    check(alert.count()>=1,f"{tag} validation alert shown")
    if alert.count():
        at=alert.first.inner_text()
        check(bool(re.search(r"[\u0C00-\u0C7F]",at))==(lang=="te"),f"{tag} validation text '{at[:50]}'")
    check(pg.evaluate("window.__opened.length")==0,f"{tag} nothing opened when invalid")
    pg.locator('input[autocomplete=name]').fill("Ravi Kumar")
    pg.locator('input[type=tel]').fill("98765 43210")
    pg.locator("textarea").fill("Need seeds for 5 acres")
    wa_btn.click(); pg.wait_for_timeout(400)
    op=pg.evaluate("window.__opened")
    check(len(op)==1 and op[0].startswith("https://wa.me/"),f"{tag} wa link {op}")
    if op:
        txt=urllib.parse.unquote(op[0].split("text=",1)[1])
        check("Ravi Kumar" in txt and "9876543210" in txt.replace(" ","").replace("+91","")[-12:]+"9876543210"[:0] or "98765" in txt,f"{tag} wa text has data")
        check(bool(re.search(r"[\u0C00-\u0C7F]",txt))==(lang=="te"),f"{tag} wa text language: {txt[:60]!r}")
    # email draft
    mail=pg.locator("form button").filter(has_text=re.compile("email|ఈమెయిల్",re.I)).first
    mail.click(); pg.wait_for_timeout(400)
    ml=pg.evaluate("[...document.querySelectorAll('form a[href^=\"mailto:\"]')].map(a=>a.getAttribute('href'))")
    check(len(ml)>=1,f"{tag} mailto link generated")
    if ml:
        sub=urllib.parse.unquote(ml[0].split("subject=",1)[1].split("&")[0]) if "subject=" in ml[0] else ""
        body_=urllib.parse.unquote(ml[0].split("body=",1)[1]) if "body=" in ml[0] else ""
        check(bool(re.search(r"[\u0C00-\u0C7F]",sub+body_))==(lang=="te"),f"{tag} mail language {sub[:40]!r}")
        check("Ravi Kumar" in body_,f"{tag} mail body name")
    ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} contact after send {ov[:3]}")
    # footer
    foot=pg.locator("footer").inner_text()
    check(("సర్వ హక్కులు రక్షితం" in foot)==(lang=="te"),f"{tag} footer rights text")
    check(("All rights reserved" in foot)==(lang=="en"),f"{tag} footer EN rights")
    # product pages (direct load)
    for slug,name in PRODUCTS:
        pg.goto(BASE+"/products/"+slug); pg.wait_for_timeout(500); scroll_all()
        check(pg.evaluate("document.documentElement.lang")==lang,f"{tag} {slug} lang")
        h1=pg.locator("h1").first.inner_text()
        check(name.split(" – ")[0] in h1,f"{tag} {slug} h1 '{h1}'")
        ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} {slug} layout {ov[:3]}")
        t=pg.title(); check(name.upper() in t.upper() or "AGODA" in t,f"{tag} {slug} title {t}")
        broken=pg.evaluate("[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src)")
        check(not broken,f"{tag} {slug} broken images {broken[:2]}")
        if lang=="te":
            txt=pg.inner_text("main"); stripped=re.sub(r"MANANI|Manani|SEEDS|ZOOMBA|RUDRAKSHA|RUDHRAKSHA|CHOTA|Chota|Zoomba|BHOOMI|AGODA|WhatsApp|kg|\d+","",txt)
            check(not re.search(r"[A-Za-z]{2,}",stripped),f"{tag} {slug} latin text: {re.findall(r'[A-Za-z]{2,}[A-Za-z ]*',stripped)[:5]}")
        check(pg.locator('a[href^="https://wa.me"]').count()>=1,f"{tag} {slug} wa cta")
    # 404 + old redirects
    for old,dest in [("/products/rudhraksha","/products/rudraksha"),("/products/maize","/products/agoda")]:
        pg.goto(BASE+old); pg.wait_for_timeout(500)
        check(pg.url.endswith(dest),f"{tag} redirect {old} -> {pg.url}")
    pg.goto(BASE+"/does-not-exist"); pg.wait_for_timeout(400)
    b4=pg.inner_text("main")
    check("404" in b4,f"{tag} 404 page")
    check(bool(re.search(r"[\u0C00-\u0C7F]",b4))==(lang=="te"),f"{tag} 404 language")
    ov=pg.evaluate(OVERFLOW_JS); check(not ov,f"{tag} 404 layout {ov[:3]}")
    check(not errs,f"{tag} page errors {errs[:2]}")
    check(not [c for c in cons if "Failed to load resource" not in c],f"{tag} console errors {cons[:2]}")
    check(not bad4,f"{tag} 4xx responses {bad4[:3]}")
    b.close()
with sync_playwright() as p:
    for lang in sys.argv[1].split(","):
        for w in WIDTHS:
            try: run(lang,w,p)
            except Exception as e: fails.append(f"[{lang}@{w}] EXCEPTION {type(e).__name__}: {str(e)[:300]}")
            print(lang,w,"done",total,"checks",len(fails),"fails",flush=True)
print("TOTAL",total,"FAILS",len(fails))
for f in fails: print(" -",f)
