"""Pixel-sampled contrast check for light text on gradients/photos, which axe cannot
evaluate. For each visible text element whose colour is white-ish, the text is
hidden, the area behind it is screenshotted, and the 95th-percentile-lightest background pixel
(near worst case for white text; single grain pixels of the noise overlay are ignored) is used to compute the WCAG contrast ratio.
Large text = >=24px, or >=18.66px bold. Thresholds: 4.5 normal, 3.0 large."""
import io, os, re, struct, zlib, sys
from PIL import Image
from playwright.sync_api import sync_playwright
BASE = os.environ.get("BASE", "http://localhost:4173")
def png(w=400,h=300):
    raw=b"".join(b"\x00"+bytes((120,170,120))*w for _ in range(h))
    def ch(t,d):
        c=struct.pack(">I",len(d))+t+d; return c+struct.pack(">I",zlib.crc32(t+d)&0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n"+ch(b"IHDR",struct.pack(">IIBBBBB",w,h,8,2,0,0,0))+ch(b"IDAT",zlib.compress(raw))+ch(b"IEND",b"")
STAND=png()
def lin(c):
    c/=255; return c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
def lum(rgb): return 0.2126*lin(rgb[0])+0.7152*lin(rgb[1])+0.0722*lin(rgb[2])
def cr(a,b):
    la,lb=sorted([lum(a),lum(b)],reverse=True); return (la+0.05)/(lb+0.05)
COLLECT="""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(e.closest('.feature-marquee,[aria-hidden=true],script,style,noscript,.sr-only'))continue;
const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
const m=cs.color.match(/[\\d.]+/g).map(Number);if(!(m[0]>200&&m[1]>200&&m[2]>200))continue;
const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<2||r.height<2)continue;
let op=1;for(let x=e;x;x=x.parentElement){op*=+getComputedStyle(x).opacity}
out.push({t:t.slice(0,40),a:(m[3]??1)*op,x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height,fs:parseFloat(cs.fontSize),fw:+cs.fontWeight})}return out}"""
bad=[];n=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for lang in ("en","te"):
      for w,h in ((1280,800),(390,844)):
        ctx=b.new_context(viewport={"width":w,"height":h},reduced_motion="reduce")
        ctx.add_init_script(f"localStorage.setItem('manani-lang','{lang}')")
        ctx.route(re.compile(r"fonts\.(googleapis|gstatic)\.com"),lambda r:r.abort())
        ctx.route(re.compile(r"/media/.*\.(png|jpe?g|webp|svg)$"),lambda r:r.fulfill(status=200,content_type="image/png",body=STAND))
        pg=ctx.new_page()
        for path in ["/","/products/zoomba"]:
            pg.goto(BASE+path);pg.wait_for_timeout(700)
            pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,70));}}");pg.wait_for_timeout(800)
            items=pg.evaluate(COLLECT)
            pg.add_style_tag(content="*{color:transparent!important;text-shadow:none!important;-webkit-text-fill-color:transparent!important}")
            pg.wait_for_timeout(200)
            full=Image.open(io.BytesIO(pg.screenshot(full_page=True))).convert("RGB")
            for it in items:
                box=(int(max(it["x"],0)),int(max(it["y"],0)),int(min(it["x"]+it["w"],full.width)),int(min(it["y"]+it["h"],full.height)))
                if box[2]<=box[0] or box[3]<=box[1]: continue
                px=list(full.crop(box).get_flattened_data() if hasattr(full,'get_flattened_data') else full.crop(box).getdata())
                srt=sorted(px,key=lum); light=srt[min(len(srt)-1,int(len(srt)*0.95))]  # 95th percentile: ignores isolated grain pixels of the noise overlay
                fg=tuple(255*it["a"]+c*(1-it["a"]) for c in light)  # white at alpha over bg
                ratio=cr(fg,light); large=it["fs"]>=24 or (it["fs"]>=18.66 and it["fw"]>=700)
                n+=1
                if ratio<(3.0 if large else 4.5):
                    bad.append((round(ratio,2),lang,w,path,it["t"],it["fs"],"large" if large else "normal"))
        ctx.close()
    b.close()
seen={}
for r in sorted(bad): seen.setdefault((r[4],r[6]),r)
print("text samples checked:",n,"| failing:",len(bad),"| distinct strings:",len(seen))
for r in list(seen.values())[:40]: print(r[0],r[1:3],r[3],repr(r[4].encode('ascii','replace').decode()),r[5],"px",r[6])
