import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8240","-d",sys.argv[1]],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(20000); g.on("pageerror",lambda e:print("ERR",e))
    def slow(r): w.audio(r)
    g.route("**/everyayah.com/**",slow); g.add_init_script("""const f0=window.fetch;window.NET=[];window.fetch=async(u,o)=>{const t=typeof u==='string'?u:u.url;if(t.includes('everyayah')){NET.push(Math.round(performance.now())+t.slice(-11));await new Promise(r=>setTimeout(r,700))}if(t.includes('.onnx'))await new Promise(r=>setTimeout(r,800));return f0(u,o)}"""); g.goto("http://localhost:8240/"); g.click("#tour .lk")
    g.evaluate("""()=>{window.__mute=1;window.__bars=1;window.LOG=[];let seen=null;const a=document.getElementById('audio');a.addEventListener('playing',()=>{if(!a.src.startsWith('data:')&&seen){LOG.push(Math.round(performance.now()-seen));seen=null}});let was=false;new MutationObserver(()=>{const on=!!document.querySelector('#myturn');if(on&&!was)seen=performance.now();was=on}).observe(document.getElementById('dock'),{childList:true,subtree:true})}""")
    g.click("#testme"); g.click(".juzes button >> text='30'"); g.click("#gotest"); t=0
    for n in range(4):
        g.wait_for_selector("#myturn"); g.wait_for_function("!!__t.S.round && !__t.S.round.done"); tx=g.inner_text("#dock").replace("\n"," ")[:50]; g.click("text=Don't know"); g.wait_for_selector("#nextspot"); g.wait_for_timeout(600); g.click("#nextspot")
    g.wait_for_timeout(2500); print("ms from spot shown to voice:",g.evaluate("LOG"),g.evaluate("NET.slice(0,9)")); b.close()
finally: srv.kill()
