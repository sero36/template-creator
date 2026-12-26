// Fehler aus dem Durchspiel: K1 (Nummernvergabe nach Löschen), K2 (Überschrift ändern hängt keine zweite Seite an)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1300,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
await p.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='baeckerei'),'klassisch')));
const n0=await p.evaluate(()=>TC.doc.blocks.length);
for(const w of ['Ändere die Überschrift auf „Frisch aus dem Ofen“','Ändere die Überschrift der Bäckerei auf Brot mit Liebe']){await p.fill('#kiIn',w);await p.click('#kiGo').catch(()=>p.keyboard.press('Enter'));await p.waitForTimeout(300)}
const d=await p.evaluate(()=>({n:TC.doc.blocks.length,navs:TC.doc.blocks.filter(x=>x.type==='nav').length,heros:TC.doc.blocks.filter(x=>x.type==='hero').length,foots:TC.doc.blocks.filter(x=>x.type==='footer').length,h:TC.doc.blocks.find(x=>x.type==='hero').props.titel}));
ok('K2: Blockzahl unverändert, je ein Kopf/Hero/Fuß '+JSON.stringify(d),d.n===n0&&d.navs===1&&d.heros===1&&d.foots===1);
ok('K2: Überschrift geändert: '+d.h,/Brot mit Liebe/.test(d.h));
const html=await p.evaluate(()=>TC.exportHtml());
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));
const form=async(name)=>{await q.goto('http://tc.test/');await q.waitForTimeout(200);const f=q.locator('form[data-fc]').first();for(const i of await f.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await i.getAttribute('type'),nm=await i.getAttribute('name');try{await i.fill(/mail/i.test(nm||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='number'?'2':t==='tel'?'0123456':name)}catch(e){}}for(const s of await f.locator('select').all())try{await s.selectOption({index:1})}catch(e){}const cb=f.locator('input[name=dsgvo]');if(await cb.count())await cb.check();await f.locator('button[type=submit]').click();await q.waitForTimeout(300)};
const kids=await q.evaluate(()=>1);
await form('Anna');await form('Bert');await form('Carla');
const ids=async()=>q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).anfragen.map(a=>a.id+':'+(Object.values(a.felder).find(v=>/^(Anna|Bert|Carla)$/.test(v))||'?'))});
ok('K1: drei Anfragen, eindeutige Nummern '+JSON.stringify(await ids()),new Set((await ids()).map(x=>x.split(':')[0])).size===3);
await q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));const s=JSON.parse(localStorage.getItem(k));s.anfragen=s.anfragen.filter(a=>a.id!==s.anfragen[0].id);localStorage.setItem(k,JSON.stringify(s))});
await form('Dora');const l=await ids();ok('K1: nach Löschen keine doppelte Nummer '+JSON.stringify(l),new Set(l.map(x=>x.split(':')[0])).size===l.length);
// S1 Handy-Menü, S5 Umbenennen erhält Fußzeile
{const m=await ctx.newPage();m.on('pageerror',e=>errs.push(e.message));await m.setViewportSize({width:390,height:800});await m.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await m.goto('http://tc.test/');await m.waitForTimeout(300);
 const vis=()=>m.evaluate(()=>{const l=document.querySelector('.nav .lk');return getComputedStyle(l).display!=='none'&&l.getBoundingClientRect().height>40});
 ok('S1: Menü zu Beginn zu',!(await vis()));await m.click('.nav .burger');await m.waitForTimeout(150);ok('S1: Menü nach Tippen offen',await vis());
 const sy0=await m.evaluate(()=>scrollY);await m.click('.nav.open .lk span >> nth=2');await m.waitForTimeout(900);ok('S1: Tippen auf Eintrag scrollt und schließt',(await m.evaluate(()=>scrollY))>sy0&&!(await vis()));}
{await q.goto('http://tc.test/');await q.waitForTimeout(200);const f0=await q.evaluate(()=>document.querySelector('.foot').textContent);
 await q.goto('http://tc.test/#admin');if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');await q.fill('#prT','Name auf „Hirschen Kiel“');await q.click('[data-act=prPrev]');await q.waitForTimeout(300);await q.click('#prDo');await q.waitForTimeout(300);await q.goto('http://tc.test/');await q.waitForTimeout(200);
 const o=await q.evaluate(()=>document.querySelector('.foot').textContent);const has=x=>/Impressum/.test(x)&&/Datenschutz/.test(x);
 ok('S5: Fußzeile behält Rechtslinks, neuer Name drin: '+o.slice(0,100),/Hirschen Kiel/.test(o)&&has(o)===has(f0)&&o.length>=f0.length-20);}
// S6 Entwurf nach Neuladen wiederherstellbar
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();await w.goto('file://'+path.join(__dirname,'index.html'));
 ok('S6: frischer Start ohne Wiederherstellungsleiste',(await w.locator('#restore').count())===0);
 await w.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'bold')));await w.fill('#kiIn','Ändere die Überschrift auf „Neu gestaltet“');await w.keyboard.press('Enter');await w.waitForTimeout(1200);
 await w.reload();await w.waitForTimeout(400);ok('S6: nach Neuladen Leiste da',(await w.locator('#restore').count())===1);
 const n0=await w.evaluate(()=>TC.doc.blocks.length);await w.click('#restoreGo');await w.waitForTimeout(300);
 const r2=await w.evaluate(()=>({n:TC.doc.blocks.length,h:TC.doc.blocks.find(b=>b.type==='hero').props.titel}));ok('S6: Seite zurück samt Änderung '+JSON.stringify(r2),r2.n>3&&/Neu gestaltet/.test(r2.h));
 await w.reload();await w.waitForTimeout(300);await w.click('#restoreNo');await w.reload();await w.waitForTimeout(300);ok('S6: Schließen verwirft den Entwurf',(await w.locator('#restore').count())===0);await e.close()}
