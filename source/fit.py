# Measures every mushaf line in the browser and writes the size each one needs into src/lines.json.
import subprocess,time,json
from playwright.sync_api import sync_playwright
K=18.6
srv=subprocess.Popen(["python3","-m","http.server","8131","-d","disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
L=json.load(open('src/lines.json')); W=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome"); g=b.new_page(viewport={"width":390,"height":844}); g.goto("http://localhost:8131/"); g.wait_for_selector("#find"); g.evaluate("document.fonts.ready")
    for a in range(1,605,20):
        z=min(604,a+19)
        W+=g.evaluate("""([a,z])=>{const S=__t.S;S.range=__t.pr(a,z);S.words=__t.rangeWords(S.range);__t.draw();return [...document.querySelectorAll('.pg')].map(p=>[...p.querySelectorAll('.ln')].filter(l=>l.querySelector('.w')).map(l=>{const f=parseFloat(getComputedStyle(l).fontSize);const k=[...l.children];return +(k.reduce((s,x)=>s+x.getBoundingClientRect().width,0)/f+.17*(k.length-1)).toFixed(2)}))}""",[a,z])
    w=g.evaluate("parseFloat(getComputedStyle(document.querySelector('.pg:last-child .ln')).width)/parseFloat(getComputedStyle(document.querySelector('.pg:last-child .pn')).width)"); b.close()
srv.kill(); print('line width share',round(w,3)); room=w*100/96
o=[];small=[]
for n,(p,ws) in enumerate(zip(L,W)):
    it=iter(ws); q=[]
    for x in p:
        if isinstance(x,str): q.append(x); continue
        c=x[0] if isinstance(x,list) else x; y=round(next(it)/room,2); mid=isinstance(x,list) and x[1]==1
        if n>1 and y>K and not mid: small.append(y)
        q.append([c,1] if mid else [c,y] if y>K else c)
    assert next(it,None) is None; o.append(q)
json.dump(o,open('src/lines.json','w'),separators=(',',':')); print(len(small),'smaller lines; worst',sorted(small)[-5:],'over 5%:',sum(s>K*1.05 for s in small))
