import subprocess,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(["python3","-m","http.server","8178","-d","/home/claude/app/disttest"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); g=b.new_page(viewport={"width":393,"height":852}); g.goto("http://localhost:8178/"); g.click("#tour .lk"); g.evaluate("document.fonts.ready")
    print(g.evaluate("""async()=>{let full=0;const no=[];for(let n=3;n<=604;n++){__t.goPage(n);const P=document.querySelector('.pg:not(.nb)');for(const [i,l] of [...P.querySelectorAll('.ln')].entries()){if(l.matches('.sname,.bsm'))continue;const f=l.getBoundingClientRect(),r=[...l.children].map(x=>x.getBoundingClientRect());if(Math.abs(Math.min(...r.map(x=>x.left))-f.left)<6&&Math.abs(Math.max(...r.map(x=>x.right))-f.right)<6)full++;else no.push(n+':'+(i+1))}}return 'edge to edge '+full+', not: '+no.join(' ')}""")); b.close()
srv.kill()
