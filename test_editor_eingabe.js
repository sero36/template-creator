// Editor-Eingabe („Bauen“-Zeile): Telefon, Öffnungszeiten, Überschrift, Farbe
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='friseur'),'klassisch'))});
const say=async t=>p.evaluate(t=>wEdit(t),t);
let m=await say('Die Telefonnummer ist jetzt 0431 987654');const f=await p.evaluate(()=>TC.doc.blocks.find(x=>x.type==='footer').props.text);ok('Telefon ('+m.slice(0,40)+')',/Telefonnummer geändert/.test(m)&&/0431 987654/.test(f));
m=await say('Öffnungszeiten auf Mo–Fr 8–17 Uhr, Sa 9–12 Uhr');const z=await p.evaluate(()=>TC.doc.blocks.find(x=>x.type==='oeffnung').props.zeiten);ok('Öffnungszeiten ('+z+')',/Mo–Fr\|8–17 Uhr;Sa\|9–12 Uhr/.test(z));
m=await say('Ändere die Überschrift auf „Ihr Salon in Kiel“');const h=await p.evaluate(()=>TC.doc.blocks.find(x=>x.type==='hero').props.titel);ok('Überschrift ('+h+')',/Ihr Salon in Kiel/.test(h));
m=await say('Mach die Farbe grün');ok('Farbe ('+m+')',/Akzentfarbe/.test(m));
m=await say('Öffnungszeiten auf 9 bis 18');ok('Unlesbare Zeiten werden erklärt ('+String(m).slice(0,40)+')',/Tage und Uhrzeiten/.test(m));
const bk=await p.evaluate(async()=>{const a=await KI['0']('Baue eine Seite für eine Autowerkstatt in Kiel');const c=await KI['0']('Erstelle mir eine Seite für einen Reitstall in Kiel');return [a.name,a.blocks.find(x=>x[0]==='hero')[1].titel,c.blocks.find(x=>x[0]==='hero')[1].titel]});
ok('Bauen: „Autowerkstatt“ nimmt die fertige Vorlage ('+bk[0]+'), Satz wird nicht zur Überschrift ('+bk[1]+' / '+bk[2]+')',/Autowerkstatt/i.test(bk[0])&&!/^baue/i.test(bk[1])&&/^Reitstall/i.test(bk[2]));
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);console.log(r.join('\n'));await b.close()})();
