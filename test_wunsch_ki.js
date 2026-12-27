// Wunsch-Assistent mit KI: liest Name/Branche/Funktionen/Farbe; bösartige oder ungültige KI-Antworten schaden nicht; ohne KI Rückfall auf Regeln
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const url='file://'+path.join(__dirname,'index.html');
async function run(ans,txt){const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(a=>{if(a!=='none')window.claude={use:async()=>({json:async pr=>{window.__pr=pr;if(a==='throw')throw new Error('x');return JSON.parse(a)}})}},ans);
 await p.goto(url);await p.waitForTimeout(300);await p.click('#wBig').catch(()=>{});await p.fill('#wTxt',txt);await p.click('#wSend');await p.waitForTimeout(900);
 const o=await p.evaluate(()=>({marke:(doc.blocks.find(b=>b.type==='nav')||{props:{}}).props.marke,t:doc.blocks.map(b=>b.type).join(','),th:doc.theme,ak:JSON.stringify(doc.akzent),html:document.getElementById('page').innerHTML,pr:window.__pr||''}));await p.close();return o}
const a=await run('{"firma":"Mietwagen Schwarz","branche":"mietwagen","funktionen":["miet"],"farbe":"schwarz","stil":"dunkel"}','Mietwagen Schwarz, wir vermieten Autos. Ich will alles schwarz');
ok('KI: Firmenname sauber ('+a.marke+')',a.marke==='Mietwagen Schwarz');ok('KI: Flotte und Buchung vorhanden',/flotte/.test(a.t)&&/buchung/.test(a.t));ok('KI: Farbe Schwarz übernommen und dunkles Design',/4a4f66/.test(a.ak)&&a.th==='modern');ok('KI-Auftrag enthält Branchenliste',/mietwagen=/.test(a.pr));
const e=await run('{"firma":"<img src=x onerror=alert(1)>Evil","branche":"gibtsnicht","funktionen":["../x","miet",5],"farbe":"lila; DROP","stil":"bunt"}','Autovermietung in Kiel');
ok('böse KI-Antwort: kein Skript im Seiten-HTML',!/<img src=x/.test(e.html));ok('böse KI-Antwort: Seite trotzdem gebaut ('+e.t.split(',').length+' Bausteine)',e.t.split(',').length>=4);
const f=await run('throw','Friseur Haarglanz in Kiel, Termine online');ok('KI-Fehler: Rückfall auf Regeln, Seite gebaut ('+f.marke+')',f.t.split(',').length>=4&&/termin|anfrage/.test(f.t));
const g=await run('none','Friseur Haarglanz in Kiel, Termine online');ok('ohne KI: Seite gebaut',g.t.split(',').length>=4);
ok('keine JS-Fehler ('+errs.join('|')+')',errs.length===0);console.log(r.join('\n'));await b.close()})();
