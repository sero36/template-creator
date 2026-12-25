// Erzeugt shared/meta.json aus dem Editor (eine Quelle der Wahrheit für Bausteine). Aufruf: node tools/dump-meta.cjs [--check]
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+path.join(__dirname,'../../index.html'));
const meta=await p.evaluate(()=>{const o={};for(const [k,v] of Object.entries(window.TC.LIB))o[k]={n:v.n,d:v.d,f:v.f};return o});await b.close();
const out=path.join(__dirname,'../shared/meta.json'),txt=JSON.stringify(meta,null,1)+'\n';
if(process.argv.includes('--check')){const cur=fs.existsSync(out)?fs.readFileSync(out,'utf8'):'';if(cur!==txt){console.error('meta.json ist nicht synchron mit dem Editor. Bitte "node tools/dump-meta.cjs" ausführen.');process.exit(1)}console.log('meta.json synchron');}
else{fs.writeFileSync(out,txt);console.log('geschrieben:',Object.keys(meta).length,'Bausteine')}})();
