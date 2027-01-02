import subprocess,time,os,struct
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8185","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
from importlib import util
sp=util.spec_from_file_location('wav','/home/claude/work/wav.py'); w=util.module_from_spec(sp); sp.loader.exec_module(w)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for mode in ("sideways","scroll","revision","one ayah"):
        g=b.new_page(viewport={"width":393,"height":852}); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",w.audio); g.goto("http://localhost:8185/"); g.click("#tour .lk"); g.evaluate("__t.goPage(50)"); g.wait_for_timeout(400)
        st=lambda t:print(mode,'|',t,g.evaluate("[!document.getElementById('audio').paused,document.body.classList.contains('bare')?'buttons away':'buttons showing',document.getElementById('sheet').hidden?'':'card open']"))
        if mode=="scroll": g.click("#bMenu"); g.click("#golist >> text=Settings"); g.click("#scroll"); g.click("#golist .x"); g.wait_for_timeout(300)
        if mode=="revision": g.click("#revision"); g.click("#revgo"); g.fill("[aria-label=Page]","106"); g.click("#sgo"); g.click("#golist .tabs >> text=Pages"); g.fill("[aria-label='From page']","1"); g.fill("[aria-label='To page']","105"); g.click("#addk"); g.click("#sgo"); g.click("#sgo"); g.wait_for_timeout(400)
        if mode=="one ayah": g.mouse.click(200,450); g.wait_for_timeout(300); g.click("#sheet >> text=Only this ayah")
        else: g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()")
        g.wait_for_timeout(900); st("listening:")
        for i,(x,y) in enumerate(((200,420),(120,300),(250,500))): g.mouse.click(x,y); g.wait_for_timeout(500); st(f"tap {i+1}:")
        if mode!="one ayah":
            if g.evaluate("document.body.classList.contains('bare')"): g.mouse.click(200,420); g.wait_for_timeout(500)
            g.evaluate("(document.getElementById('pstop')||document.getElementById('listen')).click()"); g.wait_for_timeout(400); st("Stop button:"); g.mouse.click(200,420); g.wait_for_timeout(400); st("tap after stop:")
        g.close()
    b.close()
finally: srv.kill()
