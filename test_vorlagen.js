const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
await p.click('#stuBtn');await p.click('[data-t=vorl]');
const n=await p.locator('#stuBody .card[data-v]').count();ok('mind. 8 Branchen-Vorlagen ('+n+')',n>=8);
ok('jede Vorlage hat Vorschau mit Inhalt',await p.evaluate(()=>[...document.querySelectorAll('#stuBody .prev .page')].every(x=>x.textContent.trim().length>20)));
await p.screenshot({path:'screenshot_studio_vorlagen.png'});
const first=p.locator('#stuBody .card[data-v]').first();const nm=await first.getAttribute('data-v');
await first.locator('[data-set=warm]').click();ok('Design wechselt in der Vorschau',await first.locator('.prev .page.warm').count()===1);
await first.locator('[data-use]').click();
ok('Vorlage im Editor geöffnet',!(await p.locator('#studio.on').count())&&await p.locator('.blk').count()>=3);
ok('gewähltes Design übernommen',await p.evaluate(()=>TC.doc.theme)==='warm');
await p.click('#stuBtn');await p.click('[data-t=vorl]');
const names=await p.$$eval('#stuBody .card[data-v]',e=>e.map(x=>x.dataset.v));
for(const k of names){await p.locator(`#stuBody .card[data-v="${k}"] [data-use]`).click();const c=await p.locator('.blk').count(),v=await p.evaluate(()=>TC.validate({blocks:TC.doc.blocks.map(b=>[b.type,b.props])}).length);if(!(c>=3&&v===c))ok('Vorlage '+k+' gültig',false);await p.click('#stuBtn');await p.click('[data-t=vorl]')}
ok('alle Vorlagen laden gültige Bausteine ('+names.join(', ')+')',!r.some(x=>x.startsWith('FEHLER Vorlage')));
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
