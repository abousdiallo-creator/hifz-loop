import subprocess,time,os
from playwright.sync_api import sync_playwright
exec([l for l in open('/home/claude/work/corr.py').read().split('\n') if l.startswith('SAY=')][0])
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8191","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for H in (852,667):
        g=b.new_context(viewport={"width":393 if H>700 else 375,"height":H},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8191/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1;__t.P.hide='1';__t.setFocus({from:{surah:67,ayah:1},to:{surah:67,ayah:5}})"); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.session")
        g.evaluate(SAY,[[67,1,1],[67,1,9]]); g.evaluate(SAY,[[67,2,1],[67,2,11],[['omit',[67,2,5]]]]); g.evaluate(SAY,[[67,3,1],[67,3,10]])
        g.evaluate("""()=>{const r=__t.S.round,ev=(a,w,c,x,o,st='confirmed')=>r.event({type:'checker',id:a+':'+w+c,state:st,errorClass:c,location:{surah:67,ayah:a,word:w},expected:x,observed:o,occurrence:1});ev(1,8,'short_vowel','شaيءi','شaيءu');ev(1,4,'short_vowel','لمuلكu','لمuلكi','uncertain');ev(3,2,'wrong_word','خaلaقa','خaرaجa');ev(1,6,'missing_shadda','كuلi','كuلi');const S=__t.S;S.chunks=[new Int16Array(16000*20).map((_,i)=>8000*Math.sin(i/8))];}"""); print(H,"during:",g.evaluate("document.getElementById('slip').hidden"),end=' ')
        g.click(".stop"); g.wait_for_timeout(1100); k=[0]
        def P(t): 
            k[0]+=1; g.screenshot(path=f"c{H}_{k[0]}.png"); print(t.ljust(16),g.evaluate("(()=>{const s=document.getElementById('slip');if(s.hidden)return 'closed | '+document.getElementById('dock').innerText.replace(/\\s+/g,' ').slice(0,70);const a=document.querySelector('.asked')?.getBoundingClientRect(),b=s.getBoundingClientRect(),h=document.getElementById('bar').getBoundingClientRect().bottom;return s.innerText.replace(/\\s+/g,' ')+' | word in view '+(a&&a.top>=h&&a.bottom<=b.top)+' | sound '+!document.getElementById('audio').paused+' | red '+__t.S.round.miss.size+' orange '+__t.S.round.maybe.size})()"))
        P("opens by itself"); g.click("#spnext"); g.wait_for_timeout(600); P("next"); g.click("#spnext"); g.wait_for_timeout(600); P("next"); g.click("#spback"); g.wait_for_timeout(600); P("back"); g.touchscreen.tap(30,300); g.wait_for_timeout(300); P("tap outside"); g.click("#spme"); g.wait_for_timeout(300); P("hear me"); g.click("#sphis"); g.wait_for_timeout(500); P("hear him"); g.click("#spok"); g.wait_for_timeout(600); P("said it right"); g.click("#spno"); g.wait_for_timeout(600); P("my mistake"); g.click("#spno"); g.wait_for_timeout(500); P("my mistake"); g.click("#spx"); g.wait_for_timeout(300); P("close")
        g.locator(".w.miss").last.tap(); g.wait_for_timeout(600); P("tap a red word"); 
        print("  button sizes",g.evaluate("[...document.querySelectorAll('#slip button')].map(x=>{const r=x.getBoundingClientRect();return Math.round(r.width)+'x'+Math.round(r.height)}).join(' ')")); g.click("#spx"); g.click("#dock >> text=Close"); g.wait_for_timeout(300); P("back to the page"); g.close()
    b.close()
finally: srv.kill()
