# Letter size per page: a page with few words gets bigger letters, so its lines fill up like in print. Tight lines keep the size they need.
import json,statistics as st
L=json.load(open('/tmp/lines47.json')); w=json.load(open('/tmp/w.json')); at=0; bases=[]; gaps=[]; old=[]
for p,pg in enumerate(L,1):
    R=[]
    for j,l in enumerate(pg):
        if isinstance(l,str): continue
        k=l[0] if isinstance(l,list) else l; a,e=at,at+k; at=e
        if p<3: continue
        ends=sum(1 for y in w[a:e] if y[1]>=1); N=sum(y[0] for y in w[a:e])+ends*1.73+sum(.9 for y in w[a:e] if y[1]%1); m=max(1,k+ends-1)
        R.append((j,k,N,m,isinstance(l,list) and l[1]==1,l[1] if isinstance(l,list) else 18.6))
    if p<3: continue
    F=sorted(N+.32*m for j,k,N,m,mid,o in R if not mid); base=min(18.6,max(16.3,F[int(len(F)*.7)])); bases.append(base)
    for j,k,N,m,mid,o in R:
        if mid: continue
        if o>18.6: continue
        v=max(N+.17*m, min(base,18.6)); 
        if (v-N)/m>.7: v=max(16.3,base-1.1,N+.7*m)
        v=min(v,18.6); old.append((o-N)/m*96/o*3.93); gaps.append((v-N)/m*96/v*3.93); pg[j]=[k,round(v,2)] if v<18.59 else k
json.dump(L,open('/home/claude/app/src/lines.json','w'),separators=(',',':'))
for n,g in(('47',old),('new',gaps)): g=sorted(g); print(n,'gap px: mid %.1f  90%% %.1f  99%% %.1f  max %.1f'%(st.median(g),g[int(len(g)*.9)],g[int(len(g)*.99)],g[-1]),'over 20:',sum(x>20 for x in g))
print('base sizes',[round(x,1) for x in st.quantiles(bases,n=10)])
