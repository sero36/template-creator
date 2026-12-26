// Prüft Branchen-Spezifikationen (Schema v1, katalog/SCHEMA.md). Aufruf: node tools/pruefe_branche.mjs datei.json [...]
import fs from 'node:fs';import path from 'node:path';
const GRUPPEN=['Handwerk','Gesundheit','Beauty','Gastronomie','Handel','Mobilität','Dienstleistung','Bildung & Sport','Technik','Freizeit & Reisen'];
const KERN=new Set(['anfrage','termin','katalog','flotte','buchung']);
const ZUS=new Set(['ablauf','team','kennzahlen','preise','faq','zitat','oeffnung','text']);
const FT=new Set(['text','email','tel','date','time','number','area','datei']);
const BLOCK_WORDS=/\b(nike|adidas|puma|ikea|amazon|google|apple|tesla|bmw|audi|mercedes|volkswagen|vw|porsche|starbucks|mcdonald|lidl|aldi|rewe|edeka|dm\b|rossmann|zalando|ebay|paypal|facebook|instagram|tiktok|sparkasse|allianz|dekra|t[üu]v|adac)\b/i;
const BAD=/lorem|ipsum|platzhalter|produkt [abc]\b|musterstra[sß]e|musterstadt|xxx|todo/i;
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const rows=(s,n)=>String(s).split(';').map(x=>x.trim()).filter(Boolean).map(r=>r.split('|').map(x=>x.trim()));
export function pruefe(j,file=''){
  const e=[],w=[];const bad=(m)=>e.push(m);
  const str=(k,max=200,min=1)=>{const v=j[k];if(typeof v!=='string'||v.trim().length<min)bad(`${k}: Text fehlt`);else if(v.length>max)bad(`${k}: zu lang (${v.length}>${max})`);return v};
  if(!/^[a-z0-9-]{3,40}$/.test(j.id||''))bad('id: nur a-z, 0-9, - (3–40 Zeichen)');
  if(file&&path.basename(file,'.json')!==j.id)bad('id muss dem Dateinamen entsprechen');
  str('name',60);if(!GRUPPEN.includes(j.gruppe))bad('gruppe: eine von '+GRUPPEN.join(', '));
  const er=String(j.erkennung||'').split('|').map(x=>x.trim());
  if(er.length<6||er.some(x=>x.length<4||x!==x.toLowerCase()))bad('erkennung: ≥ 6 Stichwörter, je ≥ 4 Zeichen, klein geschrieben, mit | getrennt');
  else try{new RegExp(er.join('|'))}catch{bad('erkennung: ungültiger Ausdruck')}
  str('marke',40);str('titel',70);str('unter',150);str('navButton',22);
  const lk=String(j.links||'').split(';').map(x=>x.trim()).filter(Boolean);if(lk.length<3||lk.length>5||lk.some(x=>x.length>18))bad('links: 3–5 Punkte, je ≤ 18 Zeichen');
  if(!Array.isArray(j.heroButtons)||j.heroButtons.length!==2||j.heroButtons.some(x=>typeof x!=='string'||!x||x.length>26))bad('heroButtons: genau 2 Texte ≤ 26 Zeichen');
  if(!Array.isArray(j.akzent)||j.akzent.length!==2||j.akzent.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))bad('akzent: 2 Farben #rrggbb');
  else j.akzent.forEach(c=>{const a=cr('#ffffff',c),b=cr('#0e1117',c);if(a<4.5)bad(`akzent ${c}: Weiß darauf nur ${a.toFixed(2)}:1 (min. 4,5)`);if(b<3)bad(`akzent ${c}: auf dunklem Grund nur ${b.toFixed(2)}:1 (min. 3)`)});
  const f=j.features;if(!f||typeof f.titel!=='string'||!f.titel)bad('features.titel fehlt');else{const r=rows(f.items);if(![3,6].includes(r.length)||r.some(x=>x.length!==2||!x[0]||!x[1]||x[1].length>110))bad('features.items: 3 oder 6 Einträge „Titel|Text“, Text ≤ 110')}
  if(!Array.isArray(j.kern)||j.kern.length<1||j.kern.length>3)bad('kern: 1–3 Bausteine');else{
    const t=j.kern.map(x=>x[0]);if(t.includes('buchung')&&!t.includes('flotte'))bad('kern: buchung braucht flotte');
    j.kern.forEach(([typ,p],i)=>{const k=`kern[${i}] ${typ}`;if(!KERN.has(typ))return bad(k+': unbekannter Typ');p=p||{};
      if(typ==='anfrage'){for(const x of ['titel','typ','felder','button'])if(!p[x])bad(`${k}: ${x} fehlt`);const r=rows(p.felder);if(r.length<3||r.length>9)bad(k+': 3–9 Felder');let kontakt=false,name=false;r.forEach(([l,ty])=>{if(!FT.has(ty)&&!/^number:\d+-\d+$/.test(ty)&&!/^wahl:[^;|]+,[^;|]+/.test(ty))bad(`${k}: Feldtyp „${ty}“ unbekannt`);if(/e-?mail|telefon|handy/i.test(l))kontakt=true;if(/name/i.test(l))name=true});if(!kontakt||!name)bad(k+': Name und E-Mail/Telefon nötig');if(!r.some(([l])=>l.endsWith('*')))bad(k+': mindestens ein Pflichtfeld (*)')}
      if(typ==='termin'){for(const x of ['titel','button','hinweis','leistungen','tage','zeiten'])if(!p[x])bad(`${k}: ${x} fehlt`);const r=rows(p.leistungen);if(r.length<2||r.length>8||r.some(x=>(x.length<3||x.length>5)||(x.length===5&&!(+x[4]>=1))||!(+x[1]>=5)||isNaN(+String(x[2]).replace(',','.'))))bad(k+': leistungen = 2–8 × „Name|Minuten|Preis“');const tg=String(p.tage||'').split(',').map(x=>x.trim());if(!tg.length||tg.some(x=>!['Mo','Di','Mi','Do','Fr','Sa','So'].includes(x)))bad(k+': tage = Mo,Di,…');const zs=String(p.zeiten||'').split(',').map(x=>x.trim());if(zs.length<3||zs.some(x=>!/^([01]\d|2[0-3]):[0-5]\d!?$/.test(x)))bad(k+': zeiten = ≥ 3 × HH:MM')}
      if(typ==='katalog'){if(!p.titel)bad(k+': titel fehlt');if(!['anzeige','shop'].includes(p.modus))bad(k+': modus anzeige|shop');const r=rows(p.items);if(r.length<4||r.length>8||r.some(x=>x.length!==4||!x[0]||isNaN(+String(x[2]).replace(',','.'))||x[3].length>110))bad(k+': items = 4–8 × „Name|Kategorie|Preis|Beschreibung“ (Preis Zahl, Text ≤ 110)')}
    })}
  const z=j.zusatz||{};let n=0;for(const [k,p] of Object.entries(z)){if(!ZUS.has(k)){bad('zusatz.'+k+': unbekannt');continue}n++;
    const need={ablauf:['titel','schritte'],team:['titel','personen'],kennzahlen:['titel','werte'],preise:['titel','tarife'],faq:['titel','fragen'],zitat:['text','autor'],oeffnung:['titel','zeiten','adresse'],text:['titel','text']}[k];
    for(const x of need)if(!p||!p[x])bad(`zusatz.${k}.${x} fehlt`);
    const cols={ablauf:['schritte',2,3,5],team:['personen',3,2,4],kennzahlen:['werte',2,3,4],preise:['tarife',3,3,3],faq:['fragen',2,4,6],oeffnung:['zeiten',2,2,8]}[k];
    if(cols&&p&&p[cols[0]]){const r=rows(p[cols[0]]);if(r.length<cols[2]||r.length>cols[3]||r.some(x=>x.length!==cols[1]||x.some(y=>!y)))bad(`zusatz.${k}.${cols[0]}: ${cols[2]}–${cols[3]} Einträge mit je ${cols[1]} Teilen`)}
    if(k==='text'&&p?.text&&p.text.length>300)bad('zusatz.text.text > 300 Zeichen')}
  if(n<4)bad('zusatz: mindestens 4 Bereiche ausfüllen');
  const lst=(k,a,b)=>{if(!Array.isArray(j[k])||j[k].length<a||j[k].length>b||j[k].some(x=>typeof x!=='string'||x.length<8))bad(`${k}: ${a}–${b} Einträge (Text ≥ 8 Zeichen)`)};
  lst('adminAufgaben',3,6);lst('regeln',2,5);lst('postIdeen',5,8);lst('bildmotive',3,5);
  if(!Array.isArray(j.hashtags)||j.hashtags.length<6||j.hashtags.length>10||j.hashtags.some(x=>!/^[A-Za-zÄÖÜäöüß0-9_]{3,30}$/.test(x)))bad('hashtags: 6–10, ohne # und Leerzeichen');
  str('rechtshinweis',220,20);
  const all=JSON.stringify(j);if(BAD.test(all))bad('verbotene Platzhalter-Wörter gefunden: '+all.match(BAD)[0]);if(BLOCK_WORDS.test(JSON.stringify({...j,erkennung:'',hashtags:[],postIdeen:[]})))bad('reale Marke gefunden: '+all.match(BLOCK_WORDS)[0]);
  if(/\bgarantiert|100 ?%|heilt\b|heilung\b|beste[rn]? (der|im) /i.test(all))w.push('Werbeversprechen prüfen (garantiert/100 %/Heilung/beste…)');
  return{e,w};
}
if(process.argv[1]&&process.argv[1].endsWith('pruefe_branche.mjs')){
  let bad=0;for(const f of process.argv.slice(2)){let j;try{j=JSON.parse(fs.readFileSync(f,'utf8'))}catch(x){console.log('FEHLER',f,'kein gültiges JSON:',x.message);bad++;continue}
    const {e,w}=pruefe(j,f);if(e.length){bad++;console.log('FEHLER',f);e.forEach(x=>console.log('  -',x))}else console.log('OK    ',f);w.forEach(x=>console.log('  Hinweis:',x))}
  process.exit(bad?1:0)}
