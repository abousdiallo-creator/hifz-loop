import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8177","-d",sys.argv[1]],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); cx=b.new_context(viewport={"width":393,"height":852},has_touch=True,is_mobile=True); g=cx.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8177/"); g.click("#tour .lk"); g.evaluate("__t.goPage(100)"); g.wait_for_timeout(700)
    c=cx.new_cdp_session(g); c.send("Emulation.setCPUThrottlingRate",{"rate":4})
    g.evaluate("""()=>{window.TM=[];for(const k of ['touchstart','touchmove','touchend']){let t;window.addEventListener(k,()=>{t=performance.now()},{capture:true,passive:true});window.addEventListener(k,()=>TM.push([k,+(performance.now()-t).toFixed(1)]),{passive:true})}}""")
    T=lambda k,x,y=500:c.send("Input.dispatchTouchEvent",{"type":k,"touchPoints":[] if k=="touchEnd" else [{"x":x,"y":y}]})
    pos=lambda:g.evaluate("[__t.P.page,Math.round(new DOMMatrix(getComputedStyle(document.getElementById('mushaf')).transform).m41),document.querySelectorAll('.ghost').length]")
    def sw(x0,dx,n,ms,y=500,dy=0):
        T("touchStart",x0,y)
        for i in range(1,n+1): time.sleep(ms/1000/n); T("touchMove",x0+dx*i/n,y+dy*i/n)
    sw(150,30,6,60); g.wait_for_timeout(30); print("finger moved 30, page at:",pos()); T("touchEnd",0); g.wait_for_timeout(500)
    sw(120,45,3,50); T("touchEnd",0); g.wait_for_timeout(600); print("short flick 45px (next, 101):",pos())
    sw(120,45,8,600); T("touchEnd",0); g.wait_for_timeout(600); print("slow 45px, stays:",pos())
    sw(300,-60,3,60); T("touchEnd",0); g.wait_for_timeout(600); print("flick back (100):",pos())
    for _ in range(5): sw(100,90,3,45); T("touchEnd",0); time.sleep(.06)
    g.wait_for_timeout(700); print("5 fast flicks in a row (105):",pos())
    sw(200,8,4,80,500,90); T("touchEnd",0); g.wait_for_timeout(300); print("up and down, stays:",pos())
    m=g.evaluate("TM"); 
    for k in ("touchstart","touchmove","touchend"): v=sorted(x[1] for x in m if x[0]==k); print(k,"ms: mid",v[len(v)//2],"worst",v[-1])
    b.close()
finally: srv.kill()
