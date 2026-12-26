// Erzeugt Prüfbilder (Handy 390 und Desktop 1280, ganze Seite) für ausgewählte Templates: node tools/bilder.js id:variante ...
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});await p.goto('file://'+path.join(__dirname,'../index.html'));
let cur='';const ctx=await b.newContext({deviceScaleFactor:1});if(!process.env.MIT_FOTOS)await ctx.route('**/images.pexels.com/**',r=>r.abort());await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:cur}));
for(const a of process.argv.slice(2)){const [id,v]=a.split(':');cur=await p.evaluate(([id,v])=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),v));return TC.exportHtml()},[id,v]);
 for(const [n,w,h] of [['handy',390,844],['desktop',1280,900]]){const q=await ctx.newPage();await q.setViewportSize({width:w,height:h});await q.goto('http://tc.test/x?'+Math.random());await q.waitForTimeout(150);await q.screenshot({path:path.join(__dirname,`../bewertung/bilder/${id}_${v}_${n}.png`),fullPage:true,clip:undefined});await q.close()}}
await b.close()})();
