import json,re,collections
d=json.load(open('/home/claude/app/dist/data/ref.json')); F=[];st={}
def bare(t): return re.sub('[آأإٱ]','ا',re.sub('[^\u0621-\u064a\u0671]','',t))
for x in d['packedAyahs']:
    st[x[0],x[1]]=len(F)
    for j in x[2]: F.append(bare(d['dict'][j][0]))
def count(i,n):
    k=F[i:i+n]; return sum(1 for p in range(len(F)-n+1) if F[p]==k[0] and F[p:p+n]==k)
idx=collections.defaultdict(list)
for i in range(len(F)-1): idx[F[i],F[i+1]].append(i)
def uniq(i,n):
    if n<2: return 99
    k=F[i:i+n]; return sum(1 for p in idx[k[0],k[1]] if F[p:p+n]==k)
D=json.load(open('/tmp/find.json')); tot=len(D)
def sim(rule):
    found=[];wrong=0;never=0
    for s,a,w0,ev in D:
        true=st[s,a]+w0; hit=None
        for said,state,hold,sp,per,no in ev:
            if not sp: continue
            i=st[sp[0],sp[1]]+sp[2]-1; z=st[sp[3],sp[4]]+sp[5]-1; n=z-i+1
            if rule(state,hold,i,n,per,no,sp): hit=(said,i); break
        if not hit: never+=1; continue
        found.append(hit[0]); wrong+= not (abs(hit[1]-true)<=3)
    found.sort(); m=len(found); return f"found {m}/{tot} never {never} wrong {wrong} | words said: half by {found[m//2]}, 90% by {found[int(m*.9)]}, avg {sum(found)/m:.1f}"
now=lambda st_,h,i,n,p,no,sp: st_=='locked' and not h and (n>=4 if sp[:2]==sp[3:5] else True) and p<=.3
print('today      ',sim(now))
print('first lock ',sim(lambda s,h,i,n,p,no,sp: s=='locked' and not h and p<=.3))
print('unique 3   ',sim(lambda s,h,i,n,p,no,sp: p<=.3 and (now(s,h,i,n,p,no,sp) or (n>=3 and uniq(i,n)==1))))
print('unique 2   ',sim(lambda s,h,i,n,p,no,sp: p<=.3 and (now(s,h,i,n,p,no,sp) or (n>=2 and uniq(i,n)==1))))
print('unique only',sim(lambda s,h,i,n,p,no,sp: p<=.3 and n>=3 and uniq(i,n)==1))
import statistics
print('first event of any kind, words said:',statistics.median([e[3][0][0] for e in D if e[3]]),collections.Counter(e[3][0][1] for e in D if e[3]))
W=[ (s,a,[e[:4] for e in ev][:5]) for s,a,w0,ev in D if not ev]; print('silent',len(W))
amb=[sum(1 for k in range(1) if uniq(st[s,a],4)>1) for s,a,_,_ in D]; print('ayahs whose first 4 words are not unique:',sum(amb))
print('--- page on screen')
P=json.load(open('/home/claude/app/src/pages.json')); D=json.load(open('/tmp/find.json')); key=lambda s,a:s*1000+a
def page(s,a): return next(i for i,p in enumerate(P) if key(p[0],p[1])<=key(s,a)<=key(p[2],p[3]))
def sim2(pref,base):
    found=[];wrong=never=0
    for s,a,w0,ev in D:
        true=st[s,a]; pg=page(s,a); hit=None
        for said,state,hold,sp,per,obs in ev:
            if not sp: continue
            i=st[sp[0],sp[1]]+sp[2]-1; n=st[sp[3],sp[4]]+sp[5]-i
            if state=='locked' and not hold and n>=3: hit=(said,i); break
            if pref:
                here=[o for o in obs if page(o[0],o[1])==pg and st[o[3],o[4]]+o[5]-(st[o[0],o[1]]+o[2]-1)>=3]
                if len(here)==1: o=here[0]; hit=(said,st[o[0],o[1]]+o[2]-1); break
        if not hit: never+=1; continue
        found.append(hit[0]); wrong+= not abs(hit[1]-true)<=3
    found.sort(); m=len(found); return f"found {m} never {never} wrong {wrong} half {found[m//2]} 90% {found[int(m*.9)]} avg {sum(found)/m:.1f}"
print('lock, 3 words          ',sim2(False,0)); print('+ the page that is open',sim2(True,0))
