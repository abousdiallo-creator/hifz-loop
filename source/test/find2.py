import subprocess,time,os,json,random
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8195","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
# reads 12 words from a random ayah into the free listener and writes down every locked place, with the last word that had been said by then
JS="""async ([s,a,w0])=>{const S=__t.S,eng=S.engine,ses=eng.startFreeRecitation();const f=__t.flat,i0=f.findIndex(w=>w.s===s&&w.a===a)+w0;let said=i0;const out=[];ses.subscribe(e=>{if(e.type!=='position')return;const o=e.observed?.[0];out.push([said-i0+1,e.state,!!e.spanHold,o?[o.span.start.surah,o.span.start.ayah,o.span.start.word,o.span.end.surah,o.span.end.ayah,o.span.end.word]:0,o?.per??-1,(e.observed||[]).map(x=>[x.span.start.surah,x.span.start.ayah,x.span.start.word,x.span.end.surah,x.span.end.ayah,x.span.end.word,x.per])])});
 const R=(w)=>[w.s,w.a,f.filter((x,k)=>k<=f.indexOf(w)&&x.s===w.s&&x.a===w.a).length];const z=Math.min(f.length-1,i0+11);const ev=await synth(R(f[i0]),R(f[z]),[]);
 // how far the sound has come after each piece: by share of the sounds
 const len=[];for(let k=i0;k<=z;k++)len.push(f[k].text.length);const tot=len.reduce((a,b)=>a+b,0);
 for(let c=0;c<ev.length;c++){let share=(c+1)/ev.length*tot,k=0;while(k<len.length-1&&share>len[k]){share-=len[k];k++}said=i0+k;ses.pushEvidence(ev[c]);await 0}await new Promise(r=>setTimeout(r,0));ses.dispose();return out}"""
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(viewport={"width":390,"height":797}); g.set_default_timeout(20000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8195/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;__t.goPage(177)"); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300)
    random.seed(7); cnt=g.evaluate("__t.counts"); out=[]; t=time.time()
    while len(out)<160 and time.time()-t<400:
        s=random.choices(range(1,115),weights=[cnt[x] for x in range(1,115)])[0]; a=random.randint(1,cnt[s])
        out.append([s,a,0,g.evaluate(JS,[s,a,0])])
    json.dump(out,open('/tmp/find.json','w')); print(len(out),round(time.time()-t)); print(out[0][3][:14]); b.close()
finally: srv.kill()
