// Allgemeine Leseschwächen (aus dem Lenovo-Test): Frameset/noframes, Bindestrich im Firmennamen, ehrliche Selbstprüfung.
// Nur selbstgebaute Beispielseiten, keine echte Fremdseite.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const A=h=>p.evaluate(h=>{const a=analyze(h,'https://x.example/start.html');return{name:a.name,nav:a.nav,typ:a.typ,v:verst(a)}},h);
const fs='<html><head><title>Muster-Check-Point Technik GmbH</title></head><frameset rows="20%,*"><frame src="a.html"><frame src="b.html"><noframes><body><h1>Technik-Service</h1><p>Wir bieten Ingenieurleistungen für Industrie und Bau seit vielen Jahren zuverlässig an.</p><a href="/a">Über Uns</a> <a href="/b">Service</a> <a href="/c">Referenzen</a> <a href="/d">Kontakt</a></body></noframes></frameset></html>';
const a1=await A(fs);ok('Name mit Bindestrich im Wort bleibt vollständig: '+a1.name,a1.name==='Muster-Check-Point Technik GmbH');
ok('noframes-Menü wird gelesen: '+a1.nav.join(','),a1.nav.includes('Über Uns')&&a1.nav.includes('Kontakt'));
const a2=await A('<html><head><title>Leere Firma | Kontakt</title></head><body><p>Hallo</p></body></html>');
ok('fast leere Seite: Selbstprüfung sagt „nicht verstanden“',a2.v.ok===false&&a2.v.grund.length>=2);
const a3=await A('<html><head><title>Beispiel – Zahnarzt Dr. Weber</title></head><body><nav><a href="/">Start</a><a href="/l">Leistungen</a></nav><h1>Zahnarztpraxis</h1><p>'+'Wir behandeln Zähne schonend und modern mit viel Erfahrung. '.repeat(10)+'</p><h2>Prophylaxe</h2><p>Professionelle Zahnreinigung für gesunde Zähne und frischen Atem bei jedem Besuch.</p></body></html>');
ok('normale Seite wird weiter als verstanden gewertet',a3.v.ok===true);
ok('Titel mit „ – “ teilt weiterhin am Trenner: '+a3.name,a3.name==='Zahnarzt Dr. Weber');
const out=await p.evaluate(h=>{const a=analyze(h,'https://x.example/');const d=denken(a);return d.luecken.map(l=>l.t).join('|')},'<html><head><title>Leer</title></head><body><p>Hi</p></body></html>');
ok('Denkschleife meldet Lücke statt „Lücken 0“: '+out.slice(0,60),/nur teilweise gelesen/.test(out));

// --- Nachbesserung nach Retest 1 (allgemein): Logo-Ersatz, Leistungs-Ersatz, keine Platzhalter-Produkte, strengere Selbstprüfung
const alt='<html><head><title>Beispiel Ingenieurbüro GmbH</title></head><body><img src="kopf.gif" width="300"><table><tr><td><b>Gleisvermessung</b></td><td><b>Brückenprüfung</b></td></tr><tr><td><ul><li>Tunnelbau begleiten</li><li>Beweissicherung vor Ort</li></ul></td></tr></table><p>'+'Wir arbeiten seit Jahren für Bauherren und Behörden, es gibt Preise und Angebote auf Anfrage, was es kostet klären wir persönlich im Gespräch. '.repeat(4)+'</p></body></html>';
const R=await p.evaluate(h=>{const a=analyze(h,'https://x.example/start.html');const den=DOMAINS[a.typ]&&a.typ!=='Allgemein'?null:denken(a);const bl=importTemplate(a,den);return{logo:a.logo,feats:a.feats.map(f=>f[0]),weak:a.featsWeak,typ:a.typ,v:verst(a),json:JSON.stringify(bl),types:bl.map(b=>b[0])}},alt);
ok('Logo-Ersatz: erstes Kopfbild vor dem Text: '+R.logo,/kopf\.gif$/.test(R.logo||''));
ok('Leistungs-Ersatz aus Tabellen/Listen: '+R.feats.join(','),R.feats.includes('Gleisvermessung')&&R.feats.includes('Tunnelbau begleiten'));
ok('keine erfundenen Platzhalter-Produkte/Preise im Import',!/Produkt A|9,90/.test(R.json));
ok('Selbstprüfung warnt bei geratenen Leistungen/unerkannter Branche: '+R.v.grund.join('; '),R.v.ok===false&&R.v.grund.some(g=>/Branche nicht erkannt|geraten/.test(g)));
// Bewertung 27 N6: Ortsname im Titel ist nicht der Firmenname; Kontaktdaten gehen nicht verloren
{const h='<html><head><title>Dachdeckerei Petersen – Flensburg</title></head><body><nav><a href="/">Start</a><a href="/l">Leistungen</a><a href="/k">Kontakt</a></nav><h1>Ihr Dachdecker in Flensburg</h1><p>Wir decken Dächer, reparieren Dachrinnen und bauen Gauben. Seit 1987 in Flensburg.</p><p>Telefon: 0461 123456, E-Mail: info@dach-petersen.de</p><p>Mo–Fr 7–16 Uhr</p><p>Hafenstraße 5, 24937 Flensburg</p></body></html>';
 const R=await p.evaluate(h=>{const a=analyze(h,'https://x.example/');const bl=importTemplate(a,null);return {name:a.name,json:JSON.stringify(bl)}},h);
 ok('N6: Firmenname „Dachdeckerei Petersen“ statt Ort ('+R.name+')',R.name==='Dachdeckerei Petersen');
 ok('N6: Telefon, E-Mail, Zeiten und Adresse übernommen',/0461 123456/.test(R.json)&&/info@dach-petersen\.de/.test(R.json)&&/Mo–Fr\|7–16 Uhr/.test(R.json)&&/Hafenstraße 5, 24937 Flensburg/.test(R.json))}
ok('keine JS-Fehler',errs.length===0);
console.log(r.join('\n'));await b.close();process.exit(r.some(x=>x.startsWith('FEHLER'))?1:0)})();
