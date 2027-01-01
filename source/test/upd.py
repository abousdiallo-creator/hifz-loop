import subprocess,time,os,shutil,re
from playwright.sync_api import sync_playwright
shutil.rmtree('/tmp/site',ignore_errors=True); shutil.copytree('/home/claude/app/disttest','/tmp/site')
SV='''
import http.server,functools
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(*a):pass
  def end_headers(s): s.send_header("cache-control","max-age=600"); super().end_headers()
http.server.ThreadingHTTPServer(("",8181),functools.partial(H,directory="/tmp/site")).serve_forever()
'''
s=subprocess.Popen(["python3","-c",SV]); time.sleep(1)
try:
  with sync_playwright() as p:
    ex="/usr/bin/google-chrome"; b=p.chromium.launch(**({"executable_path":ex} if os.path.exists(ex) else {})); cx=b.new_context(viewport={"width":390,"height":797}); g=cx.new_page(); n=[0]; g.on("load",lambda *_:n.__setitem__(0,n[0]+1)); g.goto("http://localhost:8181/"); g.click("#tour .lk"); g.evaluate("__t.goPage(77)"); g.wait_for_timeout(2500); print("same version, loads:",n[0])
    a=open('/tmp/site/app.js').read(); open('/tmp/site/app.js','w').write(a.replace('"49"','"50"')); h=open('/tmp/site/index.html').read(); open('/tmp/site/index.html','w').write(h.replace('v=49','v=50')); open('/tmp/site/version.json','w').write('{"v":"50"}')
    g.close(); g=cx.new_page(); n[0]=0; g.on("load",lambda *_:n.__setitem__(0,n[0]+1)); g.goto("http://localhost:8181/"); print("opened again:",g.evaluate("document.querySelector('script[type=module]').src")[-5:]); g.wait_for_timeout(4000); print("after 4 s:",g.evaluate("document.querySelector('script[type=module]').src")[-5:],"page kept",g.evaluate("__t.P.page"),"loads",n[0]); g.wait_for_timeout(3000); print("no loop, loads",n[0]); b.close()
finally: s.kill()
