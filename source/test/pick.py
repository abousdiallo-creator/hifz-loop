import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8150","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome"); g=b.new_context(viewport={"width":1100,"height":800}).new_page(); g.set_default_timeout(5000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8150/"); g.click("#tour .lk"); g.evaluate("window.__mute=1;__t.goPage(24)"); g.wait_for_timeout(900)
    W=lambda s,a,k:g.evaluate("([s,a,k])=>{const f=__t.flat;return f.findIndex(w=>w.s===s&&w.a===a)-f.findIndex(w=>w.s===2&&w.a===154)+k}",[s,a,k])
    w=lambda i:g.locator("#mushaf .w,#mushaf .o").nth(i)
    T=lambda:g.inner_text("#sheet").replace("\n"," / ")
    w(W(2,158,2)).click(); print(T()); g.screenshot(path="/tmp/q0.png")
    w(W(2,156,2)).click(); print(T(),"| parts off:",g.is_disabled("#inparts")); w(W(2,157,1)).click(); print(T()); g.click("#sheet [aria-label=Close]"); print("shut",not g.is_visible("#sheet"))
    w(W(2,163,2)).click(); g.wait_for_timeout(100); print("low ayah",T()); g.click("#pickfocus"); print("focus",g.inner_text("#fbar")); w(W(2,158,2)).click(); print("other ayah while in focus",T()); g.click("#inparts"); g.wait_for_timeout(600)
    D=lambda:print(g.inner_text("#status"),"|",g.inner_text("#dock").replace("\n"," / "),"| dark",g.evaluate("[...document.querySelectorAll('#mushaf .w')].filter(x=>x.className.trim()==='w').length")); D(); g.screenshot(path="/tmp/q1.png")
    w(W(2,158,9)).click(); D(); g.click("#nextpart"); D(); g.click("text=My own piece"); D(); w(W(2,158,6)).click(); D(); w(W(2,158,10)).click(); D(); g.wait_for_timeout(200); g.screenshot(path="/tmp/q2.png"); g.click("text=At the stop signs"); D(); g.click("#dock >> text=Close"); print("home",g.is_visible("#start"))
    b.close()
finally: srv.kill()
