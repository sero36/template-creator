// Wunsch-Assistent erkennt die Branchen des eigenen Katalogs und versteht Verneinung
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));await p.evaluate(()=>localStorage.setItem('x','1'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const res=await p.evaluate(()=>{const miss=[];for(const k of TC_KAT){const w=wSuggest('Ich betreibe '+(/^[AEIOUÄÖÜ]/.test(k.name)?'einen ':'einen ')+k.name+' in Kiel und möchte neue Kunden gewinnen.');if(!/klingt nach/.test(w.why))miss.push(k.name)}return miss});
ok('Katalog-Branchen aus dem Namen erkannt, nicht erkannt: '+res.length+' '+res.slice(0,6).join(', '),res.length===0);
const r2=await p.evaluate(()=>{const a=wSuggest('Ich bin Friseur in Kiel, aber kein Shop und keine Kamera').ids;return [...a]});
ok('„kein Shop“ baut keinen Shop ein ('+r2.join(',')+')',!r2.includes('shop'));
const hl=await p.evaluate(()=>{wBuild('Ich gebe Reitunterricht für Kinder und Erwachsene.',new Set(['anfrage']),'hell');const h=TC.doc.blocks.find(x=>x.type==='hero');return h.props.titel});
ok('Heldentitel ist kein „Ich“-Satz ('+hl+')',!/^ich\b/i.test(hl));
const nm=await p.evaluate(()=>{wBuild('Wir sind ein Optiker in Hamburg',wSuggest('Wir sind ein Optiker in Hamburg').ids,'hell');return [TC.doc.name,TC.doc.blocks.filter(x=>['hero','termin','angebot'].includes(x.type)).map(x=>x.type).join(',')]});
ok('Optiker: fertige Vorlage mit Terminbuchung gebaut ('+nm.join(' / ')+')',/Optiker/i.test(nm[0])&&/termin/.test(nm[1]));
{const r=await p.evaluate(()=>{const tx='Ich bin neuer Kunde, ich habe ein Gutachten, ich will Template rot haben';const s=wSuggest(tx);wBuild(tx,s.ids,'modern');const a=JSON.stringify({n:doc.name,ak:doc.akzent,w:s.why.includes('Rot')});const tx2='Ich habe ein Café, die Seite soll dunkel und grün sein';const s2=wSuggest(tx2);wBuild(tx2,s2.ids,'hell');return a+'|'+doc.theme+'|'+doc.akzent[0]});
 ok('Wunsch „Gutachten, Template rot“: Gutachter-Vorlage in Rot, Café „dunkel und grün“ wird übernommen ('+r.slice(0,110)+')',/Gutachter/.test(r)&&/#e5484d/.test(r.split('|')[0])&&/modern\|#1f9d63/.test(r.split('|').slice(1).join('|')))}
{const r=await p.evaluate(()=>{const f=katDoc(TC_KAT.find(s=>s.id==='fitnessstudio'),'klassisch'),a=katDoc(TC_KAT.find(s=>s.id==='autowerkstatt'),'klassisch');return [f.blocks.find(x=>x.type==='kennzahlen').props.werte,a.blocks.find(x=>x.type==='hero').props.unter]});
 ok('Textwidersprüche behoben: Fitness „17 Stunden (Mo–Fr)“ passt zu 6–23 Uhr, Werkstatt ohne „feste Preise“ ('+r[0].slice(-40)+')',/17\|Stunden/.test(r[0])&&!/18\|Stunden/.test(r[0])&&!/feste Preise/.test(r[1]))}
{const r=await p.evaluate(()=>{const o=[];for(const tx of ['Ich habe ein Gutachten, ich will nicht rot, lieber blau','Ich habe ein Gutachten, aber bitte nicht rot','Ich habe ein Gutachten, ich will rot statt blau']){const s=wSuggest(tx);wBuild(tx,s.ids,'modern');o.push(doc.akzent[0])}return o});
 ok('Farbwunsch mit Verneinung: „nicht rot, lieber blau“ → blau, „nicht rot“ → Standard, „rot statt blau“ → rot ('+r.join(' ')+')',r[0]==='#2f6bff'&&r[1]!=='#e5484d'&&r[2]==='#e5484d')}
{const r=await p.evaluate(()=>{const o=[];for(const tx of ['Ich bin Friseur, bitte nicht hell','Ich bin Friseur, nicht dunkel bitte','Ich bin Friseur ohne Preise','Ich habe ein Café und will keinen Online-Shop']){const s=wSuggest(tx);wBuild(tx,new Set(s.ids),'warm');o.push(doc.theme+'|'+doc.blocks.map(b=>b.type).join(','))}return o});
 ok('N6 (29): Verneinung bei Design und Funktion ('+r.map(x=>x.split('|')[0]).join(',')+')',r[0].startsWith('modern')&&r[1].startsWith('hell')&&!/preise/.test(r[2])&&!/shop/.test(r[3].split('|')[1]))}
// Bewertung 32 N14: Kurzwörter und Wortformen führen zur passenden Vorlage
{const r=await p.evaluate(()=>[['Taxiunternehmen mit Vorbestellung','Taxi'],['Physio','Physio'],['Ich vermiete Wohnmobile','vermietung'],['Steuerberaterin','Steuerberat'],['Bäckerei mit Vorbestellung','Bäckerei']].map(([t,k])=>wSuggest(t).why.replace(/<[^>]+>/g,'').includes(k)?'ok':t+' → '+wSuggest(t).why.replace(/<[^>]+>/g,'').slice(0,50)));
 ok('N14 (32): Taxiunternehmen, Physio, Wohnmobile, Steuerberaterin, Bäckerei mit Vorbestellung werden richtig erkannt ('+r.filter(x=>x!=='ok').join(' ; ')+')',r.every(x=>x==='ok'))}
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);console.log(r.join('\n'));await b.close()})();
