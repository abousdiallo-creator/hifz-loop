import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8123","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
CNT="()=>({hid:document.querySelectorAll('.w.hid').length,miss:[...document.querySelectorAll('.w.miss')].map(x=>x.dataset.i+':'+x.textContent),hint:document.querySelectorAll('.w.hint').length,status:document.getElementById('status').textContent,dock:document.getElementById('dock').innerText.replace(/\\n+/g,' | '),rounds:document.getElementById('rounds').innerText})"
FEED="""async ([f,t,e])=>{const S=__t.S;S.mic.onAudio=null;const ev=await synth(f,t,e);const log=[];for(const c of ev){if(S.round.done)break;S.session.pushEvidence(c);if(log.length<6)log.push([S.round.cur,document.querySelectorAll('.w.hid').length].join('/'));await new Promise(r=>setTimeout(r,4))}window.__last=__t.S&&__t.S.round.atEnd;return log}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"])
    c=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,is_mobile=True,has_touch=True); g=c.new_page()
    g.on("console",lambda m:print("LOG",m.type,m.text[:300]) if m.type in("error","warning") else None); g.on("pageerror",lambda e:print("ERR",e))
    import wave,io,struct
    bio=io.BytesIO(); wv=wave.open(bio,"wb"); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(8000); wv.writeframes(struct.pack("<h",0)*8000); wv.close(); asked=[]
    c.route("https://everyayah.com/**",lambda ro:(asked.append(ro.request.url[-10:]),ro.fulfill(body=bio.getvalue(),content_type="audio/wav"))); g.goto("http://localhost:8123/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#surah option",state="attached"); g.wait_for_timeout(600); g.select_option("#to","3"); g.screenshot(path="s_home.png",full_page=True); g.click("#first [data-v='0']")
    # learn mode 5:1-3 with a wrong and an omitted word
    g.click("#start"); g.wait_for_function("()=>window.__t.S&&__t.S.round",timeout=20000); g.wait_for_timeout(1500); print("start",g.evaluate(CNT))
    g.wait_for_timeout(3000); print("mic state",g.evaluate("()=>[__t.S.dbg,__t.S.wait,__t.S.mic.label]")); print("mic audio chunks",g.evaluate("()=>__t.S.chunks.length")); g.screenshot(path="s_listen.png")
    g.click(".heard button"); g.wait_for_timeout(300); g.screenshot(path="s_mic.png"); print("card",g.inner_text("#card")); g.locator("#card button").first.click(); g.wait_for_timeout(2500); print("after switch",g.evaluate("()=>[__t.S.dbg,__t.S.wait,__t.S.rounds.length]")); g.click("text=I'm done"); g.wait_for_timeout(1500); print("noise only",g.evaluate(CNT)); g.evaluate("()=>{window.__mute=1}"); g.click("#back"); g.click("#start"); g.wait_for_function("()=>window.__t.S&&__t.S.round"); g.wait_for_timeout(400)
    print("partial",g.evaluate(FEED,[[5,1,1],[5,1,9],[["wrong",[5,1,4]]]])); g.wait_for_timeout(300); print(g.evaluate(CNT)); 
    print("maybe",g.evaluate("()=>{const r=__t.S.round;r.event({type:'checker',id:'zz',state:'uncertain',errorClass:'wrong_word',location:{surah:5,ayah:1,word:2}});return [...document.querySelectorAll('.w.maybe')].map(x=>x.dataset.i)}"))
    g.locator("#mushaf").dblclick(position={"x":150,"y":300}); print("after dbltap",g.evaluate(CNT)["hint"]); g.screenshot(path="s_mid.png")
    g.click("text=I'm done"); g.wait_for_timeout(1500); print("stopped early",g.evaluate(CNT)); g.screenshot(path="s_maybe.png"); g.click("text=What did it hear"); print("REPORT",g.inner_text("#card")); g.click("text=Close"); g.click("text=Done for now")
    def run(ed,label,mode):
        g.click(f"#mode [data-v={mode}]"); g.click("#start"); g.wait_for_function("()=>window.__t.S&&__t.S.round"); g.wait_for_timeout(300)
        g.evaluate(FEED,[[5,1,1],[5,3,len3],ed]); g.wait_for_timeout(5000); print(label,g.evaluate('()=>window.__last'),g.evaluate(CNT))
    g.click("#start"); g.wait_for_function("()=>window.__t.S&&__t.S.round"); g.wait_for_timeout(300)
    g.evaluate("async()=>{const A=await synth([5,1,1],[5,1,5],[]),B=await synth([2,183,4],[2,183,14],[]);const n=A.at(-1).phonemes.at(-1).end+3;for(const c of [...A,...B.map(c=>({...c,phonemes:c.phonemes.map(p=>({...p,start:p.start+n,end:p.end+n}))}))]){__t.S.session.pushEvidence(c);await new Promise(r=>setTimeout(r,5))}}"); g.wait_for_timeout(700); print("CHANGED AYAH",g.evaluate(CNT)); g.screenshot(path="s_off.png"); g.click("#back")
    len3=g.evaluate("async()=>{const r=await(await fetch('data/ref.json')).json();return r.packedAyahs.find(a=>a[0]==5&&a[1]==3)[2].length}")
    run([["wrong",[5,1,4]],["omit",[5,2,8]]],"LEARN","learn"); g.screenshot(path="s_review.png")
    print("rec",g.evaluate("()=>!!__t.S.rec")); g.locator(".w.miss").first.click(); g.wait_for_timeout(200); g.screenshot(path="s_card.png"); g.click("text=I said it right"); print("cleared",g.evaluate(CNT)["status"]); g.click("text=Done for now")
    g.wait_for_timeout(200); print("later:",g.inner_text("#later"))
    run([["omit",[5,2,8]]],"LOOP r1","loop"); g.screenshot(path="s_loop.png"); g.wait_for_timeout(5500); print("LOOP auto r2",g.evaluate(CNT))
    g.evaluate(FEED,[[5,1,1],[5,3,len3],[]]); g.wait_for_timeout(5000); print("LOOP r2 clean",g.evaluate(CNT)); g.screenshot(path="s_clean.png"); g.click("text=Done for now"); print("later:",g.inner_text("#later"))
    g.evaluate("()=>{window.__mute=0}"); g.click("#mode [data-v=learn]"); g.click("#start"); g.wait_for_timeout(2500); g.locator("#mushaf").dblclick(position={"x":150,"y":300}); g.click("text=I'm done"); g.wait_for_timeout(1500); print("hear me",g.evaluate(CNT)["dock"]); g.click("text=Hear me"); g.wait_for_timeout(500); print("sound",g.evaluate("()=>[audio.src.slice(0,5),audio.duration,audio.paused,audio.error]")); g.click("#back")
    # reciter first
    ln=lambda a:g.evaluate("async(a)=>{const r=await(await fetch('data/ref.json')).json();return r.packedAyahs.find(x=>x[0]==5&&x[1]==a)[2].length}",a)
    asked.clear(); g.evaluate("()=>{window.__mute=1}"); g.click("#first [data-v='1']"); g.click("#start"); g.wait_for_selector("text=My turn now"); g.wait_for_timeout(300); print("STEP listen",g.evaluate(CNT),asked); g.screenshot(path="s_step1.png")
    g.wait_for_function("()=>__t.S.round&&!__t.S.round.done",timeout=8000); print("STEP turn (auto)",g.evaluate(CNT)); g.wait_for_timeout(200)
    g.evaluate(FEED,[[5,1,1],[5,1,ln(1)],[["wrong",[5,1,4]]]]); g.wait_for_timeout(5000); print("STEP slip",g.evaluate(CNT)); g.screenshot(path="s_step2.png"); print("  clip",g.evaluate("()=>[__t.S.round.clip(3),__t.S.round.t.get(3)]"))
    n=len(asked); g.click("#hear"); g.wait_for_timeout(500); print("  heard",asked[n:],g.inner_text("#hear")); g.wait_for_timeout(1200); g.click("button:text-is(\"Say it again\")"); g.wait_for_function("()=>__t.S.round&&!__t.S.round.done"); g.wait_for_timeout(200)
    g.evaluate(FEED,[[5,1,1],[5,1,ln(1)],[]]); g.wait_for_timeout(4600); print("STEP clean",g.evaluate(CNT)); g.wait_for_function("()=>__t.S.k===1&&!__t.S.round",timeout=6000); g.wait_for_timeout(200); print("STEP ayah 2",g.evaluate(CNT),asked[-1])
    for a in (2,3):
        g.wait_for_function("(k)=>__t.S.k===k&&__t.S.round&&!__t.S.round.done",arg=a-1,timeout=12000); g.wait_for_timeout(200); g.evaluate(FEED,[[5,a,1],[5,a,ln(a)],[]]); g.wait_for_timeout(300)
    g.wait_for_selector("text=You did all 3",timeout=9000); print("STEP done",g.evaluate(CNT)); g.screenshot(path="s_step3.png"); g.click("text=Say them together"); g.wait_for_timeout(700); print("together",g.evaluate(CNT)); g.click("#back"); print("later:",g.inner_text("#later"))
    g.click("#mode [data-v=learn]"); g.click("#first [data-v='0']"); g.click("#start"); g.wait_for_function("()=>__t.S&&__t.S.round"); g.wait_for_timeout(200); g.evaluate(FEED,[[5,1,1],[5,1,9],[]]); a=g.evaluate(CNT)["hid"]; g.click("text=Restart"); g.wait_for_timeout(300); print("RESTART",a,"->",g.evaluate(CNT)); g.evaluate(FEED,[[5,1,1],[5,1,4],[]]); print("RESTART then",g.evaluate(CNT)["hid"]); 
    g.evaluate("()=>{const S=__t.S; for(let i=0;i<60;i++) S.chunks.push(new Int16Array(1600)); S.round.event({type:'checker',id:'q',state:'confirmed',errorClass:'wrong_word',location:{surah:5,ayah:1,word:2}})}"); g.click("text=I'm done"); g.wait_for_timeout(1200); g.locator(".w.miss").first.click(); g.wait_for_timeout(200); print("CARD",g.inner_text("#card").replace("\n\n"," | ")); g.screenshot(path="s_card.png"); g.click("text=Hear me say it"); g.wait_for_timeout(150); print("CLIP",g.evaluate("()=>[audio.src.slice(0,5),audio.duration]")); g.click("#back"); g.click("#first [data-v='1']")
    # options in the middle
    g.click("#start"); g.click("text=My turn now",timeout=8000); g.wait_for_function("()=>__t.S.round&&!__t.S.round.done"); g.wait_for_timeout(200); g.evaluate(FEED,[[5,1,1],[5,2,6],[]]); g.click("#opts"); g.wait_for_timeout(200); g.screenshot(path="s_opts.png"); g.click("text=No, I'll start >> visible=true"); print("OPT note",g.inner_text("#oText")); g.click("#card .big"); g.wait_for_timeout(400); x=g.evaluate(CNT); print("OPT no reciter: hidden",x["hid"],x["status"],g.evaluate("()=>[__t.S.round.base,__t.S.round.goal,!!__t.S.step]"))
    g.evaluate(FEED,[[5,2,1],[5,3,ln(3)],[]]); g.wait_for_timeout(4700); print("OPT finished",g.evaluate(CNT))
    g.click("#opts"); g.click("#card .seg button:text-is('Loop')"); g.click("#card .big"); g.wait_for_timeout(400); print("OPT loop",g.evaluate(CNT)["status"],g.evaluate("()=>__t.S.round.base")); g.click("#opts"); g.click("#card .seg button:text-is('First time')"); g.click("#card .seg button:text-is('Before every ayah')"); g.click("#card .big"); g.wait_for_timeout(500); print("OPT reciter on",g.evaluate(CNT)["status"]); g.click("#back")
    # keeps reciting past ayah 1 without stopping
    g.click("#mode [data-v=learn]"); g.click("#start"); g.click("text=My turn now",timeout=8000); g.wait_for_function("()=>__t.S.round&&!__t.S.round.done"); g.wait_for_timeout(200)
    g.evaluate(FEED,[[5,1,1],[5,2,ln(2)],[]]); print("KEPT GOING through 2",g.evaluate("()=>[__t.S.round.done,__t.S.round.goal,__t.S.round.cur]")); g.wait_for_timeout(4700); print("KEPT after pause",g.evaluate(CNT)); g.wait_for_function("()=>__t.S.k===2&&!__t.S.round",timeout=6000); g.wait_for_timeout(300); print("KEPT next",g.evaluate(CNT)["status"],asked[-1]); g.click("#back")
    # page mode + tap
    g.click("#by [data-v=page]"); g.fill("#page","604"); g.press("#page","Enter"); g.click("text=Practice by tapping"); 
    for _ in range(9): g.click("text=Next word")
    g.click("text=I missed it"); print("tap",g.evaluate(CNT)); g.screenshot(path="s_page.png"); g.click("#back")
    print("overflow",g.evaluate("()=>document.documentElement.scrollWidth")); 
    d=b.new_context(viewport={"width":390,"height":844},color_scheme="dark",device_scale_factor=2).new_page(); d.goto("http://localhost:8123/"); d.wait_for_selector("#surah option",state="attached"); d.select_option("#to","3"); d.click("text=Practice by tapping"); [d.click("text=Next word") for _ in range(5)]; d.click("text=I missed it"); d.wait_for_timeout(400); d.screenshot(path="s_dark.png")
    b.close()
srv.kill()
