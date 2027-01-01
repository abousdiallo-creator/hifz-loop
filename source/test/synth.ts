import { syntheticFixture } from "/home/claude/ref/tilawa/packages/tilawa-core/test/fixtures/synthetic.ts";
import { loadReferenceIndex } from "@tilawa/core";
(window as any).synth = async (from:any,to:any,ed:any[]) => {
  const ix = loadReferenceIndex(await (await fetch("data/ref.json")).json());
  const f=(r:any)=>ix.words.find(w=>w.surah===r[0]&&w.ayah===r[1]&&w.word===r[2])!, b=f(from).start, R=(r:any)=>({surah:r[0],ayah:r[1],word:r[2]});
  const edits=ed.flatMap(([k,r,t]:any)=>{const w=f(r),at=w.start-b,n=w.end-w.start; return k==="omit"?[{kind:"del",at,count:n}]:[{kind:"del",at,count:n},{kind:"ins",at,text:t||"دaخaلu"}]});
  return syntheticFixture(ix as any,{id:"t",from:R(from),to:R(to),edits,chunkSize:4} as any).evidence;
};
