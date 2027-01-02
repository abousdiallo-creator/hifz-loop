import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 393; H=int(sys.argv[2]) if len(sys.argv)>2 else 852
srv=subprocess.Popen(["python3","-m","http.server","8232","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
def ok(n,v): print(("ok  " if v else "BAD ")+n)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {})); c=b.new_context(viewport={"width":W,"height":H},device_scale_factor=2,has_touch=True,is_mobile=True); g=c.new_page(); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8232/"); g.click("#tour .lk"); J=g.evaluate; shot=lambda n:g.screenshot(path=f"/home/claude/work/v_{n}_{W}.png")
    g.click("#revision"); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","maid"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","4"); g.click("text=Half a page"); g.click("#sgo")
    for k in range(4): g.locator(".sl").nth(k).locator(".li").click()
    g.click("#sgo"); g.fill("[aria-label^='Recent']","3"); g.fill("[aria-label^='Old']","3"); g.click("#sgo"); g.wait_for_timeout(500); g.click("text=Exit"); g.wait_for_timeout(300); g.click("#revision"); g.wait_for_timeout(300)
    card=lambda:g.inner_text(".grp.plan").replace("\n"," | "); print(card()); g.click("#daydone"); g.wait_for_timeout(200); g.click(".dg >> nth=1 >> text=2"); g.click(".dg >> nth=1 >> text=3"); shot("day")
    g.click(".dayc >> text=Cancel"); g.wait_for_timeout(150); ok("Cancel changes nothing",J("__t.db.rev.need.length")==0 and "1 to 3" in card())
    st=lambda:J("JSON.stringify([__t.db.rev.need,__t.db.rev.at,__t.db.rev.page,__t.db.rev.part])")
    tomorrow=lambda:(J("__t.db.rev.day.date='2020-01-01'"),g.click(".tb >> text=Saved"),g.click(".tb >> text=Revision"),g.wait_for_timeout(200))
    g.click("#daydone"); g.click(".dg >> nth=1 >> text=2"); g.click(".dg >> nth=1 >> text=3"); g.click("#dayok"); g.wait_for_timeout(300); print(card(),st()); ok("done for today, no next day",("All done" in card()) and not g.locator("#daydone").count() and "next day" not in card() and "2 to 4" in card()); shot("day2")
    g.click("#dayundo"); g.wait_for_timeout(200); print(card(),st()); ok("Undo","1 to 3" in card() and g.locator("#daydone").count()==1)
    g.click("#daydone"); ok("minus stops at today's",g.is_disabled("#oldless"))
    for _ in range(7): g.click("#oldmore")
    for n in ("2","9"): g.locator(".dg").nth(1).locator(f"button:text-is('{n}')").click()
    shot("day10"); g.click("#daypass"); g.click("#dayok"); g.wait_for_timeout(300); print(card(),st()); ok("2, 9, then 11","2, 9, 11" in card() or "2, 9 and 11" in card()); tomorrow(); print("TOMORROW",card(),st()); ok("new lesson is page 108",J("__t.db.rev.page")==108 and "New 1" in card())
    for k in range(3):
      g.click("#daydone")
      for n in range(3): g.locator(".dg").nth(1).locator("button").nth(n).click()
      g.click("#dayok"); g.wait_for_timeout(200)
      if k<2: tomorrow()
    ok("3 bad days asks",g.is_visible("#card >> text=Keep going")); g.click("#card >> text=Keep going"); g.click("#plan"); g.wait_for_timeout(500); print("open:",g.inner_text("#pop").replace("\n"," ")); ok("All done inside too","All done" in g.inner_text("#pop")); g.click("#pop >> text=Finish"); g.wait_for_timeout(300); g.click("#revision"); g.wait_for_timeout(200)
    # mistake boxes
    g.click("#golist .x"); g.add_script_tag(url="synth.js"); J("window.__mute=1;window.__bars=1;__t.P.hide='1';__t.setFocus({from:{surah:67,ayah:1},to:{surah:67,ayah:5}})"); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300)
    J(SAY,[[67,1,1],[67,2,11],[["sub",[67,2,5]]]]); J(SAY,[[67,3,1],[67,3,6],[["sub",[67,3,3]]]]); g.wait_for_timeout(300); g.click(".stop"); g.wait_for_timeout(900); print(g.inner_text("#dock").replace("\n"," "),"| pop-up",g.is_visible("#slip"))
    if g.is_visible("#slip"): shot("slip"); print(g.inner_text("#slip").replace("\n"," | "))
    red=J("[...__t.S.round.miss.keys()].map(k=>__t.S.round.words[k].a+'.'+__t.S.round.words[k].w)"); print("red",red); J("(()=>{const b=[...document.querySelectorAll('#slip button,#dock button')].find(x=>/again/i.test(x.textContent));b.click()})()"); g.wait_for_timeout(1200)
    bx=J("[...document.querySelectorAll('#mushaf .boxr')].map(x=>{const w=__t.S.words[+x.dataset.i];return w.a+'.'+w.w})"); print("boxes",bx); ok("a box on each red word",sorted(bx)==sorted(red) and len(bx)>0); ok("word not shown",J("[...document.querySelectorAll('#mushaf .boxr')].every(x=>getComputedStyle(x).color==='rgba(0, 0, 0, 0)')")); shot("box")
    J(SAY,[[67,1,1],[67,2,11],[]]); g.wait_for_timeout(400); print("after saying it",J("document.querySelectorAll('#mushaf .boxr').length")); g.click(".stop"); g.wait_for_timeout(500); b.close()
finally: srv.kill()
