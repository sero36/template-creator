const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p0=await b.newPage();await p0.goto('file://'+require('path').join(__dirname,'index.html'));
const ids=await p0.evaluate(()=>TC_KAT.map(s=>s.id));let bad=[];
const c=await b.newContext({viewport:{width:320,height:700}});const p=await c.newPage();await p.route('**/images.pexels.com/**',r=>r.abort());
for(const id of ids)for(const v of ['klassisch','bold','minimal','glas']){const html=await p0.evaluate(([id,v])=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),v));return TC.exportHtml()},[id,v]);
 await p.setContent(html,{waitUntil:'domcontentloaded'});const r=await p.evaluate(()=>[...document.querySelectorAll('.page h1,.page h2,.page .ttl')].filter(h=>h.scrollWidth>h.clientWidth+1).map(h=>h.innerText.slice(0,30)));if(r.length)bad.push(id+':'+v+' '+r.join('|'))}
console.log((bad.length?'FEHLER ':'OK     ')+'Keine abgeschnittenen Überschriften bei 320 px in 200 Templates: '+bad.length+' '+bad.slice(0,5).join(' ; '));await b.close()})()
