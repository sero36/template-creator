const {chromium}=require('playwright');const path=require('path');
const url='file://'+path.join(__dirname,'index.html');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
async function page(init){const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));if(init)await p.addInitScript(init);await p.goto(url);p.errs=errs;return p}
// 1) Browser-Spracherkennung (Mock)
let p=await page(()=>{delete window.SpeechRecognition;window.webkitSpeechRecognition=class{constructor(){window.__rec=this}start(){this.on=1}stop(){this.on=0;this.onend&&this.onend()}};});
await p.click('#wBtn');ok('Mikrofon sichtbar (Browser-Spracherkennung)',await p.locator('#wMic:visible').count()===1);
await p.click('#wMic');ok('Aufnahme läuft, Knopf pulsiert',await p.evaluate(()=>window.__rec.on===1)&&await p.locator('#wMic.rec').count()===1);
ok('Sprache Deutsch',await p.evaluate(()=>window.__rec.lang)==='de-DE');
await p.evaluate(()=>{const mk=(t,f)=>Object.assign([{transcript:t}],{isFinal:f});window.__rec.onresult({resultIndex:0,results:[mk('Ich bin Kfz-Gutachter in Köln',true),mk(' und will Instagram',false)]})});
await p.waitForTimeout(400);
ok('gesprochener Text steht im Feld',/Kfz-Gutachter in Köln und will Instagram/.test(await p.inputValue('#wTxt')));
ok('KI reagiert auf das Gesprochene',/Gutachter/.test(await p.textContent('#wVer')));
await p.click('#wMic');ok('zweiter Tipp beendet die Aufnahme',await p.locator('#wMic.rec').count()===0);
await p.evaluate(()=>{window.__rec.onerror({error:'not-allowed'})});ok('Fehlermeldung bei verweigertem Mikrofon',/nicht erlaubt/.test(await p.textContent('#wMicMsg')));
// 2) Optionale Bausteine nach dem Bauen
await p.click('#wGo');ok('Leiste „Optional dazu?“ erscheint nach dem Bauen',await p.locator('#tray.on [data-add]').count()>=2);
const first=await p.locator('#tray [data-add]').first().getAttribute('data-add');const n0=await p.locator('.blk').count();
await p.locator('#tray [data-add]').first().click();ok('Ein Tipp fügt den Baustein hinzu ('+first+')',await p.locator('.blk').count()>n0);
ok('hinzugefügter Vorschlag verschwindet aus der Leiste',await p.locator(`#tray [data-add=${first}]`).count()===0);
await p.click('#trayX');ok('Leiste lässt sich schließen',await p.locator('#tray.on').count()===0);
ok('keine JS-Fehler '+p.errs.join('|'),!p.errs.length);await p.close();
// 3) Artefakt-Capability „dictation“ (Mock)
p=await page(()=>{delete window.webkitSpeechRecognition;delete window.SpeechRecognition;const h={};window.__d={start:async()=>{window.__started=1},stop:async()=>{},onPartial:f=>h.p=f,onFinal:f=>h.f=f,onState:f=>h.s=f,h};window.claude={use:async n=>n==='dictation'?window.__d:null}});
await p.click('#wBtn');await p.waitForTimeout(200);ok('Mikrofon sichtbar (Artefakt-Diktat)',await p.locator('#wMic:visible').count()===1);
await p.click('#wMic');ok('Diktat gestartet',await p.evaluate(()=>window.__started===1));
await p.evaluate(()=>{__d.h.p({text:'Ich verkaufe Torten'})});await p.waitForTimeout(350);ok('Zwischentext erscheint',/Torten/.test(await p.inputValue('#wTxt')));
await p.evaluate(()=>{__d.h.f({text:'Ich verkaufe Torten und Brot.'});__d.h.s({state:'idle',reason:'stopped'})});await p.waitForTimeout(350);
ok('Endtext bleibt, Aufnahme beendet',/Torten und Brot/.test(await p.inputValue('#wTxt'))&&await p.locator('#wMic.rec').count()===0);
ok('keine JS-Fehler '+p.errs.join('|'),!p.errs.length);await p.close();
// 4) Ohne Sprachfunktion: Mikrofon unsichtbar; Artefakt ohne Capability: unsichtbar
p=await page(()=>{delete window.webkitSpeechRecognition;delete window.SpeechRecognition});await p.click('#wBtn');ok('ohne Unterstützung: Mikrofon sichtbar, erklärt die Tastatur-Spracheingabe',await p.locator('#wMic:visible').count()===1&&(await p.click('#wMic'),/Tastatur/.test(await p.textContent('#wMicMsg'))));await p.close();
p=await page(()=>{window.claude={use:async()=>null};window.webkitSpeechRecognition=class{}});await p.click('#wBtn');await p.waitForTimeout(200);ok('Artefakt ohne Diktat: Mikrofon sichtbar, erklärt die Tastatur (kein Browser-Ersatzweg)',await p.locator('#wMic:visible').count()===1&&(await p.click('#wMic'),/Tastatur/.test(await p.textContent('#wMicMsg')))&&await p.evaluate(()=>document.activeElement.id)==='wTxt');await p.close();
console.log(r.join('\n'));await b.close()})();
