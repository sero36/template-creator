// Akquise-Reiter: Eintragen, Prüfung der Eingaben, WhatsApp/Mail nur per Klick, Kein-Interesse-Sperre, Webseiten-Prüfung
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
for(const w of [1300,390]){
 const p=await b.newPage({viewport:{width:w,height:850}});p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://web-tot.example/**',x=>x.abort());await p.route('http://alt.example/**',x=>x.fulfill({status:200,body:'x'}));await p.route('https://web-gut.example/**',x=>x.fulfill({status:200,contentType:'text/html',body:'ok',headers:{'access-control-allow-origin':'*'}}));
 await p.addInitScript(()=>{window.__open=[];window.open=(u)=>{window.__open.push(u);return null}});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.click('#stuBtn');await p.click('[data-t=akq]');
 ok(w+'px: Reiter Akquise öffnet mit Formular',await p.locator('#aAdd').isVisible());
 await p.fill('#aName','Gutachter Meier');await p.fill('#aTel','12');await p.click('#aAdd');
 ok(w+'px: zu kurze Telefonnummer wird abgelehnt',/zu kurz/.test(await p.textContent('#aMsg')));
 await p.fill('#aTel','0431 123456');await p.fill('#aMail','kaputt');await p.click('#aAdd');
 ok(w+'px: ungültige E-Mail wird abgelehnt',/E-Mail/.test(await p.textContent('#aMsg')));
 await p.fill('#aMail','meier@example.de');await p.fill('#aMaps','https://evil.example/x');await p.click('#aAdd');
 ok(w+'px: fremder Link als Maps-Link wird abgelehnt',/Google-Maps/.test(await p.textContent('#aMsg')));
 await p.fill('#aMaps','https://maps.app.goo.gl/abc123');await p.fill('#aOrt','Kiel');await p.fill('#aAbs','Sam Test, Webstudio');await p.click('#aAdd');
 ok(w+'px: Firma ohne Webseite steht mit Status „Neu“ in der Liste (nichts wird automatisch behauptet)',(await p.locator('#aList [data-i]').count())===1&&(await p.inputValue('#aList [data-k=status]'))==='Neu');
 await p.fill('#aName','Gutachter Meier');await p.fill('#aOrt','Kiel');await p.click('#aAdd');
 ok(w+'px: doppelte Firma wird abgelehnt',/schon in der Liste/.test(await p.textContent('#aMsg')));
 await p.fill('#aAbs','Sam Test, Webstudio');
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);ok(w+'px: kein seitliches Überlaufen',ov);
 p.on('dialog',d=>d.dismiss());await p.fill('#aAbs','');await p.click('[data-a=wa]');ok(w+'px: ohne Absender wird nichts vorbereitet',(await p.evaluate(()=>window.__open)).length===0);await p.fill('#aAbs','Sam Test, Webstudio');
 await p.click('[data-a=wa]');const o=await p.evaluate(()=>window.__open);
 ok(w+'px: WhatsApp öffnet nur per Klick mit Nummer 49… und Absender/Abmeldehinweis',o.length===1&&/^https:\/\/wa\.me\/494311234 56|^https:\/\/wa\.me\/49431123456\?text=/.test(o[0].replace(' ',''))&&/Sam%20Test/.test(o[0])&&/Nein/.test(decodeURIComponent(o[0])));
 ok(w+'px: Nachricht behauptet nichts Ungeprüftes ('+decodeURIComponent(o[0]).slice(40,160)+')',!/keine Webseite|angesehen|nicht öffnen/.test(decodeURIComponent(o[0]))&&/aufmerksam geworden/.test(decodeURIComponent(o[0])));
 ok(w+'px: Nummer „+49 (0)431 123456“ wird zu 49431123456',await p.evaluate(()=>TCAkq.akqNum('+49 (0)431 123456'))==='49431123456');
 ok(w+'px: Status danach „Kontaktiert“',(await p.inputValue('#aList [data-k=status]'))==='Kontaktiert');
 await p.selectOption('#aList [data-k=status]','Kein Interesse (nicht mehr kontaktieren)');
 ok(w+'px: bei „Kein Interesse“ gibt es keine Kontakt-Knöpfe mehr',(await p.locator('[data-a=wa]').count())===0&&(await p.locator('[data-a=mail]').count())===0);
 // Sperre ist nicht zu umgehen: andere Schreibweise, Rechtsform, nach Löschen, Standortsuche
 await p.fill('#aName','gutachter meier gmbh');await p.fill('#aTel','+49 431 123456');await p.fill('#aOrt','kiel');await p.click('#aAdd');
 ok(w+'px: gesperrte Firma lässt sich nicht erneut eintragen (Schreibweise/GmbH/Nummer)',/gesperrt/.test(await p.textContent('#aMsg')));
 await p.click('[data-a=del]');await p.fill('#aName','Gutachter Meier');await p.fill('#aTel','0431 123456');await p.click('#aAdd');
 ok(w+'px: auch nach „Löschen“ bleibt die Firma gesperrt',/gesperrt/.test(await p.textContent('#aMsg'))&&(await p.locator('#aList [data-i]').count())===0);
 // Bewertung 31 N7: weitere Umgehungsversuche
 {const sperr=async f=>{await p.fill('#aName',f.n||'');await p.fill('#aTel',f.t||'');await p.fill('#aMail',f.m||'');await p.fill('#aUrl',f.u||'');await p.fill('#aOrt','kiel');await p.click('#aAdd');return /gesperrt/.test(await p.textContent('#aMsg'))};
  await p.fill('#aName','Haus Sperr Test');await p.fill('#aTel','0431 998877');await p.fill('#aMail','info@sperrtest-firma.de');await p.fill('#aUrl','https://www.sperrtest-firma.de/');await p.fill('#aOrt','kiel');await p.click('#aAdd');
  await p.selectOption('#aList [data-i="0"] [data-k=status]','Kein Interesse (nicht mehr kontaktieren)');
  const res=[await sperr({n:'Ganz anders GmbH',u:'sperrtest-firma.de'}),await sperr({n:'Ganz anders',m:'kontakt@sperrtest-firma.de'}),await sperr({n:'Ganz anders',t:'431 998877'}),await sperr({n:'Haus Sperr Test Kiel Filiale'}),await sperr({n:'Ganz anders',m:'x@gmail.com'})];
  ok(w+'px: Sperre gilt auch für gleiche Webseite, gleiche Firmen-Mail-Domain, Nummer ohne 0 und Namenszusatz, aber nicht für fremde Gmail-Adressen ('+res.join(',')+')',res.slice(0,4).every(Boolean)&&!res[4]);
  await p.fill('#aName','');await p.fill('#aTel','');await p.fill('#aMail','');await p.fill('#aUrl','');
  await p.evaluate(()=>{const l=JSON.parse(localStorage.getItem('tc-akquise')||'[]');localStorage.setItem('tc-akquise',JSON.stringify(l.filter(x=>!/^(Ganz anders|Haus Sperr)/.test(x.name))))})}
 // Bewertung 32 N3: keine Fehlalarme, Sperre einsehbar und aufhebbar
 {const sp=async f=>{await p.fill('#aName',f.n||'');await p.fill('#aTel',f.t||'');await p.fill('#aMail',f.m||'');await p.fill('#aUrl',f.u||'');await p.fill('#aOrt',f.o||'');await p.click('#aAdd');return /gesperrt/.test(await p.textContent('#aMsg'))};
  await p.evaluate(()=>{localStorage.setItem('tc-akq-sperre',JSON.stringify([{n:'friseur',t:'',m:'',h:'',o:'kiel',nm:'Friseur'},{n:'cafblau',t:'',m:'',h:'',o:'kiel',nm:'Café Blau'}]));localStorage.removeItem('tc-akquise')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
  const fa=[await sp({n:'Friseur Lohmann',o:'Hamburg'}),await sp({n:'Friseur Lohmann',o:'Kiel'}),await sp({n:'Fa Eins',u:'https://facebook.com/fa-eins',o:'Kiel'})];
  ok(w+'px: keine Fehlalarme (kurzer Name in anderer Stadt, Namensteil, Facebook-Adresse) ('+fa.join(',')+')',!fa.some(Boolean));
  await p.evaluate(()=>{const l=JSON.parse(localStorage.getItem('tc-akq-sperre'));l.push({n:'facebookfirma',t:'',m:'',h:'',o:'kiel',nm:'x'});localStorage.setItem('tc-akq-sperre',JSON.stringify(l));localStorage.removeItem('tc-akquise')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
  const r1=await sp({n:'Café Blau',o:'Kiel'});ok(w+'px: gleicher Name am gleichen Ort bleibt gesperrt',r1);
  await p.click('#aSp summary');ok(w+'px: Sperrliste ist einsehbar ('+(await p.locator('[data-unb]').count())+' Einträge)',(await p.locator('[data-unb]').count())===3);
  await p.locator('[data-unb]').nth(1).click();ok(w+'px: Sperre lässt sich aufheben',(await p.locator('[data-unb]').count())===2&&!(await sp({n:'Café Blau',o:'Kiel'})));
  // Bewertung 34 N8: gleicher Name in anderer Stadt und ähnlich klingende Namen sind keine Fehlalarme
 {await p.evaluate(()=>{localStorage.setItem('tc-akq-sperre',JSON.stringify([{n:'baeckereischmidt',t:'',m:'',h:'',o:'hamburg',nm:'Bäckerei Schmidt'},{n:'autohausnord',t:'',m:'',h:'',o:'kiel',nm:'Autohaus Nord'},{n:'cafesonne',t:'',m:'',h:'',o:'berlin',nm:'Café Sonne'}]));localStorage.removeItem('tc-akquise')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
  const sp3=async f=>{await p.fill('#aName',f.n);await p.fill('#aTel','');await p.fill('#aMail','');await p.fill('#aUrl','');await p.fill('#aOrt',f.o);await p.click('#aAdd');return /gesperrt/.test(await p.textContent('#aMsg'))};
  const fa=[await sp3({n:'Bäckerei Schmidt',o:'Kiel'}),await sp3({n:'Autohaus Nordsee',o:'Kiel'}),await sp3({n:'Café Sonnenschein',o:'Berlin'})];
  const echt=[await sp3({n:'Bäckerei Schmidt',o:'Hamburg'}),await sp3({n:'Autohaus Nord GmbH',o:'Kiel'})];
  ok(w+'px: Fremde Firmen nicht gesperrt (anderer Ort, Namensähnlichkeit): '+fa.join(',')+'; echte Treffer bleiben gesperrt: '+echt.join(','),!fa.some(Boolean)&&echt.every(Boolean));
  await p.evaluate(()=>{localStorage.removeItem('tc-akquise');localStorage.removeItem('tc-akq-sperre')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]')}
 // Bewertung 33 N8: nach „Sperre aufheben“ darf „Löschen“ die Sperre nicht neu anlegen
 {await p.evaluate(()=>{localStorage.removeItem('tc-akq-sperre');localStorage.removeItem('tc-akquise')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
  await p.fill('#aName','Haus Wieder Test');await p.fill('#aOrt','Kiel');await p.fill('#aTel','0431 554433');await p.click('#aAdd');
  await p.selectOption('#aList [data-i="0"] [data-k=status]','Kein Interesse (nicht mehr kontaktieren)');
  await p.click('#aSp summary');await p.locator('[data-unb]').first().click();
  const st=await p.inputValue('#aList [data-i="0"] [data-k=status]');
  await p.locator('#aList [data-i="0"] [data-a=del]').click();await p.waitForTimeout(100);
  ok(w+'px: Sperre aufgehoben, Eintrag gelöscht -> keine neue Sperre ('+st+', '+(await p.evaluate(()=>localStorage.getItem('tc-akq-sperre')))+')',st==='Neu'&&(await p.evaluate(()=>JSON.parse(localStorage.getItem('tc-akq-sperre')||'[]').length))===0)}
 await p.evaluate(()=>{localStorage.removeItem('tc-akquise');localStorage.removeItem('tc-akq-sperre')});await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]')}
 await p.fill('#aName','');await p.fill('#aTel','');await p.fill('#aMail','');await p.fill('#aUrl','');await p.fill('#aOrt','')
 // (Sperrliste wurde oben geleert, weiter mit frischem Zustand)
 await p.fill('#aName','Andere Firma');await p.click('#aAdd');
 await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
 ok(w+'px: Liste bleibt nach Neuladen erhalten',(await p.locator('#aList [data-i]').count())===1);
 await p.evaluate(()=>localStorage.removeItem('tc-akquise'));await p.reload();await p.click('#stuBtn');await p.click('[data-t=akq]');
 for(const [u,erw] of [['https://web-gut.example/','Antwort erhalten'],['https://web-tot.example/','keine Antwort']]){
  await p.fill('#aName','Firma '+erw.slice(0,5));await p.fill('#aUrl',u);await p.click('#aAdd');await p.click('#aList [data-i="0"] [data-a=chk]');await p.waitForTimeout(600);
  const tx=await p.textContent('#aList [data-i="0"] .chk');ok(w+'px: Webseiten-Prüfung '+erw+' ('+tx.slice(0,60)+')',tx.startsWith('Verbindung: '+erw)&&/selbst öffnen/.test(tx));
  ok(w+'px: Prüfung ändert den Status nicht von allein ('+(await p.inputValue('#aList [data-i="0"] [data-k=status]'))+')',(await p.inputValue('#aList [data-i="0"] [data-k=status]'))==='Neu')}
 await p.selectOption('#aList [data-i="0"] [data-k=status]','Kein Interesse (nicht mehr kontaktieren)');await p.click('#aList [data-i="0"] [data-a=chk]');await p.waitForTimeout(500);
 ok(w+'px: „Webseite prüfen“ hebt „Kein Interesse“ nicht auf',(await p.inputValue('#aList [data-i="0"] [data-k=status]'))==='Kein Interesse (nicht mehr kontaktieren)');
 await p.close()}
{const p=await b.newPage({viewport:{width:390,height:850}});p.on('pageerror',e=>errs.push(e.message));
 let mode='ok';await p.route('https://nominatim.openstreetmap.org/**',x=>{if(mode==='fail')return x.abort();if(mode==='500')return x.fulfill({status:500,body:'x'});x.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([{name:'Salon Eins',extratags:{phone:'+49 431 111111',website:'salon-eins.de'}},{name:'Salon Zwei',extratags:{phone:'<script>',email:'x@y.de'}},{name:'Salon Eins',extratags:{}},{extratags:{}}])})});
 await p.goto('file://'+path.join(__dirname,'index.html'));await p.click('#stuBtn');await p.click('[data-t=akq]');
 await p.click('#sGo');ok('Suche ohne Eingabe: Hinweis',/Branche und Ort/.test(await p.textContent('#sOut')));
 await p.fill('#sBr','Friseur');await p.fill('#sOrt','Kiel');await p.click('#sGo');await p.waitForTimeout(400);
 ok('Standortsuche: 2 Treffer (Doppelte und Namenlose entfernt)',(await p.locator('#sOut [data-s]').count())===2);
 ok('Treffer zeigt Webseite im Eintrag bzw. keine',/Webseite im Eintrag/.test(await p.textContent('#sOut [data-s="0"]'))&&/keine Webseite im Eintrag/.test(await p.textContent('#sOut [data-s="1"]')));
 ok('ungültige Nummer aus den Kartendaten wird verworfen',!/script/.test(await p.textContent('#sOut')));
 await p.click('[data-sa="1"]');await p.waitForTimeout(200);
 ok('Eintragen: Firma steht mit Status „Neu“ in der Liste',(await p.locator('#aList [data-i]').count())===1&&(await p.inputValue('#aList [data-k=status]'))==='Neu');
 ok('Maps-Link ist ein Google-Maps-Suchlink',/google\.com\/maps\/search/.test(await p.getAttribute('#aList a[href*="google.com"]','href')));
 mode='500';await p.fill('#sBr','Bäcker');await p.fill('#sOrt','Kiel');await p.click('#sGo');await p.waitForTimeout(300);ok('Serverfehler wird ehrlich gemeldet',/Status 500/.test(await p.textContent('#sOut')));
 mode='fail';await p.click('#sGo');await p.waitForTimeout(300);ok('Netz gesperrt: ehrlicher Hinweis, Handeingabe bleibt möglich',/nicht erreichbar/.test(await p.textContent('#sOut'))&&await p.locator('#aAdd').isVisible());
 await p.close()}
// Bewertung 36 N3: Sperrliste mit Postleitzahl, Namenszusätzen und Filialen (Logik direkt aus index.html)
{const src=require('fs').readFileSync(__dirname+'/index.html','utf8').split('\n'),a=src.findIndex(l=>/^const akqOrtK=|^const akqKey=/.test(l)),z=src.findIndex(l=>/^const akqNum=/.test(l)),st={};
 const f=new Function('localStorage',src.slice(a,z).join('\n')+';return {akqGesperrt,akqSperreAdd}')({getItem:k=>st[k]||null,setItem:(k,v)=>st[k]=v});
 [['Bäckerei Brandt','Würzburg'],['Salon Anna','Berlin'],['Bäckerei Schmidt','Hamburg']].forEach(([n,o])=>f.akqSperreAdd({name:n,ort:o}));
 const T=[['Bäckerei Brandt.','97070 Würzburg',1],['Bäckerei Brandt und Sohn','Würzburg',1],['Bäckerei Brandt Filiale Zell','Würzburg',1],['Salon Anna Inh. A. Krug','Berlin',1],['Bäckerei Brandt','München',0],['Bäckerei Brandtner','Würzburg',0],['Bäckerei Schmidt','Köln',0],['Salon Annabell','Berlin',0],['Bäckerei Schmidt','20095 Hamburg',1]];
 const bad=T.filter(([n,o,e])=>!!f.akqGesperrt({name:n,ort:o})!==!!e).map(x=>x[0]+' ('+x[1]+')');ok('N3 (36): Sperrliste: PLZ, „und Sohn“, Filiale, Inhaber werden erkannt, andere Firmen/Orte nicht'+(bad.length?' | falsch: '+bad.join('; '):''),bad.length===0)}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);
r.forEach(x=>console.log(x));console.log(r.some(x=>x.startsWith('FEHLER'))?'FEHLER gesamt':'GESAMT OK');await b.close()})();
