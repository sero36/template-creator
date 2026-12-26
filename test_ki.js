// Testet die KI-Recherche mit einem Stub für claude.use("sample") (keine echte KI im Test)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
await p.addInitScript(()=>{window.__calls=[];const f=async()=>({text:''});f.json=async(pr,o)=>{window.__calls.push({pr,o});return {branche:'zahnarzt',sicher:true,titel:'Zahnarztpraxis Lindenhof',unter:'Sanfte Zahnmedizin in Freiburg.',adresse:'Lindenstraße 5, 79098 Freiburg',telefon:'0761 123456',fakten:['Seit 2008 in Freiburg'],quellen:['https://beispiel.de/praxis']}};window.claude={use:async n=>n==='sample'?f:null}});
await p.goto('file://'+__dirname+'/index.html');
await p.click('#stuBtn');await p.click('[data-t=vorl]');
await p.fill('#kfirma','Praxis Lindenhof');await p.fill('#kdesc','Zahnarzt');await p.click('#kai');
await p.waitForSelector('#kmatch [data-ai]',{timeout:5000});
ok('Ergebnis mit Branche, Fakten und Quelle angezeigt',/Zahnarzt/.test(await p.locator('#kmatch').innerText())&&/Seit 2008/.test(await p.locator('#kmatch').innerText())&&await p.locator('#kmatch a[href^="https://"]').count()===1);
ok('Websuche wurde angefordert',await p.evaluate(()=>window.__calls[0].o.webSearch===true));
await p.locator('#kmatch [data-ai]').first().click();
const d=await p.evaluate(()=>TC.doc);
ok('Seite übernimmt KI-Titel, Unterzeile, Adresse, Telefon',d.blocks.find(x=>x.type==='hero').props.titel==='Zahnarztpraxis Lindenhof'&&/Freiburg/.test(d.blocks.find(x=>x.type==='hero').props.unter)&&d.blocks.find(x=>x.type==='oeffnung').props.adresse.startsWith('Lindenstraße 5')&&/0761 123456/.test(d.blocks.find(x=>x.type==='footer').props.text));
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
// ohne KI: ehrliche Meldung
const q=await b.newPage();await q.goto('file://'+__dirname+'/index.html');await q.click('#stuBtn');await q.click('[data-t=vorl]');await q.fill('#kfirma','X');await q.click('#kai');
ok('ohne KI: ehrliche Meldung',/nicht verfügbar/.test(await q.locator('#kmatch').innerText()));
console.log(r.join('\n'));await b.close()})();
