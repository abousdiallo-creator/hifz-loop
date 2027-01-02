# Quick pass over every screen: a stand-in reciter (silence), made-up speech, real touch drags.
import subprocess,time,struct
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8161","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
n=8000*70; WAV=b"RIFF"+struct.pack("<I",36+n)+b"WAVEfmt "+struct.pack("<IHHIIHH",16,1,1,8000,8000,1,8)+b"data"+struct.pack("<I",n)+b"\x80"*n
def audio(rt):
    h=rt.request.headers.get("range"); a=int(h.split("=")[1].split("-")[0]) if h else 0
    rt.fulfill(status=206 if h else 200,headers={"content-type":"audio/wav","accept-ranges":"bytes",**({"content-range":f"bytes {a}-{len(WAV)-1}/{len(WAV)}"} if h else {})},body=WAV[a:])
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"]); cx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True); g=cx.new_page(); g.set_default_timeout(9000); cdp=cx.new_cdp_session(g)
    g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",audio); g.goto("http://localhost:8161/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#start"); g.evaluate("window.__mute=1;window.__bars=1")
    def D(t): g.wait_for_timeout(250); print(t,"|",g.inner_text("#status").strip(),"|",g.inner_text("#dock").replace("\n"," / ")[:140],"| bar:",(g.inner_text("#goto") if g.is_visible("#goto") else "-"),"| top" if g.is_visible("#bar") else "| live")
    N=[0]
    def shot(): N[0]+=1; g.screenshot(path=f"u{N[0]}.png")
    say=lambda f,t,e=None:g.evaluate(SAY,[f,t,e or []])
    def drag(a,z,steps=8,hold=False):
        cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":a,"y":420}]})
        for i in range(1,steps+1): cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":a+(z-a)*i/steps,"y":420}]}); g.wait_for_timeout(16)
        if not hold: cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]}); g.wait_for_timeout(60); print("swipe hides bars",g.evaluate("document.body.classList.contains('bare')")); g.evaluate("document.body.classList.remove('bare')")
    g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1"); bars=lambda:g.evaluate("document.body.classList.remove('bare','tight')"); g.evaluate("__t.goPage(3)")
    for a,z,t in ((100,300,"right"),(300,260,"small"),(300,90,"left")): drag(a,z); g.wait_for_timeout(600); bars(); D("drag "+t)
    g.click("#start"); g.wait_for_function("__t.S?.session"); say([2,30,1],[2,30,12]); g.wait_for_timeout(500); D("found it"); say([2,30,1],[2,31,8]); g.evaluate("()=>{const r=__t.S.round;r.mark(3,'self');r.mark(5,'self')}"); g.click(".stop"); g.wait_for_timeout(900); g.evaluate("document.getElementById('spx')?.offsetParent!==undefined&&!document.getElementById('slip').hidden&&document.getElementById('spx').click()"); D("stopped free"); g.click("#drill"); D("focus on mistakes")
    g.click("#start"); g.wait_for_function("__t.S?.session"); say([2,30,1],[2,30,28]); g.wait_for_timeout(1500)
    if g.locator(".stop").count(): g.click(".stop")
    D("focus done"); g.click("#dock >> text=Close"); g.click("#goto i"); D("free again")
    g.evaluate("__t.setFocus({from:{surah:112,ayah:1},to:{surah:112,ayah:1}},undefined,true)"); g.click("#start"); g.wait_for_function("__t.S?.session"); say([112,1,1],[112,1,4]); g.wait_for_timeout(2600); D("repeat countdown"); g.wait_for_timeout(5000); D("went again"); g.click(".stop"); g.wait_for_timeout(300); g.wait_for_timeout(900); g.evaluate("document.getElementById('spx')?.offsetParent!==undefined&&!document.getElementById('slip').hidden&&document.getElementById('spx').click()"); g.click("#dock >> text=Close"); g.evaluate("__t.clearFocus()")
    g.evaluate("__t.goPage(603);__t.P.first='1'"); g.click("#start"); g.wait_for_selector("#myturn"); D("reciter first"); g.click("#myturn"); g.wait_for_function("__t.S?.session"); D("my turn"); g.click(".stop"); g.wait_for_timeout(300); g.wait_for_timeout(900); g.evaluate("document.getElementById('spx')?.offsetParent!==undefined&&!document.getElementById('slip').hidden&&document.getElementById('spx').click()"); g.click("#dock >> text=Close"); g.evaluate("__t.P.first='0'")
    g.click("#listen"); g.wait_for_timeout(1500); D("listening")
    for _ in range(20):
        if "604" in g.inner_text("#goto"): break
        g.evaluate("document.getElementById('audio').onended()"); g.wait_for_timeout(120)
    g.wait_for_timeout(700); D("turned the page"); g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()"); g.wait_for_timeout(300); g.click("#tHide"); print("hid",g.locator(".w.hid").count(),"of",g.locator(".w").count()); g.click("#tHide")
    g.click("#bMenu"); g.click(".tb >> text=Test me"); g.click(".many .tabs >> text=10"); g.click("#golist .tabs >> text=Surah"); g.select_option("[aria-label='From surah']","67"); g.select_option("[aria-label='To surah']","67"); g.click("#gotest"); g.wait_for_function("__t.S?.session"); D("test"); g.click("#dunno"); g.wait_for_selector("#nextspot"); g.click("#nextspot"); g.wait_for_timeout(500); g.click(".stop"); g.wait_for_timeout(900); g.evaluate("document.getElementById('spx')?.offsetParent!==undefined&&!document.getElementById('slip').hidden&&document.getElementById('spx').click()"); D("test over"); g.click(".spots button"); D("revise it"); g.click("#goto i")
    g.evaluate("()=>{const d=new Date().toLocaleDateString('en-CA');for(let a=1;a<9;a++)__t.db.ranges['x'+a]={range:{from:{surah:36,ayah:a*5},to:{surah:36,ayah:a*5+4}},step:0,due:a<2?'2026-01-01':'2099-01-01',misses:a%3,last:d};__t.clearFocus()}"); D("due "+g.inner_text("#rounds")); g.click("#bMenu"); g.click(".tb >> text=Saved"); g.wait_for_timeout(300); g.screenshot(path="/home/claude/work/saved.png"); k=g.locator(".sv").count(); q=g.locator(".sv").nth(0).bounding_box(); g.mouse.move(q["x"]+250,q["y"]+25); g.mouse.down(); g.mouse.move(q["x"]+100,q["y"]+26,steps=6); g.mouse.up(); g.wait_for_timeout(350); g.click(".sv:nth-child(1) .del"); print("saved",k,"after delete",g.evaluate("Object.keys(__t.db.ranges).length")); g.click(".undo"); print("undone",g.evaluate("Object.keys(__t.db.ranges).length")); g.click(".sv:nth-child(3) .nm"); D("opened saved"); g.reload(); g.wait_for_selector("#start"); D("after reload"); b.close()
srv.kill()
