import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8224","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":375,"height":667},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8224/"); g.click("#tour .lk"); g.click("#revision"); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","maid"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","4"); g.click("text=Half a page"); g.click("#sgo")
    for k in range(4): g.locator(".sl").nth(k).locator(".li").click()
    g.click("#sgo"); g.fill("[aria-label^='Recent']","2"); g.fill("[aria-label^='Old']","2"); g.click("#sgo"); g.wait_for_timeout(500)
    S=lambda t:(g.wait_for_timeout(450),print(t.ljust(26),g.inner_text("#goto").replace("\n"," "),"|",g.inner_text("#dock").replace("\n"," "),"| pop",g.inner_text("#pop").replace("\n"," ")[:40] if g.is_visible("#pop") else "-","|",g.evaluate("JSON.stringify([__t.db.rev.day.newDone,__t.db.rev.day.recent.state,Object.keys(__t.db.rev.day.recent.seen),__t.db.rev.day.recent.list,__t.db.rev.day.old.state])")))
    S("new"); g.click("#rdone"); g.click("#pop >> text=Yes"); S("recent"); g.screenshot(path="/home/claude/work/bk.png"); g.click("#rback"); S("back to new"); g.click("#rdone"); g.click("#pop >> text=Yes"); S("recent again")
    def through(n):
        for _ in range(n): g.keyboard.press("ArrowLeft"); g.wait_for_timeout(150)
    through(3); S("end of recent"); g.click("#checked"); S("old"); g.click("#rback"); S("back to recent"); g.click("#rback"); S("back to new"); g.click("#rdone"); g.click("#pop >> text=Yes"); S("forward goes to old"); through(2); g.click("#checked"); S("all done"); g.click("#rback") if g.locator("#rback").count() else 0; S("back from all done"); b.close()
finally: srv.kill()
