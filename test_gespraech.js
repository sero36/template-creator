// Gespräch: KI fragt nach, was fehlt, baut sofort einen Entwurf und aktualisiert ihn bei jeder Antwort
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
for(const w of [1200,390]){
 const p=await b.newPage({viewport:{width:w,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(300);
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};
 const last=()=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);
 const types=()=>p.evaluate(()=>doc.blocks.map(b=>b.type));
 await p.click('#cBtn');
 ok(w+'px: KI begrüßt und fragt, was für ein Geschäft',/Geschäft/.test(await last()));
 await say('Ich habe einen Friseursalon in Kiel');
 ok(w+'px: sofort ein Entwurf ('+(await types()).length+' Bausteine)',(await types()).length>=8);
 ok(w+'px: KI fragt nach dem Namen',/Wie heißt dein Unternehmen/.test(await last()));
 await say('Salon Haarlinie');
 ok(w+'px: Name steht im Entwurf und KI fragt nach Logo',(await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke))==='Salon Haarlinie'&&/Logo/.test(await last()));
 await say('ja');
 ok(w+'px: Logo erstellt, KI fragt nach Telefon',(await p.evaluate(()=>/^data:image\/svg/.test(doc.blocks.find(b=>b.type==='nav').props.logo)))&&/Telefon|WhatsApp/.test(await last()));
 await say('abc');
 ok(w+'px: ungültige Nummer wird zurückgefragt',/Telefonnummer/.test(await last())&&/Vorwahl/.test(await last()));
 await say('0431 123456');
 ok(w+'px: Nummer im Entwurf, KI fragt nach Öffnungszeiten',(await p.evaluate(()=>doc.blocks.find(b=>b.type==='footer').props.text)).includes('0431 123456')&&/geöffnet/.test(await last()));
 await say('Di-Fr 9-18 Uhr, Sa 9-14 Uhr');
 ok(w+'px: Öffnungszeiten übernommen, Ort „Kiel“ stand schon in der ersten Nachricht und wird nicht erfragt, Entwurf fertig',/Entwurf steht/.test(await last())&&(await p.evaluate(()=>JSON.stringify(doc.blocks.find(b=>b.type==='oeffnung').props))).includes('9–18')&&(await p.evaluate(()=>doc.blocks.find(b=>b.type==='footer').props.text)).includes('Kiel'));
 await say('Farbe grün');
 ok(w+'px: Änderungswunsch wird sofort umgesetzt',(await p.evaluate(()=>doc.akzent[0]))==='#1f9d63');
 await say('mach das Raumschiff blau');
 ok(w+'px: Unverständliches wird ehrlich gemeldet',/noch nicht verstanden/.test(await last()));
 const ov=await p.evaluate(()=>{const c=document.querySelector('#chat').getBoundingClientRect();return c.right<=innerWidth+1&&c.bottom<=innerHeight+1&&c.left>=-1});ok(w+'px: Gesprächsfenster passt in den Bildschirm',ov);
 await p.close()}
