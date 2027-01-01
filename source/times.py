# Word timings for the reciters: cpfair/quran-align (CC BY 4.0) -> src/times/<reciter>.json, in 10 ms steps: gap before the word, length of the word.
import json,os,sys
src=sys.argv[1]; ref=json.load(open('node_modules/@tilawa/core/assets/ref-v6-45.json')); os.makedirs('src/times',exist_ok=True)
disp=json.load(open('src/disp.json'))['w'].split(' ')
for f in ['Husary_64kbps','Husary_Muallim_128kbps','Minshawy_Murattal_128kbps','Alafasy_128kbps','Abdul_Basit_Murattal_64kbps']:
    d={(x['surah'],x['ayah']):x['segments'] for x in json.load(open(f'{src}/{f}.json'))}; G=[]; L=[]; at=0; guess=0; back=0
    for x in ref['packedAyahs']:
        s,a,n=x[0],x[1],len(x[2]); W=disp[at:at+n]; at+=n; seg=[y for y in d[(s,a)] if y[1]>y[0]]; m=max((y[1] for y in seg),default=0)
        t=[None]*n
        if m>n or (m<n and (s,a)==(15,7)): # their word count differs here: spread the words by length over the whole ayah
            seg=[[0,n,min(y[2] for y in seg),max(y[3] for y in seg)]]
        for i,j,b,e in seg:
            j=min(j,n); w=[len(W[k]) for k in range(i,j)]; c=b
            for k,z in zip(range(i,j),w):
                q=(e-b)*z/sum(w)
                if t[k] is None: t[k]=[c,c+q]
                c+=q
        last=0
        for k in range(n):
            if t[k] is None:
                guess+=1; nx=next((t[q][0] for q in range(k+1,n) if t[q]),last+400); t[k]=[last,max(last+50,min(nx,last+700))]
            if t[k][0]<last-5: back+=1
            b=max(last,t[k][0]); e=max(b+40,t[k][1]); G.append(round((b-last)/10)); L.append(max(1,round((e-b)/10))); last=last+G[-1]*10+L[-1]*10
    assert len(G)==len(disp); json.dump([G,L],open(f'src/times/{f}.json','w'),separators=(',',':')); print(f,os.path.getsize(f'src/times/{f}.json')//1024,'KB guessed',guess,'out of order',back)
