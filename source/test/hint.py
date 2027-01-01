import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8163","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
exec(open('t51.py').read().split('\n')[3])
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
au=getattr(w,'audio',None); print('audio fn',bool(au))
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for H in (797,664):
        cx=b.new_context(viewport={"width":390,"height":H},has_touch=True,is_mobile=True); g=cx.new_page(); g.set_default_timeout(7000); g.on("pageerror",lambda e:print("ERR",e))
        if au: g.route("**/everyayah.com/**",au)
        g.add_init_script("window.LK=0;const rq=()=>{LK++;const l={released:false,release:async()=>{if(!l.released){l.released=true;LK--}}};return Promise.resolve(l)};Object.defineProperty(navigator,'wakeLock',{value:{request:rq}})")
        g.goto("http://localhost:8163/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1;__t.goPage(24)"); g.wait_for_timeout(300)
        hide="()=>{Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{value:false,configurable:true})}"
        st=lambda t:print(H,t,'|',g.evaluate("[document.body.className,document.getElementById('dock').innerText.replace(/\\s+/g,' ').slice(0,90),'locks '+LK,'sound '+!document.getElementById('audio').paused,document.querySelectorAll('.w.hint').length+' hints']"))
        g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(400); st("find, hide off"); g.evaluate(hide); g.wait_for_timeout(600); st("call while finding"); 
        g.evaluate("__t.home()"); g.click("#tHide"); g.evaluate("__t.goPage(24)"); g.click("#start"); g.wait_for_function("__t.S?.session"); g.evaluate(SAY,[[2,154,1],[2,154,12]]); g.wait_for_timeout(700); st("reciting hidden")
        g.click("#hintb"); g.wait_for_timeout(300); g.click("#hintb"); g.wait_for_timeout(300); st("2 hints"); g.screenshot(path=f"h{H}.png"); g.wait_for_timeout(4600); st("quiet"); g.screenshot(path=f"h{H}q.png")
        g.evaluate(SAY,[[2,154,1],[2,163,6]]); g.wait_for_timeout(900); print("  last line covered?",g.evaluate("(()=>{const a=document.querySelector('.w.here').getBoundingClientRect();return ['.stop','#hintb'].map(q=>{const b=document.querySelector(q).getBoundingClientRect();return !(a.right<b.left||a.left>b.right||a.bottom<b.top)})})()")); g.screenshot(path=f"h{H}l.png")
        g.evaluate(hide); g.wait_for_timeout(700); st("call while reciting")
        g.evaluate("__t.home()"); g.click("#listen"); g.wait_for_timeout(900); st("listening"); g.evaluate("document.getElementById('audio').pause()"); g.wait_for_timeout(300); st("phone paused it"); g.click("#listen"); g.wait_for_timeout(700); g.evaluate("__t.P") ; st("listen"); g.evaluate(hide); g.wait_for_timeout(300); st("screen locked")
        g.evaluate("__t.goPage(19)"); g.wait_for_timeout(300)
        if H==797:
            g.evaluate("__t.P.hide='0';__t.goPage(4)"); g.wait_for_timeout(300); g.screenshot(path="la4.png"); print("signs on page 4, 19:",g.evaluate("[...document.querySelectorAll('.st')].map(x=>x.textContent.trim()).join(' ')")); g.evaluate("__t.goPage(19)"); g.screenshot(path="la19.png")
            print("parts cut at 2:120:",g.evaluate("(()=>{const f=__t.flat,i=f.findIndex(w=>w.s===2&&w.a===120);return f.slice(i,i+31).map((w,k)=>w.stop?k+w.stop:w.no?k+'no':'').filter(Boolean)})()"))
        cx.close()
    b.close()
finally: srv.kill()
