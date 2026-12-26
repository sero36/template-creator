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
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);console.log(r.join('\n'));await b.close()})();
