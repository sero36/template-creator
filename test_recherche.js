const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const cases=[['Sonnenstern Zahnpflege','Zahnreinigung, Prophylaxe und Kontrolle','zahnarzt'],['Nord Fahrzeuge','Mietwagen und Transporter vermieten','mietwagen'],['Haarwerk','Haare schneiden, Farbe, Balayage','friseur'],['Brotzeit','Brot, Brötchen und Kuchen vom Bäcker','baeckerei'],['Klarblick','Dach reparieren, Dachdecker, Dachrinne','dachdecker']];
await p.click('#stuBtn');await p.click('[data-t=vorl]');
for(const [f,d,exp] of cases){await p.fill('#kfirma',f);await p.fill('#kdesc',d);await p.click('#kfind');const first=await p.locator('#kmatch [data-fu]').first().getAttribute('data-fu');ok(`„${d}“ → ${first.split('|')[0]} (erwartet ${exp})`,first.startsWith(exp+'|'))}
await p.fill('#kfirma','Meine Firma GmbH');await p.fill('#kdesc','zahnreinigung');await p.click('#kfind');await p.locator('#kmatch [data-fu$="|bold"]').first().click();
ok('Firmenname im Template',await p.evaluate(()=>TC.doc.blocks[0].props.marke==='Meine Firma GmbH'&&TC.doc.name==='Meine Firma GmbH'));
await p.click('#stuBtn');await p.click('[data-t=vorl]');await p.fill('#kfirma','');await p.fill('#kdesc','xyzqq');await p.click('#kfind');
ok('Unbekannte Tätigkeit: ehrliche Meldung',(await p.locator('#kmatch').innerText()).includes('sicher erkannt'));
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
