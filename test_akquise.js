// Akquise-Reiter: Eintragen, Prüfung der Eingaben, WhatsApp/Mail nur per Klick, Kein-Interesse-Sperre, Webseiten-Prüfung
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
for(const w of [1300,390]){
 const p=await b.newPage({viewport:{width:w,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://web-tot.example/**',x=>x.abort());await p.route('https://web-gut.example/**',x=>x.fulfill({status:200,contentType:'text/html',body:'ok',headers:{'access-control-allow-origin':'*'}}));
 await p.addInitScript(()=>{window.__open=[];window.open=(u)=>{window.__open.push(u);return null}});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.click('#stuBtn');await p.click('[data-t=akq]');
 ok(w+'px: Reiter Akquise öffnet mit Formular',await p.locator('#aAdd').isVisible());
 await p.fill('#aName','Gutachter Meier');await p.fill('#aTel','12');await p.click('#aAdd');
 ok(w+'px: zu kurze Telefonnummer wird abgelehnt',/zu kurz/.test(await p.textContent('#aMsg')));
 await p.fill('#aTel','0431 123456');await p.fill('#aMail','kaputt');await p.click('#aAdd');
 ok(w+'px: ungültige E-Mail wird abgelehnt',/E-Mail/.test(await p.textContent('#aMsg')));
 await p.fill('#aMail','meier@example.de');await p.fill('#aMaps','https://evil.example/x');await p.click('#aAdd');
 ok(w+'px: fremder Link als Maps-Link wird abgelehnt',/Google-Maps/.test(await p.textContent('#aMsg')));
 await p.fill('#aMaps','https://maps.app.goo.gl/abc123');await p.fill('#aOrt','Kiel');await p.fill('#aAbs','Sam Test, Webstudio');await p.click('#aAdd');
 ok(w+'px: Firma ohne Webseite steht als „Keine Seite“ in der Liste',(await p.locator('#aList [data-i]').count())===1&&(await p.inputValue('#aList [data-k=status]'))==='Keine Seite');
 await p.fill('#aName','Gutachter Meier');await p.fill('#aOrt','Kiel');await p.click('#aAdd');
 ok(w+'px: doppelte Firma wird abgelehnt',/schon in der Liste/.test(await p.textContent('#aMsg')));
 await p.fill('#aAbs','Sam Test, Webstudio');
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);ok(w+'px: kein seitliches Überlaufen',ov);
 await p.click('[data-a=wa]');const o=await p.evaluate(()=>window.__open);
 ok(w+'px: WhatsApp öffnet nur per Klick mit Nummer 49… und Absender/Abmeldehinweis',o.length===1&&/^https:\/\/wa\.me\/494311234 56|^https:\/\/wa\.me\/49431123456\?text=/.test(o[0].replace(' ',''))&&/Sam%20Test/.test(o[0])&&/Nein/.test(decodeURIComponent(o[0])));
 ok(w+'px: Status danach „Kontaktiert“',(await p.inputValue('#aList [data-k=status]'))==='Kontaktiert');
 await p.selectOption('#aList [data-k=status]','Kein Interesse (nicht mehr kontaktieren)');
 ok(w+'px: bei „Kein Interesse“ gibt es keine Kontakt-Knöpfe mehr',(await p.locator('[data-a=wa]').count())===0&&(await p.locator('[data-a=mail]').count())===0);
 await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
 ok(w+'px: Liste bleibt nach Neuladen erhalten',(await p.locator('#aList [data-i]').count())===1);
 await p.evaluate(()=>localStorage.removeItem('tc-akquise'));await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
 for(const [u,erw] of [['https://web-gut.example/','erreichbar'],['https://web-tot.example/','nicht erreichbar']]){
  await p.fill('#aName','Firma '+erw.slice(0,5));await p.fill('#aUrl',u);await p.click('#aAdd');await p.click('#aList [data-i="0"] [data-a=chk]');await p.waitForTimeout(600);
  const tx=await p.textContent('#aList [data-i="0"] .chk');ok(w+'px: Webseiten-Prüfung '+erw+' ('+tx+')',tx.startsWith('Webseite '+erw));}
 await p.close()}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
r.forEach(x=>console.log(x));console.log(r.some(x=>x.startsWith('FEHLER'))?'FEHLER gesamt':'GESAMT OK');await b.close()})();
