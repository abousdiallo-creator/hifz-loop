import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8176","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {}))
    for W,H in ((375,667),(393,852),(430,932),(1280,800)):
        g=b.new_page(viewport={"width":W,"height":H}); g.goto("http://localhost:8176/"); g.click("#tour .lk"); g.evaluate("document.fonts.ready")
        print(W,g.evaluate("""async()=>{let lines=0,min=99,bad=[];for(let n=1;n<=604;n++){__t.goPage(n);const P=document.querySelector('.pg:not(.nb)'),f=P.querySelector('.frame').getBoundingClientRect();const ls=[...P.querySelectorAll('.ln')];if(n>2&&ls.length!==15)bad.push([n,'lines',ls.length]);for(const l of ls){lines++;const r=[...l.children].map(x=>x.getBoundingClientRect());for(let i=1;i<r.length;i++){const d=r[i-1].left-r[i].right;if(n>2&&d<min)min=d;if(d<-.5)bad.push([n,ls.indexOf(l)+1,'touch',+d.toFixed(1)])}if(r.length&&(Math.min(...r.map(x=>x.left))<f.left-2||Math.max(...r.map(x=>x.right))>f.right+2))bad.push([n,ls.indexOf(l)+1,'edge'])}}return JSON.stringify({lines,min:+min.toFixed(1),bad:bad.length,show:bad.slice(0,12)})}""")); g.close()
    b.close()
srv.kill()
