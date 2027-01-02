import * as esbuild from "esbuild"; import fs from "node:fs"; 
const VERSION="56";
for (const [out,PREVIEW,TEST] of [["dist","false","false"],["preview","true","false"],["disttest","false","true"]]) {
  fs.rmSync(out,{recursive:true,force:true}); for (const d of ["data","fonts"]) fs.mkdirSync(out+"/"+d,{recursive:true});
  await esbuild.build({entryPoints:["src/app.js"],bundle:true,format:"esm",splitting:true,outdir:out,define:{PREVIEW,TEST,VERSION:JSON.stringify(VERSION)},minifySyntax:true,target:"safari16.4",
    alias:{"onnxruntime-web/all":"onnxruntime-web/wasm"},logLevel:"warning"});
  fs.copyFileSync("src/style.css",out+"/style.css"); 
  let h=fs.readFileSync("src/index.html","utf8"); if(PREVIEW==="true") h=h.replace(/<link rel="(manifest|icon|apple-touch-icon)".*\n/g,""); fs.writeFileSync(out+"/index.html",h.replaceAll("__V__",VERSION)); fs.writeFileSync(out+"/version.json",JSON.stringify({v:VERSION}));
  fs.copyFileSync("src/UthmanicHafs-v-3.0.ttf",out+"/fonts/UthmanicHafs-v-3.0.ttf"); fs.copyFileSync("src/kfgqpc-LICENSE.txt",out+"/fonts/KFGQPC-LICENSE.txt"); // the font must stay exactly as it came
  fs.copyFileSync("node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",out+"/fonts/figtree.woff2");
  const ref=JSON.parse(fs.readFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json"));
  if(PREVIEW==="true") fs.writeFileSync(out+"/data/ref.json",JSON.stringify({source:ref.source,copyright:ref.copyright,dict:ref.dict.map(d=>[d[0]]),packedAyahs:ref.packedAyahs.map(a=>a.slice(0,3))}));
  else fs.copyFileSync("node_modules/@tilawa/core/assets/ref-v6-45.json",out+"/data/ref.json");
  fs.writeFileSync(out+"/data/pages.json",fs.readFileSync("src/pages.json"));
  fs.cpSync("src/times",out+"/data/times",{recursive:true});
  fs.copyFileSync("src/disp.json",out+"/data/disp.json");
  fs.copyFileSync("src/lines.json",out+"/data/lines.json");
  fs.writeFileSync(out+"/data/surahs.json",fs.readFileSync("src/surahs.json"));
  if(PREVIEW==="false"){ fs.mkdirSync(out+"/ort"); for(const f of ["ort-wasm-simd-threaded.mjs","ort-wasm-simd-threaded.wasm"]) fs.copyFileSync("node_modules/onnxruntime-web/dist/"+f,out+"/ort/"+f);
    fs.writeFileSync(out+"/manifest.webmanifest",JSON.stringify({name:"Hifz Loop",short_name:"Hifz Loop",start_url:".",display:"standalone",background_color:"#F6EEDD",theme_color:"#F6EEDD",icons:[{src:"icon.png",sizes:"512x512",type:"image/png"}]}));
    if(fs.existsSync("icon.png")) fs.copyFileSync("icon.png",out+"/icon.png");
    fs.writeFileSync(out+"/LICENSES.txt","Listening engine: Tilawa (@tilawa/core 3.1.0)\n\n"+fs.readFileSync("node_modules/@tilawa/core/LICENSE")+"\n"+fs.readFileSync("node_modules/@tilawa/core/NOTICE.md")+"\n\nQuran text:\n"+ref.copyright+"\n\nPage lines: Madani mushaf (1405H layout), line numbers from github.com/zonetecde/mushaf-layout (Quran.com data).\nWord timings for the reciters: quran-align by Collin Fair, github.com/cpfair/quran-align, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), repacked and gaps filled in.\nRecitations: everyayah.com.\nonnxruntime-web: MIT, Microsoft.\nQuran font and shown text: KFGQPC HAFS Uthmanic Script, King Fahd Glorious Quran Printing Complex, unmodified (see fonts/KFGQPC-LICENSE.txt), text and stop signs as indexed by Quran.ws.\nFigtree: SIL Open Font License 1.1.\nTop and bottom row icons: Tabler Icons, MIT License, copyright (c) 2020-2024 Paweł Kuna. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n"); }
}