// S7/S8 Editor am Handy und bei 1300 px
{const e=await b.newContext({viewport:{width:1300,height:800}});const w=await e.newPage();await w.goto('file://'+path.join(__dirname,'index.html'));await w.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'bold')));await w.waitForTimeout(300);
 ok('S8: Editor bei 1300 px ohne seitliches Scrollen',await w.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 ok('S8: Export und Mehr sichtbar im Fenster',await w.evaluate(()=>['#expHtml','details.more'].every(x=>{const r=document.querySelector(x).getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})));
 await w.setViewportSize({width:390,height:844});await w.waitForTimeout(200);await w.click('.page .hero h1',{force:true});await w.waitForTimeout(300);
 ok('S7: am Handy ist der Inspektor sichtbar und hat Eingabefelder',await w.evaluate(()=>{const a=document.querySelector('aside.r');return getComputedStyle(a).display!=='none'&&a.querySelectorAll('input,textarea').length>0}));
 await w.locator('#insp textarea,#insp input:not([type=checkbox]):not([type=file])').first().fill('Handy bearbeitet');await w.waitForTimeout(200);
 ok('Handy-Inspektor hat Schließen-Knopf, der ihn schließt',await (async()=>{const v=await w.locator('#inspX').isVisible();await w.click('#inspX');await w.waitForTimeout(200);return v&&await w.evaluate(()=>getComputedStyle(document.querySelector('aside.r')).display==='none')})());
 ok('S7: Texteingabe am Handy ändert die Seite',await w.evaluate(()=>TC.doc.blocks.find(b=>b.type==='hero').props.titel==='Handy bearbeitet'));await e.close()}
// S3/S4 neue Auslieferung ersetzt alten Stand, gleiche Auslieferung behält Kundenänderungen; S2 Zur Website
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));
 let cur='';await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:cur}));
 const mk=async(id,fn)=>{await p.evaluate(([id,fn])=>{const d=katDoc(TC_KAT.find(s=>s.id===id),'klassisch',fn);TC.load(JSON.stringify(d))},[id,'Gleicher Name']);return p.evaluate(()=>TC.exportHtml())};
 cur=await mk('restaurant');await w.goto('http://tc.test/');await w.waitForTimeout(300);const t1=await w.evaluate(()=>document.querySelector('[data-fc=katalog]').textContent.slice(0,60));
 // Kunde ändert Titel per Admin-Prompt
 await w.goto('http://tc.test/#admin');if(await w.locator('#pin').count()){await w.fill('#pin','1234');await w.click('#pinGo')}await w.click('[data-tab=prompt]');await w.fill('#prT','Ändere die Überschrift auf „Kundentitel“');await w.click('[data-act=prPrev]');await w.waitForTimeout(300);if(await w.locator('#prDo').count())await w.click('#prDo');await w.waitForTimeout(300);
 await w.goto('http://tc.test/');await w.waitForTimeout(300);const keep=await w.evaluate(()=>/Kundentitel/.test(document.querySelector('.hero h1').textContent));
 ok('S3: gleiche Auslieferung behält die Änderung des Kunden',keep);
 cur=await mk('zahnarzt');await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const t2=await w.evaluate(()=>({h:document.querySelector('.hero h1').textContent,kat:(document.querySelector('[data-fc=katalog]')||{textContent:''}).textContent.slice(0,60)}));
 ok('S3/S4: neue Auslieferung (anderes Template, gleicher Firmenname) ersetzt Seite und Angebot '+JSON.stringify(t2),!/Kundentitel/.test(t2.h)&&t2.kat!==t1);
 await w.goto('http://tc.test/#admin');await w.waitForTimeout(300);
 ok('N6: Admin warnt nach neuer Auslieferung',await w.evaluate(()=>/Neue Version der Seite eingespielt/.test(document.body.innerText)));
 await w.click('[data-act=neuok]');await w.waitForTimeout(200);ok('N6: Hinweis lässt sich schließen',await w.evaluate(()=>!/Neue Version der Seite eingespielt/.test(document.body.innerText)));
 ok('S3: Admin zeigt die Reiter des neuen Templates (Termine statt Speisekarte)',await w.evaluate(()=>[...document.querySelectorAll('.tabs .tab')].map(t=>t.textContent).join('|')).then(t=>/Termine/.test(t)));await e.close()}
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));await w.goto('file://'+path.join(__dirname,'index.html'));await w.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch')));
 await w.click('[data-mt=kadm]');await w.waitForTimeout(800);const fr=w.frameLocator('#kfr');if(await fr.locator('#pin').count()){await fr.locator('#pin').fill('1234');await fr.locator('#pinGo').click()}await fr.locator('[data-act=site]').click();await w.waitForTimeout(500);
 ok('S2: Zur Website springt zum Editor-Tab (Panel zu, kein zweiter Editor)',await w.evaluate(()=>document.querySelector('#kadm').hidden&&document.querySelector('#mainTabs [data-mt=web]').getAttribute('aria-selected')==='true'));await e.close()}
