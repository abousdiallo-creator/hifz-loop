import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8203","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for off in (0,1):
        g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(20000); g.on("pageerror",lambda e:print("ERR",e)); seen=[]
        g.route("**/everyayah.com/**",lambda r:(seen.append(r.request.url[-10:]),r.abort() if off else w.audio(r))); g.goto("http://localhost:8203/"); g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1"); g.click("#testme"); g.click(".juzes button >> text='30'"); g.click("#gotest")
        for n in range(3):
            g.wait_for_selector("#myturn"); t=time.time(); q=g.evaluate("(()=>{const q=__t.S.test.qs[__t.S.test.i];return q.key+' first '+q.given})()"); pk=0
            while not g.evaluate("!!__t.S.round"): pk+=g.evaluate("document.querySelectorAll('.say').length>0")==True; time.sleep(.05)
            print("offline" if off else "online",q,"-> my turn after",round(time.time()-t,1),"s, word box seen",pk>0,seen[-1:]); g.click("text=Don't know"); g.wait_for_selector("#nextspot"); g.click("#nextspot")
        g.wait_for_selector("#myturn"); g.click(".stop"); g.wait_for_timeout(500); print("stop during lead:",g.inner_text("#dock").replace("\n"," ")[:80]); g.close()
    b.close()
finally: srv.kill()
