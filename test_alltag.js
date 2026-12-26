// Alltagswünsche im Prompt: Telefon, Öffnungszeiten, Preis (Bewertung 24 Nr.7). Prüft nur das lokale Regelwerk, nicht die KI.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));return TC.exportHtml()});
const ctx=await b.newContext({viewport:{width:1200,height:900}});await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/#admin');
await q.fill('#pin','1234');await q.click('#pinGo');await q.click('[data-tab=prompt]');
const run=async t=>{await q.fill('#prT',t);await q.click('[data-act=prPrev]');return (await q.locator('#prOut').innerText()).replace(/\s+/g,' ')};
const doc=async()=>q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/-doc$/.test(k));return k?JSON.parse(localStorage.getItem(k)):null});
let o=await run('Die Telefonnummer ist jetzt 0431 987654');ok('Telefon erkannt: '+o.slice(-70),/Telefonnummer geändert auf 0431 987654/.test(o));await q.click('#prDo');await q.waitForTimeout(150);await q.click('[data-tab=prompt]');
o=await run('Öffnungszeiten auf Mo-Fr 8-17 Uhr, Sa 9-12 Uhr');ok('Öffnungszeiten erkannt: '+o.slice(-90),/Öffnungszeiten geändert: Mo[–-]Fr 8[–-]17 Uhr, Sa 9[–-]12 Uhr/.test(o));await q.click('#prDo');await q.waitForTimeout(150);await q.click('[data-tab=prompt]');
o=await run('Der Preis für Balayage ist jetzt 180 Euro');ok('Preis erkannt: '+o.slice(-80),/Preis „Balayage“ geändert auf 180 €/.test(o));await q.click('#prDo');await q.waitForTimeout(150);
await q.goto('http://tc.test/');await q.waitForTimeout(300);
const txt=await q.evaluate(()=>document.querySelector('.page').innerText);
ok('Seite zeigt Telefon, Zeiten, Preis',/0431 987654/.test(txt)&&/8–17 Uhr|8-17 Uhr/.test(txt)&&/ab 180 €/.test(txt)&&!/ab 165 €/.test(txt)&&/ab 42 €/.test(txt));
await q.goto('http://tc.test/#admin');await q.click('[data-tab=prompt]');
o=await run('Öffnungszeiten auf nichts');ok('Unlesbare Öffnungszeiten werden abgelehnt',/bitte Tage und Uhrzeiten|nicht lesen/.test(o));
o=await run('Der Preis für Zaubertrank ist jetzt 5 Euro');ok('Unbekannter Preis wird gemeldet',/nicht gefunden/.test(o));
// Bewertung 25 N1/N2: Öffnungszeiten ergänzen statt ersetzen, Terminbuchung bleibt passend; Preis trifft die richtige Zeile
await q.evaluate(()=>{localStorage.clear()});await q.goto('http://tc.test/?r0#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
o=await run('Öffnungszeiten Sa 10-12 Uhr');await q.click('#prDo');await q.waitForTimeout(150);let d=await doc();let oe=d.blocks.find(x=>x.type==='oeffnung').props.zeiten,te=d.blocks.find(x=>x.type==='termin').props;
ok('N1: nur Samstag geändert, andere Tage bleiben ('+oe+')',/Di–Fr\|9–18 Uhr/.test(oe)&&/Sa\|10-12 Uhr|Sa\|10–12 Uhr/.test(oe));
ok('N1: Teiländerung (nur Sa) lässt Termine Di–Fr unverändert und weist darauf hin ('+te.zeiten.slice(0,24)+')',te.zeiten.startsWith('09:00,09:45')&&te.tage==='Di,Mi,Do,Fr,Sa'&&/Terminbuchung gilt für alle Tage/.test(o));
await q.evaluate(()=>{localStorage.clear()});await q.goto('http://tc.test/?r1#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
o=await run('Öffnungszeiten auf Di-Sa 10 bis 16 Uhr');await q.click('#prDo');await q.waitForTimeout(150);d=await doc();te=d.blocks.find(x=>x.type==='termin').props;
ok('N1: alle Termintage geändert: keine Termine ab 16 Uhr ('+te.zeiten+')',te.zeiten.split(',').every(x=>{const h=+x.split(':')[0];return h>=10&&h<16}));
ok('N5 (28): neue Zeit überschreibt alte Zeilen der Tage, keine Widersprüche ('+d.blocks.find(x=>x.type==='oeffnung').props.zeiten+')',d.blocks.find(x=>x.type==='oeffnung').props.zeiten.split(';').filter(r=>!/geschlossen/.test(r)).length===1&&/Di–Sa\|10–16/.test(d.blocks.find(x=>x.type==='oeffnung').props.zeiten.replace('-','–')));
await q.evaluate(()=>{localStorage.clear()});await q.goto('http://tc.test/?r2#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
o=await run('Schnitt lang mit Föhnen kostet 60 Euro');await q.click('#prDo');await q.waitForTimeout(150);d=await doc();te=d.blocks.find(x=>x.type==='termin').props.leistungen;
ok('N2: „Schnitt lang“ geändert, „Schnitt kurz“ unverändert ('+te.split(';').slice(0,2).join(' / ')+')',/Schnitt lang mit Föhnen\|60\|60/.test(te)&&/Schnitt kurz mit Föhnen\|45\|42/.test(te));
// N5: Preis im Sortiment (Katalog) per Prompt
{await q.evaluate(()=>{localStorage.clear()});const bh=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='baeckerei'),'klassisch'));return TC.exportHtml()});await ctx.unroute('http://tc.test/**');await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:bh}));await q.goto('http://tc.test/?b#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
 const it=await q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/-doc$/.test(k));return null});
 const nm=await p.evaluate(()=>TC.doc.blocks.find(x=>x.type==='katalog').props.items.split(';')[3].split('|')[0]);
 o=await run('Setze den Preis vom '+nm+' auf 9,90 €');await q.click('#prDo');await q.waitForTimeout(150);const d2=await doc();const its=d2.blocks.find(x=>x.type==='katalog').props.items.split(';');{const sp=await q.evaluate(nm=>{const k=Object.keys(localStorage).find(k=>!/-(doc|hist|ver)$/.test(k)&&JSON.parse(localStorage.getItem(k)||'null')&&JSON.parse(localStorage.getItem(k)).katalog);const s=k?JSON.parse(localStorage.getItem(k)):{};const e=(s.katalog||[]).find(x=>x.name===nm);const sh=[...document.querySelectorAll('[data-fc=katalog] .item')].find(x=>x.textContent.includes(nm));return [e?e.preis:null,sh?/9,90/.test(sh.textContent):null]},nm);ok('N1(27): Preis im Sortiment der Kundenseite geändert ('+sp.join(' / ')+')',sp[0]===9.9&&sp[1]!==false)}
 ok('N5: Sortimentspreis geändert ('+nm+': '+its[3]+'), Nachbar unverändert',/\|9,90(\||$)/.test(its[3])&&!/\|9,90(\||$)/.test(its[2])&&/geändert auf 9,9/.test(o))}