// N2 Tagessperre ganztägig (auch Zeiten mit !), N5 Termindauer
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));
 const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 const day='2027-03-10';await w.goto('http://tc.test/#admin');if(await w.locator('#pin').count()){await w.fill('#pin','1234');await w.click('#pinGo')}await w.click('[data-tab=termine]');await w.fill('#tsperr [name=datum]',day);await w.click('#tsperr button');await w.waitForTimeout(300);
 await w.goto('http://tc.test/');await w.waitForTimeout(300);await w.fill('form[data-fc=termin] [name=datum]',day).catch(()=>{});await w.evaluate(d=>{const i=document.querySelector('[name=datum]');i.value=d;i.dispatchEvent(new Event('change',{bubbles:true}))},day);await w.waitForTimeout(200);
 const sl=await w.evaluate(()=>({n:document.querySelectorAll('.slot').length,off:document.querySelectorAll('.slot.off,.slot[disabled]').length,txt:(document.querySelector('.slots')||{}).textContent}));
 ok('N2: gesperrter Tag hat keine buchbaren Zeiten '+JSON.stringify(sl),sl.n===sl.off);
 // N5: lange Leistung blockiert Folgezeiten
 const d2='2027-03-11';await w.evaluate(d=>{const i=document.querySelector('[name=datum]');i.value=d;i.dispatchEvent(new Event('change',{bubbles:true}))},d2);await w.waitForTimeout(200);
 const sel=w.locator('form[data-fc=termin] [name=leistung]');const opts=await sel.locator('option').allTextContents();const bi=opts.findIndex(o=>/balayage|farbe|colora/i.test(o));
 if(bi>=0){await sel.selectOption({index:bi});await w.waitForTimeout(150);const first=w.locator('.slot:not(.off)').first();const t0=await first.getAttribute('data-t');await first.click();
  await w.fill('[name=name]','A').catch(()=>{});for(const [n,v] of [['name','Anna Test'],['email','a@b.de'],['tel','0123456']]){const l=w.locator('form[data-fc=termin] [name='+n+']');if(await l.count())await l.fill(v)}const cb=w.locator('form[data-fc=termin] input[name=dsgvo]');if(await cb.count())await cb.check();await w.click('form[data-fc=termin] button[type=submit]');await w.waitForTimeout(300);
  const left=await w.evaluate(t=>{const m=z=>+z.slice(0,2)*60+ +z.slice(3);return [...document.querySelectorAll('.slot')].filter(s=>{const d=m(s.dataset.t)-m(t);return d>=0&&d<120&&!s.disabled}).length},t0);
  ok('N5: nach langer Leistung sind Zeiten innerhalb der Dauer nicht buchbar (frei: '+left+')',left===0)}else ok('N5: keine lange Leistung gefunden (Test nicht aussagekräftig)',false);
 await e.close()}
// N3 Buchungen bleiben am richtigen Auto, eigene Fahrzeuge bleiben; N10 Bestellbestätigung sichtbar
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));let cur='';await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:cur}));
 const mk=async rev=>p.evaluate(rev=>{const d=katDoc(TC_KAT.find(s=>s.id==='mietwagen'),'klassisch');TC.load(JSON.stringify(d));if(rev){const f=TC.doc.blocks.find(b=>b.type==='flotte');if(f){f.props.autos=f.props.autos.split(';').reverse().join(';')}}return TC.exportHtml()},rev);
 cur=await mk(false);await w.goto('http://tc.test/');await w.waitForTimeout(300);
 await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));const s=JSON.parse(localStorage.getItem(k));s.autos.push({id:'a'+Date.now(),name:'Bus Neu',klasse:'Bus',preis:99,sitze:9,getriebe:'Automatik'});s.buchungen.push({id:'B1001',kunde:'X',email:'x@y.de',auto:s.autos[0].id,von:'2027-04-01',bis:'2027-04-02',tage:1,summe:1,status:'bestätigt',erstellt:Date.now()},{id:'B1002',kunde:'Y',email:'x@y.de',auto:s.autos[s.autos.length-1].id,von:'2027-04-05',bis:'2027-04-06',tage:1,summe:99,status:'bestätigt',erstellt:Date.now()});localStorage.setItem(k,JSON.stringify(s))});
 const before=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));const s=JSON.parse(localStorage.getItem(k));return s.buchungen.map(b=>s.autos.find(a=>a.id===b.auto).name)});
 cur=await mk(true);await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const after=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));const s=JSON.parse(localStorage.getItem(k));return s.buchungen.map(b=>{const a=s.autos.find(a=>a.id===b.auto);return a?a.name:'(gelöscht)'})});
 ok('N3: Buchungen bleiben am selben Auto nach umsortierter Auslieferung '+JSON.stringify(before)+' → '+JSON.stringify(after),JSON.stringify(before)===JSON.stringify(after)&&after.includes('Bus Neu'));await e.close()}
{const e=await b.newContext({viewport:{width:390,height:844}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='online-shop-mode'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 await w.locator('.buy').first().click();await w.waitForTimeout(200);
 for(const [n,v] of [['name','Anna Test'],['email','a@b.de'],['adr','Weg 1, 12345 Ort']]){const l=w.locator('[data-fc=cart] [name='+n+']');if(await l.count())await l.fill(v)}
 const cb=w.locator('[data-fc=cart] input[type=checkbox]');if(await cb.count())await cb.check();await w.locator('[data-fc=cart] button[type=submit]').click();await w.waitForTimeout(1200);
 ok('N10: Bestätigung nach Bestellung im sichtbaren Bereich',await w.evaluate(()=>{const m=document.querySelector('[data-fc=cart] .fmsg.ok');if(!m)return false;const r=m.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight}));await e.close()}
// N9 Foto-Hinweis, N8 Social-Ideen beim Wiederherstellen
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));
 const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='kfz-gutachter'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=anfrage]').first();for(const i of await f.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await i.getAttribute('type'),nm=await i.getAttribute('name');try{await i.fill(/mail/i.test(nm||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='number'?'2':t==='tel'?'0123456':'Test')}catch(e){}}for(const s of await f.locator('select').all())try{await s.selectOption({index:1})}catch(e){}
 const cb=f.locator('input[name=dsgvo]');if(await cb.count())await cb.check();
 const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64');
 await f.locator('input[type=file]').first().setInputFiles([{name:'ok.png',mimeType:'image/png',buffer:png},{name:'kaputt.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4')},{name:'x.heic',mimeType:'image/heic',buffer:Buffer.from('heic')}]);
 await f.locator('button[type=submit]').click();await w.waitForTimeout(800);const m=await f.locator('.fmsg').innerText();
 ok('N9: Hinweis bei nicht übernommenen Fotos: '+m.slice(0,160),/1 von 3 Fotos/.test(m));
 await w.goto('http://tc.test/#admin');if(await w.locator('#pin').count()){await w.fill('#pin','1234');await w.click('#pinGo')}await w.click('[data-tab=anfragen]');await w.waitForTimeout(200);await w.click('.thumbs img');await w.waitForTimeout(150);
 ok('N21: Foto im Admin lässt sich vergrößern und schließen',await w.evaluate(()=>{const o=document.querySelector('[aria-label="Foto vergrößert"][role=dialog]');return !!o&&o.getBoundingClientRect().width>=innerWidth*0.9})&&(await w.keyboard.press('Escape'),await w.waitForTimeout(100),await w.evaluate(()=>!document.querySelector('[role=dialog][aria-label="Foto vergrößert"]'))));
 await e.close()}
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();await w.goto('file://'+path.join(__dirname,'index.html'));await w.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));TC.doc.marketing={ideen:['Idee A','Idee B'],tags:['Friseur']};TC.doc.name='MarketingTest'});
 await w.fill('#kiIn','Ändere die Überschrift auf „M“');await w.keyboard.press('Enter');await w.waitForTimeout(1200);await w.reload();await w.waitForTimeout(400);await w.click('#restoreGo');await w.waitForTimeout(300);
 ok('N8: Social-Ideen nach Wiederherstellen vorhanden',await w.evaluate(()=>!!(TC.doc.marketing&&TC.doc.marketing.ideen&&TC.doc.marketing.ideen.length===2)));await e.close()}
