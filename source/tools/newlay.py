import json,re
src=open('/home/claude/work/layout.py').read().split("for nm in ('Madina-1405H'")[0]
import io,contextlib
g={}
with contextlib.redirect_stdout(io.StringIO()): exec(src,g)
S,_=g['theirs']('Madina-1441H'); st=g['st']
h=json.load(open('/tmp/q/x_quran.ws-text-1.0.0.tgz/package/data/hafs.json')); W=json.load(open('/home/claude/app/src/disp.json'))['w'].split(' ')
print(len(h['words']),len(W),'pages',len(h['page_starts']),'lines',len(h['line_starts']),h['mushaf'], str(h['provenance'])[:900])
# quran.ws word numbers -> ours, by ayah
inv={};i=0; A=h['ayah_starts']+[len(h['words'])]; order=sorted(st); off=0
for k,(a,z) in zip(order,zip(A,A[1:])):
    b,n=st[k]; 
    if z-a!=n: off+=1; print('ayah',k,z-a,n,h['words'][a:z][:6]) if off<6 else 0
    for j in range(z-a): inv[a+j]=b+min(j,n-1)
print('ayahs with another word count',off)
ls={inv[x] for x in h['line_starts']}; ps=[inv[x] for x in h['page_starts']]
L2={v[0] for v in S.values()}; P2=[min(v[0] for (q,l),v in S.items() if q==p) for p in range(1,605)]
print('line starts only in one:',len(ls-L2),len(L2-ls),sorted(ls^L2)[:10]); print('page starts differ:',[p+1 for p in range(604) if ps[p]!=P2[p]])
old=[x for x in json.load(open('/tmp/lay.json'))['old']]; OP={}; 
for p,b,e in old: OP.setdefault(p,b)
print('pages that begin elsewhere than today:',[p for p in range(1,605) if OP[p]!=P2[p-1]])
import collections; print('lines per page, page:lines used',collections.Counter(len([1 for q,l in S if q==p]) for p in range(3,605)))
print('=== build')
w=json.load(open('/tmp/w.json')); OLD=json.load(open('/tmp/lines.old.json')); first={st[k][0]:k for k in st}; last={st[k][0]+st[k][1]:k for k in st}; se=g['se']; out=[]; pages=[]; odd=[]; mids=[]
for p in range(1,605):
    ln={l:S[q,l] for q,l in S if q==p}; pg=[]; top=max(max(ln),15 if p>2 else 0); ks=sorted(ln)
    for l in range(1,top+1):
        if l in ln:
            b,e=ln[l]; pg.append((b,e))
        else: pg.append(None)
    # the empty lines are surah names and basmalas: they belong to the next surah that starts
    i=0
    while i<len(pg):
        if pg[i] is None:
            j=i
            while j<len(pg) and pg[j] is None: j+=1
            nx=pg[j][0] if j<len(pg) else (min(v[0] for (q,l),v in S.items() if q==p+1))
            s=first.get(nx); k=j-i
            if s and s[1]==1:
                want=(['s%d'%s[0]] if s[0] in(1,9) else ['s%d'%s[0],'b'])
                if k==len(want): pg[i:j]=want
                elif j==len(pg) and k==1: pg[i:j]=want[:1]; odd.append((p,'name at the bottom',s))
                elif k==1 and i==0: pg[i:j]=['b']; odd.append((p,'basmala on top',s))
                else: odd.append((p,i,k,s,'??')); pg[i:j]=want
            else: odd.append((p,i,k,nx,s,'???')); del pg[i:j]; j=i
            i=max(j,i+1)
        else: i+=1
    if p<3: print(p,OLD[p-1],[x if isinstance(x,str) else x[1]-x[0] for x in pg]); pg2=OLD[p-1]; out.append(pg2)
    else:
        q=[]
        for x in pg:
            if isinstance(x,str): q.append(x); continue
            a,e=x; k=e-a; ends=sum(1 for y in w[a:e] if y[1]>=1); N=sum(y[0] for y in w[a:e])+ends*1.73+sum(.9 for y in w[a:e] if y[1]%1); m=max(1,k+ends-1); need=N+.17*m; gap=(18.6-N)/m
            if e in se and gap>1.45: q.append([k,1]); mids.append((p,k,round(gap,2)))
            elif need>18.6: q.append([k,round(max(18.61,N-ends*.38+.13*m),2)])
            elif gap>.85: q.append([k,round(max(17.1,N+.85*m),2)])
            else: q.append(k)
        out.append(q)
    a=min(v[0] for v in ln.values()); e=max(v[1] for v in ln.values()); assert a in first and e in last,(p,a,e); pages.append([*first[a],*last[e]])
print('odd',odd); print('centered',mids); c=lambda l:l[0] if isinstance(l,list) else l
assert sum(c(x) for p in out for x in p if not isinstance(x,str))==len(W)
assert sorted(int(x[1:]) for p in out for x in p if isinstance(x,str) and x[0]=='s')==list(range(1,115)),'names'; print('basmalas',sum(x=='b' for p in out for x in p),'lines per page',collections.Counter(len(p) for p in out[2:]))
op=json.load(open('/home/claude/app/src/pages.json')); print('pages.json changed on',[i+1 for i in range(604) if op[i]!=pages[i]]); print('586',op[585],pages[585],'145',op[144],pages[144]); sz=[x[1] for p in out for x in p if isinstance(x,list) and x[1]>1]; print('smallest',max(sz),'>5% smaller',sum(x>19.5 for x in sz))
json.dump(out,open('/home/claude/app/src/lines.json','w'),separators=(',',':')); json.dump(pages,open('/home/claude/app/src/pages.json','w'),separators=(',',':'))
