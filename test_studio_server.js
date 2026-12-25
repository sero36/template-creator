// Ende-zu-Ende: Server startet, Editor unter /studio, URL eingeben → Server holt die Seite → Analyse. Ziel-Seite läuft lokal (ALLOW_PRIVATE_FETCH nur im Test).
const {chromium}=require('playwright');const {spawn}=require('child_process');const http=require('http');const path=require('path');
const SAMPLE='<html><head><title>Kfz-Gutachter | Gutachterbüro Weber</title><meta name="description" content="Unabhängige Kfz-Gutachten bei Unfallschaden, Wertermittlung und Oldtimern."></head><body><nav><a>Start</a><a>Leistungen</a></nav><h1>Kfz-Gutachter Weber – unabhängig und schnell</h1><p>Nach einem Unfall zählt Zeit: Wir erstellen Ihr Schadensgutachten meist innerhalb von 24 Stunden und beraten Sie neutral zu Reparatur und Wertminderung.</p><p>Folgen Sie uns auf Instagram. Unterlagen und Gutachten laden Sie sicher hoch.</p></body></html>';
(async()=>{
 const tgt=http.createServer((q,s)=>{s.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});s.end(SAMPLE)});await new Promise(r=>tgt.listen(0,'127.0.0.1',r));const turl='http://127.0.0.1:'+tgt.address().port+'/';
 const KEY='testschluessel-'+'x'.repeat(20),PORT=18000+Math.floor(Math.random()*1000);
 const srv=spawn(process.execPath,['--disable-warning=ExperimentalWarning',path.join(__dirname,'backend/server.mjs')],{env:{...process.env,PORT,DB_PATH:':memory:',STUDIO_KEY:KEY,SERVER_SECRET:'s'.repeat(40),ALLOW_PRIVATE_FETCH:'1'},stdio:'inherit'});
 const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);let b;
 try{
  for(let i=0;i<50;i++){try{if((await fetch(`http://127.0.0.1:${PORT}/healthz`)).ok)break}catch{}await new Promise(x=>setTimeout(x,100))}
  b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&errs.push(m.text()));
  await p.goto(`http://127.0.0.1:${PORT}/studio`);await p.click('#stuBtn');
  await p.waitForSelector('#sKey:visible');ok('Server erkannt, Schlüsselfeld sichtbar',/Server verbunden/.test(await p.textContent('#sHint')));
  await p.fill('#sUrl',turl);await p.fill('#sKey','falsch');await p.click('#sFetch');await p.waitForFunction(()=>/Schlüssel/.test(document.querySelector('#sHint').textContent));ok('falscher Schlüssel wird gemeldet',true);
  await p.fill('#sKey',KEY);await p.click('#sFetch');await p.waitForFunction(()=>/Geladen/.test(document.querySelector('#sHint').textContent));
  ok('Seite kam vom Server ins Textfeld',/Gutachter Weber/.test(await p.inputValue('#sHtml')));
  await p.check('#sOk');await p.click('#sGo');await p.waitForSelector('#sCust',{timeout:8000});
  ok('Analyse: Branche Gutachter erkannt',/Gutachter/.test(await p.textContent('#sOut')));
  await p.fill('#sUrl','http://169.254.169.254/');await p.fill('#sKey',KEY);
  await p.screenshot({path:'screenshot_studio_server.png'});
  await p.click('#sEd');ok('Im Editor geöffnet (Seite aus Server-Abruf)',await p.locator('.blk').count()>=3);
  ok('keine JS-Fehler '+errs.join('|'),!errs.length);
 }catch(e){ok('Ausnahme: '+e.message.split('\n')[0],false)}
 finally{console.log(r.join('\n'));if(b)await b.close();srv.kill();tgt.close()}
})();
