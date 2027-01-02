import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8153","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
exec(open("/home/claude/hifz-loop/source/test/wav.py").read())
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,3))}}"""
N=[0]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"],**({"executable_path":"/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {})); g=b.new_context(viewport={"width":390,"height":797},has_touch=True).new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",audio)
    g.goto("http://localhost:8153/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;__t.goPage(50)")
    def s(n=None): N[0]+=1; g.wait_for_timeout(330); g.screenshot(path=f"/home/claude/work/r_{N[0]:02d}.png")
    def P(t): g.wait_for_timeout(120); print(t,"|",(g.inner_text("#goto").replace("\n"," / ") if g.is_visible("#goto") else "-"),"| dock:",g.inner_text("#dock").replace("\n"," ")[:70],"| pop:",g.inner_text("#pop").replace("\n"," ") if g.is_visible("#pop") else "-","| hid",g.locator(".w.hid").count(),"/",g.locator(".w").count(),"p",g.evaluate("__t.P.page"))
    T=lambda t:g.click(f"#pop >> text='{t}'")
    nx=lambda:(g.evaluate("(()=>{const d=__t.db.rev?.day;if(d){d.said={};for(let i=1;i<605;i++)d.said[i]=1}})()"),g.keyboard.press("ArrowLeft"),g.wait_for_timeout(60))
    g.click("#revision"); s(); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","nisa"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","176"); s(); g.click("#sgo")
    g.click("#golist .tabs >> text=Pages"); g.fill("[aria-label='From page']","1"); g.fill("[aria-label='To page']","105"); g.click("#addk"); g.click("#golist .tabs >> text=Surah"); s(); g.click("#sgo"); print(g.inner_text(".pl").replace("\n"," / ")); s(); g.click("#sgo")
    P("New"); s(); g.click("#rparts"); P("aiming"); s(); g.locator("#mushaf .w").nth(30).click(); print("parts",g.inner_text("#status")); g.click("#dock >> text=Close"); P("back from parts"); g.click("#tHide"); P("hide on in New"); s(); print("hide colors",g.evaluate("(()=>{const c=getComputedStyle(document.getElementById('tHide'));return [c.color,c.backgroundColor]})()")); g.click("#tHide"); g.click(".ln.sname"); g.wait_for_timeout(500); print("line on the page",g.inner_text(".ph").replace("\n"," | ")); s(); g.click(".ln.sname")
    g.wait_for_timeout(600); bb=g.locator("#listen").bounding_box(); g.mouse.move(bb["x"]+20,bb["y"]+20); g.mouse.down(); g.wait_for_timeout(600); g.mouse.up(); g.wait_for_timeout(100); print("hold Listen",g.inner_text("#drop").replace("\n"," ")[:60]); s(); g.click("#mushaf",position={"x":200,"y":200}); g.wait_for_timeout(100); print("menu shut",not g.is_visible("#drop"))
    g.click("#listen"); g.wait_for_timeout(400); P("listening"); g.click("#pstop" if g.locator("#player").count() else "#quick"); P("bars back")
    g.click("#recite"); g.wait_for_function("__t.S?.session"); P("reciting"); g.evaluate(SAY,[[4,176,1],[4,176,9]]); s(); g.click(".stop"); g.wait_for_timeout(300); P("stopped"); s(); nx(); P("ready?"); s(); T("Yes"); P("recent"); s()
    nx(); nx(); P("third"); s(); nx(); nx(); nx(); P("check"); s(); g.click("#checked"); P("old")
    nx(); nx(); nx(); g.click("#pop .g button:nth-child(3)"); P("old check, 3 marked"); s(); g.click("#checked"); P("fix it"); s(); T("Look"); P("look"); g.click("#recite"); g.wait_for_function("__t.S?.session"); P("recite hidden")
    r=g.evaluate("(()=>{const w=__t.S.words,z=w.at(-1);return [[w[0].s,w[0].a,1],[z.s,z.a,z.w]]})()"); g.evaluate(SAY,r+[[]]); g.wait_for_timeout(2500); 
    if g.is_visible(".stop"): g.click(".stop"); g.wait_for_timeout(300)
    P("good now?"); s(); T("Not yet"); P("not yet"); T("Listen"); g.wait_for_timeout(300); P("listen in fix"); g.click("#pstop" if g.locator("#player").count() else "#quick"); g.wait_for_timeout(200); P("stopped listening"); nx(); T("Yes"); P("all done"); s()
    print("saved",g.evaluate("JSON.stringify((({need,at,stuck,ready})=>({need,at,stuck,ready}))(__t.db.rev))")); T("A few more"); P("more"); s(); nx(); nx(); nx(); P("one check for all"); s(); g.click("#checked"); P("done again"); g.click("#goto"); g.wait_for_timeout(250); s(); g.click("#rbar .pile >> nth=2") ; P("reopen old"); g.click("#goto"); g.click(".q button:nth-child(2)"); P("tap page 2"); s(); T("Needs work"); P("2 marked"); nx(); T("Yes"); P("done"); print("need",g.evaluate("JSON.stringify(__t.db.rev.need)")); T("Finish"); P("normal page again"); print("same page",g.evaluate("[__t.P.page,__t.P.focus,__t.P.hide,Object.keys(__t.db.ranges).length]"),"row",g.is_visible("#tHide"))
    # next day
    g.evaluate("(()=>{const r=__t.db.rev;r.day.date='2026-12-31';r.ready='2026-12-31'})()"); g.click("#revision"); g.click("#plan"); g.wait_for_timeout(400); P("next day"); s(); T("Passed"); P("passed"); print(g.inner_text("#toast")); nx(); T("Not yet"); P("recent next day")
    g.reload(); g.wait_for_selector("#start"); g.wait_for_timeout(300); print("after a reload",g.evaluate("[__t.P.page,__t.P.focus,__t.P.hide,!!__t.db.rev.back]"),g.is_visible("#tHide")); g.click("#revision"); g.click("#plan"); g.wait_for_timeout(400); P("carries on"); g.evaluate("__t.db.rev.day.recent.state='done';__t.db.rev.stuck=2;__t.db.rev.same=[...__t.db.rev.day.old.list].sort((a,b)=>a-b).join()"); g.click("#goto"); g.wait_for_timeout(250); s(); g.click("#rbar .pile >> nth=-1"); P("old"); 
    for _ in range(3): nx()
    for k in (1,2,3): g.click(f"#pop .g button:nth-child({k})")
    g.click("#checked"); P("pause?"); s(); T("Pause"); P("fix first"); 
    for _ in range(3): nx(); T("Yes")
    P("paused"); s(); g.click("#goto"); g.wait_for_timeout(250); s(); g.click("#rbar .pile >> nth=0"); P("tap paused"); T("Yes"); P("new again")
    g.click("#back1"); g.click("#bMenu"); g.click("#golist >> text=Revision"); s(); g.click("#planedit"); g.click("#golist .chs >> text=½ >> nth=0"); print(g.inner_text(".pl").replace("\n"," / ")); g.click("#sgo"); g.click("#plan"); g.wait_for_timeout(400); P("half page"); s(); g.click("#back1"); P("left")
    b.close()
finally: srv.kill()
