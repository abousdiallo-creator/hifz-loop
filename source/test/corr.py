import subprocess,time,os,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8180","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
SAY="""async ([f,t,e])=>{const S=__t.S,ses=S.session;for(const c of await synth(f,t,e||[])){if(S.session!==ses)break;ses.pushEvidence(c);await new Promise(r=>setTimeout(r,4))}}"""
CASES={
 'wrong word, goes on 1 word, back':[([67,2,1],[67,2,6],[['sub',[67,2,5]]]),([67,2,4],[67,2,11],[])],
 'wrong word, goes on 4 words, back':[([67,2,1],[67,2,9],[['sub',[67,2,5]]]),([67,2,4],[67,2,11],[])],
 'wrong word, stops there, says it again':[([67,2,1],[67,2,5],[['sub',[67,2,5]]]),([67,2,5],[67,2,11],[])],
 'left a word out, goes on, back':[([67,2,1],[67,2,9],[['omit',[67,2,5]]]),([67,2,4],[67,2,11],[])],
 'jumped ahead 6 words, back':[([67,2,1],[67,2,3],[]),([67,2,10],[67,3,5],[]),([67,2,3],[67,3,6],[])],
 'another surah, then back':[([67,2,1],[67,2,5],[]),([36,2,1],[36,5,3],[]),([67,2,4],[67,2,11],[])],
 'wrong, never fixed':[([67,2,1],[67,2,11],[['sub',[67,2,5]]])],
 'wrong, back, wrong AGAIN':[([67,2,1],[67,2,9],[['sub',[67,2,5]]]),([67,2,3],[67,2,11],[['sub',[67,2,5]]])],
 'wrong twice, right the third time':[([67,2,1],[67,2,8],[['sub',[67,2,5]]]),([67,2,3],[67,2,8],[['sub',[67,2,5]]]),([67,2,3],[67,2,11],[])],
 'all right, then a page of it again':[([67,2,1],[67,2,11],[]),([67,2,3],[67,2,11],[])],
 'starts the ayah over':[([67,2,1],[67,2,8],[['sub',[67,2,5]]]),([67,2,1],[67,2,11],[])],
}
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(args=["--use-fake-device-for-media-stream","--use-fake-ui-for-media-stream"],**({"executable_path":ex} if os.path.exists(ex) else {}))
    for n,segs in CASES.items():
        g=b.new_page(viewport={"width":390,"height":797}); g.set_default_timeout(8000); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8180/"); g.add_script_tag(url="synth.js"); g.click("#tour .lk"); g.evaluate("window.__mute=1;window.__bars=1;__t.P.hide='1';__t.setFocus({from:{surah:67,ayah:1},to:{surah:67,ayah:5}})"); g.wait_for_timeout(300); g.click("#start"); g.wait_for_function("__t.S?.session"); g.wait_for_timeout(300)
        g.evaluate("()=>{const r=__t.S.round;window.EV=[];const e0=r.event.bind(r);r.event=(e)=>{if(e.type==='checker')EV.push(e.state+':'+e.errorClass+'@'+e.location?.ayah+'.'+e.location?.word);return e0(e)}}")
        st=lambda:g.evaluate("(()=>{const r=__t.S.round,f=(k)=>r.words[k].a+'.'+r.words[k].w;return 'red '+[...r.miss].map(([k,w])=>f(k)+' '+w).join(', ')+' | orange '+[...r.maybe.keys()].map(f)+' | fixed '+[...r.fixed].map(f)+' | at '+(r.pos>=0?f(r.pos):'-')+' furthest '+f(Math.max(0,r.cur))})()")
        print('##',n); g.evaluate(SAY,[[67,1,1],[67,1,9]])
        for s in segs: g.evaluate(SAY,list(s)); g.wait_for_timeout(300); print('   ',s[0],'to',s[1],'->',st())
        g.evaluate(SAY,[[67,3,1],[67,3,10]]); g.wait_for_timeout(300); g.click(".stop"); g.wait_for_timeout(900); print('    END',g.evaluate("(()=>{const r=__t.S.round;return [...r.miss.keys()].map(k=>r.words[k].a+'.'+r.words[k].w)+' | fixed '+[...r.fixed].map(k=>r.words[k].a+'.'+r.words[k].w)})()"),'|',g.inner_text("#dock").replace("\n"," ")[:40]); print('    ',g.evaluate("EV.join(' ')")[:330]); g.close()
    b.close()
finally: srv.kill()
