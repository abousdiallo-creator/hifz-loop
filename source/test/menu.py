import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (390,797)
srv=subprocess.Popen(["python3","-m","http.server","8160","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
exec(open("/home/claude/hifz-loop/source/test/wav.py").read()); N=[0]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"],**({"executable_path":"/usr/bin/google-chrome"} if os.path.exists("/usr/bin/google-chrome") else {})); g=b.new_context(viewport={"width":W,"height":H},has_touch=True).new_page(); g.set_default_timeout(6000); g.on("pageerror",lambda e:print("ERR",e)); g.route("**/everyayah.com/**",audio)
    g.goto("http://localhost:8160/"); g.add_script_tag(url="synth.js"); g.add_style_tag(content="html{scrollbar-gutter:auto!important;scrollbar-width:none}"); g.evaluate("window.__mute=1")
    def s(): N[0]+=1; g.wait_for_timeout(480); g.screenshot(path=f"/home/claude/work/n_{N[0]:02d}.png")
    P=lambda t:(g.wait_for_timeout(450),print(t,"|",g.inner_text("#goto") if g.is_visible("#goto") else "-","|",g.inner_text("#dock").replace("\n"," ")[:60] if g.is_visible("#dock") else "-","| menu",g.is_visible("#golist"),"card",g.is_visible("#sheet"),"| quiet",g.evaluate("document.getElementById('audio').paused")))
    g.click("#tour .wide"); 
    for _ in range(6):
        g.wait_for_timeout(200); print("tour",g.inner_text("#tour h3"),g.evaluate("(()=>{const b=document.querySelector('.bub').getBoundingClientRect(),h=document.querySelector('.hole').getBoundingClientRect();return [b.top>=0&&b.bottom<=innerHeight,Math.round(h.width),Math.round(h.top)]})()"))
        if g.inner_text("#tour h3") in("Tap an ayah","Menu"): s()
        g.click("#tour .nx")
    print("tour",g.inner_text("#tour h3")); g.click("#tour .lk"); g.evaluate("__t.goPage(106)"); P("page"); s()
    w=lambda i=70:g.locator("#mushaf .w").nth(i)
    w().click(delay=600); P("card"); g.click("#pickhear"); P("play from here"); g.click("#pstop" if g.locator("#player").count() else "#quick"); g.mouse.click(W/2,H/2); P("bars")
    w().click(delay=600); g.click("#pickfocus"); P("focus"); s(); g.click("#goto b"); P("tap the focus name"); s(); g.click("#repeat"); g.click("text=Turn Focus off"); P("off")
    w().click(delay=600); g.click("#pickparts"); P("parts"); g.click("#dock >> text=Close"); w().click(delay=600); g.click("#pickhear"); P("listen"); g.click("#pstop")
    g.click("#bMenu"); P("menu"); s(); g.click(".gr:nth-child(6) .fo"); P("focus on a surah"); g.click("#goto b"); g.click("text=Turn Focus off"); g.click("#goto"); P("page name opens list"); g.click("#focusrange"); s(); g.fill("[aria-label='From page']","10"); g.fill("[aria-label='To page']","15"); g.click("#gofocus"); P("longer range"); g.evaluate("__t.goPage(50)"); g.wait_for_timeout(300); g.click("#goto b"); print("drop",g.inner_text("#drop").replace("\n"," ")); g.click("text=Back to"); P("back to it"); g.click("#goto i"); P("one tap off")
    g.click("#bMenu"); g.click(".tb >> text=Test me"); s(); g.click("#golist .tabs >> text=Juz"); P("test"); g.click(".tb >> text=Saved"); s(); g.click(".tb >> text=Settings"); s(); g.click("#voice"); s(); g.click("text=Mishary Alafasy"); print("voice",g.inner_text("#voice").replace("\n"," ")); g.click("#first"); g.click("#dark"); s(); g.click("#dark"); g.click("#scroll"); g.click(".pt .x"); P("scroll mode"); g.click("#bMenu"); g.click(".tb >> text=Settings"); print("kept",g.get_attribute("#first","aria-checked"),g.get_attribute("#scroll","aria-checked")); g.click("#scroll"); g.click("#first"); g.click("text=About the app"); print(g.inner_text("#card")[:25].replace("\n"," ")); g.click("#card >> text=Close")
    bb=g.locator("#listen").bounding_box(); g.mouse.move(bb["x"]+20,bb["y"]+20); g.mouse.down(); g.wait_for_timeout(600); g.mouse.up(); g.wait_for_timeout(200); print("hold Listen",g.inner_text("#drop").replace("\n"," ")[:50]); g.mouse.click(W/2,H/2); g.wait_for_timeout(200)
    g.click("#revision"); P("revision first"); s(); g.click("#revgo"); g.click("#psur"); g.fill(".sfind","nisa"); g.click("#golist .li:visible"); g.fill("[aria-label=Ayah]","176"); g.click("#sgo"); g.click("#golist .tabs >> text=Pages"); g.fill("[aria-label='From page']","1"); g.fill("[aria-label='To page']","105"); g.click("#addk"); g.click("#sgo"); g.click("#sgo"); P("in revision"); s(); g.keyboard.press("ArrowLeft"); g.click("#pop >> text='Yes'"); g.keyboard.press("ArrowLeft"); g.keyboard.press("ArrowLeft"); g.click("#back1"); P("back"); g.click("#bMenu"); g.click("#golist >> text=Revision"); print(g.inner_text(".pgx").replace("\n"," / ")); s(); g.click("#plan"); P("carry on"); print(g.inner_text("#goto").replace("\n"," ")); g.click("#back1"); g.click("#bMenu"); g.click("#golist >> text=Revision"); (g.click("#plan"),g.wait_for_timeout(500),g.click("#goto"),g.click("#drop .pile >> nth=-1")); g.wait_for_timeout(300); print("tap Old",g.inner_text("#goto").replace("\n"," "))
    b.close()
finally: srv.kill()