// K2-Rest: Baubefehl ersetzt statt anzuhängen; S5-Rest: Name im Admin-Kopf und Titel
{await p.evaluate(()=>TC.load(katDoc(TC_KAT.find(s=>s.id==='baeckerei'),'klassisch')));await p.fill('#kiIn','Erstelle eine neue Seite für meine Bäckerei');await p.keyboard.press('Enter');await p.waitForTimeout(500);
 const d=await p.evaluate(()=>({navs:TC.doc.blocks.filter(x=>x.type==='nav').length,foots:TC.doc.blocks.filter(x=>x.type==='footer').length,n:TC.doc.blocks.length}));ok('K2: „Erstelle eine neue Seite“ ersetzt statt anzuhängen '+JSON.stringify(d),d.navs===1&&d.foots===1);
 await p.click('#undo');await p.waitForTimeout(200);ok('K2: Rückgängig bringt die alte Seite zurück',await p.evaluate(()=>TC.doc.blocks.filter(x=>x.type==='nav').length===1));
 await q.goto('http://tc.test/#admin');if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');await q.fill('#prT','Name auf „Neuer Name GmbH“');await q.click('[data-act=prPrev]');await q.waitForTimeout(300);await q.click('#prDo');await q.waitForTimeout(400);
 ok('S5: Admin-Kopf und Browsertitel zeigen den neuen Namen',await q.evaluate(()=>/Neuer Name GmbH/.test(document.querySelector('.ahead').textContent)&&/Neuer Name GmbH/.test(document.title)));}
// N19 langer Firmenname auf Social-Bild
{const e=await b.newContext({viewport:{width:1300,height:900}});await e.addInitScript(()=>{window.__ft=[];const o=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,x,y){window.__ft.push({t,w:this.measureText(t).width,x,cw:this.canvas.width});return o.apply(this,arguments)}});
 const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='baeckerei'),'klassisch','Bäckerei Größe & Söhne mit einem ziemlich langen Firmennamen GmbH'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/#admin');if(await w.locator('#pin').count()){await w.fill('#pin','1234');await w.click('#pinGo')}await w.click('[data-tab=social]');await w.waitForTimeout(800);
 const bad=await w.evaluate(()=>window.__ft.filter(f=>f.x+f.w>f.cw-4).map(f=>f.t.slice(0,30)));ok('N19: kein Text auf dem Social-Bild ragt über den Rand '+JSON.stringify(bad),bad.length===0&&await w.evaluate(()=>window.__ft.length>0));await e.close()}
{const e=await b.newContext();const w=await e.newPage();let cur=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:cur}));
 const send=async nm=>{await w.goto('http://tc.test/');await w.waitForTimeout(150);const f=w.locator('form[data-fc]').first();for(const i of await f.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await i.getAttribute('type'),n=await i.getAttribute('name');try{await i.fill(/mail/i.test(n||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='number'?'2':t==='tel'?'0123456':nm)}catch(e){}}for(const s of await f.locator('select').all())try{await s.selectOption({index:1})}catch(e){}const c=f.locator('input[name=dsgvo]');if(await c.count())await c.check();await f.locator('button[type=submit]').click();await w.waitForTimeout(250);return (await f.locator('.fmsg').innerText()).match(/A\d+/)[0]};
 const a1=await send('x'),a2=await send('y');await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));const s=JSON.parse(localStorage.getItem(k));s.anfragen.pop();localStorage.setItem(k,JSON.stringify(s))});const a3=await send('z');
 ok('N11: gelöschte höchste Nummer wird nicht neu vergeben ('+[a1,a2,a3]+')',a3!==a2&&a3!==a1);await e.close()}
