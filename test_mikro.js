// Mikrofon im Erstellen-Fenster: Diktat-Capability (simuliert), Browser-Spracherkennung, ohne beides.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const url='file://'+path.join(__dirname,'index.html');
// 1) Diktat-Capability simuliert
{const p=await b.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{let ps=[],fs=[],st=[],act=false;const emit=(a,x)=>a.forEach(f=>f(x));window.__d={starts:0};
  const d={start(){window.__d.starts++;emit(st,{state:'starting'});return new Promise(res=>setTimeout(()=>{act=true;emit(st,{state:'listening'});res();setTimeout(()=>emit(ps,{text:'Ich bin Friseur'}),50);setTimeout(()=>{emit(ps,{text:''});emit(fs,{text:' Ich bin Friseur in Kiel'})},120)},30))},async stop(){act=false;emit(st,{state:'idle',reason:'stopped'})},active:()=>act,onPartial:f=>(ps.push(f),()=>{}),onFinal:f=>(fs.push(f),()=>{}),onState:f=>(st.push(f),()=>{})};
  window.claude={use:async n=>n==='dictation'?d:null}});
 await p.goto(url);await p.waitForTimeout(400);
 await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(80);const rec=await p.evaluate(()=>document.querySelector('#wMic').classList.contains('rec'));await p.waitForTimeout(300);
 const v=await p.inputValue('#wTxt');ok('Diktat: Start, Aufnahme-Anzeige ('+rec+') und Text im Feld ('+v+')',rec&&/Ich bin Friseur in Kiel/.test(v)&&(await p.evaluate(()=>window.__d.starts))===1);
 await p.click('#wMic');await p.waitForTimeout(150);ok('Diktat: zweiter Tipp beendet die Aufnahme',!(await p.evaluate(()=>document.querySelector('#wMic').classList.contains('rec'))));await p.close()}
// 2) Capability da, aber null (Handy-App), keine Browser-Spracherkennung: klare Meldung
{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>null};delete window.SpeechRecognition;delete window.webkitSpeechRecognition;Object.defineProperty(window,'webkitSpeechRecognition',{value:undefined,configurable:true});Object.defineProperty(window,'SpeechRecognition',{value:undefined,configurable:true})});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(150);const m=await p.locator('#wMicMsg').innerText();const foc=await p.evaluate(()=>document.activeElement&&document.activeElement.id);
 ok('Ohne Spracherkennung: Meldung nennt Tastatur-Mikrofon ('+m.slice(0,60)+'), Textfeld fokussiert ('+foc+')',/Tastatur/.test(m)&&foc==='wTxt');await p.close()}
// 3) Capability null, Browser hat SpeechRecognition (Chrome-Tab): Browser-Erkennung wird genutzt
{const p=await b.newPage({viewport:{width:1300,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>null};window.__sr=0;window.SpeechRecognition=function(){this.start=()=>{window.__sr++;setTimeout(()=>this.onresult&&this.onresult({resultIndex:0,results:[Object.assign([{transcript:'Ich bin Bäcker'}],{isFinal:true})]}),60)};this.stop=()=>this.onend&&this.onend()}});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(300);const v=await p.inputValue('#wTxt');
 ok('Capability fehlt, Browser-Erkennung greift ('+v+')',/Ich bin Bäcker/.test(v)&&(await p.evaluate(()=>window.__sr))===1);await p.close()}
// 4) Handy-App: Browser-Erkennung vorhanden, aber „not-allowed“ -> sichtbare Hilfe mit Tastatur-Hinweis und Browser-Link
{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>null};window.SpeechRecognition=function(){this.start=()=>setTimeout(()=>this.onerror&&this.onerror({error:'not-allowed'}),40);this.stop=()=>{};this.abort=()=>{}}});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(300);
 const h=await p.locator('#wMicHelp').innerText().catch(()=>'');const foc=await p.evaluate(()=>document.activeElement&&document.activeElement.id);const w=await p.evaluate(()=>{const e=document.querySelector('#wMicHelp');const r=e.getBoundingClientRect();return [r.left>=0,r.right<=innerWidth]});
 ok('Handy-App (not-allowed): Hilfe nennt Tastatur-Mikrofon und Browser, Link vorhanden, passt in 390 px, Textfeld fokussiert ('+h.slice(0,50)+')',/Mikrofon-Symbol/.test(h)&&/Chrome/.test(h)&&(await p.locator('#wMicHelp a[href^="https://claude.ai/artifact/"]').count())===1&&w[0]&&w[1]&&foc==='wTxt');
 await p.close()}
