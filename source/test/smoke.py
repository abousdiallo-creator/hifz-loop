import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8124","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
CNT="()=>({hid:document.querySelectorAll('.w.hid').length,all:document.querySelectorAll('.w').length,here:document.querySelector('.w.here')?.textContent,miss:document.querySelectorAll('.w.miss').length,status:status.textContent||document.getElementById('status').textContent,dock:document.getElementById('dock').innerText.replace(/\\n+/g,' | '),pick:[surah.value,from.value,to.value]})"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"]); g=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2).new_page()
    g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8124/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#find"); g.wait_for_timeout(500); g.screenshot(path="s_idle.png")
    g.click("#find"); g.wait_for_selector("text=Recite from anywhere"); g.wait_for_timeout(1500); print("mic+search runs"); g.click("text=Stop"); g.evaluate("()=>{window.__mute=1}"); g.click("#find"); g.wait_for_selector("text=Recite from anywhere"); g.wait_for_timeout(300)
    g.evaluate(SAY,[[2,8,1],[2,8,11]]); g.wait_for_timeout(500); print("FOUND",g.evaluate(CNT)); g.evaluate(SAY,[[2,8,1],[2,8,11]]); g.wait_for_timeout(200); print("on it",g.evaluate(CNT)); g.screenshot(path="s_found.png")
    g.click("text=I'm done"); g.wait_for_selector(".verdict"); print("DONE",g.evaluate(CNT)); g.click("text=Say it again"); g.wait_for_timeout(600); print("AGAIN",g.evaluate(CNT)); g.click("text=I'm done"); g.wait_for_timeout(800); g.click("text=Stop"); g.click("#tFirst") if g.get_attribute("#tFirst","aria-checked")=="true" else None; g.click("#start"); g.wait_for_timeout(900); print("NORMAL START",g.evaluate(CNT)); b.close()
srv.kill()