// N13 Kurs mit mehreren Plätzen; N14 Tag freigeben
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='yoga-studio'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=termin]');const book=async nm=>{await f.locator('.slot:not(.off)').first().click();for(const [n,v] of [['name',nm],['email','a@b.de'],['tel','0123456']]){const l=f.locator('[name='+n+']');if(await l.count())await l.fill(v)}const c=f.locator('input[name=dsgvo]');if(await c.count())await c.check();await f.locator('button[type=submit]').click();await w.waitForTimeout(300)};
 const dd=await w.evaluate(()=>document.querySelector('[name=datum]').value);const setD=async()=>{await w.evaluate(d=>{const i=document.querySelector('form[data-fc=termin] [name=datum]');i.value=d;i.dispatchEvent(new Event('change',{bubbles:true}))},dd);await w.waitForTimeout(150)};const lab0=await f.locator('.slot:not(.off)').first().innerText();await book('Anna');await setD();const lab1=await f.locator('.slot[data-t]').first().innerText();const off1=await f.locator('.slot').first().isDisabled();await book('Bert');await setD();
 const bookings=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).termine.filter(t=>t.status!=='gesperrt').length});
 ok('N13: Kurs nimmt mehrere Teilnehmer an ('+lab0.replace(/\s+/g,' ')+' → '+lab1.replace(/\s+/g,' ')+', Buchungen: '+bookings+')',bookings===2&&!off1&&/12 frei/.test(lab0)&&/11 frei/.test(lab1));await e.close()}
// N16/N17 Wiederherstellungsleiste
{const e=await b.newContext({viewport:{width:390,height:800}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));await w.addInitScript(()=>{if(!sessionStorage.__s){sessionStorage.__s=1;localStorage.setItem('tc-editor-autosave',JSON.stringify({t:Date.now(),doc:{name:'Altes Café mit sehr langem Namen für den Test',theme:'hell',variante:'klassisch',akzent:'#6366f1',blocks:[{type:'hero',props:{}}]}}))}});await w.goto('file://'+__dirname+'/index.html');await w.waitForTimeout(500);
 const h=await w.evaluate(()=>{const r=document.getElementById('restore');return r?Math.round(r.getBoundingClientRect().height):-1});const wd=await w.evaluate(()=>{const r=document.getElementById('restore');return r?Math.round(r.getBoundingClientRect().right-r.getBoundingClientRect().left):-1});
 await w.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch'))});await w.waitForTimeout(300);const gone=await w.evaluate(()=>!document.getElementById('restore'));
 ok('N16/N17: Leiste am Handy kompakt ('+h+' px hoch, '+wd+' px breit), verschwindet nach neuer Seite',h>0&&h<130&&wd<=390&&gone);await e.close()}
// N20 Speicherwarnung
{const e=await b.newContext({viewport:{width:1100,height:800}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/#admin');await w.waitForTimeout(300);
 const login=async()=>{const pin=w.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await w.waitForTimeout(300)}};await login();
 const none=await w.evaluate(()=>!/Speicher dieser Seite/.test(document.getElementById('adm').innerText));
 await w.evaluate(()=>{localStorage.setItem('tc-fuell','x'.repeat(2000000))});await w.reload();await w.waitForTimeout(300);await login();
 const warn=await w.evaluate(()=>/Speicher dieser Seite zu \d+ % belegt/.test(document.getElementById('adm').innerText));
 ok('N20: Speicherwarnung erst bei hoher Belegung ('+none+'/'+warn+')',none&&warn);await e.close()}
// N18 eigener Social-Text bleibt bei Format- und Ideenwechsel
{const e=await b.newContext({viewport:{width:1100,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/#admin');await w.waitForTimeout(300);
 const pin=w.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await w.waitForTimeout(300)}
 await w.click('[data-tab=social]');await w.waitForTimeout(200);await w.fill('#socT','Mein eigener Text 123');await w.selectOption('#socF','1:1');await w.waitForTimeout(200);const a=await w.inputValue('#socT');
 await w.selectOption('#socI','1');await w.waitForTimeout(150);const mid=await w.inputValue('#socT');await w.selectOption('#socI','0');await w.waitForTimeout(150);const b2=await w.inputValue('#socT');
 ok('N18: eigener Text bleibt ('+a+' | '+mid.slice(0,18)+' | '+b2+')',a==='Mein eigener Text 123'&&mid!==a&&b2===a);await e.close()}
// N15 Rückgängig landet im Entwurf
{const e=await b.newContext({viewport:{width:1300,height:800}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));await w.goto('file://'+__dirname+'/index.html');await w.waitForTimeout(300);
 await w.evaluate(()=>{TC.add('hero');TC.add('faq')});await w.waitForTimeout(1000);const n1=await w.evaluate(()=>JSON.parse(localStorage.getItem('tc-editor-autosave')).doc.blocks.length);
 await w.click('#undo');await w.waitForTimeout(1100);const n2=await w.evaluate(()=>JSON.parse(localStorage.getItem('tc-editor-autosave')).doc.blocks.length);
 await w.click('#undo');await w.waitForTimeout(1100);const n3=await w.evaluate(()=>localStorage.getItem('tc-editor-autosave'));
 ok('N15: Rückgängig ändert den Entwurf ('+n1+' → '+n2+' → '+(n3===null?'leer':'noch da')+')',n1===2&&n2===1&&n3===null);await e.close()}
// Kurzname mit Umlaut
{const e=await b.newContext();const w=await e.newPage();await w.goto('file://'+__dirname+'/index.html');const sg=await w.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch','Büro Weiß'));return TC.exportHtml().match(/"slug":"([^"]*)"/)[1]});ok('Adresskürzel mit Umlauten: '+sg,sg==='buero-weiss');await e.close()}
// D15 Sicherung läuft bei jedem Tippen
{const e=await b.newContext({viewport:{width:1300,height:800}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));await w.goto('file://'+__dirname+'/index.html');await w.waitForTimeout(300);
 await w.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch'))});await w.waitForTimeout(400);await w.click('.blk:nth-child(2)');await w.waitForTimeout(200);const inp=w.locator('#insp [data-k]').first();await inp.click();await inp.fill('Erster Text');await w.waitForTimeout(1200);await inp.pressSequentially(' und mehr',{delay:20});await w.waitForTimeout(1200);
 const got=await w.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('tc-editor-autosave')).doc).includes('Erster Text und mehr'));
 ok('D15: spätere Eingaben landen im Entwurf',got);await e.close()}
// D8 zwei Fenster überschreiben sich nicht
{const e=await b.newContext({viewport:{width:1100,height:800}});const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));
 const a=await e.newPage(),c=await e.newPage();for(const q of [a,c]){q.on('pageerror',x=>errs.push(x.message));await q.goto('http://tc.test/');await q.waitForTimeout(250)}
 const send=async(q,nm)=>{const f=q.locator('form[data-fc=anfrage]').first();for(const i of await f.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await i.getAttribute('type'),n=await i.getAttribute('name');try{await i.fill(/mail/i.test(n||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='tel'?'0123456':nm)}catch(e){}}for(const s of await f.locator('select').all())try{await s.selectOption({index:1})}catch(e){}const k=f.locator('input[name=dsgvo]');if(await k.count())await k.check();await f.locator('button[type=submit]').click();await q.waitForTimeout(300)};
 await send(a,'Anna');await send(c,'Bert');await send(a,'Clara');
 const n=await a.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).anfragen.length});
 ok('D8: drei Anfragen aus zwei Fenstern bleiben erhalten ('+n+')',n===3);await e.close()}
