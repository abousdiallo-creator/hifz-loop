import { readFileSync } from "node:fs"; import { createTilawa } from "@tilawa/core/node"; import { loadReferenceIndex } from "@tilawa/core";
import { syntheticFixture } from "/home/claude/ref/tilawa/packages/tilawa-core/test/fixtures/synthetic.ts";
// @ts-ignore
import { Round } from "../src/round.js";
const raw = JSON.parse(readFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json","utf8")), ix:any = loadReferenceIndex(raw);
const T:any = await createTilawa({ modelDir: "/home/claude/ref/tilawa/packages/tilawa-core/test/fixtures/tiny-v6", telemetry:false } as any);
const words:any[]=[]; for(const [s,a,ids] of raw.packedAyahs) if(s===5&&a<=3) ids.forEach((d:number,i:number)=>words.push({s,a,w:i+1,text:raw.dict[d][0]}));
const n3=words.filter(w=>w.a===3).length, R=(s:number,a:number,w:number)=>({surah:s,ayah:a,word:w});
const part=(from:any,to:any,edits:any[]=[])=>syntheticFixture(ix,{id:"x",from,to,edits} as any).evidence[0].phonemes;
const len=(f:any,t:any)=>part(f,t).length;
const noise=(n:number,seed:number)=>{const p=part(R(1,1,1),R(1,1,1),[{kind:"noise",at:0,length:n,seed}]);return p.slice(0,n)};
type Seg={ph:any[],gap?:number};
function run(segs:Seg[],verbose=false,passage:any={from:{surah:5,ayah:1},to:{surah:5,ayah:3}}){
  const s=T.startMemorization(passage,{confirm:{after:"next-word"}}); const r:any=new Round(words,()=>{}); let max=0,f=0,ended=false; const log:string[]=[];
  const feed=(e:any)=>{ if(ended) return; if(r.event(e)) ended=true; const shown=r.st.filter((x:string)=>x!=="hid").length; if(e.type==="position"||e.type==="checker"){const o=e.observed?.[0]?.word?e.observed[0]:null; log.push(`${e.type} ${e.state} ${o?`${o.word.ayah}:${o.word.word} span ${o.span?.start.ayah}:${o.span?.start.word}-${o.span?.end.ayah}:${o.span?.end.word} per ${o.per} sup ${o.support?.covered}/${o.support?.length}`:JSON.stringify(e.location??"")+(e.errorClass??"")} shown=${shown}`)} max=Math.max(max,shown); };
  for(const g of segs){ f+=g.gap??0; const b=g.ph[0]?.start??0; const ph=g.ph.map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f})); for(let i=0;i<ph.length;i+=4) for(const e of s.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:ph.slice(i,i+4)})) feed(e); f=(ph.at(-1)?.end??f)+3; }
  for(const e of s.endEvidence()) feed(e); r.finish(); r.settle(); if(verbose) console.log(log.join("\n"));
  return {shown:max,final:r.reached,miss:r.miss.size>12?r.miss.size+' ('+Math.min(...r.miss.keys())+'-'+Math.max(...r.miss.keys())+')':[...r.miss.keys()].join(),maybe:[...r.maybe.keys()].join(),stopped:r.stopped};
}
const bas={ph:part(R(1,1,1),R(1,1,4))}, open5={ph:part(R(5,1,1),R(5,1,5)),gap:30}, start3={ph:part(R(5,1,1),R(5,1,3)),gap:40};

const P=(a:any,b:any,g=0)=>({ph:part(a,b),gap:g}); const why=(k:number,f:any)=>{console.log('--- swap',k,JSON.stringify(f));console.log(JSON.stringify(run([P(R(5,1,1),R(5,1,k-1)),P(f,f),P(R(5,1,k+1),R(5,1,k+4))],true)))}; const V=process.argv[2]==="-v";
const swap=(k:number,f:any)=>run([P(R(5,1,1),R(5,1,k-1)),P(f,f),P(R(5,1,k+1),R(5,2,10))]);
const o:any[]=[]; for(let k=3;k<=15;k++) for(const f of [R(2,2,5),R(1,2,4),R(112,1,4),R(2,7,3)]) { const r=swap(k,f); o.push((String(r.miss).split(",").includes(String(k-1))?"Y":String(r.miss)?"near("+(k-1)+":"+r.miss+")":"no("+(k-1)+")")+(r.maybe?"m"+r.maybe:"")); }
if(false){why(3,R(1,2,4));why(6,R(112,1,4));why(12,R(2,7,3));} console.log("one swapped word:",o.join(" "));
const r0=run([P(R(5,1,1),R(5,3,n3))]); console.log("clean read, oranges:",r0.maybe||"none"); console.log("rest of ayah 1 changed to 2:183, then ayah 2", run([P(R(5,1,1),R(5,1,5)),P(R(2,183,4),R(2,183,14)),P(R(5,2,1),R(5,2,20),20)],false));
console.log("rest of ayah 1 changed, then stops", run([P(R(5,1,1),R(5,1,5)),P(R(2,183,4),R(2,183,14))],false));
console.log("changed from the middle to 3:102, stops", run([P(R(5,1,1),R(5,1,3)),P(R(3,102,4),R(3,102,12))],false));
console.log("3 words changed, then carries on", run([P(R(5,1,1),R(5,1,6)),P(R(2,2,1),R(2,2,3)),P(R(5,1,10),R(5,2,10))],false));
