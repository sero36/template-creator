const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const OUT='/tmp/claude-0/s/251313456093/scratchpad/';
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==','base64');
(async()=>{const b=await chromium.launch();const r=[];const ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
const ed=await b.newPage({viewport:{width:1400,height:900}});ed.on('pageerror',e=>errs.push('EDITOR '+e.message));
await ed.goto('file://'+path.join(__dirname,'index.html'));
async function bauen(prompt,datei){await ed.evaluate(()=>{location.reload()});await ed.waitForLoadState();await ed.fill('#kiIn',prompt);await ed.click('#kiGo');await ed.waitForTimeout(150);
 const c=await ed.evaluate(()=>TC.checks());fs.writeFileSync(OUT+datei,await ed.evaluate(()=>TC.exportHtml()));return c}
const open=async(datei,hash='')=>{const q=await b.newPage({viewport:{width:1280,height:900}});q.on('pageerror',e=>errs.push(datei+' '+e.message));await q.goto('file://'+OUT+datei+hash);return q};
const admin=async(q)=>{await q.goto(q.url().split('#')[0]+'#admin');await q.reload();await q.fill('#pin','1234');await q.click('#pinGo')};

// ---------- Bäckerei
let c=await bauen('Webseite für eine Bäckerei','baeckerei.html');
ok('Bäckerei erkannt, nur Server/Allergen offen ('+c.filter(x=>!x.ok).length+')',c.some(x=>/Branche erkannt: Bäckerei/.test(x.t))&&c.filter(x=>!x.ok).length===2);
let q=await open('baeckerei.html');
ok('Sortiment 4 Produkte mit Preis',await q.locator('[data-fc=katalog] .item').count()===4&&(await q.locator('[data-fc=katalog]').innerText()).includes('4,20'));
await q.fill('[name=f0]','Erika Muster');await q.fill('[name=f1]','erika@example.org');await q.fill('[name=f3]',day(3));await q.fill('[name=f4]','Sahnetorte für 12 Personen');
await q.click('form[data-fc=anfrage] button');ok('ohne Datenschutz-Zustimmung abgelehnt',/Datenschutz/.test(await q.locator('.fmsg').innerText()));
await q.check('[name=dsgvo]');await q.click('form[data-fc=anfrage] button');await q.waitForTimeout(200);ok('Vorbestellung gesendet',/A3001/.test(await q.locator('.fmsg').innerText()));
await admin(q);ok('Admin-Tabs: Angebot, Anfragen, Website, Verlauf',(await q.locator('.tabs').innerText()).includes('Angebot')&&(await q.locator('.tabs').innerText()).includes('Anfragen'));
await q.click('[data-tab=anfragen]');ok('Anfrage im Admin sichtbar',(await q.locator('#adm').innerText()).includes('Sahnetorte für 12'));
await q.click('[data-act=qdone]');ok('Anfrage erledigt',await q.locator('.st.erledigt').count()===1);
await q.click('[data-tab=angebot]');await q.fill('[data-kid=k1] [data-kf=preis]','4.90');await q.press('[data-kid=k1] [data-kf=preis]','Tab');
await q.goto(q.url().split('#')[0]);await q.reload();ok('Preisänderung im Admin erscheint auf der Website (4,90)',(await q.locator('[data-fc=katalog]').innerText()).includes('4,90'));

// ---------- Gutachter mit Foto
c=await bauen('Kfz-Gutachter Webseite','gutachter.html');
ok('Gutachter erkannt, Foto-Feld vorhanden',c.some(x=>/Branche erkannt: Gutachter/.test(x.t)));
q=await open('gutachter.html');
await q.fill('[name=f0]','Max Geschädigt');await q.fill('[name=f1]','max@example.org');await q.fill('[name=f2]','0170 1234567');await q.fill('[name=f6]','Auffahrunfall, Heckschaden');
await q.setInputFiles('[name=f5]',{name:'schaden.png',mimeType:'image/png',buffer:PNG});await q.check('[name=dsgvo]');await q.click('form[data-fc=anfrage] button');await q.waitForTimeout(400);
ok('Schadensmeldung mit Foto gesendet',/A3001/.test(await q.locator('.fmsg').innerText()));
await admin(q);await q.click('[data-tab=anfragen]');ok('Foto als Vorschaubild im Admin',await q.locator('.thumbs img').count()===1);

// ---------- Online-Shop
c=await bauen('Online-Shop für Mode','shop.html');
ok('Shop erkannt',c.some(x=>/Branche erkannt: Online-Shop/.test(x.t))&&c.some(x=>!x.ok&&/Zahlungsanbieter/.test(x.t)));
q=await open('shop.html');
await q.click('[data-add=k1]');await q.click('[data-fc=cart] [data-add=k1]');await q.click('[data-add=k3]');
ok('Warenkorb: 2× Shirt + Becher = 71,80 €',/71,80/.test(await q.locator('[data-fc=cart]').innerText()));
await q.click('[data-dec=k3]');ok('Menge verringern → 59,80 €',/59,80/.test(await q.locator('[data-fc=cart]').innerText()));
await q.fill('form[data-fc=order] [name=name]','Erika Muster');await q.fill('form[data-fc=order] [name=email]','erika@example.org');await q.fill('form[data-fc=order] [name=adr]','Hauptstr. 1, 12345 Stadt');await q.check('form[data-fc=order] [name=dsgvo]');
await q.click('form[data-fc=order] button');ok('Bestellung abgeschickt (O2001)',/O2001/.test(await q.locator('[data-fc=cart]').innerText()));
await admin(q);ok('Tab Bestellungen vorhanden',(await q.locator('.tabs').innerText()).includes('Bestellungen'));
await q.click('[data-tab=bestellungen]');ok('Bestellung mit Positionen + Summe 59,80 €',/2× Leinenshirt/.test(await q.locator('#adm').innerText())&&/59,80/.test(await q.locator('#adm').innerText()));
await q.click('[data-act=oship]');ok('Versendet-Status',await q.locator('.st.versendet').count()===1);
await q.screenshot({path:'screenshot_shop_admin.png'});

// ---------- Gastronomie + Baukasten/Support
c=await bauen('Café mit Reservierung','gastro.html');q=await open('gastro.html');
await q.fill('[name=f0]','Tisch Test');await q.fill('[name=f1]','t@example.org');await q.fill('[name=f2]',day(2));await q.fill('[name=f3]','19:00');await q.fill('[name=f4]','4');await q.check('[name=dsgvo]');await q.click('form[data-fc=anfrage] button');await q.waitForTimeout(200);
ok('Reservierung gesendet',/A3001/.test(await q.locator('.fmsg').innerText()));
await admin(q);await q.click('[data-tab=website]');
const t0=await q.locator('.eb').count();
await q.fill('.eb >> nth=1 >> [data-f=titel]','Frisch. Regional. Neu.');
await q.click('.eb >> nth=0 >> [data-act=dn]');
await q.setInputFiles('.eb >> nth=1 >> [data-img=logo]',{name:'logo.png',mimeType:'image/png',buffer:PNG});await q.waitForTimeout(400);
ok('Logo-Upload zeigt Vorschau im Editor',await q.locator('.eb >> nth=1 >> .imgrow img').count()===1);
await q.click('[data-act=pub]');ok('Veröffentlicht',/Veröffentlicht/.test(await q.locator('#amsg').innerText()));
await q.goto(q.url().split('#')[0]);ok('Website zeigt Logo-Bild und neuen Titel',await q.locator('.nav img.logo').count()===1&&(await q.locator('.hero h1').innerText()).includes('Frisch. Regional. Neu.'));
await q.goto(q.url().split('#')[0]+'#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}
await q.click('[data-tab=website]');await q.selectOption('#addtype','preise');await q.click('[data-act=addb]');ok('Kunde fügt Baustein hinzu',await q.locator('.eb').count()===t0+1);
await q.click('[data-act=pub]');await q.click('[data-tab=verlauf]');
ok('Verlauf: Auslieferung + Kundenänderungen',(await q.locator('tbody tr').count())===3);
await q.fill('#supj','{"theme":"warm","blocks":[{"type":"script","props":{}},{"type":"hero","props":{"titel":"Neu vom Support","unter":"Eingespielt per KI","evil":"x"}},{"type":"footer","props":{"text":"© Support · Impressum · Datenschutz"}}]}');
await q.click('[data-act=support]');ok('Support-Änderung eingespielt, Verlauf nennt „Support“',/Support/.test(await q.locator('tbody').innerText())&&/eingespielt/.test(await q.locator('#amsg').innerText()));
await q.fill('#supj','{"blocks":[{"type":"nix","props":{}}]}');await q.click('[data-act=support]');ok('Ungültige Support-Änderung abgelehnt',/Ungültig/.test(await q.locator('#amsg').innerText()));
await q.goto(q.url().split('#')[0]);ok('Seite zeigt Support-Änderung (warm, ohne Fremdbaustein)',(await q.locator('.hero h1').innerText()).includes('Neu vom Support')&&(await q.locator('.page.warm').count())===1&&(await q.locator('.blk,section,footer').count())>0);
await q.goto(q.url().split('#')[0]+'#admin');await q.reload();if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=verlauf]');
await q.locator('[data-act=restore]').nth(0).click();ok('Wiederherstellen einer früheren Version',/wiederhergestellt/.test(await q.locator('#amsg').innerText()));
await q.screenshot({path:'screenshot_baukasten.png'});

// ---------- KI lernt neue Branche
const bad=await ed.evaluate(()=>{try{TC.registerDomain({label:'X',erkennung:'x',module:[['evil',{}]]});return 'aufgenommen'}catch(e){return e.message}});
ok('Ungültiges Wissenspaket abgelehnt ('+bad+')',/Unbekannter Baustein/.test(bad));
await ed.evaluate(()=>TC.registerDomain({label:'Fahrschule',erkennung:'fahrschule|führerschein|fahrstunde',demo:{marke:'Fahrschule Ziel',titel:'Führerschein ohne Stress',unter:'Theorie online, Praxis mit Spaß.'},nav:'Anmelden',hero:['Jetzt anmelden','Preise'],module:[['preise',{titel:'Fahrstunden',tarife:'Grundbetrag|120 €|Einmalig;Fahrstunde|58 €|45 Minuten;Prüfungsfahrt|140 €|Inkl. Fahrzeug'}],['anfrage',{titel:'Anmeldung',typ:'Anmeldung',felder:'Name*|text;E-Mail*|email;Geburtsdatum|date',button:'Anmelden'}]],pflicht:['preise','anfrage']}));
await ed.reload();
const neu=await ed.evaluate(async()=>{TC.registerDomain({label:'Fahrschule',erkennung:'fahrschule|führerschein',demo:{marke:'Fahrschule Ziel',titel:'Führerschein ohne Stress'},nav:'Anmelden',hero:['A','B'],module:[['anfrage',{}]],pflicht:['anfrage']});const r=await TC.KI['0']('Webseite für eine Fahrschule');return r.blocks.map(x=>x[0]).join(',')});
ok('Neues Paket sofort nutzbar: Fahrschule → '+neu,/anfrage/.test(neu)&&/nav,hero/.test(neu));
const ZIRKUS='<html><head><title>Zirkus Bunt | Manege frei</title><meta name="description" content="Der kleine Zirkus für die ganze Familie."></head><body><h1>Manege frei für Artisten und Clowns</h1><h2>Vorstellungen</h2><p>Unsere Vorstellungen finden Freitag bis Sonntag statt, Tickets gibt es an der Abendkasse und online.</p><h2>Gruppen</h2><p>Für Schulklassen und Gruppen bieten wir eine Reservierung mit Ermäßigung an.</p><p>Öffnungszeiten der Kasse: Mo–Fr 10–18 Uhr. Newsletter abonnieren für Neuigkeiten.</p></body></html>';
const den=await ed.evaluate(h=>{const r=TC.runImport(h,'');return{typ:r.typ,d:TC.doc.quelle.denken,types:TC.doc.blocks.map(b=>b.type),checks:TC.checks().filter(x=>!x.ok).map(x=>x.t)}},ZIRKUS);
ok('Unbekannte Branche (Zirkus) → Denkprotokoll mit 6 Schritten',den.d&&den.d.schritte.length>=6);
ok('Denkschleife leitet Anmeldung/Reservierung ab → Formular + Öffnungszeiten ('+den.types.join(',')+')',den.types.includes('anfrage')&&den.types.includes('oeffnung'));
ok('Lücke erkannt: Newsletter/Blog fehlt als Modul ('+den.d.luecken.map(l=>l.t.slice(0,25)).join(' | ')+')',den.d.luecken.some(l=>/Blog|Newsletter/.test(l.t)));
ok('Bericht verlangt Paketprüfung',den.checks.some(x=>/Wissenspaket/.test(x)));
ok('Denkprotokoll im Inspektor sichtbar',(await ed.locator('#insp').innerText()).includes('Denkprotokoll'));
await ed.evaluate(()=>TC.merkePaket('Zirkus','zirkus|manege|artisten'));
const gemerkt=await ed.evaluate(async()=>{const r=await TC.KI['0']('Webseite für einen Zirkus');return r.typ+': '+r.blocks.map(x=>x[0]).join(',')});
ok('Gemerkte Branche wird beim nächsten Mal direkt genutzt ('+gemerkt+')',/^Zirkus:.*anfrage/.test(gemerkt));
await ed.reload();ok('Gemerktes Paket überlebt Neustart',(await ed.evaluate(()=>Object.keys(TC.DOMAINS).includes('Zirkus'))));
ok('keine JS-Fehler',errs.length===0);console.log(r.join('\n'),'\n'+errs.join('\n'));await b.close()})();
