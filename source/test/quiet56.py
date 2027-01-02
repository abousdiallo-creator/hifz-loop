import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav4.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
import wave as W_; f=W_.open('/tmp/silence.wav','w'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(48000); f.writeframes(b'\0\0'*48000*5); f.close()
srv=subprocess.Popen(["python3","-m","http.server","8213","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--use-file-for-fake-audio-capture=/tmp/silence.wav"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.set_default_timeout(25000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio)
    g.add_init_script("window.__wl=0;const o=navigator.wakeLock&&navigator.wakeLock.request.bind(navigator.wakeLock);if(o)navigator.wakeLock.request=async t=>{const l=await o(t);window.__wl++;window.__lk=l;return l}")
    g.goto("http://localhost:8213/"); g.click("#tour .lk"); g.wait_for_timeout(500); print("screen lock held while only reading:",g.evaluate("[__wl,window.__lk&&!__lk.released]"))
    st=lambda:g.evaluate("[document.body.className,document.getElementById('dock').innerText.replace(/\\s+/g,' '),document.getElementById('veil').hidden,document.getElementById('toast')?.innerText]")
    g.click("#start"); seen=set(); t=time.time(); end=None
    while time.time()-t<50:
        x=st(); seen.add(x[1]+("" if x[2] else " [POP-UP]")); 
        if "rest" in x[0] and time.time()-t>5: end=time.time()-t; break
        time.sleep(.15)
    print("finding: stopped after",end and round(end,1),"s",seen,st()[3]); g.evaluate("__t.P.focus={from:{surah:112,ayah:1},to:{surah:112,ayah:4},name:'x',by:'ayah'};__t.goPage(604)"); g.wait_for_timeout(600); g.click("#start"); seen=set(); t=time.time(); end=None
    while time.time()-t<50:
        x=st(); seen.add(x[1]+("" if x[2] else " [POP-UP]"))
        if time.time()-t>8 and "slim" not in x[0]: end=time.time()-t; break
        time.sleep(.15)
    g.screenshot(path="q1.png"); print("reciting: stopped after",end and round(end,1),"s",seen,st()[3])
    g.click("#dock >> text=Close") if g.locator("#dock >> text=Close").count() else 0; g.evaluate("__t.P.focus=null;__t.goPage(1)"); g.evaluate("document.body.classList.remove('bare')"); g.click("#testme"); g.click(".juzes button >> text='30'"); g.click("#gotest"); g.wait_for_selector("#myturn"); L=[]; t=time.time()
    while time.time()-t<12:
        L.append(g.evaluate("[!!__t.S.mic,!document.getElementById('audio').paused,!!__t.S.round,document.getElementById('audio').muted]")); time.sleep(.1)
        if L[-1][2]: break
    out=[]; [out.append(x) for x in L if not out or out[-1]!=x]; print("test [mic, sound, their turn, muted]:",out); b.close()
finally: srv.kill()