// Bewertung 30: Gespräch prüft Antworten, versteht mehrere Angaben, passt Termine an
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};const last=()=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);const nav=()=>p.evaluate(()=>doc.blocks.find(b=>b.type==='nav')&&doc.blocks.find(b=>b.type==='nav').props.marke);
 await say('Moin');ok('N1 (30): „Moin“ baut keinen Entwurf, KI fragt nach dem Geschäft',(await p.evaluate(()=>doc.blocks.length))===0&&/Was für ein Geschäft/.test(await last()));
 await say('Ich habe einen Friseursalon, der Salon heißt Haarwerk, wir sind Di bis Sa von 12 bis 20 Uhr da, Nummer 0431 998877');
 const f=await p.evaluate(()=>({n:doc.blocks.find(b=>b.type==='nav').props.marke,oz:doc.blocks.find(b=>b.type==='oeffnung').props.zeiten,tb:doc.blocks.find(b=>b.type==='termin').props,ft:doc.blocks.find(b=>b.type==='footer').props.text}));
 ok('N1 (30): mehrere Angaben in einem Satz werden übernommen ('+f.n+' | '+f.oz+')',f.n==='Haarwerk'&&/Di–Sa\|12–20/.test(f.oz)&&f.ft.includes('0431 998877'));
 ok('N2 (30): Terminbuchung folgt den Öffnungszeiten (Tage '+f.tb.tage+', ab '+f.tb.zeiten.split(',')[0]+')',f.tb.tage==='Di,Mi,Do,Fr,Sa'&&+f.tb.zeiten.split(',')[0].slice(0,2)>=12);
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};const last=()=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);const nav=()=>p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke);
 await say('Ich bin Friseur');await say('Hab ich doch schon gesagt: Salon Haarwerk');
 ok('N1 (30): „Hab ich doch schon gesagt: Salon Haarwerk“ ergibt den Namen nach dem Doppelpunkt ('+await nav()+')',(await nav())==='Salon Haarwerk');
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};const last=()=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);const nav=()=>p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke);
 await say('Ich bin Friseur');const vorher=await nav();await say('Moin');
 ok('N1 (30): „Moin“ als Antwort auf die Namensfrage wird nicht Firmenname ('+await nav()+')',(await nav())===vorher&&/Firmennamen/.test(await last()));
 await say('später');ok('N10 (30): „später“ bei der Namensfrage ist keine Sackgasse (nächste Frage: '+(await last()).slice(0,40)+')',!/Firmennamen/.test(await last())&&/Logo|Telefon|geöffnet|Entwurf/.test(await last()));
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};
 await say('Ich bin Friseur');await say('Salon Haarwerk');await say('ja');await say('später');await say('später');await say('später');
 await say('heller bitte');const svg=await p.evaluate(()=>atob(doc.blocks.find(b=>b.type==='nav').props.logo.split(',')[1]));
 ok('N8 (30): nach „heller bitte“ ist die Logo-Schrift dunkel (nicht weiß auf weiß)',/fill="#12151d">Salon Haarwerk/.test(svg));
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(350)};const last=()=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);
 await say('Ich bin Friseur');await say('Salon Haarwerk');await say('später');await say('später');await say('später');await say('später');
 await say('Preis von Schnitt kurz auf 30 Euro');ok('N11 (30): „Preis von Schnitt kurz auf 30 Euro“ wird verstanden ('+(await last()).slice(0,60)+')',/Preis geändert.*30/.test(await last())&&(await p.evaluate(()=>doc.blocks.find(b=>b.type==='preise').props.tarife)).includes('ab 30 €'));
 await say('Preis von Zaubertrank auf 5 Euro');ok('N11 (30): unbekannter Preisname wird ehrlich gemeldet',/nicht gefunden/.test(await last()));
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 await p.fill('#cIn','Ich bin Kfz-Gutachter, meine Nummer ist 0151 2345678');await p.click('#cSend');await p.waitForTimeout(400);
 ok('Nummer in der ersten Nachricht wird sofort übernommen und nicht noch einmal erfragt',(await p.evaluate(()=>doc.blocks.find(b=>b.type==='footer').props.text)).includes('0151 2345678')&&!/Telefon- oder WhatsApp/.test(await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent)));
 await p.close()}
