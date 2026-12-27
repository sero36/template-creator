// Baustein entfernen räumt nur das Passende auf: „Entferne die FAQ“ lässt „Anfrage“ in Menü und Knöpfen stehen (alle 50 Branchen)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));await p.waitForTimeout(300);
const res=await p.evaluate(()=>{const bad=[];let n=0;const cnt=d=>{let c=0;d.blocks.forEach(b=>{Object.values(b.props||{}).forEach(v=>{if(typeof v==='string'&&/anfrage/i.test(v)&&['nav','hero','cta','anfrage','footer'].includes(b.type))c++})});return c};
 for(const k of TC_KAT){const d=katDoc(k,'klassisch');TC.load(d);if(!doc.blocks.some(x=>x.type==='faq'))continue;n++;const a=cnt(doc);wEdit('Entferne die FAQ');const z=cnt(doc);if(doc.blocks.some(x=>x.type==='faq')||z<a)bad.push(k.id+' '+a+'→'+z)}return{n,bad}});
const r=[];r.push((res.bad.length===0?'OK     ':'FEHLER ')+'FAQ entfernen lässt „Anfrage“ stehen ('+res.n+' Branchen; Abweichungen: '+res.bad.join(', ')+')');
const nm=await p.evaluate(()=>{const o={};for(const t of ['Firma heißt jetzt Schraubwerk Möller GmbH','Firma heißt jetzt Müller und Sohn','Unternehmen heißt Dr. Weber','Firmenname: Ludwig Meier e.K.']){TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'));C.name='';C.built=true;cFacts(t);o[t]=doc.blocks.find(x=>x.type==='nav').props.marke+'|'+doc.blocks.find(x=>x.type==='footer').props.text.slice(0,40)}return o});
const exp={'Firma heißt jetzt Schraubwerk Möller GmbH':'Schraubwerk Möller GmbH','Firma heißt jetzt Müller und Sohn':'Müller und Sohn','Unternehmen heißt Dr. Weber':'Dr. Weber','Firmenname: Ludwig Meier e.K.':'Ludwig Meier e.K.'};
for(const k in exp)r.push((nm[k].split('|')[0]===exp[k]&&!/(\b\w+\b) \1\b/.test(nm[k])?'OK     ':'FEHLER ')+'Firmenname „'+exp[k]+'“ vollständig und ohne Doppelung ('+nm[k]+')');
const po=await p.evaluate(()=>['Überschrift: Was wir besser machen','Hunger?','Kannst du bitte Farbe grün machen?'].map(polite));
r.push((po[0]==='Überschrift: Was wir besser machen'&&po[1]==='Hunger?'&&po[2]==='Farbe grün'?'OK     ':'FEHLER ')+'Höflichkeitserkennung kürzt nur echte Bitten ('+po.join(' | ')+')');
r.push((errs.length===0?'OK     ':'FEHLER ')+'keine JS-Fehler');console.log(r.join('\n'));await b.close()})();
