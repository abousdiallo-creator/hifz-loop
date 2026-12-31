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
  return {shown:max,final:r.reached,miss:r.miss.size>12?r.miss.size+' ('+Math.min(...r.miss.keys())+'-'+Math.max(...r.miss.keys())+')':[...r.miss.keys()].join(),stopped:r.stopped};
}
const bas={ph:part(R(1,1,1),R(1,1,4))}, open5={ph:part(R(5,1,1),R(5,1,5)),gap:30}, start3={ph:part(R(5,1,1),R(5,1,3)),gap:40};
console.log('no basmala, ayah 1 alone', run([{ph:part(R(5,1,1),R(5,1,17))}],false));
const v=process.argv[2]==="-v";
console.log("basmala + first 5 words", run([bas,open5]));
console.log("start said twice", run([bas,start3,{...open5,gap:60}],v));
console.log("start said 3 times", run([bas,start3,start3,{...open5,gap:60}]));
for(const L of [15,40,80]){ const o=[]; for(let sd=1;sd<=25;sd++) o.push(run([bas,open5,{ph:noise(L,sd*7919),gap:80}]).shown); console.log("5 words then other talk",L,"max shown per try",o.join(" ")); }
console.log("talk in the middle, then carries on", [1,2,3,4,5,6,7,8].map(sd=>{const x=run([bas,open5,{ph:noise(40,sd*7919),gap:80},{ph:part(R(5,1,6),R(5,3,n3)),gap:80}]);return x.final+"/miss "+x.miss}).join(" | "));
console.log("whole range", run([bas,{ph:part(R(5,1,1),R(5,3,n3)),gap:30}]));
console.log("really skips ayah 2", run([{ph:part(R(5,1,1),R(5,1,17))},{ph:part(R(5,3,1),R(5,3,n3)),gap:40}]));
console.log("wrong word 4, missed word 2:8", (()=>{const w=(a:number,k:number)=>ix.words.find((x:any)=>x.surah===5&&x.ayah===a&&x.word===k),b=w(1,1).start; const A=w(1,4),B=w(2,8);return run([{ph:part(R(5,1,1),R(5,3,n3),[{kind:"del",at:A.start-b,count:A.end-A.start},{kind:"ins",at:A.start-b,text:"دaخaلu"},{kind:"del",at:B.start-b,count:B.end-B.start}])}])})());
console.log("goes back 6 words", run([{ph:part(R(5,1,1),R(5,1,12))},{ph:part(R(5,1,7),R(5,3,n3)),gap:40}]));