// D13 Shop: Hero-Knöpfe führen zu den Produkten
{const e=await b.newContext({viewport:{width:1100,height:800}});const q=await e.newPage();q.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='online-shop-mode'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/');await q.waitForTimeout(300);
 const sel='.hero .btn1, .hero .btn2, .hero [role=button]';const n=await q.locator(sel).count();let okAll=n>0;const labs=[];
 for(let i=0;i<n;i++){await q.evaluate(()=>scrollTo(0,0));await q.waitForTimeout(100);const lab=(await q.locator(sel).nth(i).textContent()).trim();await q.locator(sel).nth(i).click();await q.waitForTimeout(800);
  const at=await q.evaluate(()=>{let best=null,bd=1e9;for(const x of document.querySelectorAll('.page > *')){if(x.matches('.nav,#cartpill,#callfab'))continue;const t=Math.abs(x.getBoundingClientRect().top-80);if(t<bd){bd=t;best=x}}return !!(best&&best.querySelector('[data-modus],[data-fc=katalog]'))});labs.push(lab+':'+at);if(!at)okAll=false}
 ok('D13: Shop-Hero-Knöpfe führen zu den Produkten ('+labs.join(', ')+')',okAll);await e.close()}
// D5 lange Texte
{const e=await b.newContext({viewport:{width:1100,height:800}});const q=await e.newPage();q.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/#admin');await q.waitForTimeout(250);
 const pin=q.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await q.waitForTimeout(250)}
 await q.click('[data-tab=website]');await q.waitForTimeout(200);const ta=q.locator('#adm textarea').first();const has=await ta.count();let len=0;
 if(has){await ta.fill('A'.repeat(2500));await q.click('[data-act=pub]');await q.waitForTimeout(300);len=await q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/-doc$/.test(k));return Math.max(...JSON.parse(localStorage.getItem(k)).blocks.flatMap(b=>Object.values(b.props).map(v=>String(v).length)))})}
 ok('D5: 2500 Zeichen langer Text bleibt vollständig ('+len+')',has&&len===2500);await e.close()}
// D12 langer Firmenname am Handy
{const e=await b.newContext({viewport:{width:390,height:800}});const q=await e.newPage();q.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch','Gemeinschaftspraxis Dr. Müller-Lüdenscheidt & Partner'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/');await q.waitForTimeout(300);
 const r=await q.evaluate(()=>{const bg=document.querySelector('.nav .burger').getBoundingClientRect();return {right:Math.round(bg.right),vw:innerWidth,sw:document.documentElement.scrollWidth}});
 ok('D12: Menü-Knopf bleibt sichtbar bei langem Namen ('+JSON.stringify(r)+')',r.right<=r.vw&&r.sw<=r.vw+1);await e.close()}
// D9 Kurs umbenannt behält Belegung
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='yoga-studio'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=termin]');await f.locator('.slot:not(.off)').first().click();for(const [n,v] of [['name','Anna'],['email','a@b.de'],['tel','0123456']]){const l=f.locator('[name='+n+']');if(await l.count())await l.fill(v)}const c=f.locator('input[name=dsgvo]');if(await c.count())await c.check();await f.locator('button[type=submit]').click();await w.waitForTimeout(300);
 const nm=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).termine[0].leistung});
 await w.goto('http://tc.test/#admin');await w.waitForTimeout(250);const pin=w.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await w.waitForTimeout(250)}
 const r=await w.evaluate(async nm=>{const nd=JSON.parse(JSON.stringify(window.__doc||null));return 0},nm);
 await w.click('[data-tab=website]');await w.waitForTimeout(200);
 const idx=await w.evaluate(nm=>{const ta=[...document.querySelectorAll('#adm textarea,#adm input[type=text]')].findIndex(x=>x.value.includes(nm+'|'));return ta},nm);
 if(idx>=0){const el=w.locator('#adm textarea,#adm input[type=text]').nth(idx);const v=await el.inputValue();await el.fill(v.replace(nm+'|','Umbenannter Kurs|'));await w.click('[data-act=pub]');await w.waitForTimeout(300)}
 const after=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).termine[0].leistung});
 ok('D9: Buchung folgt dem umbenannten Kurs ('+nm+' → '+after+')',idx>=0&&after==='Umbenannter Kurs');await e.close()}
