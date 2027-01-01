# Quick pass over every screen with a stand-in reciter (silence) and made-up speech.
import subprocess,time,struct
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8132","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
n=8000*70; WAV=b"RIFF"+struct.pack("<I",36+n)+b"WAVEfmt "+struct.pack("<IHHIIHH",16,1,1,8000,8000,1,8)+b"data"+struct.pack("<I",n)+b"\x80"*n
def audio(rt):
    h=rt.request.headers.get("range"); a=int(h.split("=")[1].split("-")[0]) if h else 0
    rt.fulfill(status=206 if h else 200,headers={"content-type":"audio/wav","accept-ranges":"bytes",**({"content-range":f"bytes {a}-{len(WAV)-1}/{len(WAV)}"} if h else {})},body=WAV[a:])
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"]); g=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2).new_page(); g.set_default_timeout(9000)
    g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",audio); g.goto("http://localhost:8132/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#find"); g.evaluate("window.__mute=1")
    def D(t): g.wait_for_timeout(250); print(t,"|",g.inner_text("#status"),"|",g.inner_text("#dock").replace("\n"," / ")[:150],"| top" if g.is_visible("#bar") else "| -")
    N=[0]
    def shot(): N[0]+=1; g.screenshot(path=f"u{N[0]}.png")
    box=lambda:g.evaluate("()=>{const x=document.querySelectorAll('.w.say');return [x.length,x[0]?.textContent,x[0]?+x[0].dataset.i:null,+document.getElementById('audio').currentTime.toFixed(2)]}")
    g.click("#goto"); g.fill("#page","176"); g.press("#page","Enter"); D("home"); shot()
    print("fits:",g.evaluate("()=>{const d=document.getElementById('dock').offsetTop,l=[...document.querySelectorAll('.ln')];return [l.filter(x=>x.getBoundingClientRect().bottom<=d).length,l.length,l.filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>[x.scrollWidth,x.clientWidth,x.lastElementChild.className]),document.getElementById('bar').offsetHeight,document.getElementById('dock').offsetHeight,getComputedStyle(l[3]).fontSize]}"))
    H=lambda n:print("HIDE",n,g.locator(".w.hid").count(),"of",g.locator(".w").count(),"|",g.inner_text("#toast"))
    H("open"); g.click("#tHide"); H("tap"); g.wait_for_timeout(250); shot(); g.click("#tHide"); H("tap again"); g.click("#next"); H("next page"); g.click("#tFirst"); H("reciter"); g.click("#tFirst"); g.click("#tLoop"); H("loop"); g.click("#tLoop")
    g.select_option("#surah","1"); g.select_option("#to","7"); g.click("#dock >> text=Listen"); g.wait_for_timeout(2500); H("while listening"); print("listen box",box(),g.inner_text("#dock")[:20].replace("\n"," / ")); shot(); g.click("#dock >> text=Stop"); print("stopped",box()); H("after listen")
    g.click("#tHide"); g.click("#tFirst"); print("hide",g.get_attribute("#tHide","aria-checked")); g.click("#start"); g.wait_for_function("__t.S?.session"); g.evaluate(SAY,[[1,1,1],[1,4,2]]); g.wait_for_timeout(200); print("open page: hidden",g.locator(".w.hid").count(),"here",g.inner_text(".w.here")); D("follow me"); shot(); g.click(".stop"); D("stopped"); shot()
    g.click("#dock >> text=Close"); g.click("#tHide"); g.click("#bVoice"); g.wait_for_timeout(200); print("voices",g.inner_text("#card").replace("\n"," / ")); g.click("text=Mishary Alafasy"); g.click("#bMenu"); g.wait_for_timeout(200); print("menu",g.inner_text("#card").replace("\n"," / ")[:120]); shot(); g.click("text=Saved ranges"); g.wait_for_timeout(200); print("saved",g.inner_text("#card").replace("\n"," / ")[:60]); g.click("#card >> text=Close")
    print("CUTS 2:102",g.evaluate("()=>{const S=__t.S;S.range={from:{surah:2,ayah:102},to:{surah:2,ayah:102}};S.words=__t.rangeWords(S.range);return __t.cut(0,S.words.length-1).map(([a,b])=>b-a+1)}"))
    g.select_option("#surah","2"); g.select_option("#from","102"); g.select_option("#to","102"); g.click("#part"); D("part"); W=lambda i:g.locator(f".w[data-i='{i}']")
    W(0).click(); D("tap 1"); W(6).click(); D("tap 2"); shot(); g.click("#use"); D("use"); g.click("#reps"); g.click("#reps"); g.click("#reps"); g.click("#reps"); print("reps",g.inner_text("#reps b")); g.evaluate("()=>0")
    g.click("#reps"); g.click("#reps"); print("reps",g.inner_text("#reps b")); g.click("#nextpart"); D("next part"); g.click("#hear"); g.wait_for_timeout(1800); D("hearing"); print("box in part 2",box()); shot()
    seen=[]; t=time.time()
    while time.time()-t<22: seen.append((g.inner_text("#status")[-16:],box()[2])); g.wait_for_timeout(300)
    print("range of words boxed",min(x[1] for x in seen if x[1] is not None),max(x[1] for x in seen if x[1] is not None),"statuses",sorted({x[0] for x in seen})); 
    if g.evaluate("!document.getElementById('audio').paused"): g.click("#hear")
    g.click(".chips button:nth-child(1)"); g.click("#addpart"); D("1+2"); g.click("#myturn"); g.wait_for_function("__t.S?.session",timeout=20000); D("my turn"); g.evaluate(SAY,[[2,102,1],[2,102,10]]); g.wait_for_timeout(150); shot(); g.evaluate(SAY,[[2,102,11],[2,102,23]]) if not g.evaluate("__t.S.round.done") else None; g.wait_for_timeout(600); 
    if g.locator(".stop").count(): g.click(".stop")
    D("part graded"); print("miss",g.evaluate("[...__t.S.round.miss]"),"reached",g.evaluate("__t.S.round.reached")); shot()
    g.click(".chips button:nth-child(4)"); g.click("#myturn"); g.wait_for_function("__t.S?.session",timeout=20000); g.evaluate(SAY,[[2,102,35],[2,102,42]]); g.wait_for_timeout(300); print("middle part alone: miss",g.evaluate("[...__t.S.round.miss]"),"cur",g.evaluate("__t.S.round.cur"),"of",g.evaluate("__t.S.round.words.length")); 
    if g.locator(".stop").count(): g.click(".stop")
    D("graded"); g.click("#dock >> text=Close"); D("home again"); g.click("#tFirst"); g.select_option("#surah","112"); g.select_option("#to","2"); g.click("#start"); g.wait_for_selector("#myturn"); D("reciter first"); g.wait_for_timeout(700); print("box",box()); shot(); g.click("#myturn"); g.wait_for_function("__t.S?.session"); D("turn"); g.evaluate(SAY,[[112,1,1],[112,1,4]]); g.click(".stop"); D("step graded"); shot()
    b.close()
srv.kill()
from PIL import Image
i=[Image.open(f'u{k}.png').convert('RGB') for k in range(1,N[0]+1)]; c=6; r=-(-len(i)//c); o=Image.new('RGB',(c*800-20,r*1708-20),'gray')
for k,x in enumerate(i): o.paste(x,(k%c*800,k//c*1708))
o.resize((o.width*2//5,o.height*2//5)).save('sheet2.png')
