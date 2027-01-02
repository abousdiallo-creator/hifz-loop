import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8241","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.goto("http://localhost:8241/"); g.click("#tour .lk"); 
    print(g.evaluate("""()=>{const t0=performance.now(),all=__t.spots(__t.rangeWords({from:{surah:2,ayah:1},to:{surah:2,ayah:286}}),300,new Set()),ms=Math.round(performance.now()-t0);const s=(k)=>{const q=all.find(q=>q.key===k);return k+': '+(q?q.given+' words '+(q.tell?'(name shown) ':'')+q.words.slice(0,q.given).map(w=>w.text).join(' '):'not used')};const c={};all.forEach(q=>c[q.given]=(c[q.given]||0)+1);return ['2:40','2:47','2:122','2:21','2:134','2:141','2:69','2:5','2:255'].map(s).join('\\n')+'\\ncounts '+JSON.stringify(c)+' names '+all.filter(q=>q.tell).map(q=>q.key)+' of '+all.length+' in '+ms+'ms'}"""))
    print(g.evaluate("""()=>{let tell=0,n=0;const l=[];for(let i=0;i<20;i++){const q=__t.spots(__t.rangeWords({from:{surah:2,ayah:1},to:{surah:2,ayah:286}}),5,new Set());n+=q.length;tell+=q.filter(x=>x.tell).length}for(const s of [55,26,112,77]){const c=__t.counts[s],q=__t.spots(__t.rangeWords({from:{surah:s,ayah:1},to:{surah:s,ayah:c}}),5,new Set());l.push(s+': '+q.map(x=>x.key+' '+x.given+(x.tell?'*':'')))}return '20 tests of Al-Baqara: '+n+' spots, '+tell+' needed the name. '+l.join(' | ')}""")); b.close()
finally: srv.kill()