// echte KI (hier simuliert): unverstandene Wünsche gehen ans Sprachmodell, Vorschläge werden erst nach „Ja“ umgesetzt
{const mk=async(mode)=>{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(m=>{window.__prompts=[];window.claude=m==='none'?undefined:{use:async()=>({json:async(pr)=>{window.__prompts.push(pr);if(m==='fail')throw new Error('x');if(m==='bose')return {antwort:'Erledigt, alles eingebaut.',befehle:['Farbe grün','<script>alert(1)</script>','x'.repeat(500),'Telefon 0900 123456','entferne die FAQ']};if(m==='leer')return {};if(m==='behauptung')return {antwort:'Erledigt, die Galerie ist eingebaut.',befehle:[]};if(m==='spaet'){await new Promise(r=>setTimeout(r,700));return {antwort:'Spät.',befehle:['Farbe rot']}}return {antwort:'Gern, ich stelle die Seite auf grün um.',befehle:['Farbe grün']}}})}},mode);
  await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');await p.fill('#cIn','Ich bin Friseur');await p.click('#cSend');await p.waitForTimeout(300);return p};
 const say=async(p,t)=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(600)};const last=p=>p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);
 let p=await mk('ok');await say(p,'Kannst du die Seite irgendwie frischer wirken lassen, so wie Wiese im Frühling?');
 ok('KI-Anbindung: Vorschlag wird gezeigt, aber noch nichts geändert ('+(await last(p)).slice(0,60)+')',/Soll ich das umsetzen/.test(await last(p))&&(await p.evaluate(()=>doc.akzent&&doc.akzent[0]))!=='#1f9d63');
 await p.locator('#cLog .chips').last().locator('.btn').first().click();await p.waitForTimeout(300);
 ok('KI-Anbindung: nach „Ja“ wird der Befehl ausgeführt',(await p.evaluate(()=>doc.akzent[0]))==='#1f9d63'&&/Umgesetzt/.test(await last(p)));
 ok('KI-Anbindung: Prompt enthält Wunsch, Firmenkontext und verbietet Erfundenes',await p.evaluate(()=>/Wiese im Frühling/.test(window.__prompts[0])&&/Erfinde keine Fakten/.test(window.__prompts[0])&&/Firma:/.test(window.__prompts[0])&&/Verlauf/.test(window.__prompts[0])));await p.close();
 p=await mk('bose');await say(p,'Kannst du irgendwas Verrücktes mit Zaubertrank machen?');
 ok('KI-Anbindung: Skript-/Überlang-Befehle werden gar nicht erst angeboten',!/script|xxxx/.test(await last(p))&&/1\) Farbe grün/.test(await last(p)));
 await p.locator('#cLog .chips').last().locator('.btn').last().click();await p.waitForTimeout(200);
 ok('KI-Anbindung: nach „Nein“ bleibt die Seite unverändert (keine FAQ gelöscht, keine Nummer)',(await p.evaluate(()=>doc.blocks.some(b=>b.type==='faq')))&&!/0900/.test(await p.evaluate(()=>JSON.stringify(doc)))&&!/script/.test(await p.evaluate(()=>JSON.stringify(doc))));await p.close();
 p=await mk('behauptung');await say(p,'Kannst du bitte eine Galerie einbauen, ja?');ok('KI-Anbindung: Behauptung ohne Befehl wird als „nichts geändert“ gekennzeichnet',/nichts geändert/.test(await last(p)));await p.close();
 p=await mk('spaet');await say(p,'Kannst du es irgendwie frischer machen?');await say(p,'Farbe blau');await p.waitForTimeout(900);
 ok('KI-Anbindung: späte alte Antwort überschreibt keine neuere Eingabe',(await p.evaluate(()=>doc.akzent[0]))==='#2f6bff'&&!/Spät\./.test(await p.evaluate(()=>document.querySelector('#cLog').textContent)));await p.close();
 p=await mk('fail');await say(p,'Kannst du es irgendwie frischer machen?');ok('KI-Anbindung: Ausfall wird ehrlich gemeldet',/nicht erreichbar/.test(await last(p)));await p.close();
 p=await mk('leer');await say(p,'Kannst du es irgendwie frischer machen?');ok('KI-Anbindung: leere Antwort fällt auf die ehrliche Regel-Meldung zurück',/noch nicht verstanden/.test(await last(p)));await p.close();
 p=await mk('none');await say(p,'Kannst du es irgendwie frischer machen?');ok('ohne KI-Anbindung: ehrliche Meldung wie bisher',/noch nicht verstanden/.test(await last(p)));await p.close()}
// Bewertung 31 N2: Begrüßung, „Laden heißt“ vor „ich heiße“, Farbe ist kein Ort
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(450)};
 await say('Hallo zusammen');await say('Ich bin Friseur und heiße Murat, der Laden heißt Blade & Beard');
 const r=await p.evaluate(()=>({m:doc.blocks.find(b=>b.type==='nav').props.marke,ov:doc.blocks.find(b=>b.type==='hero').props.titel}));
 ok('N2 (31): „Hallo zusammen“ wird keine Überschrift, Firma = „Blade & Beard“ ('+r.m+')',r.m==='Blade & Beard'&&!/zusammen/i.test(r.ov));
 await say('Ja bitte, in Rot');ok('N2 (31): „in Rot“ wird nicht als Ort gespeichert',!/Rot/.test(await p.evaluate(()=>doc.blocks.find(b=>b.type==='footer').props.text)));await p.close()}