// D21/D22 Mietwagen: Obergrenze und Einzahl
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='mietwagen'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=buchung]');const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
 const fill=async(von,bis)=>{await f.locator('[name=name]').fill('Anna Test');await f.locator('[name=email]').fill('a@b.de');await f.locator('[name=auto]').selectOption({index:1});await f.locator('[name=von]').fill(von);await f.locator('[name=bis]').fill(bis);const c=f.locator('input[name=dsgvo]');await c.check();await f.locator('button[type=submit]').click();await w.waitForTimeout(300);return (await f.locator('.fmsg').innerText())};
 const lang=await fill(day(10),day(10+26305));const kurz=await fill(day(20),day(21));
 ok('D21/D22: 26305 Tage abgelehnt ('+lang.slice(0,40)+'), „1 Tag“ in Bestätigung ('+kurz.slice(0,60)+')',/90 Tage/.test(lang)&&/ 1 Tag,/.test(kurz)&&!/1 Tage/.test(kurz));await e.close()}
// D11 Doppelklick, D16 gleicher Name
{const e=await b.newContext({viewport:{width:1100,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=anfrage]').first();for(const i of await f.locator('input:not([type=checkbox]):not([type=file]),textarea').all()){const t=await i.getAttribute('type'),n=await i.getAttribute('name');try{await i.fill(/mail/i.test(n||'')||t==='email'?'a@b.de':t==='date'?'2030-01-02':t==='time'?'10:00':t==='tel'?'0123456':'Anna')}catch(e){}}for(const s of await f.locator('select').all())try{await s.selectOption({index:1})}catch(e){}const k=f.locator('input[name=dsgvo]');if(await k.count())await k.check();
 await w.evaluate(()=>{const fm=document.querySelector('form[data-fc=anfrage]');const bt=fm.querySelector('button[type=submit]');bt.click();setTimeout(()=>bt.click(),150)});await w.waitForTimeout(900);
 const msg=await f.locator('.fmsg').innerText();const n=await w.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/^tc-/.test(k)&&!/-(doc|hist|ver)$/.test(k));return JSON.parse(localStorage.getItem(k)).anfragen.length});
 ok('D11: Doppelklick: Bestätigung bleibt, nur eine Anfrage ('+msg.slice(0,30)+', '+n+')',/Danke|gesendet|Nummer/i.test(msg)&&n===1);await e.close()}
{const e=await b.newContext();const w=await e.newPage();await w.goto('file://'+__dirname+'/index.html');const r=await w.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch','Salon Anna'));const j=JSON.parse(JSON.stringify(TC.doc));j.slug='salon-anna-2';TC.load(j);return TC.exportHtml().match(/"slug":"([^"]*)"/)[1]});ok('D16: Adresskürzel aus der Kundenliste wird im Export genutzt ('+r+')',r==='salon-anna-2');await e.close()}
// D7 Wiederherstellen setzt Farbe und Stil auf den Auslieferungsstand zurück
{const e=await b.newContext({viewport:{width:1200,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch'));const html=TC.exportHtml();const i=html.indexOf('"doc":{"version":1');const hd=html.slice(0,i),tl=html.slice(i).replace(/"variante":"[^"]*",?/,'').replace(/"akzent":\[[^\]]*\],?/,'');return hd+tl});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/#admin');await w.waitForTimeout(300);
 const pin=w.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await w.waitForTimeout(250)}
 await w.click('[data-tab=prompt]');const run=async t=>{await w.fill('#prT',t);await w.click('[data-act=prPrev]');await w.click('#prDo');await w.waitForTimeout(200);await w.click('[data-tab=prompt]')};
 const pa0=await w.evaluate(()=>getComputedStyle(document.querySelector('.page')).getPropertyValue('--pa').trim());
 await run('Mach die Farbe rot');await run('Design minimal');const pa1=await w.evaluate(()=>getComputedStyle(document.querySelector('.page')).getPropertyValue('--pa').trim());
 await w.click('[data-tab=verlauf]');await w.locator('[data-act=restore]').last().click();await w.waitForTimeout(300);
 const pa2=await w.evaluate(()=>getComputedStyle(document.querySelector('.page')).getPropertyValue('--pa').trim());
 const exp=await w.evaluate(()=>{const d=document.createElement('div');d.className='page hell';document.querySelector('.frame').appendChild(d);const v=getComputedStyle(d).getPropertyValue('--pa').trim();d.remove();return v});
 ok('D7: Wiederherstellen bringt Standardfarbe zurück (rot '+pa1+' → '+pa2+', erwartet '+exp+')',pa1==='#b91c1c'&&pa2===exp);await e.close()}
// D10 Rückgabezeit blockiert den Wagen bis dahin
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='mietwagen'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(300);
 const f=w.locator('form[data-fc=buchung]');const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
 const opts=await f.locator('[name=zeit] option').allInnerTexts();const early=opts[0].trim(),late=opts[opts.length-1].trim();
 const fill=async(von,bis,z1,z2,nm)=>{await f.locator('[name=name]').fill(nm);await f.locator('[name=email]').fill('a@b.de');await f.locator('[name=auto]').selectOption({index:1});await f.locator('[name=von]').fill(von);await f.locator('[name=bis]').fill(bis);await f.locator('[name=zeit]').selectOption({label:z1});await f.locator('[name=zeit2]').selectOption({label:z2});const c=f.locator('input[name=dsgvo]');if(await c.check(),true){}await f.locator('button[type=submit]').click();await w.waitForTimeout(3200);return (await f.locator('.fmsg').innerText())};
 const r1=await fill(day(30),day(32),early,late,'Erster');const r2=await fill(day(32),day(33),early,late,'Zweiter');
 await f.locator('[name=name]').fill('');const r3=await fill(day(32),day(33),late,late,'Dritter');
 ok('D10: Abholung vor der Rückgabe wird abgelehnt, nach der Rückgabe erlaubt ('+early+'/'+late+': '+r2.slice(0,28)+' | '+r3.slice(0,22)+')',/Danke/.test(r1)&&/nicht verfügbar/.test(r2)&&(/Danke/.test(r3)||late===early));await e.close()}
// D6 Angebot: Löschen braucht Bestätigung, leerer Name wird abgelehnt
{const e=await b.newContext({viewport:{width:1300,height:900}});const w=await e.newPage();w.on('pageerror',x=>errs.push(x.message));const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='baeckerei'),'klassisch'));return TC.exportHtml()});await e.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/#admin');await w.waitForTimeout(300);
 const pin=w.locator('input[type=password]');if(await pin.count()){await pin.first().fill('1234');await pin.first().press('Enter');await w.waitForTimeout(250)}
 await w.click('[data-tab=angebot]');const n0=await w.locator('tr[data-kid]').count();await w.locator('[data-act=delk]').first().click();const n1=await w.locator('tr[data-kid]').count();
 const nm=w.locator('input[data-kf=name]').first();const old=await nm.inputValue();await nm.fill('');await nm.dispatchEvent('change');await w.waitForTimeout(200);const kept=await w.locator('input[data-kf=name]').first().inputValue();
 await w.locator('[data-act=delk]').first().click();await w.locator('[data-act=delk]').first().click();await w.waitForTimeout(200);const n2=await w.locator('tr[data-kid]').count();
 ok('D6: erster Klick löscht nicht ('+n0+'→'+n1+'), leerer Name abgelehnt, zweiter Klick löscht ('+n2+')',n1===n0&&kept===old&&n2===n0-1);await e.close()}
