const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load|net::/.test(m.text())&&errs.push(m.text()));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
ok('3 Reiter vorhanden',await p.locator('#mainTabs [data-mt]').count()===3);
await p.click('[data-mt=kadm]');await p.waitForTimeout(300);
ok('Kunden-Admin ohne Seite: freundlicher Hinweis',(await p.frameLocator('#kfr').locator('body').innerText()).includes('Noch keine Seite'));
await p.click('[data-mt=uadm]');await p.waitForTimeout(100);ok('Unser Admin-Panel öffnet die Konsole',await p.locator('#studio.on').count()===1&&await p.locator('#kadm:not([hidden])').count()===0);
await p.click('[data-t=vorl]');
const n=await p.locator('#kgal .kc').count();ok('Katalog zeigt alle Branchen ('+n+')',n>=40);
await p.fill('#kq','zahn');ok('Suche filtert',await p.locator('#kgal .kc').count()===1);
await p.locator('#kgal .kc [data-use=glas]').click();
ok('Template geladen, Reiter Kundenwebseite aktiv',await p.evaluate(()=>TC.doc.variante==='glas'&&TC.doc.name.length>2)&&await p.locator('[data-mt=web].on').count()===1&&await p.locator('#studio.on').count()===0);
await p.waitForTimeout(700);await p.screenshot({path:'screenshot_katalog_editor.png'});
await p.click('[data-mt=kadm]');await p.waitForTimeout(800);
const fr=p.frameLocator('#kfr');ok('Kunden-Admin zeigt Anmeldung',await fr.locator('#pin').count()===1);
await fr.locator('#pin').fill('1234');await fr.locator('#pinGo').click();await p.waitForTimeout(200);
ok('Kunden-Admin: Termin-Tab da',await fr.locator('[data-tab=termine]').count()===1);
await p.screenshot({path:'screenshot_kunden_admin.png'});
// Handy: Reiter bleiben in jedem Bereich sichtbar und man kommt zurück (Rückmeldung Inhaber)
{const q=await b.newPage({viewport:{width:390,height:800}});await q.goto('file://'+path.join(__dirname,'index.html'));await q.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='kfz-gutachter'),'klassisch')));const res=[];
 for(const m of ['kadm','uadm']){await q.click('[data-mt='+m+']');await q.waitForTimeout(400);res.push(await q.evaluate(()=>{const bs=[...document.querySelectorAll('#mainTabs .btn')].map(x=>x.getBoundingClientRect());const t=bs[0];const e=document.elementFromPoint(bs[1].left+bs[1].width/2,bs[1].top+bs[1].height/2);return bs.every(x=>x.left>=-1&&x.right<=391)&&!!(e&&e.closest('#mainTabs'))}))}
 await q.click('[data-mt=kadm]');await q.waitForTimeout(300);await q.evaluate(()=>{document.body.style.minHeight='3000px';window.scrollTo(0,600)});await q.waitForTimeout(300);res.push(await q.evaluate(()=>{const t=document.querySelector('#mainTabs').getBoundingClientRect();const e=document.elementFromPoint(t.left+t.width/2,t.top+t.height/2);return t.top>=0&&!!(e&&e.closest('#mainTabs'))}));
 await q.click('[data-mt=web]');await q.waitForTimeout(200);res.push(await q.evaluate(()=>document.querySelector('#kadm').hidden&&!document.querySelector('#studio.on')));
 ok('Handy 390 px: Reiter in Kunden-Admin und Unser Admin sichtbar und klickbar, Rückweg zur Kundenwebseite ('+res.join('/')+')',res.every(Boolean));await q.close()}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
