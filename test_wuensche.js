const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const types=()=>p.evaluate(()=>TC.doc.blocks.map(b=>b.type));
ok('leere Seite bietet „Sag mir, was du willst“',await p.locator('#wBig').count()===1);
const hdr=await p.locator('header > .btn:visible, header .seg:not(#mainTabs) .btn:visible').count();ok('Kopfzeile aufgeräumt (≤ 9 sichtbare Knöpfe inkl. Gespräch, war 14): '+hdr,hdr<=9);
await p.click('#wBig');ok('Assistent öffnet',await p.locator('#wish.on').count()===1);
await p.fill('#wTxt','Ich bin Kfz-Gutachter in Köln. Kunden sollen mir Fotos vom Schaden schicken und ich will auf Instagram sein.');await p.waitForTimeout(500);
ok('KI erkennt Branche und erklärt',/Gutachter/.test(await p.textContent('#wVer')));
const on=await p.$$eval('#wGrid .w.on',e=>e.map(x=>x.dataset.w));ok('Vorschläge angehakt: '+on.join(','),on.length>=2&&on.includes('social'));
if(!on.includes('faq'))await p.click('#wGrid [data-w=faq]');await p.click('#wGrid [data-w=social]');await p.click('#wTh [data-th=hell]');
await p.screenshot({path:'screenshot_wunsch.png'});
await p.click('#wGo');let t=await types();
ok('Seite gebaut, FAQ dazu, Social abgewählt → fehlt',t.includes('faq')&&!t.includes('social')&&t.includes('nav')&&t.includes('footer'));
ok('Design hell übernommen',await p.evaluate(()=>TC.doc.theme)==='hell');
// neue Branche
await p.click('#wBtn');await p.fill('#wTxt','Ich gebe Reitunterricht für Kinder und Erwachsene.');await p.waitForTimeout(500);
const v=await p.textContent('#wVer');ok('Unbekannte Branche: sagt das ehrlich und denkt nach',/noch nicht|nicht/.test(v)&&/nachgedacht/.test(v));
await p.click('#wGo');t=await types();ok('Seite für neue Branche gebaut mit Anfrage/Anmeldung',t.includes('anfrage'));
// nachträgliche Wünsche
await p.fill('#kiIn','füge Öffnungszeiten hinzu');await p.click('#kiGo');ok('„füge Öffnungszeiten hinzu“',(await types()).includes('oeffnung'));
await p.fill('#kiIn','entferne die Öffnungszeiten');await p.click('#kiGo');ok('„entferne die Öffnungszeiten“',!(await types()).includes('oeffnung'));
await p.fill('#kiIn','mach es warm');await p.click('#kiGo');ok('„mach es warm“',await p.evaluate(()=>TC.doc.theme)==='warm');
await p.fill('#kiIn','füge einen Shop hinzu');await p.click('#kiGo');ok('„füge einen Shop hinzu“',await p.evaluate(()=>TC.doc.blocks.some(b=>b.type==='katalog'&&b.props.modus==='shop')));
await p.evaluate(()=>document.querySelector('#undo').click());ok('Rückgängig nimmt den Shop wieder weg',!(await p.evaluate(()=>TC.doc.blocks.some(b=>b.type==='katalog'&&b.props.modus==='shop'))));
await p.click('.more summary');ok('„Mehr“-Menü zeigt Import und Design',await p.locator('#imp:visible').count()===1&&await p.locator('#theme:visible').count()===1);
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
