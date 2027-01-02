import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav4.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8208","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for H,sc in ((852,0),(667,0),(852,1)):
        g=b.new_context(viewport={"width":393 if H>700 else 375,"height":H},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8208/"); g.click("#tour .lk"); g.evaluate(f"(()=>{{__t.P.scroll='{sc}';localStorage.setItem('hifzloop.v1',JSON.stringify({{prefs:{{...__t.P,page:106,scroll:'{sc}'}},ranges:{{}}}}))}})()"); g.reload(); g.wait_for_timeout(600); n=[0]
        def P(t,d=350): n[0]+=1; g.wait_for_timeout(d); g.screenshot(path=f"b{H}{sc}_{n[0]}.png"); print(H,sc,t.ljust(16),g.evaluate("(()=>{const d=document.getElementById('dock'),r=d.getBoundingClientRect(),s=document.querySelector('.say')?.getBoundingClientRect();return [document.getElementById('player')?document.getElementById('whoat').innerText+' | '+[...document.querySelectorAll('.pp2 small')].map(x=>x.innerText).join('/')+' | '+document.getElementById('pbar').style.width:'no player',getComputedStyle(d).visibility,Math.round(r.height),'page '+__t.P.page,'word above bar '+(s?s.bottom<=r.top:null),document.body.className].join(' · ')})()"))
        g.click("#listen"); P("listen",900); g.click("#pnext"); P("next",700); g.click("#prep"); P("repeat 2"); g.click("#prep"); P("repeat 3"); P("after 4s",4300); g.click("#pz"); P("paused"); g.click("#pz"); P("play"); g.click("#pnext"); P("next: repeat off"); g.click("#pnext"); P("next (new page?)",900); g.click("#pback"); P("back",900); g.touchscreen.tap(180,250); P("tap: hides",600); g.touchscreen.tap(180,250); P("tap: shows",600); g.click("#who"); P("reciters"); g.click("#drop .opt >> nth=1"); P("changed",900); g.click("#pstop"); P("closed",600); g.close()
    b.close()
finally: srv.kill()