// 5) Erkennung startet nie (keine Rückmeldung): nach wenigen Sekunden Hilfe statt stiller Funkstille
{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>null};window.SpeechRecognition=function(){this.start=()=>{};this.stop=()=>{};this.abort=()=>{}}});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(5200);
 const rec=await p.evaluate(()=>document.querySelector('#wMic').classList.contains('rec'));
 ok('Mikrofon startet nie: nach 5 s Hilfe sichtbar, Aufnahme-Anzeige aus',!rec&&(await p.locator('#wMicHelp').isVisible()));await p.close()}
// 6) Android-Chrome liefert alle Ergebnisse bei jedem Event erneut: kein doppelter Text
{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.claude={use:async()=>null};window.SpeechRecognition=function(){this.start=()=>{setTimeout(()=>this.onstart&&this.onstart(),10);const R=(t,f)=>Object.assign([{transcript:t}],{isFinal:f});setTimeout(()=>this.onresult({resultIndex:0,results:[R('Ich bin',false)]}),30);setTimeout(()=>this.onresult({resultIndex:0,results:[R('Ich bin Friseur',true)]}),60);setTimeout(()=>this.onresult({resultIndex:0,results:[R('Ich bin Friseur',true)]}),90)};this.stop=()=>{};this.abort=()=>{}}});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(300);const v=await p.inputValue('#wTxt');
 ok('Android-Wiederholungen: Text nicht doppelt ('+v+')',v==='Ich bin Friseur');await p.close()}
// 7) Diktat-Capability da, aber start() wird abgelehnt: Hilfe statt Funkstille
{const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{const d={start:()=>Promise.reject(new Error('not_granted')),stop:async()=>{},onPartial:()=>{},onFinal:()=>{},onState:()=>{}};window.claude={use:async n=>n==='dictation'?d:null}});
 await p.goto(url);await p.waitForTimeout(400);await p.click('#wBig');await p.click('#wMic');await p.waitForTimeout(300);
 ok('Diktat abgelehnt: Meldung und Hilfe sichtbar',/nicht erlaubt/.test(await p.locator('#wMicMsg').innerText())&&(await p.locator('#wMicHelp').isVisible()));await p.close()}
// 8) Kunden-Admin-Mikrofon: Erfolg, nicht freigegeben, startet nie
for(const mode of ['ok','denied','never']){const html=await (async()=>{const p0=await b.newPage();await p0.goto(url);const h=await p0.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));return TC.exportHtml()});await p0.close();return h})();
 const cx=await b.newContext({viewport:{width:390,height:844}});await cx.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));const q=await cx.newPage();q.on('pageerror',e=>errs.push(e.message));
 await q.addInitScript(m=>{window.SpeechRecognition=window.webkitSpeechRecognition=function(){this.start=()=>{if(m==='ok')setTimeout(()=>{this.onstart&&this.onstart();setTimeout(()=>{this.onresult({results:[Object.assign([{transcript:'Farbe grün'}],{isFinal:true}),Object.assign([{transcript:'Farbe grün'}],{isFinal:true})]});this.onend&&this.onend()},50)},30);else if(m==='denied')setTimeout(()=>{this.onerror&&this.onerror({error:'not-allowed'});this.onend&&this.onend()},30)};this.stop=()=>{};this.abort=()=>{}}},mode);
 await q.goto('http://tc.test/#admin');await q.fill('#pin','1234');await q.click('#pinGo');await q.click('[data-tab=prompt]');await q.click('#prMic');await q.waitForTimeout(mode==='never'?5200:400);
 const v=await q.inputValue('#prT'),o=(await q.locator('#prOut').innerText()).replace(/\s+/g,' ');
 if(mode==='ok')ok('Admin-Mikrofon: Text wird übernommen, Android-Doppelung entfernt ('+v+')',v==='Farbe grün');
 if(mode==='denied')ok('Admin-Mikrofon: „nicht freigegeben“ zeigt Hilfe mit Tastatur-Mikrofon ('+o.slice(0,60)+')',/nicht freigegeben/.test(o)&&/Tastatur/.test(o));
 if(mode==='never')ok('Admin-Mikrofon: startet nie → Hilfe nach wenigen Sekunden ('+o.slice(0,60)+')',/startet nicht/.test(o));await cx.close()}
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);
console.log(r.join('\n'));await b.close()})();
