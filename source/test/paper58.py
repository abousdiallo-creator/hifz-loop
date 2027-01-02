import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8221","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for mode in ("arrow","pill","recited"):
        g=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True,device_scale_factor=2).new_page(); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8221/"); g.click("#tour .lk"); g.evaluate("window.__mute=1"); g.click("#revision"); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","maid"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","3"); g.click("text=Half a page"); g.click("#sgo")
        for k in range(4): g.locator(".sl").nth(k).locator(".li").click()
        g.click("#sgo"); g.fill("[aria-label^='Recent']","3"); g.click("#sgo"); g.wait_for_timeout(600)
        D=lambda t:print(mode,t.ljust(16),g.inner_text("#goto").replace("\n"," "),"|",g.inner_text("#dock").replace("\n"," "),"| recent",g.evaluate("JSON.stringify(__t.db.rev.day.recent.list)"),"focus",g.evaluate("__t.P.focus&&__t.P.focus.from.ayah+' to '+__t.P.focus.to.ayah"))
        D("new")
        if mode=="recited": g.evaluate("(__t.db.rev.day.said??={})[107]=1")
        if mode=="pill": g.click("#goto"); g.click("#drop .pile >> nth=1"); g.wait_for_timeout(400)
        else: g.click("#rdone"); g.click("#pop >> text=Yes"); g.wait_for_timeout(500)
        D("recent")
        for _ in range(3): g.keyboard.press("ArrowLeft"); g.wait_for_timeout(300)
        D("last recent"); g.click("#bPlan"); g.wait_for_timeout(300); print("  card:",g.inner_text(".plan").replace("\n"," ")); g.screenshot(path=f"/home/claude/work/p_{mode}.png"); g.click("#planedit"); g.wait_for_timeout(200); print("  change opens:",g.inner_text(".gh b")); g.click("#golist .x"); g.click("#bPlan"); g.click("#plan"); g.wait_for_timeout(500); D("start again"); g.close()
    b.close()
finally: srv.kill()
