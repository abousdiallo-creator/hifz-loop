import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav4.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8217","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8217/"); g.click("#tour .lk"); g.evaluate("__t.goPage(604)"); g.wait_for_timeout(500)
    st=lambda t:print(t.ljust(24),g.evaluate("[document.getElementById('whoat')?.innerText,document.getElementById('audio').paused,navigator.mediaSession.metadata?.title,navigator.mediaSession.playbackState]"))
    g.click("#listen"); g.wait_for_timeout(1200); st("playing"); g.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))"); g.wait_for_timeout(300); st("another app"); g.wait_for_timeout(9000); st("9 s later"); g.evaluate("document.getElementById('audio').pause()"); g.wait_for_timeout(700); st("a call pauses him"); g.evaluate("Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))"); g.click("#pz"); g.wait_for_timeout(700); st("back, tap Play"); g.click("#pz"); g.wait_for_timeout(700); st("paused by hand"); g.click("#pstop"); b.close()
finally: srv.kill()
