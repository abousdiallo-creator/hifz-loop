import json,subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8125","-d","dist"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome"); g=b.new_page(); g.goto("http://localhost:8125/"); g.wait_for_timeout(800)
    r=g.evaluate("""async(L)=>{const ref=await(await fetch('data/ref.json')).json();await document.fonts.load('20px Quran');const c=document.createElement('canvas').getContext('2d');c.font='100px Quran';const D=await(await fetch('data/disp.json')).json(),X=D.w.split(' ');D.marks.forEach(([i,t])=>{const s=D.signs[t];X[i]=D.before.includes(t)?s+' '+X[i]:s==='۩'?X[i]+' '+s:X[i]+'\u00a0'+s});let q=0;const W=ref.packedAyahs.flatMap(([s,a,ids])=>ids.map((d,i)=>X[q++]+(i===ids.length-1?' '+String(a).replace(/\\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):'')));let at=0;return L.map(p=>p.map(x=>typeof x==='number'?(at+=x,Math.round(c.measureText(W.slice(at-x,at).join(' ')).width)/100):0))}""",json.load(open('lines.json'))); b.close()
srv.kill(); w=sorted(x for i,pg in enumerate(r) if i>1 for x in pg if x); n=len(w); print('em widths: min',w[0],'5%',w[n//20],'50%',w[n//2],'95%',w[n*95//100],'99%',w[n*99//100],'max',w[-1]); print('p1',r[0],'p2',r[1],'p106',r[105]); json.dump(r,open('widths.json','w'))