// Bewertung 24 Nr.1: Navigation bleibt bei Tablet-Breiten im Bild
{let bad=[];for(const id of ['rechtsanwalt','hotel-pension','buchhandlung','baeckerei','online-shop-mode','mietwagen']){const html=await p.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return TC.exportHtml()},id);
 for(const wd of [600,768,900,1024,1080]){const e=await b.newContext({viewport:{width:wd,height:800}});const w=await e.newPage();await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(150);
  const r=await w.evaluate(()=>{const n=document.querySelector('.page .nav');return Math.max(...[...n.children].filter(k=>k.getBoundingClientRect().width>0).map(k=>Math.round(k.getBoundingClientRect().right)))-innerWidth});if(r>0)bad.push(id+'@'+wd+' +'+r);await e.close()}}
 ok('Nav: alle Knöpfe im Bild bei 600–1080 px ('+(bad.join(', ')||'ok')+')',bad.length===0)}
// Bewertung 24 Nr.5: Anruf-Knopf verdeckt Fußzeile nicht
{let bad=[];for(const id of ['hotel-pension','tierarzt','musikschule','umzug-transport']){const html=await p.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return TC.exportHtml()},id);
 const e=await b.newContext({viewport:{width:390,height:800}});const w=await e.newPage();await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(200);await w.evaluate(()=>window.scrollTo(0,1e6));await w.waitForTimeout(200);
 const r=await w.evaluate(()=>{const f=document.querySelector('#callfab');if(!f)return 'nofab';const fr=f.getBoundingClientRect();const hit=[...document.querySelectorAll('.foot a, .foot span')].filter(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&!(r.right<fr.left||r.left>fr.right||r.bottom<fr.top||r.top>fr.bottom)});return hit.map(x=>x.textContent.trim().slice(0,20)).join('+')});if(r&&r!=='nofab')bad.push(id+': '+r);await e.close()}
 ok('Anruf-Knopf verdeckt keine Fußzeilenlinks ('+(bad.join('; ')||'ok')+')',bad.length===0)}
// Bewertung 24 Nr.3: Menü- und Heldenknöpfe landen nicht im Titelbereich oder im Schluss-Aufruf
{let bad=[],n=0;for(const id of ['buchhandlung','baeckerei','hotel-pension','rechtsanwalt','tierarzt','musikschule']){const html=await p.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return TC.exportHtml()},id);
 const e=await b.newContext({viewport:{width:1200,height:800}});const w=await e.newPage();await w.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await w.goto('http://tc.test/');await w.waitForTimeout(200);
 const sel='.nav .lk span, .hero .btn1, .hero .btn2, .hero a';const cnt=await w.locator(sel).count();
 for(let i=0;i<cnt;i++){await w.evaluate(()=>window.scrollTo(0,0));await w.waitForTimeout(80);const el=w.locator(sel).nth(i);const t=(await el.innerText()).trim();await el.click({force:true}).catch(()=>{});await w.waitForTimeout(800);n++;
  const r=await w.evaluate(()=>{let best=null,bd=1e9;for(const x of document.querySelector('.page').children){if(x.matches('.nav,#callfab,#cartpill'))continue;const d=Math.abs(x.getBoundingClientRect().top-60);if(d<bd){bd=d;best=x}}return best.matches('.hero')?'Titelbereich':best.tagName==='DIV'?'Schluss-Aufruf':''});if(r)bad.push(id+': '+t+' → '+r)}await e.close()}
 ok('Knopfziele ('+n+' Knöpfe, 6 Branchen) ohne Titelbereich/Schluss-Aufruf ('+(bad.join('; ')||'ok')+')',bad.length===0)}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
