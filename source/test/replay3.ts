import { readFileSync } from "node:fs"; import { createTilawa } from "@tilawa/core/node"; import { loadReferenceIndex } from "@tilawa/core";
import { syntheticFixture } from "/home/claude/ref/tilawa/packages/tilawa-core/test/fixtures/synthetic.ts";
// @ts-ignore
import { Round } from "../src/round.js";
const raw = JSON.parse(readFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json","utf8")), ix:any = loadReferenceIndex(raw);
const T:any = await createTilawa({ modelDir: "/home/claude/ref/tilawa/packages/tilawa-core/test/fixtures/tiny-v6", telemetry:false } as any);
const W=(s:number,a:number)=>raw.packedAyahs.find((x:any)=>x[0]===s&&x[1]===a)[2].map((d:number,i:number)=>({s,a,w:i+1,text:raw.dict[d][0]}));
const part=(s:number,a:number,f:number,t:number)=>syntheticFixture(ix,{id:"x",from:{surah:s,ayah:a,word:f},to:{surah:s,ayah:a,word:t}} as any).evidence[0].phonemes;
const noise=(n:number,sd:number)=>syntheticFixture(ix,{id:"n",from:{surah:1,ayah:1,word:1},to:{surah:1,ayah:1,word:1},edits:[{kind:"noise",at:0,length:n,seed:sd}]} as any).evidence[0].phonemes.slice(0,n);
const v=process.argv[2]==="-v";
function run(s:number,a:number,to:number,segs:any[],verbose=false){
  const words=[] as any[]; for(let k=a;k<=to;k++) words.push(...W(s,k)); const S=T.startMemorization({from:{surah:s,ayah:a},to:{surah:s,ayah:to}},{confirm:{after:"next-word"}}); const r:any=new Round(words,()=>{}); let f=0; const L:string[]=[];
  const see=(e:any)=>{r.event(e); if(e.type==="position"){const o=e.observed?.[0]; L.push(`  ${e.state} ${o?.word?`${o.word.surah}:${o.word.ayah}:${o.word.word} from ${o.span?.start.ayah}:${o.span?.start.word} per ${(+o.per).toFixed(2)}`:""} | cur ${r.cur} pos ${r.pos} away ${r.away}`);}else if(e.type==="checker")L.push(`  * ${e.state} ${e.errorClass} ${e.location?.ayah}:${e.location?.word}`)};
  for(const [ph,gap] of segs){f+=gap; const b=ph[0].start; for(let i=0;i<ph.length;i+=4) for(const e of S.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:ph.slice(i,i+4).map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f}))})) see(e); f+=ph.at(-1).end-b+3; L.push("  --");}
  S.dispose(); if(verbose) console.log(L.join("\n")); return {cur:r.cur,last:r.last,atEnd:!!r.atEnd};
}
const sc=(s:number,a:number)=>{const n=W(s,a).length,p=(f:number,t:number)=>part(s,a,f,t),h=Math.max(2,Math.floor(n*0.6)); return {
 plain:[[p(1,n),0]], "start said twice":[[p(1,2),0],[p(1,n),50]], "left out a word, then over":[[[...p(1,2)],0],[p(Math.min(4,n),Math.min(n,6)),3],[p(1,n),60]],
 "stops in the middle, long pause, goes on":[[p(1,h),0],[p(h+1,n),200]], "stops, goes back 2 words":[[p(1,h),0],[p(Math.max(1,h-1),n),100]],
 "says it all, then over again":[[p(1,h),0],[p(1,h),60],[p(1,n),60]], "side talk, then over":[[p(1,h),0],[noise(40,77),50],[p(1,n),60]], "side talk, then the rest":[[p(1,h),0],[noise(40,77),50],[p(h+1,n),60]],
 "side talk, last part 3 times":[[p(1,h),0],[noise(40,99),50],[p(h,n),60],[p(h,n),60],[p(h,n),60]] } as any};
if(v){ for(const k of ["side talk, then the rest","side talk, last part 3 times"]) {console.log(k); console.log(run(2,8,8,sc(2,8)[k],true));} }
const list:[number,number][]=[[2,8],[5,1],[5,2],[4,176],[2,7],[2,10],[2,13],[2,21],[2,30],[3,14],[18,10],[36,12],[67,3],[24,35],[49,12]];
for(const k of Object.keys(sc(2,8))){ const bad:string[]=[]; for(const [s,a] of list){ if(W(s,a).length<7&&k!=="plain") continue; for(const end of [a,a+1]){ if(!raw.packedAyahs.some((x:any)=>x[0]===s&&x[1]===end)) continue; const n=W(s,a).length; const x=run(s,a,end,sc(s,a)[k]); if(x.cur<n-1) bad.push(`${s}:${a}${end>a?"+":""} stuck ${x.cur+1}/${n}`);} } console.log(k+":",bad.length?bad.join(", "):"ok"); }
// Heavy side talk, then the rest of the ayah; with and without a fresh start when nothing has moved for a while.
let K:any={};
function heal(s:number,a:number,to:number,segs:any[],on:boolean){
  const words=[] as any[]; for(let k=a;k<=to;k++) words.push(...W(s,k)); const mk=(from:number)=>T.startMemorization({from:{surah:s,ayah:from},to:{surah:s,ayah:to}},{confirm:{after:"next-word"}});
  let S=mk(a); const r:any=new Round(words,()=>{}); let f=0,since=0,mark="",fresh=0; let recent:any[]=[]; const push=(ph:any[])=>{for(const e of S.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:ph})) r.event(e)};
  for(const [ph,gap] of segs){f+=gap; const b=ph[0].start; for(let i=0;i<ph.length;i+=4){const q=ph.slice(i,i+4).map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f})); recent.push(...q); recent=recent.slice(-32); push(q); const m=r.cur+"/"+r.pos; if(m!==mark){mark=m;since=0}else since+=q.length;
    if(on&&since>=40&&r.cur<r.last){since=0; fresh++; const w=words[Math.max(0,r.cur)]; r.fresh?.(); S.dispose?.(); S=mk(w.a); const b0=recent[0].start; push(recent.map(p=>({...p,start:p.start-b0,end:p.end-b0}))); }} f+=ph.at(-1).end-b+3;}
  S.dispose?.(); for(const w of r.miss.values()) K[w]=(K[w]||0)+1; return {cur:r.cur,fresh,miss:r.miss.size};
}
for(const on of [false,true]) for(const L of [60,200]){ K={}; let tot=0,st=0,fr=0,ms=0; const ex:string[]=[]; for(const [s,a] of list){const n=W(s,a).length,h=Math.floor(n*0.6); for(let sd=1;sd<=2;sd++){tot++; const x=heal(s,a,a,[[part(s,a,1,h),0],[noise(L,sd*7919+a),50],[part(s,a,Math.max(1,h-1),n),60]],on); fr+=x.fresh; ms+=x.miss; if(x.cur<n-1){st++; ex.push(`${s}:${a}@${x.cur+1}/${n}`)}}} console.log(`talk ${L}, fresh start ${on?"ON":"off"}: stuck ${st}/${tot}, restarts ${fr}, false reds ${ms} ${JSON.stringify(K)}`,ex.slice(0,8).join(" ")); }
