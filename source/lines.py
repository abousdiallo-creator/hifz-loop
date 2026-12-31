# Which words sit on which line of the Madani mushaf (1405H layout, 604 pages, 15 lines).
# out: per page, list of lines: "s<surah>" header, "b" basmala, or a word count; words run on in Quran order.
import json,collections
ref=json.load(open('node_modules/@tilawa/core/assets/ref-v6-45.json')); mine={(x[0],x[1]):len(x[2]) for x in ref['packedAyahs']}; order=[(x[0],x[1]) for x in ref['packedAyahs']]
flat=[(s,a,w) for s,a in order for w in range(1,mine[(s,a)]+1)]; pos={x:i for i,x in enumerate(flat)}; at=0; out=[]; gaps=[]; first=[]
for n in range(1,605):
    pg=[]; p=json.load(open(f'/home/claude/ref/mushaf-layout/mushaf/QPC1/page-{n:03d}.json')); start=None
    for l in p['lines']:
        t=l['type']
        if t=='surah-header': pg.append('s%d'%int(l['surah']))
        elif t=='basmala': pg.append('b')
        else:
            ids=[pos[k] for w in l['words'] for k in [tuple(map(int,w['location'].split(':')))] if k in pos]
            if not ids: gaps.append((n,l['line'],'empty',l['text'][:30])); continue
            if ids[0]!=at or ids!=list(range(ids[0],ids[0]+len(ids))): gaps.append((n,l['line'],flat[at],flat[ids[0]]))
            start=start if start is not None else ids[0]; at=ids[-1]+1; pg.append(('w',ids[0]))
    out.append(pg); first.append(flat[start])
starts=[x[1] for p in out for x in p if isinstance(x,tuple)]+[len(flat)]; starts[0]=0; it=iter(range(len(starts))); fin=[]
for p in out:
    q=[]
    for x in p:
        if isinstance(x,tuple): i=next(it); q.append(starts[i+1]-starts[i])
        else: q.append(x)
    fin.append(q)
assert sum(x for p in fin for x in p if isinstance(x,int))==len(flat) and all(x>0 for p in fin for x in p if isinstance(x,int))
json.dump(fin,open('lines.json','w'),separators=(',',':')); print('ok',len(flat))
