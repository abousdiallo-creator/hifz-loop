import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8173","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(viewport={"width":390,"height":797}); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8173/"); g.click("#tour .lk"); k=[0]
    def P(t): g.wait_for_timeout(450); k[0]+=1; g.screenshot(path=f"y_{k[0]}.png"); print(t,'|',g.evaluate("[document.getElementById('goto').innerText,document.getElementById('dock').innerText,document.getElementById('pop').hidden?'-':document.getElementById('pop').innerText].map(x=>x.replace(/\\s+/g,' ')).join(' | ')"))
    g.evaluate("window.__bars=1"); g.click("#revision"); g.click("#revgo"); g.fill("[aria-label=Page]","106"); g.click("#sgo"); g.click("#golist .tabs >> text=Pages"); g.fill("[aria-label='From page']","1"); g.fill("[aria-label='To page']","105"); g.click("#addk"); g.click("#sgo"); g.click("#sgo"); P("new")
    g.click("#rdone"); P("new, pressed"); g.click("#pop >> text=Yes"); P("recent"); g.click("#rdone"); P("recent, pressed on page 1"); g.click("#checked"); P("old"); g.click("#rdone"); g.click("#checked"); P("end"); g.click("#pop >> text=Finish")
    g.click("#bMenu"); g.click("#golist >> text=Revision"); P("today"); 
    def sw():
        r=g.locator(".plan .sv").bounding_box(); g.mouse.move(r["x"]+250,r["y"]+30); g.mouse.down(); g.mouse.move(r["x"]+110,r["y"]+31,steps=6); g.mouse.up(); g.wait_for_timeout(350)
    sw(); P("swiped"); print(" plan there",g.evaluate("!!__t.db.rev")); g.click(".plan .del"); P("deleted"); print(" plan there",g.evaluate("[!!__t.db.rev,!!JSON.parse(localStorage['hifzloop.v1']).rev]")); g.click(".undo"); P("undo"); print(" plan back",g.evaluate("[__t.db.rev.page,JSON.parse(localStorage['hifzloop.v1']).rev.page]")); sw(); g.click(".plan .del"); g.reload(); g.wait_for_selector("#revision"); g.click("#revision"); P("after reload, fresh start"); g.click("#revgo"); P("setup"); b.close()
finally: srv.kill()
