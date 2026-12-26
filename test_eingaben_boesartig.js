// Bösartige Besuchereingaben (Anfrage/Buchung) dürfen im Kunden-Admin nicht ausführbar werden (gespeichertes XSS).
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});
const ctx=await b.newContext({viewport:{width:1300,height:900}});await ctx.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));q.on('dialog',d=>{errs.push('DIALOG '+d.message());d.dismiss()});
await q.goto('http://tc.test/');await q.waitForTimeout(300);
const X='<img src=x onerror=window.__pwn=1><svg onload=window.__pwn=2>"><script>window.__pwn=3</script>';
const form=q.locator('form[data-fc]').first();
for(const inp of await form.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await inp.getAttribute('type');const nm=await inp.getAttribute('name');try{await inp.fill(/mail/i.test(nm||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='number'?'2':t==='tel'?'0123456':X)}catch(e){}}
for(const s of await form.locator('select').all()){try{await s.selectOption({index:1})}catch(e){}}
const cb=form.locator('input[name=dsgvo]');if(await cb.count())await cb.check();
await form.locator('button[type=submit]').click();await q.waitForTimeout(400);
const n=await q.evaluate(()=>Object.keys(localStorage).map(k=>localStorage.getItem(k)).join('').includes('onerror'));
ok('Anfrage mit Schadtext wurde gespeichert (Test ist nicht leer)',n);
await q.goto('http://tc.test/#admin');if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.waitForTimeout(400);
for(const tab of await q.locator('[data-tab]').all()){try{await tab.click();await q.waitForTimeout(150)}catch(e){}}
await q.click('[data-tab=anfragen]');await q.waitForTimeout(200);
ok('Admin: kein eingeschleustes Element',await q.evaluate(()=>!document.querySelector('[onerror],[onload]')));
ok('Admin: nichts ausgeführt',await q.evaluate(()=>window.__pwn===undefined));
ok('Admin: Schadtext erscheint als sichtbarer Text (escaped)',await q.evaluate(()=>/<img src=x/.test(document.body.textContent)));
ok('keine JS-Fehler/Dialoge '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