// Bewertung 31: Terminformular lehnt Telefon „abc“ ab
{const p=await b.newPage();await p.goto('file://'+__dirname+'/index.html');const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));return TC.exportHtml()});await p.close();
 const ctx=await b.newContext({viewport:{width:1200,height:900}});await ctx.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));const q=await ctx.newPage();await q.goto('http://tc.test/');
 const f=q.locator('form[data-fc=termin]').first();await f.locator('[name=name]').fill('Max Muster');await f.locator('[name=email]').fill('max@muster.de');await f.locator('[name=tel]').fill('abc');await f.locator('[name=dsgvo]').check();
 const dd=await f.locator('[name=datum]').evaluate(e=>{const d=new Date(Date.now()+864e5*10);return d.toISOString().slice(0,10)});await f.locator('[name=datum]').fill(dd);
 await f.locator('button[type=button]:not([disabled])').first().click().catch(()=>{});await f.locator('button[type=submit]').click();await q.waitForTimeout(300);
 const txt=await q.evaluate(()=>document.body.innerText);ok('Telefon „abc“ im Terminformular wird abgelehnt',/gültige Telefonnummer/.test(txt));await ctx.close()}
// Bewertung 31 N6: Preisänderung gilt auch in der Terminbuchung
{const p=await b.newPage();await p.goto('file://'+__dirname+'/index.html');const r=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));const m=wEdit('Schnitt kurz kostet 45 Euro');return {m,t:doc.blocks.find(b=>b.type==='termin').props.leistungen.split(';')[0],pr:doc.blocks.find(b=>b.type==='preise').props.tarife.split(';')[0]}});
 ok('N6 (31): Preis „Schnitt kurz“ 45 € in Preisliste und Terminbuchung ('+r.t+' / '+r.pr.slice(0,20)+')',/\|45$/.test(r.t)&&/45/.test(r.pr));await p.close()}
// Bewertung 32 N5/N6: Grußformeln sind keine Firmennamen, „bitte“ stört nicht, veraltetes „Ja“ wird abgewiesen
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>({json:async()=>({antwort:'Gern.',befehle:['Farbe grün']})})}});
 await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(500)};
 await say('Ich bin Friseur');await say('Moin moin');await say('Schönen guten Tag');
 ok('N5 (32): „Moin moin“ und „Schönen guten Tag“ werden nicht Firmenname ('+(await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke))+')',!/moin|tag/i.test(await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke)));
 await say('Kannst du die Seite bitte irgendwie frischer wirken lassen?');
 await say('Kannst du es noch ein bisschen schöner machen?');
 const alt=p.locator('#cLog .chips').filter({hasText:'Ja, umsetzen'}).first();
 if(await alt.count()){await alt.locator('.btn').first().click();await p.waitForTimeout(300)}
 ok('N6 (32): veraltetes „Ja, umsetzen“ ändert nichts und sagt es ('+(await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent.slice(0,60)))+')',/veraltet/.test(await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent)));await p.close()}
// Bewertung 32 N7: Mehrwertnummern und mehrfaches Löschen werden gar nicht erst vorgeschlagen
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>({json:async()=>({antwort:'Gern.',befehle:['Telefon 0900 123456','Telefon 0431 555666','entferne die FAQ','entferne die Öffnungszeiten','entferne die Preise']})})}});
 await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 await p.fill('#cIn','Ich bin Friseur');await p.click('#cSend');await p.waitForTimeout(400);await p.fill('#cIn','Kannst du bitte irgendwas Besseres daraus machen?');await p.click('#cSend');await p.waitForTimeout(500);
 const m=await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent);
 ok('N7 (32): 0900-Nummer fehlt im Vorschlag, höchstens ein Löschbefehl ('+m.slice(30,170)+')',/Folgendes/.test(m)&&!/0900/.test(m)&&/0431 555666/.test(m)&&(m.match(/entferne/g)||[]).length===1);await p.close()}
