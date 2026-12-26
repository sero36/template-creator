// Unbekannte Branchen im Wunsch-Assistenten: sinnvoller Seitenname, kein doppeltes Formular, keine JS-Fehler.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const cases=[['Ich bin Tätowierer und führe ein Tattoo-Studio in Hamburg.','Tätowierer'],['Wir sind eine Imkerei und verkaufen Honig.','Imkerei'],['Drohnenfotografie für Immobilien und Hochzeiten',null],['asdf','Asdf']];
for(const [c,name] of cases){await p.evaluate(()=>{TC.doc.blocks=[]});await p.click('#wBtn');await p.fill('#wTxt',c);await p.waitForTimeout(450);await p.click('#wGo');
const d=await p.evaluate(()=>({name:TC.doc.name,t:TC.doc.blocks.map(b=>b.type)}));
ok('Seite gebaut: '+c.slice(0,30),d.t.includes('nav')&&d.t.includes('footer'));
ok('Name kurz, kein ganzer Satz: '+d.name,d.name.length<=32&&(!name||d.name===name));
ok('höchstens ein Anfrageformular',d.t.filter(x=>x==='anfrage').length<=1)}
await p.evaluate(()=>{TC.doc.blocks=[]});await p.click('#wBtn');await p.fill('#wTxt','Friseursalon in Bonn');await p.waitForTimeout(400);await p.click('#wGo');
const n0=await p.evaluate(()=>TC.doc.blocks.length);await p.fill('#kiIn','xyz qwerty');await p.click('#kiGo');await p.waitForTimeout(150);
ok('Unverständlicher Befehl hängt keine Bausteine an',await p.evaluate(()=>TC.doc.blocks.length)===n0);
ok('...und sagt ehrlich, dass er ihn nicht verstanden hat',/nicht verstanden/.test(await p.textContent('#msg')));
await p.fill('#kiIn','ändere die Farbe zu rot');await p.click('#kiGo');await p.waitForTimeout(150);
ok('„ändere die Farbe zu rot“ setzt die Akzentfarbe',await p.evaluate(()=>JSON.stringify(TC.doc.akzent))===JSON.stringify(['#e5484d','#f2994a']));
await p.fill('#kiIn','füge FAQ hinzu');await p.click('#kiGo');await p.waitForTimeout(150);
const iF=async()=>p.evaluate(()=>TC.doc.blocks.map(b=>b.type).indexOf('faq'));const i0=await iF();
await p.fill('#kiIn','verschiebe die FAQ nach oben');await p.click('#kiGo');await p.waitForTimeout(150);const i1=await iF();
ok('FAQ nach oben verschoben (Position '+i0+' → '+i1+', direkt hinter dem Titelbereich)',i1<i0&&await p.evaluate(()=>TC.doc.blocks[TC.doc.blocks.findIndex(b=>b.type==='hero')+1].type)==='faq');
await p.fill('#kiIn','verschiebe die FAQ nach unten');await p.click('#kiGo');await p.waitForTimeout(150);
ok('FAQ nach unten verschoben (direkt vor der Fußzeile)',await p.evaluate(()=>{const t=TC.doc.blocks.map(b=>b.type);return t[t.length-2]==='faq'&&t[t.length-1]==='footer'&&t[0]==='nav'}));
const ic=await p.evaluate(()=>Object.fromEntries(['Bratreis','Zahnriemen wechseln','Käse und Aufschnitt','Steckdose und Schalter','Vanilleeis','Vollbart','Herrenschnitt','Zahnreinigung','Vinyasa Flow'].map(x=>[x,(PKW.find(([re])=>re.test(x))||[0,'-'])[1]])));
ok('Icon-Regeln: keine Fehltreffer, Verbundwörter erkannt '+JSON.stringify(ic),ic['Bratreis']==='-'&&ic['Zahnriemen wechseln']==='werk'&&ic['Käse und Aufschnitt']==='essen'&&ic['Steckdose und Schalter']==='-'&&ic['Vanilleeis']==='kuchen'&&ic['Vollbart']==='schere'&&ic['Herrenschnitt']==='schere'&&ic['Zahnreinigung']==='zahn'&&ic['Vinyasa Flow']==='lotus');
const fi=await p.evaluate(()=>Object.fromEntries(['Kleine Gruppen Maximal zwölf Personen','Für jedes Level Anfängerkurse','Hausgemacht Brühen und Saucen','Weiche Stoffe Baumwolle','Einfach zurück Rückgabe 30 Tage','Ruhige Atmosphäre','Frisch geröstet kleinen Rösterei','Für Privatpersonen','Beruhigung Behandlung','Schulstoff und Klausuren'].map(x=>[x,(FKW.find(([re])=>re.test(x))||[0,'-'])[1]])));
ok('Merkmal-Icons passend '+JSON.stringify(fi),fi['Kleine Gruppen Maximal zwölf Personen']==='gruppe'&&fi['Für jedes Level Anfängerkurse']==='stufen'&&fi['Hausgemacht Brühen und Saucen']==='topf'&&fi['Weiche Stoffe Baumwolle']==='stoff'&&fi['Einfach zurück Rückgabe 30 Tage']==='zurueck'&&fi['Ruhige Atmosphäre']==='mond'&&fi['Frisch geröstet kleinen Rösterei']!=='stoff'&&fi['Für Privatpersonen']==='-'&&fi['Beruhigung Behandlung']==='-'&&fi['Schulstoff und Klausuren']==='-');
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
