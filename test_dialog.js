const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
let bad=0;const ok=(n,c)=>{console.log((c?'OK     ':'FEHLER ')+n);if(!c)bad++};
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForTimeout(300);
await p.click('#wBig');
ok('Assistent fragt nach Firmenname, Logo und Homepage',await p.locator('#wAsk').isVisible()&&/Wie heißt dein Unternehmen/.test(await p.textContent('#wAsk'))&&/Hast du ein Logo/.test(await p.textContent('#wAsk'))&&/Homepage/.test(await p.textContent('#wAsk')));
await p.click('#wLogoMake');await p.waitForTimeout(100);
ok('Logo ohne Namen: Rückfrage statt Logo',(await p.locator('#wLogoPrev img').count())===0&&/wie dein Unternehmen heißt/.test(await p.textContent('#wVer')));
await p.fill('#wTxt','Ich bin Kfz-Gutachter in Köln, Kunden sollen mir Fotos vom Schaden schicken.');
await p.fill('#wName','Gutachterbüro Schmidt');await p.click('#wLogoMake');await p.waitForTimeout(100);
ok('Logo wird schnell erstellt (SVG-Vorschau)',(await p.locator('#wLogoPrev img').count())===1&&/^data:image\/svg\+xml;base64,/.test(await p.getAttribute('#wLogoPrev img','src')));
await p.click('#wGo');await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const n=doc.blocks.find(b=>b.type==='nav').props;const f=doc.blocks.find(b=>b.type==='footer').props.text;return {marke:n.marke,logo:/^data:image\/svg/.test(n.logo),name:doc.name,foot:f,type:doc.blocks.length}});
ok('Seite trägt Firmenname und Logo ('+JSON.stringify(r)+')',r.marke==='Gutachterbüro Schmidt'&&r.logo&&r.name==='Gutachterbüro Schmidt'&&/Gutachterbüro Schmidt/.test(r.foot)&&r.type>8);
const html=await p.evaluate(()=>TC.exportHtml());ok('Export enthält Logo-Bild',/<img class="logo" src="data:image\/svg\+xml/.test(html));
await p.click('#wBtn');await p.fill('#wTxt','Ich habe ein Café');await p.click('#wLogoNone');await p.click('#wGo');await p.waitForTimeout(400);
ok('ohne Name/Logo bleibt die Standardmarke ('+await p.evaluate(()=>doc.blocks.find(b=>b.type==='nav').props.marke)+')',await p.evaluate(()=>!doc.blocks.find(b=>b.type==='nav').props.logo));
// Enter im Textfeld und grüner Pfeil übernehmen Name und Logo genauso wie der untere Knopf; Logo-Schrift lesbar
for(const via of ['enter','pfeil']){await p.click('#wBtn');await p.fill('#wTxt','Ich bin Friseur in Kiel');await p.fill('#wName','Salon Haarlinie');await p.click('#wLogoMake');
 if(via==='enter')await p.press('#wTxt','Enter');else await p.click('#wSend');await p.waitForTimeout(400);
 const rr=await p.evaluate(()=>{const n=doc.blocks.find(b=>b.type==='nav').props;return {m:n.marke,l:/^data:image\/svg/.test(n.logo||''),svg:n.logo?atob(n.logo.split(',')[1]):''}});
 ok('Name und Logo über '+via+' übernommen ('+rr.m+')',rr.m==='Salon Haarlinie'&&rr.l);
 ok('Logo-Schrift ist auf dunkler Seite hell, nicht dunkel',/fill="#ffffff">Salon Haarlinie/.test(rr.svg))}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
console.log(bad?'FEHLER gesamt '+bad:'GESAMT OK');await b.close()})();
