// Menüpunkte und Aufruf-Knöpfe aller 50 Branchen führen zu einem passenden Abschnitt (N1, N4)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p0=await b.newPage();await p0.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const ids=await p0.evaluate(()=>TC_KAT.map(s=>s.id));const ctx=await b.newContext({viewport:{width:1300,height:900}});
await ctx.addInitScript(()=>{window.__t=null;Element.prototype.scrollIntoView=function(){window.__t=this}});
let items=0,tot=0,bad=[];
for(const id of ids){const html=await p0.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return TC.exportHtml()},id);
 const q=await ctx.newPage();await q.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/');await q.waitForTimeout(150);
 const n=await q.evaluate(()=>[...document.querySelectorAll('.nav .lk span,span.btn1,span.btn2,a.btn1,a.btn2')].filter(e=>!e.closest('.item,.auto,[data-fc]')).length);
 for(let i=0;i<n;i++){const info=await q.evaluate(i=>{window.__t=null;const e=[...document.querySelectorAll('.nav .lk span,span.btn1,span.btn2,a.btn1,a.btn2')].filter(e=>!e.closest('.item,.auto,[data-fc]'))[i];e.click();const t=window.__t;return {lab:e.textContent.trim(),role:e.getAttribute('role')||e.tagName,tgt:t?(t.querySelector('h1,h2,.ttl')||{textContent:t.className}).textContent.trim().slice(0,30):null,form:t?!!t.querySelector('form[data-fc]'):false,foot:t?t.matches('.foot,footer'):false,pre:t?!!t.querySelector('.preis'):false,hero:t?t.matches('.hero'):false}},i);
  if(/^(start|home)$/i.test(info.lab)||/^[A-ZÄÖÜ]?[a-zäöüß]+$/.test(info.lab)&&false){}
  tot++;let good=info.tgt!==null;
  if(/termin|reserv|anfrag|anmeld|mitglied|vorbestell|probe/i.test(info.lab))good=good&&(info.form||info.foot);
  if(/kontakt/i.test(info.lab))good=good&&(info.form||info.foot||/öffnung|anfahrt|erreichbar|sprechzeit|kontakt/i.test(info.tgt||''));
  if(/preis/i.test(info.lab))good=good&&(info.pre||/preis|tarif|klasse/i.test(info.tgt||''));
  if(/^(auftrag|besichtigung|platz sichern)/i.test(info.lab))good=good&&(info.form||info.foot);
  if(/^(referenzen|stimmen|kundenstimmen|bewertungen)$/i.test(info.lab))good=good&&!info.hero&&!info.form;
  if(!good)bad.push(id+': „'+info.lab+'“ → '+info.tgt);else items++}
 await q.close()}
ok(`alle ${tot} Menüpunkte/Knöpfe haben ein passendes Ziel (${items} ok)`+(bad.length?' | '+bad.slice(0,25).join(' ; '):''),bad.length===0);
console.log(r.join('\n'));await b.close()})();
