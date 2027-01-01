import json,glob,collections,re
B='/tmp/q/x_quran-madina-html-2.2.2.tgz/package/assets/db/v2/'
L=json.load(open('/home/claude/app/src/lines.json')); ref=json.load(open('/home/claude/app/dist/data/ref.json'))
st={};n=0;ends=set();ae={}
for x in ref['packedAyahs']: st[x[0],x[1]]=(n,len(x[2])); n+=len(x[2]); ends.add(n)
last={}
for (s,a),(b,k) in st.items(): last[s]=b+k
se=set(last.values())
# our line starts: (page,line no among word lines) 
ours=[];at=0;mid=[]
for p,pg in enumerate(L,1):
    for i,l in enumerate(pg,1):
        if isinstance(l,str): continue
        c=l[0] if isinstance(l,list) else l; ours.append((p,i,at,at+c)); 
        if isinstance(l,list) and l[1]==1: mid.append((p,i,c,at+c in se))
        at+=c
bad=[m for m in mid if m[0]>2 and not m[3]]; print('centered, pages 3+:',len([m for m in mid if m[0]>2]),'of which not the end of a surah:',len(bad),'on pages',sorted({m[0] for m in bad})); print('end-of-surah ones',[m[:3] for m in mid if m[3]])
def theirs(nm):
    S={};seen=collections.Counter()
    for f in sorted(glob.glob(B+nm+'/juz-*.json')):
        for s,a,p,ls in json.load(open(f))['d']:
            s+=1;a-=1
            if (s,a) not in st: continue
            b,k=st[s,a]; j=0
            for x in ls:
                w=sum(1 for t in x['t'].split() if re.search('[\u0621-\u063a\u0641-\u064a\u0671]',t))
                if w: S.setdefault((p,x['l']),[10**9,0]); q=S[p,x['l']]; q[0]=min(q[0],b+j); q[1]=max(q[1],b+j+w)
                j+=w
            if j!=k: seen['count off']+=1; seen[(s,a,j,k)]+=1
    return S,seen
for nm in ('Madina-1405H','Madina-1441H'):
    S,seen=theirs(nm); print(nm,len(S),list(seen.items())[:5])
    A={(p,b,e) for p,i,b,e in ours}; T={(p,b,e) for (p,l),(b,e) in S.items()}
    d=sorted({x[0] for x in A^T}); print(' pages with any different line break:',len(d),d[:60])
print('---254/443')
W=json.load(open('/home/claude/app/src/disp.json'))['w'].split(' ')
S,_=theirs('Madina-1405H')
for p in (254,443):
    print(p,'ours',[e-b for q,i,b,e in ours if q==p],'print',[S[k][1]-S[k][0] for k in sorted(S) if k[0]==p])
    o=[(b,e) for q,i,b,e in ours if q==p]; t=[S[k] for k in sorted(S) if k[0]==p]
    for x,y in zip(o,t):
        if x!=tuple(y): print('  ours:',' '.join(W[x[0]:x[1]]),'\n  print:',' '.join(W[y[0]:y[1]]))
S4,_=theirs('Madina-1441H'); pb=lambda S:{p:min(v[0] for (q,l),v in S.items() if q==p) for p in range(1,605)}
a,b=pb(S),pb(S4); print('pages that begin at a different word in the new print:',[p for p in a if a[p]!=b[p]][:20])
json.dump({'old':[[p,b,e] for p,i,b,e in ours],'new':[[k[0],*S4[k]] for k in sorted(S4)]},open('/tmp/lay.json','w'))
