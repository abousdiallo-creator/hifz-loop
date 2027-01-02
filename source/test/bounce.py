import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8214","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {}))
    for H in (852,667):
      for bars in (1,0):
        for slope in (0,.5):
          cx=b.new_context(viewport={"width":393,"height":H},has_touch=True,is_mobile=True,device_scale_factor=2); g=cx.new_page(); cd=cx.new_cdp_session(g); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8214/"); g.click("#tour .lk"); g.evaluate("__t.goPage(50)"); g.wait_for_timeout(900)
          if not bars: g.touchscreen.tap(200,420); g.wait_for_timeout(900)
          g.evaluate("""()=>{window.__y=[];let n=0;const f=()=>{const r=[...document.querySelectorAll('#mushaf .pg')].filter(p=>{const b=p.getBoundingClientRect();return b.right>20&&b.left<373}).map(p=>Math.round(p.querySelector('.ln').getBoundingClientRect().top)+'@'+(p.closest('.ghost')?'g':'p')+p.querySelector('.ln').textContent.length);__y.push([scrollY,...r].join(' '));if(n++<160)requestAnimationFrame(f)};f()}""")
          T=lambda k,pt: cd.send("Input.dispatchTouchEvent",{"type":k,"touchPoints":pt}); T("touchStart",[{"x":100,"y":500}])
          for k in range(1,11): T("touchMove",[{"x":100+k*22,"y":500-k*22*slope}]); g.wait_for_timeout(12)
          T("touchEnd",[]); g.wait_for_timeout(2000); y=g.evaluate("__y"); o=[]; [o.append(x) for x in y if not o or o[-1]!=x]; print("H",H,"bars",bars,"slope",slope,"->",o[:14]); cx.close()
    b.close()
finally: srv.kill()
