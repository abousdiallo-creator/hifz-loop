import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8222","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {}))
    for size in ("Half a page","One page"):
      for plan in (["back"],["tap .47"],["swipe","tap .25"],["swipe","tap .55","mid"],["keep"]):
        cx=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True,device_scale_factor=2); g=cx.new_page(); cd=cx.new_cdp_session(g); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8222/"); g.click("#tour .lk"); g.click("#revision"); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","maid"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","3"); g.click("text="+size); g.click("#sgo")
        for k in range(4): g.locator(".sl").nth(k).locator(".li").click()
        g.click("#sgo"); g.click("#sgo"); g.wait_for_timeout(500); g.evaluate("(()=>{const r=__t.db.rev;r.day.date='2026-12-30';r.ready='2026-12-30'})()"); g.click("#back1"); g.click("#revision"); g.click("#plan"); g.wait_for_timeout(500); pop=g.inner_text("#pop").replace("\n"," | "); g.click("#pop >> text=I did more"); g.wait_for_timeout(500)
        S=lambda:g.inner_text("#sheet").replace("\n"," | ")
        first=S(); 
        for x in plan:
            if x.startswith("tap"): g.touchscreen.tap(196,852*float(x[4:])); g.wait_for_timeout(300)
            if x=="swipe":
                cd.send("Input.dispatchTouchEvent",{"type":"touchStart","touchPoints":[{"x":80,"y":300}]})
                for k in range(1,9): cd.send("Input.dispatchTouchEvent",{"type":"touchMove","touchPoints":[{"x":80+k*30,"y":300}]}); g.wait_for_timeout(12)
                cd.send("Input.dispatchTouchEvent",{"type":"touchEnd","touchPoints":[]}); g.wait_for_timeout(600)
        g.screenshot(path=f"/home/claude/work/m_{size[:4]}_{plan[-1][:3]}.png"); last=S(); g.click("#sheet >> text="+("Back" if plan==["back"] else "Save")); g.wait_for_timeout(600)
        print(size,plan,"\n   pop:",pop,"\n   opens:",first,"\n   then:",last,"\n   after:",g.inner_text("#goto").replace("\n"," "),"| focus",g.evaluate("__t.P.focus.from.surah+':'+__t.P.focus.from.ayah+'-'+__t.P.focus.to.ayah"),"| pop",g.is_visible("#pop"),"| state",g.evaluate("JSON.stringify((({page,part,cut,learned,last})=>({page,part,cut,learned,last}))(__t.db.rev))"),"| recent",g.evaluate("JSON.stringify(__t.db.rev.day.recent.list)"))
        if plan==["tap .47"]:
            g.click("#bPlan"); g.click("#planedit"); print("   plan page:",g.input_value("[aria-label=Ayah]"),g.inner_text(".pl").replace("\n"," / ")); g.click("#sgo"); print("   saved same:",g.evaluate("JSON.stringify([__t.db.rev.page,__t.db.rev.part,__t.db.rev.cut])")); g.evaluate("(()=>{const r=__t.db.rev;r.day.date='2026-12-30';r.ready='2026-12-30'})()"); g.click("#plan"); g.wait_for_timeout(400); g.click("#pop >> text=Passed"); g.wait_for_timeout(400); print("   next class, Passed:",g.inner_text("#goto").replace("\n"," "),g.evaluate("__t.P.focus.from.ayah+' to '+__t.P.focus.to.ayah"))
        cx.close()
    b.close()
finally: srv.kill()
