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
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
