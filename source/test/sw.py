import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8171","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(viewport={"width":390,"height":797},device_scale_factor=2); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8171/"); g.click("#tour .lk")
    g.evaluate("""for(const [i,s,a,z] of [[1,36,1,12],[2,67,1,14],[3,18,1,10]])__t.db.ranges['x'+i]={range:{from:{surah:s,ayah:a},to:{surah:s,ayah:z}},step:i-1,due:i==1?'2027-01-01':'2027-01-0'+(i+2),misses:i==2?3:0,last:'2026-12-30'}"""); g.click("#bMenu"); g.click("#golist >> text=Saved"); g.wait_for_timeout(300)
    n=lambda t:print(t,g.evaluate("[Object.keys(__t.db.ranges).length,document.querySelectorAll('.swipe.open').length,document.getElementById('golist').hidden]"))
    def sw(i,dx):
        r=g.locator(".sv").nth(i).bounding_box(); g.mouse.move(r["x"]+250,r["y"]+30); g.mouse.down(); g.mouse.move(r["x"]+250+dx/2,r["y"]+31,steps=4); g.mouse.move(r["x"]+250+dx,r["y"]+32,steps=4); g.mouse.up(); g.wait_for_timeout(350)
    g.screenshot(path="sv0.png"); sw(0,-30); n("small nudge"); sw(1,-130); n("swiped"); g.screenshot(path="sv1.png"); g.locator(".sv").nth(0).locator(".nm").click(position={"x":40,"y":20}) if False else sw(0,-130); n("swiped another"); g.locator(".sv").nth(0).locator(".nm").click(position={"x":120,"y":20}); g.wait_for_timeout(300); n("tap closes"); sw(1,-130); g.locator(".sv").nth(1).locator(".del").click(); g.wait_for_timeout(200); n("deleted"); g.screenshot(path="sv2.png"); g.click(".undo"); n("undo"); sw(1,-130); n("swipe again after undo"); sw(1,130); n("swiped back"); g.locator(".sv").nth(1).locator(".nm").click(); n("tap opens it"); b.close()
finally: srv.kill()
