// Domain-Check in der Studio-Konsole (Abfrage simuliert, keine echte Registry nötig)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const mk=async(mode)=>{const p=await b.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://rdap.org/**',x=>{const u=x.request().url();if(mode==='block')return x.abort();x.fulfill({status:/haarlinie-kiel\.com$/.test(u)?200:404,contentType:'application/rdap+json',body:'{}',headers:{'access-control-allow-origin':'*'}})});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.click('#stuBtn');await p.click('[data-t=domain]');return p};
{const p=await mk('ok');await p.fill('#dWunsch','https://www.Haarlinie-Kiel.com/start');await p.fill('#dFirma','Salon Haarlinie');await p.fill('#dOrt','Kiel');await p.selectOption('#dBr',{index:1+(await p.evaluate(()=>TC_KAT.findIndex(x=>x.id==='friseur')))});await p.click('#dGo');await p.waitForTimeout(1500);
 const rows=await p.$$eval('#dOut [data-d]',e=>e.map(x=>[x.dataset.d,x.querySelector('.st').textContent]));
 ok('Wunsch-Domain steht zuerst und ist belegt ('+rows[0]+')',rows[0][0]==='haarlinie-kiel.com'&&/belegt/.test(rows[0][1]));
 ok('.de/.eu nie als frei gemeldet (keine echte Abfrage möglich), .com/.net schon',rows.filter(x=>/\.(de|eu)$/.test(x[0])).every(x=>/nicht prüfbar/.test(x[1]))&&rows.some(x=>/\.com$|\.net$/.test(x[0])&&/frei/.test(x[1])));
 ok('Vorschläge ('+rows.length+') mit frei-Status',rows.length>=8&&rows.slice(1).some(x=>/frei/.test(x[1]))&&rows.every(x=>/^[a-z0-9-]+(\.[a-z]+)$/.test(x[0])));
 await p.fill('#dWunsch','böse"<img src=x onerror=alert(1)>.de');await p.click('#dGo');await p.waitForTimeout(300);ok('Ungültige Eingabe wird abgelehnt, nichts eingeschleust',/keine gültige Domain/.test(await p.locator('#dOut').innerText())&&(await p.locator('#dOut img').count())===0);await p.close()}
{const p=await mk('block');await p.fill('#dFirma','Müller & Söhne');await p.fill('#dOrt','Köln');await p.click('#dGo');await p.waitForTimeout(1500);
 const t=await p.locator('#dOut').innerText();const rows=await p.$$eval('#dOut [data-d]',e=>e.map(x=>x.dataset.d));
 ok('Abfrage blockiert: ehrlicher Hinweis, Vorschläge bleiben ('+rows.length+', z. B. '+rows[0]+')',/nicht möglich/.test(t)&&/nicht prüfbar/.test(t)&&rows.some(d=>/^mueller-soehne-koeln\.de$/.test(d)));await p.close()}
// Handy: Felder nutzbar breit, Hinweistexte nicht abgeschnitten
{const p=await mk('ok');await p.setViewportSize({width:390,height:844});await p.waitForTimeout(200);const w=await p.evaluate(()=>['#dWunsch','#dFirma','#dOrt','#dBr','#dGo'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().width)));const ov=await p.evaluate(()=>{const b=document.querySelector('#stuBody');return b.scrollWidth-b.clientWidth});ok('Domain-Reiter bei 390 px: Felder '+w.join('/')+' px breit, kein seitlicher Überlauf ('+ov+')',w.every(x=>x>=100)&&ov<=1);await p.close()}
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);console.log(r.join('\n'));await b.close()})();
