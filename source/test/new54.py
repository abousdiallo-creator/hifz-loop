import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8204","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(15000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8204/"); g.click("#tour .lk"); g.evaluate("window.__bars=1;__t.goPage(42)"); g.wait_for_timeout(400)
    at=lambda:g.evaluate("(()=>{const s=document.querySelector('.say');return s?[...document.querySelectorAll('#mushaf .w')].indexOf(s):-1})()"); who=lambda:g.inner_text("#who b") if g.locator("#who").count() else None
    g.click("#listen"); g.wait_for_function("(()=>{const s=document.querySelector('.say');return s&&[...document.querySelectorAll('#mushaf .w')].indexOf(s)>=63})()"); print("word",at(),who()); g.click("#who"); g.wait_for_timeout(200); print("menu",g.evaluate("[...document.querySelectorAll('#drop .opt')].map(x=>x.innerText).join('/')").replace("\n"," ")[:160]); B=at(); g.click("#drop .opt >> nth=1"); l=[]
    for _ in range(45): l.append(at()); time.sleep(.1)
    print("before",B,"after change",l,who()); g.click("#pstop"); g.wait_for_timeout(300)
    g.evaluate("__t.setFocus({from:{surah:67,ayah:1},to:{surah:67,ayah:5}})"); g.wait_for_timeout(300); print(g.inner_text("#goto")); g.click("#bMenu"); g.click("#golist .tb >> text=List"); g.click("#golist .tabs >> text=Surah"); g.click("#golist >> text=Al-Kahf"); g.wait_for_timeout(500); print("after list:",g.inner_text("#goto"),g.evaluate("JSON.stringify(__t.P.focus)")); b.close()
finally: srv.kill()
