import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 393; H=int(sys.argv[2]) if len(sys.argv)>2 else 852
srv=subprocess.Popen(["python3","-m","http.server","8231","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
def ok(n,v): print(("ok  " if v else "BAD ")+n)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":W,"height":H},device_scale_factor=2,has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8231/"); g.click("#tour .lk"); g.wait_for_timeout(400)
    shot=lambda n:g.screenshot(path=f"/home/claude/work/v_{n}_{W}.png"); T=lambda s:g.inner_text(s).replace("\n"," | "); J=g.evaluate
    def menu(t):
      if not g.is_visible("#golist"):
        if J("document.body.classList.contains('bare')"): g.mouse.click(W/2,H/2); g.wait_for_timeout(300)
        g.click("#bMenu"); g.wait_for_timeout(200)
      g.click(f".tb .ib:has(small:text-is('{t}'))"); g.wait_for_timeout(300)
    def hold(sel,n=0):
      bx=g.locator(sel).nth(n).bounding_box(); g.mouse.move(bx["x"]+bx["width"]/2,bx["y"]+bx["height"]/2); g.mouse.down(); g.wait_for_timeout(560); g.mouse.up(); g.wait_for_timeout(300)
    # quarters
    menu("List"); g.click(".gh .tabs >> text=Quarter"); g.wait_for_timeout(300); ok("240 quarters",g.locator(".gr").count()==240); g.locator(".gr").nth(41).scroll_into_view_if_needed(); print(T(".gr >> nth=41")); shot("quarter"); g.click(".gr >> nth=41 >> .gm"); g.wait_for_timeout(500); print(J("__t.db.prefs.page"))
    # khatma
    menu("Khatma"); shot("knew"); print(T("#kper")); g.fill("#kdays","0"); ok("0 days refused",g.is_disabled("#kgo")); g.fill("#kdays","30"); g.click("#kgo"); g.wait_for_timeout(300); print(T(".kh")); shot("khome")
    g.click("#kread"); g.wait_for_timeout(700); ok("page 1",J("__t.db.prefs.page")==1); shot("kstart")
    J("__t.goPage(20)"); g.wait_for_timeout(600); g.mouse.click(W/2,H/2); g.wait_for_timeout(500); ok("pill on last page",g.is_visible("#kpill")) ; shot("kend"); print("bare",J("document.body.className"))
    g.click("#kpill"); g.wait_for_timeout(300); print(T("#toast"),J("JSON.stringify(__t.db.khatma)")); ok("pill gone",not g.is_visible("#kpill"))
    J("__t.goPage(21)"); g.wait_for_timeout(600); shot("kday2"); hold("#mushaf .pg .w",30); shot("card"); print(T("#sheet")); g.click("#pickread"); g.wait_for_timeout(300); print("partial",T("#toast"),J("JSON.stringify(__t.db.khatma.at)+__t.db.khatma.day"))
    J("__t.goPage(50)"); g.wait_for_timeout(600); hold("#mushaf .pg .w",30); g.click("#pickread"); g.wait_for_timeout(300); print("further",T("#toast"),J("JSON.stringify(__t.db.khatma)")[:200]); g.wait_for_timeout(200); shot("kmid")
    menu("Khatma"); g.click("#kundo"); print("undo",T(".kh")); g.click("#kedit"); g.fill("#kdays","10"); print(T("#kper")); g.click("#kgo"); print(T(".kh"))
    for k in range(12):
      if g.is_visible("#kdone"): g.click("#kdone"); g.wait_for_timeout(60); print("  ",T(".kh")[:90])
    shot("kover"); g.click("#kundo"); print("undo over",T(".kh")[:60])
    # bookmark
    g.click("#kread"); g.wait_for_timeout(600); J("__t.goPage(42)"); g.wait_for_timeout(600); hold("#mushaf .pg .w",5); g.click("#pickmark"); g.wait_for_timeout(300); print(T("#toast"),J("JSON.stringify(__t.db.marks)")); ok("number maroon",g.locator("#mushaf .bm").count()>=1); shot("bm")
    g.reload(); g.wait_for_timeout(900); ok("mark stays after reload",g.locator("#mushaf .bm").count()>=1); ok("khatma stays",J("!!__t.db.khatma")); menu("Saved"); shot("saved"); print(T(".pgx")); g.click(".pgx .nm"); g.wait_for_timeout(500); ok("goes to 42",J("__t.db.prefs.page")==42); b.close()
finally: srv.kill()
