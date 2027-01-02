import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
exec([l for l in open('/home/claude/work/corr.py').read().split('\n') if l.startswith('SAY=')][0])
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8190","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    def new(**k):
        cx=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True,device_scale_factor=2); g=cx.new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8190/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("__t.goPage(50)"); g.wait_for_timeout(500); g.c=cx.new_cdp_session(g); return g
    def sw(g,x0,dx,y=450,dy=0):
        T=lambda k,x,yy:g.c.send("Input.dispatchTouchEvent",{"type":k,"touchPoints":[] if k=="touchEnd" else [{"x":x,"y":yy}]}); T("touchStart",x0,y)
        for i in range(1,5): time.sleep(.015); T("touchMove",x0+dx*i/4,y+dy*i/4)
        T("touchEnd",0,0); g.wait_for_timeout(600)
    ST="""()=>{const a=document.getElementById('audio'),v=[...document.querySelectorAll('#mushaf .pg')].filter(x=>{const r=x.getBoundingClientRect();return r.height&&r.bottom>200&&r.top<400&&!x.closest('.ghost')});return 'sound '+!a.paused+' | his page '+__t.P.page+' | on screen '+v.map(x=>x.querySelector('.pn').textContent).join(',')+' | box '+(document.querySelector('.say')?.textContent||'-')+(document.querySelector('.say')?.getBoundingClientRect().height?' seen':' hidden')+' | '+document.getElementById('dock').innerText.replace(/\\s+/g,' ')+' | '+document.body.className+' y'+Math.round(scrollY)}"""
    def show(g):
        if g.evaluate("document.body.classList.contains('bare')"): g.touchscreen.tap(200,420); g.wait_for_timeout(450)
    P=lambda g,t:print(t.ljust(26),g.evaluate(ST))
    print("--- listen sideways"); g=new(); g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()"); g.wait_for_timeout(900); P(g,"listening"); g.screenshot(path="a1.png"); sw(g,120,90); P(g,"swipe ahead"); sw(g,120,90); P(g,"and again"); g.evaluate("document.getElementById('audio').onended()"); g.wait_for_timeout(500); P(g,"next ayah underneath"); g.touchscreen.tap(200,420); g.wait_for_timeout(500); P(g,"tap: player"); g.screenshot(path="a2.png")
    sw(g,300,-90); sw(g,300,-90); P(g,"swipe back to him"); show(g); g.click("#pz"); g.wait_for_timeout(300); P(g,"pause"); sw(g,120,90); P(g,"swipe while paused"); show(g); g.click("#pz"); g.wait_for_timeout(300); P(g,"play"); g.click("#who"); g.wait_for_timeout(300); g.screenshot(path="a3.png"); g.click("#drop >> text=Mishary"); g.wait_for_timeout(800); P(g,"new reciter"); print("   ",g.evaluate("document.getElementById('audio').src.slice(0,60)+' '+__t.P.reciter"))
    for k in range(12):
        if g.evaluate("__t.P.page")>50: break
        g.evaluate("document.getElementById('audio').onended?.()"); g.wait_for_timeout(250)
    P(g,"he turned to 51, me too"); sw(g,120,90); sw(g,120,90); P(g,"ahead to 53"); g.touchscreen.tap(200,420); g.wait_for_timeout(400); 
    if g.evaluate("document.body.classList.contains('bare')"): g.touchscreen.tap(200,420); g.wait_for_timeout(400)
    g.click("#pstop"); g.wait_for_timeout(500); P(g,"stop while ahead"); g.close()
    print("--- slider"); g=new(); g.touchscreen.tap(300,846-60) if False else g.evaluate("0"); g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()"); g.wait_for_timeout(500); g.click("#quick"); g.wait_for_timeout(500); P(g,"bare, stopped"); print("  seen",g.is_visible("#sld"))
    def sl(x1,y1=None,shot=None):
        t=g.locator("#sld i").bounding_box(); g.mouse.move(t["x"]+13,t["y"]+13); g.mouse.down(); g.mouse.move(x1,y1 or t["y"]+13,steps=8); 
        if shot: g.wait_for_timeout(200); g.screenshot(path=shot)
        r=g.inner_text("#slb").replace("\n"," · "); g.mouse.up(); g.wait_for_timeout(500); return r
    print("  bubble",sl(170,None,"a4.png")); P(g,"slid"); print("  far left",sl(5)); P(g,""); print("  far right",sl(390)); P(g,""); sl(200); a=g.evaluate("__t.P.page"); t=g.locator("#sld i").bounding_box(); print("  fine: from",a,"10px with the finger up high ->",sl(t["x"]+3,t["y"]-190)); g.touchscreen.tap(200,420); g.wait_for_timeout(400); print("  buttons back, slider seen",g.is_visible("#sld")); g.close()
    print("--- listen in scroll mode"); g=new(); g.click("#bMenu"); g.click("#golist >> text=Settings"); g.click("#scroll"); g.click("#golist .x"); g.wait_for_timeout(300); g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()"); g.wait_for_timeout(800); P(g,"listening"); sw(g,200,0,700,-500); g.wait_for_timeout(500); sw(g,200,0,700,-500); g.wait_for_timeout(600); P(g,"scrolled ahead"); g.wait_for_timeout(1500); A="()=>{const x=[...document.querySelectorAll('.slot')].map((e,i)=>[i+1,e.getBoundingClientRect()]).find(([i,r])=>r.bottom>426);return [x[0],Math.round(x[1].top)]}"; a=g.evaluate(A); g.evaluate("document.getElementById('audio').onended()"); g.wait_for_timeout(700); print("  on screen",a,"after his next ayah",g.evaluate(A))
    for k in range(12):
        if g.evaluate("__t.P.page")>50: break
        g.evaluate("document.getElementById('audio').onended?.()"); g.wait_for_timeout(250)
    print("  after he turned the page",g.evaluate(A)); P(g,"he turned the page"); g.close(); b.close()
finally: srv.kill()
