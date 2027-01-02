import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8233","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
import importlib.util
wav=open('/home/claude/work/wav.py').read()
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":393,"height":852},device_scale_factor=2,has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8233/"); g.click("#tour .lk"); J=g.evaluate; g.add_script_tag(url="synth.js"); J("window.__mute=1;window.__bars=1;__t.goPage(107)"); g.wait_for_timeout(600)
    n=J("(()=>{const a=__t.flat.findIndex(w=>w.s===5&&w.a===4),s=__t.flat.findIndex(w=>w.s===5&&w.a===3);return a-s})()"); g.mouse.click(196,400); g.wait_for_timeout(300)
    bx=g.locator("#mushaf .pg .w").nth(n+3).bounding_box(); g.mouse.move(bx["x"]+5,bx["y"]+8); g.mouse.down(); g.wait_for_timeout(560); g.mouse.up(); g.wait_for_timeout(300); print(g.inner_text("#sheet").replace("\n"," | ")); g.click("#pickparts"); g.wait_for_timeout(300)
    d=lambda t:print(t,"|",g.inner_text("#status"),"|",g.inner_text("#dock").replace("\n"," ")); d("parts"); g.screenshot(path="l1.png"); print(J("JSON.stringify(__t.S.part.list)"))
    g.click("#myturn"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300); g.screenshot(path="l2.png")
    L=J("__t.S.part.list"); w=lambda i:J(f"(()=>{{const w=__t.S.words[{i}];return [w.s,w.a,w.w]}})()"); J(SAY,[w(L[0][0]),w(L[0][1]),[]]); g.wait_for_timeout(3000); d("after piece 1"); g.screenshot(path="l3.png")
    for k in range(len(L)-1): g.click("#nextpart"); g.wait_for_timeout(150)
    d("last piece"); g.click("#nextpart"); g.wait_for_timeout(200); d("joined"); g.screenshot(path="l2.png"); g.click("#myturn"); g.wait_for_function("__t.S?.round && !__t.S.round.done"); g.wait_for_timeout(500); g.screenshot(path="l3.png"); print("hidden",J("document.querySelectorAll('#mushaf .hid').length"),"Hide setting",J("__t.P.hide"))
    a=w(L[0][0]); z=w(L[-1][1]); J(SAY,[a,z,[]]); g.wait_for_timeout(3000); d("all said"); print("hidden after",J("document.querySelectorAll('#mushaf .hid').length")); g.screenshot(path="l4.png"); g.click("#myturn"); g.wait_for_timeout(600); g.click(".stop"); g.wait_for_timeout(600); d("stopped early"); print("hidden after stop",J("document.querySelectorAll('#mushaf .hid').length")); g.click("text=Close"); g.wait_for_timeout(300); print("home",J("document.body.className")); b.close()
finally: srv.kill()
