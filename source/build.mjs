import * as esbuild from "esbuild"; import fs from "node:fs"; 
const VERSION="23";
const T="/home/claude/ref/tilawa";
const names=()=>{const q=JSON.parse(fs.readFileSync(T+"/web/frontend/public/quran.json"));const o=[];for(const a of q)o[a.surah-1]??=[a.surah_name_en,a.surah_name];return o};
for (const [out,PREVIEW,TEST] of [["dist","false","false"],["preview","true","false"],["disttest","false","true"]]) {
  fs.rmSync(out,{recursive:true,force:true}); for (const d of ["data","fonts"]) fs.mkdirSync(out+"/"+d,{recursive:true});
  await esbuild.build({entryPoints:["src/app.js"],bundle:true,format:"esm",splitting:true,outdir:out,define:{PREVIEW,TEST,VERSION:JSON.stringify(VERSION)},minifySyntax:true,target:"safari16.4",
    alias:{"onnxruntime-web/all":"onnxruntime-web/wasm"},logLevel:"warning"});
  fs.copyFileSync("src/style.css",out+"/style.css"); 
  let h=fs.readFileSync("src/index.html","utf8"); if(PREVIEW==="true") h=h.replace(/<link rel="(manifest|icon|apple-touch-icon)".*\n/g,""); fs.writeFileSync(out+"/index.html",h.replaceAll("__V__",VERSION));
  fs.copyFileSync("src/UthmanicHafs-v-3.0.ttf",out+"/fonts/UthmanicHafs-v-3.0.ttf"); fs.copyFileSync("src/kfgqpc-LICENSE.txt",out+"/fonts/KFGQPC-LICENSE.txt"); // the font must stay exactly as it came
  fs.copyFileSync("node_modules/@fontsource-variable/readex-pro/files/readex-pro-latin-wght-normal.woff2",out+"/fonts/readex.woff2");
  const ref=JSON.parse(fs.readFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json"));
  if(PREVIEW==="true") fs.writeFileSync(out+"/data/ref.json",JSON.stringify({source:ref.source,copyright:ref.copyright,dict:ref.dict.map(d=>[d[0]]),packedAyahs:ref.packedAyahs.map(a=>a.slice(0,3))}));
  else fs.copyFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json",out+"/data/ref.json");
  fs.writeFileSync(out+"/data/pages.json",JSON.stringify(JSON.parse(fs.readFileSync(T+"/packages/core/assets/madani-pages-v1.json")).pages));
  fs.cpSync("src/times",out+"/data/times",{recursive:true});
  fs.copyFileSync("src/disp.json",out+"/data/disp.json");
  fs.copyFileSync("src/lines.json",out+"/data/lines.json");
  fs.writeFileSync(out+"/data/surahs.json",JSON.stringify(names()));
  if(PREVIEW==="false"){ fs.mkdirSync(out+"/ort"); for(const f of ["ort-wasm-simd-threaded.mjs","ort-wasm-simd-threaded.wasm"]) fs.copyFileSync("node_modules/onnxruntime-web/dist/"+f,out+"/ort/"+f);
    fs.writeFileSync(out+"/manifest.webmanifest",JSON.stringify({name:"Hifz Loop",short_name:"Hifz Loop",start_url:".",display:"standalone",background_color:"#6e1f2e",theme_color:"#6e1f2e",icons:[{src:"icon.png",sizes:"512x512",type:"image/png"}]}));
    if(fs.existsSync("icon.png")) fs.copyFileSync("icon.png",out+"/icon.png");
    fs.writeFileSync(out+"/LICENSES.txt","Listening engine: Tilawa (@tilawa/core 3.1.0)\n\n"+fs.readFileSync("node_modules/@tilawa/core/LICENSE")+"\n"+fs.readFileSync("node_modules/@tilawa/core/NOTICE.md")+"\n\nQuran text:\n"+ref.copyright+"\n\nPage lines: Madani mushaf (1405H layout), line numbers from github.com/zonetecde/mushaf-layout (Quran.com data).\nWord timings for the reciters: quran-align by Collin Fair, github.com/cpfair/quran-align, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), repacked and gaps filled in.\nRecitations: everyayah.com.\nonnxruntime-web: MIT, Microsoft.\nQuran font and shown text: KFGQPC HAFS Uthmanic Script, King Fahd Glorious Quran Printing Complex, unmodified (see fonts/KFGQPC-LICENSE.txt), text and stop signs as indexed by Quran.ws.\nReadex Pro: SIL Open Font License 1.1.\n"); }
}
