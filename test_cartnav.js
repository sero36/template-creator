const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const h=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='online-shop-mode'),'klassisch'));return TC.exportHtml()});
for(const w of [1280,390]){const c=await b.newContext({viewport:{width:w,height:800}});await c.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:h}));const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/');
ok(w+': Warenkorb im Kopf mit 0',await q.locator('.nav #cartnav b').innerText()==='0');
await q.locator('[data-add]').first().click().catch(async()=>{await q.locator('.item button').first().click()});
await q.waitForTimeout(150);ok(w+': Zähler steigt auf 1',await q.locator('.nav #cartnav b').innerText()==='1');
const bx=await q.locator('.nav #cartnav').boundingBox();ok(w+': im sichtbaren Kopfbereich',bx&&bx.x>=0&&bx.x+bx.width<=w+1)}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
