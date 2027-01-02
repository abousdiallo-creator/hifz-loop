import subprocess,time,os
from playwright.sync_api import sync_playwright
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav4.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
srv=subprocess.Popen(["python3","-m","http.server","8212","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required","--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for W,H,sc in ((393,852,0),(375,667,0),(393,852,1)):
        cx=b.new_context(viewport={"width":W,"height":H},has_touch=True,is_mobile=True,device_scale_factor=2); g=cx.new_page(); cd=cx.new_cdp_session(g); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8212/"); g.click("#tour .lk"); g.evaluate(f"localStorage.setItem('hifzloop.v1',JSON.stringify({{prefs:{{...__t.P,page:106,scroll:'{sc}'}},ranges:{{}}}}))"); g.reload(); g.evaluate("window.__mute=1"); g.wait_for_timeout(700); n=[0]
        def P(t,d=450): n[0]+=1; g.wait_for_timeout(d); g.screenshot(path=f"/home/claude/work/h{H}{sc}_{n[0]}.png"); print(H,sc,n[0],t.ljust(20),g.evaluate("(()=>{const v=e=>{const x=document.getElementById(e);return x&&!x.hidden&&getComputedStyle(x).visibility!='hidden'&&getComputedStyle(x).display!='none'};const s=document.getElementById('sheet'),on=document.querySelector('#mushaf .pg:not(.nb):not(.under)');return ['page '+__t.P.page,'bars '+v('bar')+'/'+v('dock'),v('sheet')?'card: '+s.querySelector('.dh').innerText.replace(/\\s+/g,' ')+' h'+s.offsetHeight:'no card','marked lines '+(on?on.querySelectorAll('.sel').length+'/'+on.querySelectorAll('.w,.o').length:'-'),v('player')||document.getElementById('player')?'player '+document.getElementById('whoat').innerText:'',__t.P.focus?'focus '+__t.P.focus.name:'',document.getElementById('status').innerText].join(' | ')})()"))
        pt=lambda s,a,i=3: g.evaluate("([s,a,i])=>{const P=[...document.querySelectorAll('#mushaf .pg:not(.nb):not(.under) .w')];const t=__t.flat;const at=__t.at?.();const ws=[...document.querySelectorAll('#mushaf .pg:not(.nb):not(.under) .w,#mushaf .pg:not(.nb):not(.under) .o')];const k=window.__wi(s,a)+i;const r=ws[k].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",[s,a,i])
        g.evaluate("window.__wi=(s,a)=>{const ws=[...document.querySelectorAll('#mushaf .pg:not(.nb):not(.under) .w,#mushaf .pg:not(.nb):not(.under) .o')];const pgs={106:[[4,176],[5,1],[5,2]],107:[[5,3],[5,4],[5,5]]}[__t.P.page];let k=0;const i=pgs.findIndex(x=>x[0]==s&&x[1]==a);let n=0;for(let j=0;j<ws.length;j++){if(n===i)return j;if(ws[j].classList.contains('end')||ws[j].querySelector?.('.n,.end')||(ws[j].nextSibling&&ws[j].nextSibling.classList?.contains('n'))||ws[j].classList.contains('n'))n++}return 0}")
        def touch(kind,pts): cd.send("Input.dispatchTouchEvent",{"type":kind,"touchPoints":[{"x":x,"y":y} for x,y in pts]})
        def hold(q): touch("touchStart",[q]); g.wait_for_timeout(600); touch("touchEnd",[])
        def swipe(x0,x1,y=300):
            touch("touchStart",[(x0,y)]); 
            for k in range(1,9): touch("touchMove",[(x0+(x1-x0)*k/8,y)]); g.wait_for_timeout(12)
            touch("touchEnd",[]); g.wait_for_timeout(500)
        mid=[W/2,H*.5]
        P("start"); g.touchscreen.tap(*mid); P("tap on an ayah"); g.touchscreen.tap(*mid); P("tap again"); hold((W/2,H*.52)); P("hold")
        t=g.evaluate("document.querySelector('#sheet .dh').innerText"); g.touchscreen.tap(W/2,H*.72 if H<700 else H*.62); P("tap another")
        if sc: g.evaluate("window.scrollBy(0,500)"); g.wait_for_timeout(700)
        else: swipe(90,330)
        P("next page"); g.touchscreen.tap(W/2,H*.3); P("tap there"); g.click("#pickhear"); P("listen only these",1500); g.click("#prep"); P("repeat"); 
        if not sc: swipe(90,330); P("swipe while he reads"); 
        g.click("#pstop"); P("closed, still picked"); g.click("#tHide"); P("hide"); g.click("#tHide"); g.click("#bMenu"); g.click("#golist .x"); P("menu and back"); g.click("#listen"); P("bottom Listen",1500); g.click("#pstop"); g.wait_for_timeout(300)
        g.evaluate("window.__oh=0"); print("before parts",g.evaluate("document.body.className")); g.click("#pickparts"); print("right after",g.evaluate("[document.body.className,!!__t.S.part,document.getElementById('dock').innerText]")); P("parts"); 
        for _ in range(30):
            e=g.locator("#nextpart"); 
            if "page" in e.inner_text().lower() or e.is_disabled(): break
            e.click()
        P("last piece"); g.click("#nextpart") if g.locator("#nextpart").is_enabled() else 0; P("parts next page"); g.click("#dock >> text=Close"); g.evaluate("__t.goPage(106)"); g.wait_for_timeout(500); g.evaluate("document.body.classList.remove('bare')"); hold((W/2,H*.52)); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.round",timeout=20000); P("bottom Start"); g.click("#dock >> text=Stop") if g.locator("#dock >> text=Stop").count() else g.click(".stop"); g.wait_for_timeout(600); P("stopped"); cx.close()
    b.close()
finally: srv.kill()
