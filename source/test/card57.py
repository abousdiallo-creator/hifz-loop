import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav4.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8218","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for W,H in ((393,852),(375,667),(430,932)):
        cx=b.new_context(viewport={"width":W,"height":H},has_touch=True,is_mobile=True,device_scale_factor=2); g=cx.new_page(); cd=cx.new_cdp_session(g); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8218/"); g.click("#tour .lk"); g.evaluate("__t.goPage(106)"); g.wait_for_timeout(900)
        def T(k,pts): cd.send("Input.dispatchTouchEvent",{"type":k,"touchPoints":pts})
        def hold(y=.56 if H<700 else .45): T("touchStart",[{"x":W/2,"y":H*y}]); g.wait_for_timeout(600); T("touchEnd",[])
        def R(t):
            g.wait_for_timeout(900); r=g.evaluate("(()=>{const s=document.getElementById('sheet').getBoundingClientRect(),d=document.getElementById('dock').getBoundingClientRect();return [Math.round(s.top),Math.round(s.bottom),Math.round(d.top),s.height>0]})()"); print(W,H,t.ljust(24),"card",r[0],"to",r[1],"bar at",r[2],"gap",r[2]-r[1],"" if r[3] and 0<=r[2]-r[1]<=20 and r[0]>0 else "<<< BAD")
        hold(); R("buttons showing"); g.click("#sheet .x"); g.wait_for_timeout(300); g.touchscreen.tap(W/2,H*.4); g.wait_for_timeout(900); hold(); R("buttons hidden"); g.screenshot(path=f"/home/claude/work/c{H}.png"); g.touchscreen.tap(W/2,H*(.3 if H<700 else .62)); R("range")
        g.click("#pickhear"); g.wait_for_timeout(900); g.click("#pstop"); R("after Listen"); g.click("#sheet .x"); g.wait_for_timeout(300); g.click("#listen"); g.wait_for_timeout(900); hold(); R("held while he reads"); g.click("#pickfocus"); g.wait_for_timeout(900); hold(); R("Focus on"); g.click("#sheet .x"); g.evaluate("window.scrollBy(0,200)"); g.wait_for_timeout(300); g.touchscreen.tap(W/2,H*.4); g.wait_for_timeout(900); hold(); R("Focus, buttons hidden"); cx.close()
    b.close()
finally: srv.kill()
