// Misst, wie gut die Denkschleife (Stufe 0) bei unbekannten Branchen Bausteine und Lücken trifft.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
(async()=>{const B=JSON.parse(fs.readFileSync(path.join(__dirname,'benchmark/branchen.json'),'utf8'));
const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+path.join(__dirname,'index.html'));
let mt=0,mh=0,lt=0,lh=0;const rows=[];
for(const f of B.faelle){
 const r=await p.evaluate(h=>{const a=TC.analyze('<html><head>'+h.split('<h1>')[0].replace(/^<html><head>/,'')+'</head><body><h1>'+h.split('<h1>').slice(1).join('<h1>')+'</body></html>','');const d=TC.denken(a);return{typ:a.typ,mod:d.module.map(m=>m[0]),lu:d.luecken.map(l=>l.t)}},f.html);
 const mh1=f.module.filter(m=>r.mod.includes(m)),lh1=f.luecken.filter(k=>r.lu.some(l=>l.toLowerCase().includes(k.toLowerCase())));
 mt+=f.module.length;mh+=mh1.length;lt+=f.luecken.length;lh+=lh1.length;
 rows.push(`${f.branche.padEnd(17)} Paket-Treffer:${r.typ.padEnd(10)} Bausteine ${mh1.length}/${f.module.length} [${r.mod.join(',')}]  Lücken ${lh1.length}/${f.luecken.length} [${r.lu.map(x=>x.slice(0,18)).join(' | ')}]`)}
console.log(rows.join('\n'));console.log(`\nBausteine getroffen: ${mh}/${mt} (${Math.round(100*mh/mt)} %) · Lücken erkannt: ${lh}/${lt} (${Math.round(100*lh/lt)} %)`);await b.close()})();
