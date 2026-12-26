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
 ok(w+'px: Öffnungszeiten übernommen, KI fragt nach Ort',/Ort/.test(await last())&&(await p.evaluate(()=>JSON.stringify(doc.blocks.find(b=>b.type==='oeffnung').props))).includes('9–18'));
 await say('später');
 ok(w+'px: nach „später“ ist der Entwurf fertig und es geht um Änderungen',/Entwurf steht/.test(await last()));
 await say('Farbe grün');
 ok(w+'px: Änderungswunsch wird sofort umgesetzt',(await p.evaluate(()=>doc.akzent[0]))==='#1f9d63');
 await say('mach das Raumschiff blau');
 ok(w+'px: Unverständliches wird ehrlich gemeldet',/noch nicht verstanden/.test(await last()));
 const ov=await p.evaluate(()=>{const c=document.querySelector('#chat').getBoundingClientRect();return c.right<=innerWidth+1&&c.bottom<=innerHeight+1&&c.left>=-1});ok(w+'px: Gesprächsfenster passt in den Bildschirm',ov);
 await p.close()}
{const p=await b.newPage({viewport:{width:1200,height:850}});p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');await p.click('#cBtn');
 await p.fill('#cIn','Ich bin Kfz-Gutachter, meine Nummer ist 0151 2345678');await p.click('#cSend');await p.waitForTimeout(400);
 ok('Nummer in der ersten Nachricht wird sofort übernommen und nicht noch einmal erfragt',(await p.evaluate(()=>doc.blocks.find(b=>b.type==='footer').props.text)).includes('0151 2345678')&&!/Telefon- oder WhatsApp/.test(await p.evaluate(()=>[...document.querySelectorAll('#cLog .bot')].pop().textContent)));
 await p.close()}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
r.forEach(x=>console.log(x));console.log(r.some(x=>x.startsWith('FEHLER'))?'FEHLER gesamt':'GESAMT OK');await b.close()})();
