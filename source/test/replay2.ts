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
{const s=T.startMemorization({from:{surah:5,ayah:1},to:{surah:5,ayah:3}},{confirm:{after:"next-word"}}); const r:any=new Round(words,()=>{}); const path:number[]=[]; let f=0;
for(const g of [P(R(5,1,1),R(5,2,6)),P(R(5,1,12),R(5,2,10),60)]){f+=g.gap; const b=g.ph[0].start; for(let i=0;i<g.ph.length;i+=4){ for(const e of s.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:g.ph.slice(i,i+4).map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f}))})) r.event(e); if(path.at(-1)!==r.pos) path.push(r.pos);} f+=g.ph.at(-1).end-b+3;}
console.log("reads to word 29, goes back to word 12: highlight path",path.join(" "),"miss",[...r.miss.keys()].join());}
const live=(()=>{const w=(k:number)=>ix.words.find((x:any)=>x.surah===5&&x.ayah===1&&x.word===k),b=w(1).start,A=w(4),B=w(9); const s=T.startMemorization({from:{surah:5,ayah:1},to:{surah:5,ayah:3}},{confirm:{after:"next-word"},minConfidence:0.45}); const r:any=new Round(words,()=>{}); const out:string[]=[]; const ph=part(R(5,1,1),R(5,2,10),[{kind:"del",at:A.start-b,count:A.end-A.start},{kind:"ins",at:A.start-b,text:"دaخaлu".replace("л","ل")},{kind:"del",at:B.start-b,count:B.end-B.start}]); let last=""; for(let i=0;i<ph.length;i+=4){for(const e of s.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:ph.slice(i,i+4)})) r.event(e); const now=`red[${[...r.miss.keys()]}] orange[${[...r.maybe.keys()]}]`; if(now!==last){out.push("at word "+(r.pos+1)+": "+now); last=now;}} return out})();
console.log("LIVE, word 4 swapped, word 9 left out:\n  "+live.join("\n  "));
const n1=words.filter(w=>w.a===1).length, w1=words.slice(0,n1), pas={from:{surah:5,ayah:1},to:{surah:5,ayah:1}};
const one=(segs:any[])=>{const s=T.startMemorization(pas,{confirm:{after:"next-word"},minConfidence:0.45}); const r:any=new Round(w1,()=>{}); let f=0; for(const g of segs){const b=g.ph[0].start; for(let i=0;i<g.ph.length;i+=4) for(const e of s.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:g.ph.slice(i,i+4).map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f}))})) r.event(e); f+=g.ph.at(-1).end-b+3;} r.finish(); for(const e of s.endEvidence()) r.event(e); r.settle(); return r};
const c1=one([P(R(5,1,1),R(5,1,n1))]); console.log("ONE AYAH clean: red",[...c1.miss.keys()].join()||"none","orange",[...c1.maybe.keys()].join()||"none","stopped",c1.stopped);
let red=0,org=0,non:string[]=[],tot=0; for(let k=2;k<=n1;k++) for(const f of [R(2,2,5),R(1,2,4),R(112,1,4),R(2,7,3)]){const r=one([P(R(5,1,1),R(5,1,k-1)),P(f,f),...(k<n1?[P(R(5,1,k+1),R(5,1,n1))]:[])]); tot++; if([k-2,k-1,k].some(x=>r.miss.has(x)))red++; else if([k-2,k-1,k].some(x=>r.maybe.has(x)))org++; else non.push(k+(r.stopped?"(stopped)":""));}
console.log("ONE AYAH swapped word:",tot,"red",red,"orange",org,"missed at word",non.join(" "));
red=org=0;non=[]; for(let k=2;k<n1;k++){const r=one([P(R(5,1,1),R(5,1,k-1)),P(R(5,1,k+1),R(5,1,n1))]); if([k-2,k-1,k].some(x=>r.miss.has(x)))red++; else if([k-2,k-1,k].some(x=>r.maybe.has(x)))org++; else non.push(String(k));}
console.log("ONE AYAH left-out word:",n1-2,"red",red,"orange",org,"missed at word",non.join(" "));
for(const [name,nw] of [["1 word",1],["2 words",2],["4 words",4]] as any){ const s=T.startMemorization({from:{surah:5,ayah:1},to:{surah:5,ayah:3}},{confirm:{after:"next-word"}}); const r:any=new Round(words,()=>{},[n1-1,n1+51-1,words.length-1]); const go=(g:any,f:number)=>{const b=g.ph[0].start; for(let i=0;i<g.ph.length;i+=4) for(const e of s.pushEvidence({inventory:ix.inventoryId,frameMs:20,phonemes:g.ph.slice(i,i+4).map((p:any)=>({...p,start:p.start-b+f,end:p.end-b+f}))})) r.event(e); return f+g.ph.at(-1).end-b+3};
const f=go(P(R(5,1,1),R(5,1,n1)),0); r.finish(); go(P(R(5,2,1),R(5,2,nw)),f+60); for(const e of s.endEvidence()) r.event(e); r.settle(); console.log("CUT: ended after ayah 1,",name,"of ayah 2 arrive late -> stopped",r.stopped,"clean",r.clean,"goal ok",r.goal===n1-1);}
const r0=run([P(R(5,1,1),R(5,3,n3))]); console.log("clean read, oranges:",r0.maybe||"none"); console.log("rest of ayah 1 changed to 2:183, then ayah 2", run([P(R(5,1,1),R(5,1,5)),P(R(2,183,4),R(2,183,14)),P(R(5,2,1),R(5,2,20),20)],false));
console.log("rest of ayah 1 changed, then stops", run([P(R(5,1,1),R(5,1,5)),P(R(2,183,4),R(2,183,14))],false));
console.log("changed from the middle to 3:102, stops", run([P(R(5,1,1),R(5,1,3)),P(R(3,102,4),R(3,102,12))],false));
console.log("3 words changed, then carries on", run([P(R(5,1,1),R(5,1,6)),P(R(2,2,1),R(2,2,3)),P(R(5,1,10),R(5,2,10))],false));
