# Quick pass over every screen: a stand-in reciter (silence), made-up speech, real touch drags.
import subprocess,time,struct
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8140","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
n=8000*70; WAV=b"RIFF"+struct.pack("<I",36+n)+b"WAVEfmt "+struct.pack("<IHHIIHH",16,1,1,8000,8000,1,8)+b"data"+struct.pack("<I",n)+b"\x80"*n
def audio(rt):
    h=rt.request.headers.get("range"); a=int(h.split("=")[1].split("-")[0]) if h else 0
    rt.fulfill(status=206 if h else 200,headers={"content-type":"audio/wav","accept-ranges":"bytes",**({"content-range":f"bytes {a}-{len(WAV)-1}/{len(WAV)}"} if h else {})},body=WAV[a:])
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"]); cx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True); g=cx.new_page(); g.set_default_timeout(9000); cdp=cx.new_cdp_session(g)
    g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",audio); g.goto("http://localhost:8140/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#start"); g.evaluate("window.__mute=1;window.__bars=1")
    def D(t): g.wait_for_timeout(250); print(t,"|",g.inner_text("#status").strip(),"|",g.inner_text("#dock").replace("\n"," / ")[:140],"| bar:",g.inner_text("#fbar").replace("\n"," / ") if g.is_visible("#fbar") else "-","| top" if g.is_visible("#bar") else "| live")
    N=[0]
    def shot(): N[0]+=1; g.screenshot(path=f"u{N[0]}.png")
    say=lambda f,t,e=None:g.evaluate(SAY,[f,t,e or []])
    def drag(a,z,steps=8,hold=False):
        cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":a,"y":420}]})
        for i in range(1,steps+1): cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":a+(z-a)*i/steps,"y":420}]}); g.wait_for_timeout(16)
        if not hold: cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]}); g.wait_for_timeout(60); print("swipe hides bars",g.evaluate("document.body.classList.contains('bare')")); g.evaluate("document.body.classList.remove('bare')")
    g.wait_for_selector("#tour .wide"); shot(); print("TOUR",g.inner_text("#tour h3")); g.click("#tour .wide")
    for _ in range(7): print("TOUR",g.inner_text("#tour h3"),g.evaluate("(()=>{const h=document.querySelector('.hole').getBoundingClientRect(),b=document.querySelector('.bub').getBoundingClientRect();return [Math.round(h.left),Math.round(h.top),b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight]})()")); g.click("#tour .nx")
    g.wait_for_timeout(250); shot(); g.click("#tour .wide"); g.wait_for_function("__t.S?.session"); D("TOUR try it"); say([1,1,1],[1,2,4]); g.wait_for_timeout(200); print("TOUR here",g.inner_text(".w.here")); g.click(".stop"); g.wait_for_timeout(300); g.click("#dock >> text=Close"); g.click("#unfocus"); g.reload(); g.add_script_tag(url="synth.js"); g.wait_for_selector("#start"); g.evaluate("window.__mute=1;window.__bars=1"); g.wait_for_timeout(400); print("TOUR again after reload:",g.is_visible("#tour")); g.click("#bMenu"); g.click("#drop >> text=Show me around"); print("TOUR from menu:",g.inner_text("#tour h3")); g.click("#tour .lk"); N[0]-=2
    D("open"); print("fits",g.evaluate("()=>{const d=document.getElementById('dock').offsetTop,l=[...document.querySelectorAll('.ln')];return [l.filter(x=>x.getBoundingClientRect().bottom<=d).length,l.length]}")); g.evaluate("__t.goPage(3)"); g.wait_for_timeout(300); shot()
    drag(100,300,hold=True); g.wait_for_timeout(80); print("mid drag pages",g.locator(".pg").count(),g.evaluate("document.getElementById('mushaf').style.transform")); shot(); cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]}); g.wait_for_timeout(500); g.evaluate("document.body.classList.remove('bare')"); D("dragged right"); print("left over",g.locator(".ghost").count(),g.locator(".pg").count())
    drag(300,260); g.wait_for_timeout(450); D("small drag, slides back"); drag(300,90); g.wait_for_timeout(500); D("dragged left"); g.click("#next"); g.wait_for_timeout(90); print("arrow mid-slide",g.evaluate("getComputedStyle(document.getElementById('mushaf')).transform")); g.wait_for_timeout(450); g.click("#prev"); g.wait_for_timeout(500); D("arrows")
    g.click("#goto"); g.wait_for_timeout(200); shot(); g.click(".gr:nth-child(5)"); g.evaluate("document.body.classList.remove('bare')"); D("go to surah 5"); print("fits 106",g.evaluate("()=>{const d=document.getElementById('dock').offsetTop,l=[...document.querySelectorAll('.ln')];return [l.filter(x=>x.getBoundingClientRect().bottom<=d).length,l.length]}")); shot(); g.evaluate("__t.goPage(3)")
    g.click("#tFirst"); g.wait_for_timeout(250); shot(); g.click("#first"); print("reciter on",g.get_attribute("#tFirst","aria-pressed"),g.is_visible("#drop")); g.click("#drop >> text=Mishary Alafasy"); print(g.inner_text("#drop .opt.on")); g.click("#first"); g.mouse.click(200,600); print("closed",not g.is_visible("#drop"),"bars stay",g.is_visible("#dock"))
    g.click("#bMenu"); g.wait_for_timeout(250); shot(); g.click("#dark"); g.click("#drop >> text=About"); print(g.inner_text("#card")[:30].replace("\n"," / ")); g.click("#card >> text=Close"); g.wait_for_timeout(200); shot(); g.click("#bMenu"); g.click("#dark"); g.click("#bMenu")
    # focus
    g.click("#tFocus"); g.wait_for_timeout(250); print("menu starts at",g.evaluate("[...document.querySelectorAll('#drop select')].map(x=>x.value)"),"split",g.is_visible("#split"),"clear",g.locator("#clear").count()); g.select_option("[aria-label='From ayah']","8"); g.select_option("[aria-label='To ayah']","13"); g.click("#repeat"); g.click("#gofocus"); D("focus"); print("in play",g.locator(".w").count(),"faint",g.locator(".o").count()); shot()
    g.click("#next"); g.wait_for_timeout(500); D("turned away"); shot(); g.click("#backto"); D("back to it"); g.click("#tFocus"); g.wait_for_timeout(250); print("one tap clears",g.evaluate("__t.P.focus"),"menu open",g.is_visible("#drop")); g.click("#tFocus"); g.wait_for_timeout(250); shot(); g.click("#drop .tabs >> text=Juz"); g.wait_for_timeout(150); shot(); print("drop bottom",g.evaluate("document.getElementById('drop').getBoundingClientRect().bottom")); g.click("#tFocus")
    # free recitation, then focus on mistakes
    g.click("#start"); g.wait_for_function("__t.S?.session"); D("free start"); say([2,30,1],[2,30,12]); g.wait_for_timeout(500); D("found it"); say([2,30,1],[2,31,8]); g.wait_for_timeout(200); print("here",g.inner_text(".w.here")); g.evaluate("()=>{const r=__t.S.round;r.mark(3,'self');r.mark(5,'self')}"); g.click(".stop"); D("stopped free"); shot(); g.click("#drill"); D("drill"); print("focus",g.evaluate("__t.P.focus"))
    g.click("#start"); g.wait_for_function("__t.S?.session"); D("focus start"); say([2,30,1],[2,30,28]); g.wait_for_timeout(300); 
    if g.locator(".stop").count(): g.click(".stop")
    D("focus done"); g.click("#dock >> text=Close"); g.click("#unfocus"); D("free again")
    # repeat
    g.evaluate("__t.setFocus({from:{surah:112,ayah:1},to:{surah:112,ayah:1}},undefined,true)"); g.click("#start"); g.wait_for_function("__t.S?.session"); say([112,1,1],[112,1,4]); g.wait_for_timeout(2600); D("repeat countdown"); g.wait_for_timeout(5000); D("went again"); g.click(".stop"); g.wait_for_timeout(300); D("repeat stopped")
    g.click("#dock >> text=Close"); g.evaluate("__t.clearFocus()")
    # reciter first and listen across pages
    g.evaluate("__t.goPage(603)"); g.click("#tFirst"); g.click("#first"); g.click("#tFirst"); g.click("#start"); g.wait_for_selector("#myturn"); D("reciter first"); g.click(".stop"); g.click("#dock >> text=Close"); g.click("#tFirst"); g.click("#first"); g.click("#tFirst")
    g.click("#listen"); g.wait_for_timeout(1500); D("listening"); print("box",g.locator(".w.say").count()); k=g.evaluate("new Set([...document.querySelectorAll('.w')].map(x=>x)).size")
    for _ in range(20):
        if "604" in g.inner_text("#goto"): break
        g.evaluate("document.getElementById('audio').onended()"); g.wait_for_timeout(120)
    g.wait_for_timeout(700); D("listen turned the page"); g.click("#listen"); D("listen stopped")
    # hide, parts, test
    g.click("#tHide"); print("hid",g.locator(".w.hid").count(),"of",g.locator(".w").count()); g.click("#tHide"); g.evaluate("__t.goPage(16)"); g.evaluate("__t.setFocus({from:{surah:2,ayah:102},to:{surah:2,ayah:102}})"); g.click("#tParts"); D("aiming"); g.locator("#mushaf .w").nth(3).click(); D("parts"); g.wait_for_timeout(300); shot(); W=lambda i:g.locator(f".w[data-i='{i}']"); g.click("text=My own piece"); W(2).click(); W(5).click(); D("own part"); print("parts",g.evaluate("__t.S.part.list.map(x=>x.join('-'))")); g.click("#myturn"); g.wait_for_function("__t.S?.session"); say([2,102,3],[2,102,6]); g.wait_for_timeout(1800); 
    if g.locator(".stop").count(): g.click(".stop")
    D("part graded"); g.click("#dock >> text=Close"); D("focus stays"); g.click("#test"); g.wait_for_timeout(250); shot(); print(g.inner_text("#gotest"),"| lit",g.get_attribute("#test","aria-expanded")); g.click(".many .tabs >> text=10"); g.click("#drop .tabs >> text=Juz"); g.wait_for_timeout(150); shot(); print("pop-up top",g.evaluate("document.getElementById('drop').getBoundingClientRect().top")); g.click("#drop .tabs >> text=Surah"); g.select_option("[aria-label='From surah']","67"); g.select_option("[aria-label='To surah']","67"); g.click("#gotest"); g.wait_for_function("__t.S?.session"); D("test"); g.click("#dunno"); g.wait_for_selector("#nextspot"); g.click("#nextspot"); g.wait_for_timeout(500); g.click(".stop"); D("test over"); g.click(".spots button"); D("revise it")
    g.evaluate("()=>{const d=new Date().toLocaleDateString('en-CA');for(let a=1;a<9;a++)__t.db.ranges['x'+a]={range:{from:{surah:36,ayah:a*5},to:{surah:36,ayah:a*5+4}},step:0,due:a<2?'2026-01-01':'2099-01-01',misses:a%3,last:d};__t.clearFocus()}"); D("due chip "+g.inner_text("#rounds")); g.click("#bMenu"); g.click("#savedrow"); g.wait_for_timeout(200); shot(); k=g.locator(".sv").count(); g.click(".sv:nth-child(1) .del"); print("saved",k,"after delete",g.evaluate("Object.keys(__t.db.ranges).length"),"chip gone",g.inner_text("#rounds")=="",g.inner_text(".sv:nth-child(1)").replace("\n"," ")); g.click(".undo"); print("undone",g.evaluate("Object.keys(__t.db.ranges).length")); g.click(".sv:nth-child(3) .nm"); D("opened saved")
    g.click("#listen"); g.wait_for_timeout(500); shot(); g.click("#listen")
    g.reload(); g.wait_for_selector("#start"); D("remembers after reload"); b.close()
srv.kill()
from PIL import Image
i=[Image.open(f'u{k}.png').convert('RGB') for k in range(1,N[0]+1)]; c=7; r=-(-len(i)//c); o=Image.new('RGB',(c*800-20,r*1708-20),'gray')
for k,x in enumerate(i): o.paste(x,(k%c*800,k//c*1708))
o.resize((o.width*7//20,o.height*7//20)).save('sheet2.png')
