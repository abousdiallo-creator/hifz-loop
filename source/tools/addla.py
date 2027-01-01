# Adds the لا sign from the 1405H Madina print (67 places; 74:31 keeps the sign of the current print)
import io,contextlib,json
g={}
with contextlib.redirect_stdout(io.StringIO()): exec(open('/home/claude/work/la.py').read(),g)
f='/home/claude/app/src/disp.json'; d=json.load(open(f)); assert 'ۙ' not in d['signs']; t=len(d['signs']); d['signs'].append('ۙ'); n=0
for k,i in g['la5']:
    if (k,i) in g['ours']: continue
    d['marks'].append([g['st'][k][0]+i,t]); n+=1
d['marks'].sort(key=lambda m:(m[0],m[1])); json.dump(d,open(f,'w'),ensure_ascii=False,separators=(',',':')); print(n)
