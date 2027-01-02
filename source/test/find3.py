import subprocess,time,os
from playwright.sync_api import sync_playwright
exec([l for l in open('/home/claude/work/corr.py').read().split('\n') if l.startswith('SAY=')][0])
srv=subprocess.Popen(["python3","-m","http.server","8197","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for name,pg,a,z in (("open on Al-Anfal, recites Al-Baqara 255",177,[2,255,1],[2,255,14]),("similar: Al-Baqara 134, its page open",20,[2,134,1],[2,134,5]),("similar: Al-Baqara 141, its page open",21,[2,141,1],[2,141,5]),("starts mid-ayah",177,[2,282,20],[2,282,27])):
        g=b.new_page(viewport={"width":393,"height":852}); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8197/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate(f"window.__mute=1;window.__bars=1;__t.P.hide='1';__t.goPage({pg})"); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300)
        g.evaluate(SAY,[a,z]); g.wait_for_timeout(300); print(name,"->",g.evaluate("(()=>{const S=__t.S,r=S.round;if(!r)return 'not found yet';return 'page '+__t.P.page+' at '+r.words[0].s+':'+r.words[0].a+':'+r.words[0].w+', words showing '+[...document.querySelectorAll('.pg.cur .w')].filter((x,i)=>+x.dataset.i>=r.base&&!x.classList.contains('hid')).length})()")); g.close()
    b.close()
finally: srv.kill()
