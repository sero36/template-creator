const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const h=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='yoga-studio'),'klassisch'));return TC.exportHtml()});
const c=await b.newContext({viewport:{width:1280,height:900}});await c.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:h}));const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/');
const st=async()=>q.evaluate(()=>({d:document.querySelector('[name=datum]').value,wd:new Date(document.querySelector('[name=datum]').value+'T12:00:00').getDay(),t:[...document.querySelectorAll('.slot')].map(x=>x.textContent)}));
for(const [i,wds,t] of [[0,[1],'17:30'],[3,[5],'19:00'],[4,[6],'10:30'],[1,[1,3],'09:00']]){await q.selectOption('[name=leistung]',String(i));await q.waitForTimeout(100);const s=await st();ok(`Kurs ${i}: Wochentag ${s.wd}, Zeiten ${s.t.join(',')}`,wds.includes(s.wd)&&s.t.length>0&&s.t.every(x=>x===t))}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
