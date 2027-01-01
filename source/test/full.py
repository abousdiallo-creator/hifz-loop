import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8151","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,797)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"],**({"executable_path":"/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {})); cx=b.new_context(viewport={"width":W,"height":H},has_touch=True); g=cx.new_page(); cdp=cx.new_cdp_session(g); g.set_default_timeout(7000); g.on("pageerror",lambda e:print("ERR",e))
    exec(open("/home/claude/hifz-loop/source/test/wav.py").read()); g.route("**/everyayah.com/**",audio)
    g.goto("http://localhost:8151/"); g.add_script_tag(url="synth.js"); g.wait_for_timeout(300)
    s=lambda n:(g.wait_for_timeout(520),g.screenshot(path=f"/home/claude/work/f_{n}.png"))
    vis=lambda:g.evaluate("[['bar','dock','quick'].filter(i=>{const c=getComputedStyle(document.getElementById(i));return c.display!=='none'&&c.visibility!=='hidden'}).join('+'),document.getElementById('goto')?.textContent||document.getElementById('status').textContent,document.body.className,Math.round(scrollY),document.documentElement.scrollHeight-innerHeight].join(' | ')")
    def P(t): g.wait_for_timeout(520); print(t,"->",vis())
    s("tour"); g.click("#tour .lk"); P("open"); g.evaluate("window.__mute=1;__t.goPage(106)"); g.wait_for_timeout(400); s("show"); g.evaluate("document.querySelector('.ph').click()"); P("fold arrow"); s("bare")
    g.mouse.click(200,400); P("tap the page"); print("card open",g.is_visible("#sheet")); g.locator("#mushaf .w").nth(20).click(); print("card",g.is_visible("#sheet")); s("card"); g.click("#sheet [aria-label=Close]"); g.click(".ln.sname"); P("tap the banner")
    g.click(".pn b"); g.wait_for_timeout(200); s("list"); print("on",g.inner_text(".gr.on").replace("\n"," ")); g.click("#golist .tabs >> text=Juz"); s("juz"); print("on",g.inner_text(".gr.on").replace("\n"," ")); g.click("#golist .tabs >> text=Page"); s("pages"); b2=g.locator(".gs").bounding_box(); g.mouse.click(b2["x"]+15,b2["y"]+b2["height"]*.5); g.wait_for_timeout(100); print("slide to middle",g.evaluate("[...document.querySelectorAll('.gr')].find(x=>x.getBoundingClientRect().bottom>innerHeight/2).textContent")); g.fill("#page","440"); g.keyboard.press("Enter"); P("typed 440")
    def drag(a,z):
        cdp.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":a,"y":420}]})
        for i in range(1,9): cdp.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":a+(z-a)*i/8,"y":420}]}); g.wait_for_timeout(16)
        cdp.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]})
    g.mouse.click(200,400); P("bars back"); drag(90,320); g.wait_for_timeout(500); P("swiped"); g.mouse.click(200,400); g.click("#next"); g.wait_for_timeout(500); P("Next keeps the bars")
    g.click("#listen"); g.wait_for_timeout(400); P("listening folds by itself"); print("corner",g.get_attribute("#quick","class"),g.inner_text("#quick")); s("playing"); g.click("#quick"); g.wait_for_timeout(200); print("corner after",g.inner_text("#quick"),g.evaluate("document.getElementById('audio').paused"))
    # recite over a page end: page 24 ends 2:163, page 25 starts 2:164
    g.evaluate("__t.P.hide='0';__t.setFocus({from:{surah:2,ayah:162},to:{surah:2,ayah:165}})"); g.click("#quick"); g.wait_for_function("__t.S?.session"); P("reciting")
    cur=lambda:g.evaluate("[...document.querySelectorAll('.pg')].filter(x=>x.offsetHeight).map(x=>x.querySelector('.pn').textContent).join()")
    n=g.evaluate("__t.flat.filter(w=>w.s===2&&w.a===163).length"); g.evaluate("""async()=>{window.C=await synth([2,162,1],[2,164,9],[]);window.LOG=[];const S=__t.S,r=S.round;for(const c of C){S.session.pushEvidence(c);await new Promise(q=>setTimeout(q,25));const w=r.words[r.cur];LOG.push((w?w.a+':'+w.w:'-')+' p'+[...document.querySelectorAll('.pg')].filter(x=>x.offsetHeight).map(x=>x.querySelector('.pn').textContent).join())}}""")
    L=g.evaluate("LOG"); o=[]; [o.append(x) for x in L if not o or o[-1]!=x]; print("page by word",o[-14:]); s("live"); print("box seen",g.evaluate("(()=>{const e=document.querySelector('.w.here');return !!e&&e.offsetHeight>0})()"))
    g.click(".stop"); P("stopped"); s("review"); print("pages shown",cur()); g.click("#dock >> text=Close"); P("closed"); g.click("#goto i")
    g.evaluate("__t.setFocus({from:{surah:2,ayah:163},to:{surah:2,ayah:164}})"); g.click("#start"); g.wait_for_function("__t.S?.session"); g.evaluate(SAY,[[2,163,1],[2,163,n]]); g.wait_for_timeout(500); print("end of page, silent",cur()); g.evaluate("(()=>{const m=document.getElementById('mushaf');m.click();m.click()})()"); g.wait_for_timeout(300); print("after a hint",cur()); g.click(".stop"); g.wait_for_timeout(300); g.click("#dock >> text=Close"); g.click("#goto i")
    g.evaluate("__t.goPage(24)"); g.evaluate("document.querySelector('.ph').click()"); g.wait_for_timeout(300); g.locator("#mushaf .w").nth(2).click(); P("tap line 1 when clean"); print("card",g.inner_text("#sheet")[:16],"top bar",g.evaluate("getComputedStyle(document.getElementById('bar')).visibility")); g.locator("#mushaf .w,#mushaf .o").nth(20).click(); print("range",g.inner_text("#sheet")[:22]); s("toprange"); g.click("#pickhear"); s("ranging"); g.click("#dock >> text=Close"); g.evaluate("document.querySelector('.ph').click()"); g.wait_for_timeout(500); g.locator("#mushaf .w").nth(2).click(); g.click("#pickparts"); print("parts on line 1",g.inner_text("#status")); s("parts"); g.click("#dock >> text=Close")
    g.click("#bMenu"); g.click(".tb >> text=Settings"); g.click("#scroll"); g.click(".pt .x"); g.wait_for_timeout(300); P("scroll mode"); s("scroll"); g.mouse.move(200,400)
    for _ in range(3): g.mouse.wheel(0,400); g.wait_for_timeout(350)
    P("scrolled"); g.evaluate("for(let a=1;a<3;a++)__t.db.ranges['x'+a]={range:{from:{surah:36,ayah:a*5},to:{surah:36,ayah:a*5+4}},step:0,due:'2026-01-01',misses:1,last:'2026-12-30'}"); g.mouse.click(200,400); g.evaluate("__t.home()"); P("due"); s("due")
    b.close()
finally: srv.kill()