// Bewertung 33 N5/N6: Telefonnummer ist kein Firmenname, getipptes „ja“ setzt den KI-Vorschlag um
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>({json:async()=>({antwort:'Gern.',befehle:['Farbe grün']})})}});
 await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 const say=async t=>{await p.fill('#cIn',t);await p.click('#cSend');await p.waitForTimeout(500)};
 await say('Ich bin Friseur');await say('0431 123456');
 ok('N5 (33): Telefonnummer wird nicht Firmenname ('+(await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke))+')',!/0431/.test(await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke)));
 await say('Kannst du die Seite bitte irgendwie frischer wirken lassen?');await say('ja');
 ok('N6 (33): getipptes „ja“ setzt den Vorschlag um ('+(await p.evaluate(()=>doc.akzent[0]))+')',(await p.evaluate(()=>doc.akzent[0]))==='#1f9d63');
 await say('Kannst du den Text irgendwie schöner machen?');await say('nein');
 ok('N6 (33): getipptes „nein“ ändert nichts',/ändere nichts/.test(await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent)));await p.close()}
// Bewertung 34 N5: Befehle als Antwort auf die Namensfrage werden nicht zum Firmennamen
{for(const [satz,pruef,label] of [['machs mal pink',d=>d.akzent&&d.akzent[0]==='#e8508f','Farbe Rosa gesetzt'],['dienstag bis samstag 9 bis 18',d=>/Di–Sa\|9–18/.test((d.blocks.find(x=>x.type==='oeffnung')||{props:{}}).props.zeiten),'Öffnungszeiten gesetzt'],['erstmal egal',d=>true,'kein Name']]){
 const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 for(const tx of ['Ich bin Friseur',satz]){await p.fill('#cIn',tx);await p.click('#cSend');await p.waitForTimeout(350)}
 const st=await p.evaluate(()=>({marke:doc.blocks.find(b=>b.type==='nav').props.marke,akzent:doc.akzent,blocks:doc.blocks}));
 const okk=await p.evaluate((src)=>eval('('+src+')')(doc),pruef.toString());
 ok('N5 (34): „'+satz+'“ wird nicht Firmenname ('+st.marke+'), '+label,st.marke!==satz&&okk);await p.close()}}
// Bewertung 35 N4: „Ja & Wort“ ist ein Name, Farb- und Preissätze sind keine Namen
{for(const [satz,erw] of [['Ja & Wort',true],['lieber alles in dunkelblau',false],['Fußleisten kosten 12 Euro',false]]){
 const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 for(const tx of ['Ich bin Friseur',satz]){await p.fill('#cIn',tx);await p.click('#cSend');await p.waitForTimeout(350)}
 const mk=await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke);
 ok('N4 (35): „'+satz+'“ '+(erw?'wird als Firmenname übernommen':'wird kein Firmenname')+' ('+mk+')',erw?mk===satz:mk!==satz);await p.close()}}
// Bewertung 36 N1/N2: Zeitenantwort im Gespräch, Firmennamen werden nicht „korrigiert“
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 for(const tx of ['Ich bin Friseur in Kiel','Salon Haarlinie','später','0431 123456','Mo–Fr 9–18 Uhr, Sa 9–14 Uhr']){await p.fill('#cIn',tx);await p.click('#cSend');await p.waitForTimeout(400)}
 const st=await p.evaluate(()=>[doc.blocks.find(x=>x.type==='oeffnung').props.zeiten,doc.blocks.find(x=>x.type==='termin').props.tage]);
 ok('N1 (36): Zeitenantwort „Mo–Fr 9–18 Uhr, Sa 9–14 Uhr“ ergibt Mo–Sa buchbar ('+st.join(' / ')+')',/^Mo–Fr\|9–18 Uhr;Sa\|9–14 Uhr$/.test(st[0])&&/Mo/.test(st[1])&&/Sa/.test(st[1]));await p.close();
 for(const nm of ['Malerbetrieb Preiß','Maler Löscher','Salon Farne']){const q=await b.newPage({viewport:{width:1200,height:850}});q.on('pageerror',e=>errs.push(e.message));await q.goto('file://'+__dirname+'/index.html');await q.click('#cBtn');
  for(const tx of ['Ich bin Maler',nm]){await q.fill('#cIn',tx);await q.click('#cSend');await q.waitForTimeout(350)}
  const mk=await q.evaluate(()=>doc.blocks.find(x=>x.type==='nav').props.marke);ok('N2 (36): Name „'+nm+'“ bleibt unverändert ('+mk+')',mk===nm);await q.close()}}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
r.forEach(x=>console.log(x));console.log(r.some(x=>x.startsWith('FEHLER'))?'FEHLER gesamt':'GESAMT OK');await b.close()})();
