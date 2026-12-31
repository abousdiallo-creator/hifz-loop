import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8127","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
Q="()=>{const q=__t.S.test.qs[__t.S.test.i],l=q.words.at(-1),g=q.words[q.given];return{key:q.key,f:[q.words[0].s,q.words[0].a,1],mid:[g.s,g.a,g.w],t:[l.s,l.a,l.w],n:q.words.length,given:q.given}}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream","--autoplay-policy=no-user-gesture-required"]); g=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2).new_page()
    g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8127/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#find"); g.evaluate("window.__mute=1")
    print("PICKS",g.evaluate("""()=>{const o={};for(const[n,f,t]of[['juz30',[78,1],[114,6]],['baqara',[2,1],[2,286]],['rahman',[55,1],[55,78]],['ikhlas',[112,1],[112,4]],['kawthar',[108,1],[108,3]],['one ayah',[2,8],[2,8]],['asr1',[103,1],[103,1]]]){const w=__t.rangeWords({from:{surah:f[0],ayah:f[1]},to:{surah:t[0],ayah:t[1]}});const sz={};let bad=0,mn=9e9,mx=0,gv=0,few=9;const t0=performance.now();for(let k=0;k<30;k++){const q=__t.spots(w,5,new Set());few=Math.min(few,q.length);if(new Set(q.map(x=>x.key)).size!==q.length)bad++;for(const x of q){mn=Math.min(mn,x.words.length-x.given);mx=Math.max(mx,x.ends[0]+1);gv=Math.max(gv,x.given);const A=new Set(x.words.map(y=>y.a)).size;sz[A]=(sz[A]||0)+1;if(x.words.some((y,i)=>y.s!==x.words[0].s||(i&&y.a-x.words[i-1].a>1)))bad++}}o[n]=`spots ${few}, bad ${bad}, to say at least ${mn}, longest ${mx}, shown at most ${gv}, ${Math.round((performance.now()-t0)/30)}ms, ayahs per spot ${JSON.stringify(sz)}`}return o}"""))
    g.select_option("#surah","2"); g.select_option("#from","8"); g.select_option("#to","20"); g.click("#test"); g.wait_for_timeout(300); 
    SD=lambda n:print("CARD",n,"|",g.inner_text(".said"),"| can start",g.is_enabled("#card .big"))
    SD("opens on"); g.click(".juzes >> text=/^1$/"); SD("none"); [g.click(".juzes button:nth-child(%d)"%k) for k in (1,2,3,4,30)]; SD("tapped 1 2 3 4 30"); g.screenshot(path="t1.png"); g.click(".tabs >> text=Surah"); g.select_option("[aria-label='From surah']","5"); SD("surah"); g.screenshot(path="t5.png"); g.select_option("[aria-label='To surah']","7"); SD("surahs"); g.click(".tabs >> text=Pages"); g.fill("[aria-label='From page']","3"); g.fill("[aria-label='To page']","10"); SD("pages"); g.screenshot(path="t6.png"); g.click(".tabs >> text=Ayahs"); SD("ayahs"); g.screenshot(path="t7.png"); g.click("#card .big"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(500); g.screenshot(path="t2.png")
    D=lambda n:print(n,"|",g.inner_text("#status"),"|",g.inner_text("#dock").replace("\n"," / ")[:150])
    D("asked"); q=g.evaluate(Q); print(q); g.evaluate(SAY,[q["f"],q["t"]]); g.wait_for_timeout(100); print("red",g.evaluate("[...__t.S.round.miss]"),"cur",g.evaluate("__t.S.round.cur")); 
    if not g.evaluate("__t.S.round.done"): g.click("text=I don't know this one")
    g.wait_for_timeout(300); D("said it from the start"); g.wait_for_timeout(2300); D("moved on")
    q=g.evaluate(Q); g.evaluate(SAY,[q["mid"],q["t"]]); g.wait_for_timeout(100); print("carried on after the shown words: red",g.evaluate("[...__t.S.round.miss]"),"orange",g.evaluate("[...__t.S.round.maybe]"),"cur",g.evaluate("__t.S.round.cur"),"of",q["n"])
    if not g.evaluate("__t.S.round.done"): g.click("text=I don't know this one")
    g.wait_for_timeout(300); D("graded"); g.wait_for_timeout(2300)
    for k in range(3):
        g.wait_for_function("__t.S.session"); g.click("text=I don't know this one"); g.wait_for_selector("text=Missed it"); 
        if k==0: g.wait_for_timeout(300); D("don't know"); g.screenshot(path="t3.png")
        g.click("#dock >> text=Next"); g.wait_for_timeout(500)
    D("missed ones come back"); print("queue",g.evaluate("[__t.S.test.i,__t.S.test.qs.map(q=>q.key)]")); g.click(".stop"); g.wait_for_timeout(300); D("stopped"); print("mic",g.evaluate("!!__t.S.mic"),"top",g.is_visible("#bar")); g.screenshot(path="t4.png")
    g.click(".spots button"); g.wait_for_timeout(300); D("revise"); print(g.evaluate("['surah','from','to'].map(i=>document.getElementById(i).value)"))
    b.close()
srv.kill()
