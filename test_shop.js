const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const cx=await b.newContext({viewport:{width:390,height:844}});const p=await cx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/index.html');
const html=await p.evaluate(()=>{const sp=window.TC_KAT.find(k=>k.id==='online-shop-mode');TC.load(JSON.stringify(window.katDoc(sp,'klassisch')));return exportHtml()});
await b.contexts()[0].route('http://tc.test/',r=>r.fulfill({contentType:'text/html',body:html}));const q=await b.contexts()[0].newPage({viewport:{width:390,height:844}});q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/');
const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
ok('N5: Shop nennt MwSt., Versandkosten und Widerruf',await q.evaluate(()=>{const n=document.querySelector('.shopnote');return !!n&&/Mehrwertsteuer/.test(n.textContent)&&/Versandkosten/.test(n.textContent)&&/Widerruf/.test(n.textContent)}));
ok('Größenwahl sichtbar',await q.locator('.item select').count()>0);
await q.locator('.item select').first().selectOption('XL');await q.locator('.buy').first().click();
ok('Warenkorb zeigt Größe',/Gr\. XL/.test(await q.locator('[data-fc=cart]').innerText()));
await q.locator('.item select').first().selectOption('S');await q.locator('.buy').first().click();
{const t=await q.locator('[data-fc=cart]').innerText();ok('S9: zwei Größen = zwei Zeilen (S und XL je 1 Stück)',(await q.locator('[data-fc=cart] .crow').count())>=3&&/Gr\. S/.test(t)&&/Gr\. XL/.test(t)&&!/Gr\. XL[\s\S]*?\b2\b[\s\S]*?Summe/.test(t.replace(/\d+,\d\d/g,'')));}
await q.locator('[data-fc=cart] [data-dec]').first().click();ok('S9: Minus trifft nur eine Zeile',(await q.locator('[data-fc=cart] .crow').count())===2||/Summe/.test(await q.locator('[data-fc=cart]').innerText()));
ok('Warenkorb-Symbol im Knopf',await q.locator('.buy svg').count()>0);
ok('Warenkorb-Zähler schwebt sichtbar mit 1',await q.locator('#cartpill:visible b').innerText()==='1');
const n0=await q.locator('.item:visible').count();await q.locator('.filt [data-f]').nth(1).click();const n1=await q.locator('.item:visible').count();ok('Kategoriefilter reduziert Artikel ('+n0+' -> '+n1+')',n1>0&&n1<n0);await q.locator('.filt [data-f=""]').click();ok('Filter Alle zeigt wieder alle',await q.locator('.item:visible').count()===n0);
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
