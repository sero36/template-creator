const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p0=await b.newPage();const errs=[];p0.on('pageerror',e=>errs.push(e.message));await p0.goto('file://'+__dirname+'/index.html');const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const ids=await p0.evaluate(()=>TC_KAT.filter(s=>(s.kern||[]).some(k=>k[0]==='termin')).map(s=>s.id));
let bad=[],n=0;
for(const id of ids){const h=await p0.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return {html:TC.exportHtml(),oef:(TC.doc.blocks.find(b=>b.type==='oeffnung')||{props:{}}).props.zeiten||''}},id);
 const c=await b.newContext();await c.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:h.html}));const q=await c.newPage();await q.goto('http://tc.test/');await q.waitForTimeout(250);
 const WD=['So','Mo','Di','Mi','Do','Fr','Sa'];
 for(let k=0;k<7;k++){const d=await q.evaluate(k=>{const x=new Date(Date.now()+(k+1)*864e5);return x.toISOString().slice(0,10)},k);
  const res=await q.evaluate(d=>{const i=document.querySelector('form[data-fc=termin] [name=datum]');i.value=d;i.dispatchEvent(new Event('change',{bubbles:true}));return [...document.querySelectorAll('form[data-fc=termin] .slot')].map(s=>s.dataset.t)},d);
  const w=WD[new Date(d+'T12:00:00').getDay()];
  // Öffnungszeit des Tages aus Text
  const ord=['Mo','Di','Mi','Do','Fr','Sa','So'];let rows=[];h.oef.split(';').forEach(rw=>{const [a,v]=rw.split('|');if(!v)return;const ds=new Set();let rest=a;for(const m of a.matchAll(/(Mo|Di|Mi|Do|Fr|Sa|So)\s*[–-]\s*(Mo|Di|Mi|Do|Fr|Sa|So)/g)){for(let i=ord.indexOf(m[1]);i<=ord.indexOf(m[2]);i++)ds.add(ord[i]);rest=rest.replace(m[0],'')}for(const m of rest.matchAll(/Mo|Di|Mi|Do|Fr|Sa|So/g))ds.add(m[0]);if(ds.has(w))for(const m of v.matchAll(/(\d{1,2})(?::(\d\d))?\s*[–-]\s*(\d{1,2})(?::(\d\d))?/g))rows.push([+m[1]*60+(+m[2]||0),+m[3]*60+(+m[4]||0)])});
  if(rows.length)for(const t of res){n++;const m=+t.slice(0,2)*60+ +t.slice(3,5);if(!rows.some(([a,z])=>m>=a&&m<z))bad.push(id+' '+w+' '+t+' ('+h.oef+')')}}
 await c.close()}
ok('Termine nur innerhalb der Öffnungszeiten ('+ids.length+' Branchen, '+n+' Zeiten geprüft)'+(bad.length?' z. B. '+bad.slice(0,3).join(' | '):''),!bad.length&&n>50);
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