// N1 Formulierungen: Wochentag ausgeschrieben, „am Samstag auf 10 bis 12 Uhr“
await q.evaluate(()=>{localStorage.clear()});await q.goto('http://tc.test/?r9#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
o=await run('Die Öffnungszeiten am Samstag sind jetzt von 10 bis 12 Uhr');await q.click('#prDo');await q.waitForTimeout(150);d=await doc();oe=d.blocks.find(x=>x.type==='oeffnung').props.zeiten;
ok('N1: „am Samstag … 10 bis 12 Uhr“ ergibt genau eine Zeile Sa ('+oe+')',oe.split(';').filter(r=>/^Sa\|/.test(r)).length===1&&/Sa\|10–12 Uhr/.test(oe)&&/Mo–Fr/.test(oe));
// N3: Teiltreffer ändern keinen falschen Artikel
o=await run('Der Preis für Premium Laugenbrezel ist jetzt 5 Euro');ok('N3: „Premium Laugenbrezel“ trifft nicht „Laugenbrezel“ ('+o.slice(-60)+')',/nicht gefunden/.test(o));
// Bewertung 26: Preise mit Ziffern im Namen und Tausenderpunkt
{await q.evaluate(()=>{localStorage.clear()});const fh=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='fitnessstudio'),'bold'));return TC.exportHtml()});await ctx.unroute('http://tc.test/**');await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:fh}));await q.goto('http://tc.test/?f#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
 const names=await p.evaluate(()=>{const b=TC.doc.blocks.find(x=>x.type==='katalog');return b?b.props.items.split(';').map(r=>r.split('|')[0]):[]});
 const pn=names.find(n=>/\d/.test(n));
 if(pn){o=await run(pn+' kostet 77,70 €');await q.click('#prDo');await q.waitForTimeout(150);const dd=await doc();const rows=dd.blocks.find(x=>x.type==='katalog').props.items.split(';');const hit=rows.filter(r=>/\|77,7(0)?(\||$)/.test(r));ok('Preis mit Ziffer im Namen: nur „'+pn+'“ geändert ('+hit.join(' / ')+')',hit.length===1&&hit[0].startsWith(pn))}
 const bh=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='immobilienmakler'),'minimal'));return TC.exportHtml()});await ctx.unroute('http://tc.test/**');await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:bh}));await q.evaluate(()=>{localStorage.clear()});await q.goto('http://tc.test/?g#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
 const im=await p.evaluate(()=>{const k=TC.doc.blocks.find(x=>x.type==='katalog');return k?k.props.items.split(';')[0].split('|')[0]:''});
 if(im){o=await run(im+' kostet jetzt 675.000 €');ok('Tausenderpunkt: „'+im+'“ ('+o.slice(-70)+')',/geändert auf 675\.000 €/.test(o));o=await run('Der Preis für '+im+' ist 650.000 Euro');ok('Preis mit „ist“ ('+o.slice(-60)+')',/geändert auf 650\.000/.test(o));}}
// N13: „Samstag geschlossen“ (aus Bereich Di–Fr, Sa)
await q.evaluate(()=>{localStorage.clear()});await ctx.unroute('http://tc.test/**');await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/?gs#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');
o=await run('Samstag ist ab jetzt geschlossen');await q.click('#prDo');await q.waitForTimeout(150);d=await doc();oe=d.blocks.find(x=>x.type==='oeffnung').props.zeiten;te=d.blocks.find(x=>x.type==='termin').props.tage;
ok('Samstag geschlossen ('+oe+'), Termin ohne Sa ('+te+')',/Sa\|geschlossen/.test(oe)&&/Di–Fr\|9–18/.test(oe)&&!/Sa/.test(te));
await q.fill('#prT','Donnerstag geschlossen');await q.click('[data-act=prPrev]');await q.click('#prDo');await q.waitForTimeout(150);d=await doc();oe=d.blocks.find(x=>x.type==='oeffnung').props.zeiten;
ok('Donnerstag aus Bereich herausgelöst ('+oe+')',/Di–Mi\|9–18/.test(oe)&&/Do\|geschlossen/.test(oe)&&/Fr\|9–18/.test(oe));
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);
console.log(r.join('\n'));await b.close()})();
