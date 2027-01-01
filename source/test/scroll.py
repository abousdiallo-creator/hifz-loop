import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8148","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
I=lambda n:open(f"/home/claude/work/node_modules/@tabler/icons/icons/outline/{n}.svg").read().split("-->")[-1].strip()
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":"/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {})); g=b.new_page(viewport={"width":390,"height":760},device_scale_factor=1.5); g.set_default_timeout(9000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8148/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;__t.goPage(24)"); g.wait_for_timeout(400)
    P=lambda t:print(t,"|",g.inner_text("#status"),"| pages",g.evaluate("document.querySelectorAll('.pg').length"),"side",g.evaluate("document.querySelectorAll('.nb').length"),"| dock",g.inner_text("#dock").replace("\n"," ")[:60])
    w=lambda a:g.locator("#mushaf .w,#mushaf .o").nth(g.evaluate("a=>{const f=__t.flat;return f.findIndex(w=>w.s===2&&w.a===a)-f.findIndex(w=>w.s===2&&w.a===154)+1}",a))
    w(156).click(); w(158).click()
    for n,(c,l) in enumerate([("1×","Tap to change"),("3×","Tap to change")]):
        g.evaluate("""([ic,c,l])=>{const A=document.querySelector('#sheet .acts');document.getElementById('rp')?.remove();A.style.setProperty('--x',1);const f=document.getElementById('pickfocus');f.style.gridColumn='auto';const r=document.createElement('button');r.id='rp';r.innerHTML=ic+'<span><b>Repeat '+c+'</b><small>'+l+'</small></span>';A.append(r);if(c!=='1×')document.querySelector('#pickhear small').textContent='156 to 158, '+c}""",[I("repeat"),c,l]); g.wait_for_timeout(300); g.screenshot(path=f"/home/claude/tap/r{n}.jpg",type="jpeg",quality=88)
    g.click("#sheet [aria-label=Close]")
    g.click("#bMenu"); g.click("#scroll"); g.click("#bMenu"); g.click("#tHide"); g.wait_for_timeout(200); print("hidden",g.evaluate("[document.querySelectorAll('.w.hid').length,document.querySelectorAll('.w').length]")); P("rest")
    g.click("#start"); g.wait_for_function("__t.S?.session"); P("reciting"); g.evaluate(SAY,[[2,158,1],[2,159,8]]); g.wait_for_timeout(500); P("found"); g.evaluate(SAY,[[2,158,1],[2,160,4]]); g.wait_for_timeout(700); print("word on screen",g.evaluate("(()=>{const b=document.querySelector('.w.here')?.getBoundingClientRect();return b&&b.top>0&&b.bottom<innerHeight-60})()")); g.click(".stop"); g.wait_for_timeout(300); P("stopped"); g.click("#dock >> text=Close"); g.wait_for_timeout(300); P("closed")
    g.evaluate("__t.setFocus({from:{surah:2,ayah:163},to:{surah:2,ayah:163}})"); g.wait_for_timeout(700); P("focus"); g.click("#unfocus"); g.click("#tParts"); g.locator(".pg:not(.nb) .w").nth(4).click(); P("parts"); g.click("#dock >> text=Close"); P("back")
    b.close()
finally: srv.kill()
