import subprocess,time,os
from playwright.sync_api import sync_playwright
import sys
srv=subprocess.Popen(["python3","-m","http.server","8151","-d",sys.argv[1]],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(viewport={"width":390,"height":797}); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8151/"); g.click("#tour .lk")
    g.evaluate("window.__bars=1;__t.goPage(100)"); g.click("#bMenu"); g.click("#golist >> text=Settings"); g.click("text=Scroll up and down"); g.click("#golist .x, #golist [aria-label=Close]"); g.wait_for_timeout(500)
    c=g.context.new_cdp_session(g); c.send("Emulation.setCPUThrottlingRate",{"rate":4})
    # a long fast flick: 9000 px a second for 3 s; each frame, is the middle of the screen empty?
    R=g.evaluate("""async()=>{const r={f:0,blank:0,slow:0,worst:0,stuck:0};let t0=performance.now(),last=t0,y=scrollY;const y0=y;while(last-t0<3000){await new Promise(requestAnimationFrame);const t=performance.now(),dt=t-last;last=t;const want=y0+(t-t0)*9;scrollTo({top:want,behavior:'instant'});if(Math.abs(scrollY-want)>2)r.stuck++;r.f++;r.worst=Math.max(r.worst,Math.round(dt));if(dt>40)r.slow++;const e=document.elementsFromPoint(195,390);if(!e.some(x=>x.classList.contains('pg')))r.blank++}r.moved=Math.round(scrollY-y0);return r}""")
    print("4x slower phone:",R); g.wait_for_timeout(900); print("rests on",g.evaluate("[__t.P.page,document.querySelectorAll('.pg').length,document.querySelector('.pg:not(.nb)').getBoundingClientRect().top]")); g.screenshot(path="/home/claude/work/fl.png")
    g.evaluate("__t.goPage(__t.P.page+2)"); g.wait_for_timeout(400); print("jump from list",g.evaluate("[__t.P.page,Math.round(document.querySelector('.pg:not(.nb)').getBoundingClientRect().top)]"))
    for n in (1,604,2): g.evaluate(f"__t.goPage({n})"); g.wait_for_timeout(300); print(n,g.evaluate("[__t.P.page,Math.round(document.querySelector('.pg:not(.nb)').getBoundingClientRect().top),Math.round(document.querySelector('.pg:not(.nb)').offsetHeight)]")); g.screenshot(path=f"/home/claude/work/fl{n}.png")
    print(g.evaluate("(async()=>{const o=[];for(const n of [3,50,106,187,300,440,582,586,600,604]){__t.goPage(n);await new Promise(r=>setTimeout(r,60));o.push(document.querySelector('.pg:not(.nb)').offsetHeight)}return o})()"))
    b.close()
finally: srv.kill()
