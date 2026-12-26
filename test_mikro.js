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
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);
console.log(r.join('\n'));await b.close()})();
