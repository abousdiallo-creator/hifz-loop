import subprocess,time,wave,io,struct
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8123","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
CNT="()=>({hid:document.querySelectorAll('.w.hid').length,miss:[...document.querySelectorAll('.w.miss')].map(x=>x.dataset.i),hint:document.querySelectorAll('.w.hint').length,status:document.getElementById('status').textContent,dock:document.getElementById('dock').innerText.replace(/\\n+/g,' | '),rounds:document.getElementById('rounds').innerText.replace(/\\n/g,', ')})"
# segs: [from,to,edits,gap ms before,voice on?]
SAY="""async (segs)=>{const S=__t.S;let n=0;const out=[];for(const [f,t,e,gap,loud] of segs){const iv=setInterval(()=>{if(loud)S.loudAt=Date.now()},100);await new Promise(r=>setTimeout(r,gap||0));for(const c of await synth(f,t,e||[])){if(!S.round||S.round.done||!S.session)break;const ph=c.phonemes.map(p=>({...p,start:p.start+n,end:p.end+n}));S.session.pushEvidence({...c,phonemes:ph});await new Promise(r=>setTimeout(r,4));var z=ph.at(-1).end}n=z+3;clearInterval(iv);out.push([S.round?.done,S.round?.cur,S.round?.goal])}return out}"""
bio=io.BytesIO(); wv=wave.open(bio,"wb"); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(8000); wv.writeframes(struct.pack("<h",0)*8000); wv.close(); asked=[]; full=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"])
    c=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2,has_touch=True); g=c.new_page()
    c.route("https://everyayah.com/**",lambda ro:(asked.append(ro.request.url[-10:]) or full.append(ro.request.url),ro.fulfill(body=bio.getvalue(),content_type="audio/wav")))
    g.on("console",lambda m:print("LOG",m.type,m.text[:300]) if m.type in("error",) else None); g.on("pageerror",lambda e:print("ERR",e))
    st=lambda t:print(t,g.evaluate(CNT)); shot=lambda n:g.screenshot(path=f"s_{n}.png")
    turn=lambda:(g.wait_for_function("()=>__t.S.round&&!__t.S.round.done",timeout=12000),g.wait_for_timeout(200))
    sw=lambda i,on:(g.click(i) if (g.get_attribute(i,"aria-checked")=="true")!=on else None)
    ln=lambda a:g.evaluate("async(a)=>{const r=await(await fetch('data/ref.json')).json();return r.packedAyahs.find(x=>x[0]==5&&x[1]==a)[2].length}",a)
    say=lambda *s:g.evaluate(SAY,list(s))
    g.goto("http://localhost:8123/"); g.add_script_tag(url="synth.js"); g.wait_for_selector("#start"); g.select_option("#to","3"); g.wait_for_timeout(500); st("IDLE"); shot("idle"); n1,n2,n3=ln(1),ln(2),ln(3); A1=[5,1,1]; E3=[5,3,n3]
    g.click("#bMic"); g.wait_for_selector("text=Which mic"); g.locator("#card button").nth(1).click(); print("MIC before start",g.evaluate("()=>JSON.parse(localStorage['hifzloop.v1']).prefs.mic?.length>0")); g.click("#bSaved"); print("SAVED empty",g.inner_text("#card").replace("\n"," | ")); g.click("text=Close")
    # real mic path, mic picker, report
    sw("#tFirst",False); g.click("#start"); turn(); g.wait_for_timeout(1500); print("MIC",g.evaluate("()=>[__t.S.dbg.sec,__t.S.chunks.length]")); g.click("#bMic"); g.wait_for_selector("text=Which mic"); print("MIC card",g.inner_text("#card").replace("\n"," | ")); g.locator("#card button").first.click(); g.wait_for_timeout(900); st("MIC switched")
    g.evaluate("()=>{window.__mute=1}"); g.click("text=Restart"); turn()
    # stuck: a voice, but no words moving -> listens again from the same word
    g.evaluate("()=>{window.__mute=0}"); g.click("text=Restart"); turn(); g.evaluate("()=>{__t.S.round.show(5)}"); g.evaluate("()=>new Promise(r=>{const iv=setInterval(()=>{__t.S.talk=200;__t.S.floor=0},50);setTimeout(()=>{clearInterval(iv);r()},4700)})"); print("UNSTICK",g.evaluate("()=>[__t.S.dbg.fresh,__t.S.round.cur,__t.S.wait,!!__t.S.session,Math.round(__t.S.pcm/16),Math.round(__t.S.dbg.sec*1000)]")); g.evaluate("()=>{window.__mute=1}"); g.click("text=Restart"); turn()
    # how long until the result
    say([A1,E3]); print("RESULT after ms",g.evaluate("async()=>{const t=Date.now();__t.S.loudAt=t;while(!document.querySelector('.verdict'))await new Promise(r=>setTimeout(r,20));return Date.now()-t}")); g.click("text=Say it again"); turn()
    # both switches off
    say([A1,E3,[["wrong",[5,1,4]],["omit",[5,2,8]]]]); shot("live"); g.wait_for_timeout(4500); st("PLAIN slip"); shot("slip")
    g.click("text=See my mistakes"); shot("errs"); print("HEARD",g.inner_text("#card").replace("\n"," | ")); g.click("text=Close"); n=len(asked); g.click("#hear"); g.wait_for_timeout(300); print("  reciter plays",asked[n:]); g.locator(".w.miss").first.click(); print("  card",g.inner_text("#card").replace("\n"," | ")); g.click("text=I said it right")
    # loop flipped on in the middle of reciting
    g.click("text=Say it again"); turn(); say([A1,[5,1,9]]); g.click("#tLoop"); g.wait_for_timeout(200); st("LOOP on midway"); g.click("text=Restart"); turn(); say([A1,E3]); g.wait_for_timeout(4300); st("LOOP clean 1"); g.wait_for_timeout(3800); st("LOOP auto again")
    say([A1,E3]); g.wait_for_timeout(4300); st("LOOP clean 2"); shot("clean"); g.wait_for_timeout(3800); turn(); g.click("#tLoop"); say([A1,E3]); g.wait_for_timeout(4500); st("LOOP turned off")
    # reciter flipped on midway: starts at the ayah I'm on
    g.click("text=Say it again"); turn(); say([A1,[5,2,6]]); asked.clear(); g.click("#tFirst"); g.wait_for_timeout(500); st("RECITER on midway"); g.select_option("#voice","Alafasy_128kbps"); g.wait_for_timeout(300); print("VOICE changed while he plays:",full[-1]); shot("listen"); turn(); st("RECITER my turn")
    # flipped off midway: carries on without a stop
    say([[5,2,1],[5,2,5]]); g.click("#tFirst"); g.wait_for_timeout(200); print("RECITER off midway",g.evaluate("()=>[!!__t.S.step,__t.S.round.done,__t.S.round.cur,__t.S.round.goal]"))
    # reciter + pause + slowly on into the next ayah
    g.select_option("#to","2"); sw("#tFirst",True); st("RANGE changed"); g.click("#start"); turn(); print("SLOW into ayah 2",say([A1,[5,1,n1],[],0,1],[[5,2,1],[5,2,1],[],2600,0],[[5,2,2],[5,2,2],[],2600,1],[[5,2,3],[5,2,n2],[],2600,1])); g.wait_for_selector("text=You did all 2",timeout=9000); st("STEP all done"); shot("done")
    # reciter + loop on one ayah
    g.select_option("#to","1"); sw("#tLoop",True); g.click("#start"); turn(); say([A1,[5,1,n1]]); g.wait_for_timeout(4200); st("BOTH one ayah"); g.wait_for_function("()=>__t.S.step&&!__t.S.round",timeout=9000); st("BOTH starts over"); turn(); say([A1,[5,1,n1],[["wrong",[5,1,4]]]]); g.wait_for_timeout(4500); st("BOTH slip")
    g.click("text=Stop"); st("IDLE again"); sw("#tLoop",False); sw("#tFirst",False)
    g.click("#start"); turn(); g.locator("#mushaf").dblclick(position={"x":150,"y":200}); st("HINT"); g.evaluate("()=>{const S=__t.S; for(let i=0;i<60;i++) S.chunks.push(new Int16Array(1600)); S.round.t.set(1,300); S.round.show(3); S.round.event({type:'checker',id:'q',state:'confirmed',errorClass:'wrong_word',location:{surah:5,ayah:1,word:2}})}"); g.click("text=I'm done"); g.wait_for_timeout(1000); g.locator(".w.miss").first.click(); g.click("text=Hear me say it"); g.wait_for_timeout(200); print("CLIP",g.evaluate("()=>[audio.src.slice(0,5),audio.duration]"))
    g.click("text=Stop"); g.click("#bSaved"); print("SAVED",g.inner_text("#card").replace("\n"," | ")); g.click("text=Close"); g.click("#bBy"); g.fill("#page","604"); g.press("#page","Enter"); st("PAGE"); g.click("text=Practice without the mic"); [g.click("text=Next word") for _ in range(9)]; g.click("text=I missed it"); st("TAP")
    print("overflow",g.evaluate("()=>document.documentElement.scrollWidth"))
    d=b.new_context(viewport={"width":1100,"height":800},color_scheme="dark").new_page(); d.goto("http://localhost:8123/"); d.wait_for_selector("#start"); d.wait_for_timeout(400); d.screenshot(path="s_desk.png"); b.close()
srv.kill()
