import subprocess,time,os
from playwright.sync_api import sync_playwright
exec([l for l in open('/home/claude/work/corr.py').read().split('\n') if l.startswith('SAY=')][0])
srv=subprocess.Popen(["python3","-m","http.server","8196","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
ST="""()=>{const r=__t.S.round,f=k=>r.words[k].a+'.'+r.words[k].w;return 'furthest '+f(Math.max(0,r.cur))+' | showing '+r.st.filter(x=>x!=='hid').length+' words | red '+r.miss.size+' '+[...r.miss.keys()].slice(0,8).map(f)+' | fixed '+[...r.fixed].map(f)+' | says: '+(document.querySelector('.heard p:not(.calm)')?.textContent||'-')}"""
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    def run(name,focus,segs):
        g=b.new_page(viewport={"width":393,"height":852},device_scale_factor=2); g.set_default_timeout(9000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8196/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1;__t.P.hide='1';__t.goPage(102)"); g.wait_for_timeout(300)
        if focus: g.evaluate("f=>__t.setFocus(f)",focus); g.wait_for_timeout(200)
        g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300); print("##",name); g.evaluate(SAY,[list(segs[0][0]),[4,153,14]]); g.wait_for_function("__t.S?.round&&__t.S?.session"); g.wait_for_timeout(300)
        for k,x in enumerate(segs):
            g.evaluate(SAY,list(x)); g.wait_for_timeout(700)
            try: print("   ",x[0],"to",x[1],"->",g.evaluate(ST))
            except Exception as e: print("   no round yet",str(e)[:60])
            if k==1: g.screenshot(path="j_"+name.split()[0]+".png")
        g.click(".stop"); g.wait_for_timeout(1200); print("    END",g.evaluate("(()=>{const r=__t.S.round;return 'red '+r.miss.size+' | '+(document.getElementById('slip').hidden?'no pop-up':document.getElementById('slip').innerText.replace(/\\s+/g,' ').slice(0,120))})()")); g.screenshot(path="j_"+name.split()[0]+"e.png"); g.close()
    run("nisaa: 153, slips into 163, reads on to 166",0,[([4,153,1],[4,153,34]),([4,163,24],[4,166,10])])
    run("back: slips, then comes back and says it right",0,[([4,153,1],[4,153,34]),([4,163,24],[4,164,12]),([4,153,33],[4,155,8])])
    run("skip3: leaves 3 words out and goes on",0,[([4,153,1],[4,153,20]),([4,153,24],[4,154,9])])
    run("ayah: skips a whole ayah",0,[([4,153,1],[4,153,37]),([4,155,1],[4,155,20])])
    run("surah: drifts to Al-Israa 55",0,[([4,153,1],[4,153,34]),([17,55,14],[17,57,10]),([4,153,33],[4,154,10])])
    F={"from":{"surah":4,"ayah":153},"to":{"surah":4,"ayah":166},"name":"x"}
    run("focus: same slip inside a Focus",F,[([4,153,1],[4,153,34]),([4,163,24],[4,166,10])]) if 0 else None
    b.close()
finally: srv.kill()
