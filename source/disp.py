# What is shown on the page: the King Fahd Complex's own Hafs text and signs, lined up with the word numbers the listener uses.
import json,bisect
ref=json.load(open('node_modules/@tilawa/core/assets/ref-v6-45.json')); d=json.load(open('hafs.json')); W=d['words']; st=d['ayah_starts']+[len(W)]; T=d['mark_types']; print(T)
out=[]; mp={}; odd=[]; at=0
for k,x in enumerate(ref['packedAyahs']):
    n=len(x[2]); ws=W[st[k]:st[k+1]]
    if len(ws)!=n: odd.append((x[0],x[1],n,len(ws),[ref['dict'][i][0] for i in x[2]][:6],ws[:6]))
    if len(ws)==n-1:
        j=next((i for i,w in enumerate(ws) if ' ' in w),None); mine=[ref['dict'][i][0] for i in x[2]]
        if j is None: # find the joined word by length
            sk=lambda s:''.join(c for c in s if '\u0621'<=c<='\u064a'); j=next(i for i,w in enumerate(ws) if len(sk(w))>=len(sk(mine[i]))+len(sk(mine[i+1]))-1 and len(sk(mine[i+1]))>1 and sk(w)[-2:]==sk(mine[i+1])[-2:]); ws=ws[:j]+['لَّوۡ','مَا']+ws[j+1:]
        else: a,b=ws[j].split(' ',1); ws=ws[:j]+[a,b]+ws[j+1:]
        idx=[i if i<=j else i-1 for i in range(n)]
    else: idx=list(range(len(ws)))
    assert len(ws)==n,(x[0],x[1],n,len(ws))
    for i,o in enumerate(idx): mp[st[k]+o]=at+i
    out+=ws; at+=n
print('uneven ayahs',odd); print('words',len(out),'any spaces',sum(' ' in w for w in out))
marks=[[mp[i],t] for i,t in d['marks'] if T[t]['sign'] in 'ۖۗۘۙۚۛۜ۞۩']; print('marks',len(marks),'of',len(d['marks']))
json.dump({'w':' '.join(out),'marks':marks,'signs':[T[i].get('sign') for i in range(len(T))],'before':[i for i in range(len(T)) if T[i].get('side')=='before'],'juz':[mp[i] for i in d['juz_starts']]},open('src/disp.json','w'),ensure_ascii=False,separators=(',',':'))
