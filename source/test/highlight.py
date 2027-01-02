import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 393; H=int(sys.argv[2]) if len(sys.argv)>2 else 852; DARK=len(sys.argv)>3
srv=subprocess.Popen(["python3","-m","http.server","8235","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
def ok(n,v): print(("ok  " if v else "BAD ")+n)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_context(viewport={"width":W,"height":H},device_scale_factor=2,has_touch=True,is_mobile=True).new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8235/"); g.click("#tour .lk"); J=g.evaluate; shot=lambda n:g.screenshot(path=f"/home/claude/work/h_{n}_{W}{'d' if DARK else ''}.png")
    if DARK: J("document.documentElement.dataset.theme='dark'")
    J("__t.goPage(42)"); g.wait_for_timeout(600); g.mouse.click(W/2,H/2); g.wait_for_timeout(400)
    at=lambda a:J(f"(()=>{{const s=__t.flat.findIndex(w=>w.s===2&&w.a===253);return __t.flat.findIndex(w=>w.s===2&&w.a==={a})-s}})()")
    def hold(a,k=2):
      bx=g.locator("#mushaf .pg .w").nth(at(a)+k).bounding_box(); g.mouse.move(bx["x"]+6,bx["y"]+8); g.mouse.down(); g.wait_for_timeout(560); g.mouse.up(); g.wait_for_timeout(300)
    hold(255); shot("card"); ok("colors hidden at first",not g.is_visible(".strip")); g.click("#pickhl"); g.wait_for_timeout(300); ok("colors show",g.is_visible(".strip")); shot("open"); g.click("#pickhl"); ok("tap again hides",not g.is_visible(".strip")); g.click("#pickhl"); ok("notes fit",J("[...document.querySelectorAll('#sheet .acts b,#sheet .acts small')].every(x=>x.scrollWidth<=x.parentElement.clientWidth)")); r=J("(()=>{const s=document.querySelector('#sheet').getBoundingClientRect(),d=document.querySelector('#dock').getBoundingClientRect();return [s.top,s.bottom,d.top]})()"); ok(f"card above the bar {r}",r[1]<=r[2] and r[0]>60)
    g.click(".strip .hc-y"); g.wait_for_timeout(200); ok("yellow",J("__t.db.hl['2:255']")=="y" and g.locator("#mushaf .hb").count()>0)
    hold(253,22); g.locator("#mushaf .pg .w").nth(at(254)+1).click(); g.wait_for_timeout(200); g.click("#pickhl"); g.click(".strip .hc-b"); g.wait_for_timeout(200); hold(256,0); g.click("#pickhl"); g.click(".strip .hc-p"); g.wait_for_timeout(200); hold(254); g.click("#pickmark"); g.wait_for_timeout(300); g.click("#tHide") if False else None
    print(J("JSON.stringify(__t.db.hl)")); g.wait_for_timeout(2500); J("scrollTo(0,0)"); shot("page")
    g.click("#tHide"); g.wait_for_timeout(200); ok("color stays when hidden, words do not show",J("[...document.querySelectorAll('#mushaf .w')].every(x=>x.classList.contains('hid'))") and g.locator("#mushaf .hb").count()>0); shot("hide"); g.click("#tHide")
    g.click("#bMenu"); g.click(".tb >> text=Saved"); g.wait_for_timeout(300); shot("saved"); print(g.inner_text(".pgx").replace("\n"," | ")[:400])
    g.reload(); g.wait_for_timeout(900); ok("stays after reload",g.locator("#mushaf .hb").count()>0)
    if DARK: J("document.documentElement.dataset.theme='dark'")
    g.mouse.click(W/2,H/2); g.wait_for_timeout(300); hold(255); ok("hidden for a new ayah",not g.is_visible(".strip")); g.click("#pickhl"); ok("yellow shows as on",g.locator(".strip .hc-y.on").count()==1); g.click(".strip .hc-y"); g.wait_for_timeout(200); ok("same color takes it off",J("!__t.db.hl['2:255']")); b.close()
finally: srv.kill()
