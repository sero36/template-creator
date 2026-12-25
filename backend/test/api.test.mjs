import test from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../server.mjs';

const KEY='k'.repeat(30),SECRET='s'.repeat(40);
const JPEG=Buffer.concat([Buffer.from([0xff,0xd8,0xff,0xe0]),Buffer.alloc(40,1)]).toString('base64');
const PNG=Buffer.concat([Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]),Buffer.alloc(40,2)]).toString('base64');
const SVG=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>').toString('base64');
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);

async function boot(extra={}){
  const metaCalls=[];
  const fetchImpl=async(url,opt)=>{metaCalls.push({url:String(url),opt});
    const u=String(url);let j={};
    if(u.endsWith('/media'))j={id:'C1'};else if(u.includes('status_code'))j={status_code:'FINISHED'};else if(u.endsWith('/media_publish'))j={id:'P1'};
    return{ok:true,status:200,json:async()=>j}};
  const app=createApp({dbPath:':memory:',studioKey:KEY,secret:SECRET,fetchImpl,wait:async()=>{},baseUrl:'https://kunde.example',...extra});
  await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
  const base=`http://127.0.0.1:${app.server.address().port}`;
  const call=async(method,path,{body,key,cookie,tc,origin,ct='application/json'}={})=>{
    const h={};if(key)h.authorization='Bearer '+key;if(cookie)h.cookie=cookie;if(tc)h['x-tc']='1';if(origin)h.origin=origin;
    let b;if(body!==undefined){h['content-type']=ct;b=typeof body==='string'?body:JSON.stringify(body)}
    const r=await fetch(base+path,{method,headers:h,body:b});const buf=Buffer.from(await r.arrayBuffer());let j=null;try{j=JSON.parse(buf.toString())}catch{}
    return{status:r.status,j,buf,headers:r.headers,sc:r.headers.get('set-cookie')};
  };
  return{app,call,metaCalls};
}
const doc={blocks:[{type:'hero',props:{h1:'Test'}},{type:'flotte',props:{}},{type:'buchung',props:{}},{type:'anfrage',props:{typ:'Anfrage',felder:'Name*|text;E-Mail*|email;Telefon|tel;Fotos|datei'}},{type:'katalog',props:{modus:'shop'}},{type:'social',props:{}}]};
const withDefaults=d=>({...d,blocks:d.blocks.map((b,i)=>({id:'b'+i,...b}))});

async function makeSite(t,slug='autohaus'){
  const S=await boot();t.after(()=>S.app.close());
  const r=await S.call('POST','/api/studio/sites',{key:KEY,body:{slug,name:'Autohaus Test',branche:'Mietwagen',owner_email:'chef@example.com',support_consent:true,doc:withDefaults(doc),luecken:['Zahlung online']}});
  assert.equal(r.status,201,JSON.stringify(r.j));S.pw=r.j.initial_passwort;S.slug=slug;return S;
}
async function login(S,pw=S.pw,slug=S.slug){
  const r=await S.call('POST','/api/admin/login',{body:{slug,email:'chef@example.com',passwort:pw}});
  if(r.status!==200)return{r};const cookie=r.sc.split(';')[0];return{r,cookie};
}
async function ready(t,slug){ // eingeloggt, Passwort schon geändert
  const S=await makeSite(t,slug);const l=await login(S);S.cookie=l.cookie;
  const c=await S.call('POST','/api/admin/passwort',{cookie:S.cookie,tc:true,body:{alt:S.pw,neu:'ein-neues-passwort-1'}});assert.equal(c.status,200);
  return S;
}
const A=(S,m,p,body)=>S.call(m,p,{cookie:S.cookie,tc:true,body});

test('Studio-Schlüssel ist Pflicht, zu kurzer Schlüssel verhindert Start',async t=>{
  assert.throws(()=>createApp({dbPath:':memory:',studioKey:'kurz',secret:SECRET}));
  const S=await boot();t.after(()=>S.app.close());
  assert.equal((await S.call('GET','/api/studio/sites')).status,401);
  assert.equal((await S.call('GET','/api/studio/sites',{key:'x'.repeat(30)})).status,401);
  assert.equal((await S.call('GET','/api/studio/sites',{key:KEY})).status,200);
});

test('Seite anlegen: Einmalpasswort, Beispieldaten, Support-Zustimmung Pflicht, Lücken gemerkt',async t=>{
  const S=await boot();t.after(()=>S.app.close());
  const base={slug:'a1',name:'A',owner_email:'a@example.com',doc:withDefaults(doc)};
  assert.equal((await S.call('POST','/api/studio/sites',{key:KEY,body:base})).status,400,'ohne Support-Zustimmung');
  const r=await S.call('POST','/api/studio/sites',{key:KEY,body:{...base,support_consent:true,luecken:['Zahlung online']}});
  assert.equal(r.status,201);assert.ok(r.j.initial_passwort.length>=10);
  assert.equal((await S.call('POST','/api/studio/sites',{key:KEY,body:{...base,support_consent:true}})).status,409,'Adresse doppelt');
  assert.equal((await S.call('POST','/api/studio/sites',{key:KEY,body:{...base,slug:'../x',support_consent:true}})).status,400);
  const s=await S.call('GET','/api/s/a1/site');assert.equal(s.j.autos.length,5);assert.equal(s.j.katalog.length,3);
  const l=await S.call('GET','/api/studio/luecken',{key:KEY});assert.equal(l.j.luecken[0].text,'Zahlung online');
});

test('Login: falsche Daten 401, Einmalpasswort erzwingt Änderung, Cookie ist HttpOnly+Strict',async t=>{
  const S=await makeSite(t);
  assert.equal((await login(S,'falsch')).r.status,401);
  assert.equal((await login(S,S.pw,'gibtsnicht')).r.status,401);
  const l=await login(S);assert.equal(l.r.status,200);assert.match(l.r.sc,/HttpOnly/);assert.match(l.r.sc,/SameSite=Strict/);assert.equal(l.r.j.muss_passwort_aendern,true);
  S.cookie=l.cookie;
  assert.equal((await A(S,'GET','/api/admin/buchungen')).status,403,'erst Passwort ändern');
  assert.equal((await A(S,'POST','/api/admin/passwort',{alt:S.pw,neu:'kurz'})).status,400);
  assert.equal((await A(S,'POST','/api/admin/passwort',{alt:S.pw,neu:'ein-neues-passwort-1'})).status,200);
  assert.equal((await A(S,'GET','/api/admin/buchungen')).status,200);
  assert.equal((await login(S,'ein-neues-passwort-1')).r.status,200,'neues Passwort gilt');
  assert.equal((await login(S,S.pw)).r.status,401,'altes Passwort ungültig');
});

test('Login-Ratenbegrenzung',async t=>{
  const S=await makeSite(t);let last;for(let i=0;i<14;i++)last=await login(S,'falsch');assert.equal(last.r.status,429);
});

test('Admin: ohne Sitzung 401, ohne X-TC-Header bei Schreibzugriff 403 (CSRF), nur JSON',async t=>{
  const S=await ready(t);
  assert.equal((await S.call('GET','/api/admin/doc')).status,401);
  assert.equal((await S.call('POST','/api/admin/autos',{cookie:S.cookie,body:{name:'X',preis:10}})).status,403);
  assert.equal((await S.call('POST','/api/admin/autos',{cookie:S.cookie,tc:true,body:'name=x',ct:'text/plain'})).status,415);
  assert.equal((await S.call('POST','/api/admin/autos',{cookie:S.cookie,tc:true,body:'{kaputt'})).status,400);
  const out=await A(S,'POST','/api/admin/logout',{});assert.equal(out.status,200);
  assert.equal((await A(S,'GET','/api/admin/doc')).status,401,'Sitzung beendet');
});

test('Buchung: Preis serverseitig, Überschneidung 409, Vergangenheit/Datum/Datenschutz abgelehnt',async t=>{
  const S=await ready(t);
  const mk=o=>S.call('POST','/api/s/autohaus/buchung',{body:{name:'Max',email:'max@example.com',auto:'a2',von:day(5),bis:day(8),dsgvo:true,...o}});
  const ok=await mk({summe:1});assert.equal(ok.status,201,JSON.stringify(ok.j));assert.equal(ok.j.tage,3);assert.equal(ok.j.summe,147,'3 × 49 €, Client-Summe ignoriert');
  assert.equal((await mk({von:day(7),bis:day(9)})).status,409,'Überschneidung');
  assert.equal((await mk({von:day(8),bis:day(10)})).status,201,'direkt anschließend ist frei');
  assert.equal((await mk({auto:'a3',von:day(7),bis:day(9)})).status,201,'anderes Auto');
  assert.equal((await mk({von:day(-3),bis:day(-1),auto:'a1'})).status,400,'Vergangenheit');
  assert.equal((await mk({von:day(20),bis:day(20)})).status,400,'Rückgabe nach Abholung');
  assert.equal((await mk({von:'2026-02-31',bis:'2026-03-02'})).status,400,'Datum ungültig');
  assert.equal((await mk({auto:'zzz',von:day(30),bis:day(31)})).status,400,'Auto unbekannt');
  assert.equal((await mk({dsgvo:false,von:day(40),bis:day(41)})).status,400,'ohne Einwilligung');
  assert.equal((await mk({email:'kaputt',von:day(40),bis:day(41)})).status,400);
  assert.equal((await mk({von:day(50),bis:day(200)})).status,400,'über 90 Tage');
  const v=await S.call('GET',`/api/s/autohaus/verfuegbarkeit?auto=a2&von=${day(6)}&bis=${day(7)}`);assert.equal(v.j.frei,false);
  const list=await A(S,'GET','/api/admin/buchungen');assert.equal(list.j.buchungen.length,3);
  assert.equal((await A(S,'PATCH','/api/admin/buchungen/'+list.j.buchungen[0].id,{status:'storniert'})).status,200);
  assert.equal((await A(S,'PATCH','/api/admin/buchungen/'+list.j.buchungen[0].id,{status:'quatsch'})).status,400);
  assert.equal(S.app.outbox().filter(m=>m.an==='chef@example.com').length>=3,true,'Besitzer wird benachrichtigt (Postausgang)');
});

test('Gleichzeitige Buchungen desselben Autos: genau eine gewinnt',async t=>{
  const S=await ready(t);
  const mk=i=>S.call('POST','/api/s/autohaus/buchung',{body:{name:'N'+i,email:`n${i}@example.com`,auto:'a1',von:day(60),bis:day(62),dsgvo:true}});
  const rs=await Promise.all([1,2,3,4,5].map(mk));
  assert.equal(rs.filter(r=>r.status===201).length,1);assert.equal(rs.filter(r=>r.status===409).length,4);
});

test('Bestellung: Summe aus Serverpreisen (Komma-Preis), Menge geprüft, Schein-Produkt abgelehnt',async t=>{
  const S=await ready(t);
  const bs=o=>S.call('POST','/api/s/autohaus/bestellung',{body:{name:'K',email:'k@example.com',adr:'Weg 1, 12345 Ort',dsgvo:true,pos:[{id:'k1',menge:2},{id:'k2',menge:1,preis:0.01}],...o}});
  const r=await bs();assert.equal(r.status,201,JSON.stringify(r.j));assert.equal(r.j.summe,34.3,'2×9,90 + 14,50');
  assert.equal((await bs({pos:[{id:'k1',menge:0}]})).status,400);assert.equal((await bs({pos:[{id:'k1',menge:1.5}]})).status,400);
  assert.equal((await bs({pos:[{id:'nix',menge:1}]})).status,400);assert.equal((await bs({pos:[]})).status,400);
});

test('Anfrage: Pflichtfelder, Feldtypen, private Fotos nie öffentlich, SVG abgelehnt, Honeypot',async t=>{
  const S=await ready(t);
  const an=o=>S.call('POST','/api/s/autohaus/anfrage',{body:{typ:'Anfrage',dsgvo:true,felder:[['Name','Eva'],['E-Mail','eva@example.com'],['Telefon','+49 170 123456']],...o}});
  assert.equal((await an({felder:[['Name','Eva']]})).status,400,'E-Mail fehlt');
  assert.equal((await an({felder:[['Name','Eva'],['E-Mail','nein']]})).status,400);
  assert.equal((await an({felder:[['Name','Eva'],['E-Mail','e@example.com'],['Telefon','abc']]})).status,400);
  assert.equal((await an({typ:'Fremd'})).status,400,'Formular unbekannt');
  assert.equal((await an({fotos:[SVG]})).status,400,'SVG nicht erlaubt');
  assert.equal((await an({fotos:['!!!']})).status,400);
  assert.equal((await an({website:'http://spam.example'})).status,201,'Honeypot wirkt scheinbar erfolgreich');
  assert.equal((await A(S,'GET','/api/admin/anfragen')).j.anfragen.length,0,'…speichert aber nichts');
  const ok=await an({fotos:[JPEG,PNG]});assert.equal(ok.status,201,JSON.stringify(ok.j));
  const a=(await A(S,'GET','/api/admin/anfragen')).j.anfragen[0];assert.equal(a.fotos.length,2);
  const pub=await S.call('GET','/media/'+a.fotos[0]);assert.equal(pub.status,404,'Kundenfoto ist privat');
  const adm=await A(S,'GET','/api/admin/media/'+a.fotos[0]);assert.equal(adm.status,200);assert.equal(adm.headers.get('content-type'),'image/jpeg');
  assert.equal((await A(S,'DELETE','/api/admin/anfragen/'+a.id)).status,200);
  assert.equal((await A(S,'GET','/api/admin/media/'+a.fotos[0])).status,404,'Fotos mit gelöscht');
});

test('Mandantentrennung: fremde Seite sieht nichts und kann nichts ändern',async t=>{
  const S=await ready(t,'seite-a');
  const r=await S.call('POST','/api/studio/sites',{key:KEY,body:{slug:'seite-b',name:'B',owner_email:'b@example.com',support_consent:true,doc:withDefaults(doc)}});
  const b=await S.call('POST','/api/admin/login',{body:{slug:'seite-b',email:'b@example.com',passwort:r.j.initial_passwort}});S.B=b.sc.split(';')[0];
  await S.call('POST','/api/admin/passwort',{cookie:S.B,tc:true,body:{alt:r.j.initial_passwort,neu:'passwort-von-b-123'}});
  await S.call('POST','/api/s/seite-a/buchung',{body:{name:'M',email:'m@example.com',auto:'a1',von:day(5),bis:day(6),dsgvo:true}});
  const idA=(await A(S,'GET','/api/admin/buchungen')).j.buchungen[0].id;
  assert.equal((await S.call('GET','/api/admin/buchungen',{cookie:S.B})).j.buchungen.length,0);
  assert.equal((await S.call('PATCH','/api/admin/buchungen/'+idA,{cookie:S.B,tc:true,body:{status:'storniert'}})).status,404);
  const up=await A(S,'POST','/api/admin/media',{datei:JPEG});
  assert.equal((await S.call('GET','/api/admin/media/'+up.j.id,{cookie:S.B})).status,404);
  assert.equal((await S.call('GET','/api/admin/versions',{cookie:S.B})).j.versionen.every(v=>v.von==='Studio'),true);
});

test('Seiteninhalt: unbekannte Blöcke/Eigenschaften und gefährliche URLs werden entfernt, Versionen wiederherstellbar',async t=>{
  const S=await ready(t);
  const cur=(await A(S,'GET','/api/admin/doc')).j.doc;
  const evil={...cur,blocks:[...cur.blocks,{id:'x',type:'script',props:{}},{id:'y',type:'bild',props:{src:'javascript:alert(1)',alt:'x',evil:'<img onerror=1>'}}]};
  const r=await A(S,'PUT','/api/admin/doc',{doc:evil,beschr:'Test'});assert.equal(r.status,200);
  assert.equal(r.j.doc.blocks.some(b=>b.type==='script'),false);
  const bild=r.j.doc.blocks.find(b=>b.type==='bild');assert.ok(!bild||!/javascript/.test(JSON.stringify(bild.props)));assert.ok(!bild||!('evil' in bild.props));
  const vs=(await A(S,'GET','/api/admin/versions')).j.versionen;assert.ok(vs.length>=2);
  const orig=vs[vs.length-1];assert.equal((await A(S,'POST',`/api/admin/versions/${orig.id}/restore`,{})).status,200);
  assert.equal((await A(S,'GET','/api/admin/doc')).j.doc.blocks.length,cur.blocks.length);
});

test('Support: Inhalt immer änderbar (protokolliert), Kundendaten nur mit Freigabe, Widerruf wirkt',async t=>{
  const S=await ready(t);
  await S.call('POST','/api/s/autohaus/buchung',{body:{name:'M',email:'m@example.com',auto:'a1',von:day(5),bis:day(6),dsgvo:true}});
  const g=(await S.call('GET','/api/studio/sites/autohaus/doc',{key:KEY})).j.doc;
  g.blocks[0].props.titel='Vom Support geändert';
  assert.equal((await S.call('PUT','/api/studio/sites/autohaus/doc',{key:KEY,body:{doc:g,beschr:'Überschrift korrigiert'}})).status,200);
  assert.equal((await A(S,'GET','/api/admin/doc')).j.doc.blocks[0].props.titel,'Vom Support geändert');
  assert.equal((await S.call('GET','/api/studio/sites/autohaus/daten',{key:KEY})).status,403,'ohne Freigabe keine Kundendaten');
  assert.equal((await A(S,'POST','/api/admin/support/daten',{stunden:2})).status,200);
  const d=await S.call('GET','/api/studio/sites/autohaus/daten',{key:KEY});assert.equal(d.status,200);assert.equal(d.j.buchungen.length,1);
  assert.equal((await A(S,'DELETE','/api/admin/support/daten')).status,200);
  assert.equal((await S.call('GET','/api/studio/sites/autohaus/daten',{key:KEY})).status,403,'Widerruf');
  assert.equal((await A(S,'POST','/api/admin/support/daten',{stunden:999})).status,400);
  const log=(await A(S,'GET','/api/admin/audit')).j.protokoll.map(x=>x.akteur+': '+x.aktion).join('\n');
  assert.match(log,/Support: Inhalt geändert/);assert.match(log,/Support: Zugriff auf Kundendaten verweigert/);assert.match(log,/Support: Kundendaten gelesen/);assert.match(log,/Kunde: Support-Zugriff auf Kundendaten freigegeben/);
  const vs=(await A(S,'GET','/api/admin/versions')).j.versionen;assert.ok(vs.some(v=>v.von==='Support'&&v.beschr==='Überschrift korrigiert'));
});

test('Medien: Upload öffentlich abrufbar, SVG/Nicht-Bild abgelehnt',async t=>{
  const S=await ready(t);
  const up=await A(S,'POST','/api/admin/media',{datei:'data:image/png;base64,'+PNG});assert.equal(up.status,201);
  const g=await S.call('GET',up.j.url);assert.equal(g.status,200);assert.equal(g.headers.get('content-type'),'image/png');assert.equal(g.headers.get('x-content-type-options'),'nosniff');
  assert.equal((await A(S,'POST','/api/admin/media',{datei:SVG})).status,400);
  assert.equal((await S.call('GET','/media/nichtvorhanden')).status,404);
});

test('CORS nur für freigegebene Herkunft',async t=>{
  const S=await boot();t.after(()=>S.app.close());
  await S.call('POST','/api/studio/sites',{key:KEY,body:{slug:'cors1',name:'C',owner_email:'c@example.com',support_consent:true,origins:['https://kunde.example'],doc:withDefaults(doc)}});
  assert.equal((await S.call('GET','/api/s/cors1/site',{origin:'https://kunde.example'})).headers.get('access-control-allow-origin'),'https://kunde.example');
  assert.equal((await S.call('GET','/api/s/cors1/site',{origin:'https://boese.example'})).headers.get('access-control-allow-origin'),null);
});

test('Instagram: Link-Modus, Profil-URL geprüft, Token wird nie ausgeliefert',async t=>{
  const S=await ready(t);
  assert.equal((await A(S,'PUT','/api/admin/social/instagram',{modus:'link',profil_url:'https://evil.example/x'})).status,400);
  assert.equal((await A(S,'PUT','/api/admin/social/instagram',{modus:'link',profil_url:'https://www.instagram.com/gutachter_x'})).status,200);
  assert.equal((await S.call('GET','/api/s/autohaus/site')).j.social.instagram,'https://www.instagram.com/gutachter_x','Link erscheint öffentlich');
  assert.equal((await A(S,'PUT','/api/admin/social/instagram',{modus:'api',profil_url:'https://www.instagram.com/gutachter_x',account_id:'abc',token:'x'.repeat(30)})).status,400);
  const TOK='IGQ-geheimes-token-'+'z'.repeat(30);
  assert.equal((await A(S,'PUT','/api/admin/social/instagram',{modus:'api',profil_url:'https://www.instagram.com/gutachter_x',account_id:'17841400000000000',token:TOK})).status,200);
  const all=[(await A(S,'GET','/api/admin/social')).buf,(await A(S,'GET','/api/admin/export')).buf,(await S.call('GET','/api/s/autohaus/site')).buf].map(b=>b.toString()).join('');
  assert.ok(!all.includes(TOK),'Token darf in keiner Antwort stehen');
  const raw=S.app.db.get('SELECT token_enc FROM social WHERE site_id=1').token_enc;assert.ok(!raw.includes(TOK),'in der DB nur verschlüsselt');
  assert.equal((await A(S,'DELETE','/api/admin/social/instagram')).status,200);
  assert.equal((await A(S,'GET','/api/admin/social')).j.instagram,null);
});

test('Beitrag → Instagram: Trockenlauf, Bild/JPEG-Pflicht, Link-Modus überspringt',async t=>{
  const S=await ready(t);
  const prof='https://www.instagram.com/gutachter_x',TOK='t'.repeat(40);
  // nur Link
  await A(S,'PUT','/api/admin/social/instagram',{modus:'link',profil_url:prof});
  let p=await A(S,'POST','/api/admin/posts',{titel:'Neu',text:'Hallo',instagram:true});assert.equal(p.status,201);assert.equal(p.j.instagram.status,'uebersprungen');
  await A(S,'PUT','/api/admin/social/instagram',{modus:'api',profil_url:prof,account_id:'17841400000000000',token:TOK});
  p=await A(S,'POST','/api/admin/posts',{titel:'Ohne Bild',text:'x',instagram:true});assert.match(p.j.instagram.antwort,/Bild/);
  const png=await A(S,'POST','/api/admin/media',{datei:PNG}),jpg=await A(S,'POST','/api/admin/media',{datei:JPEG});
  p=await A(S,'POST','/api/admin/posts',{titel:'PNG',text:'x',media_id:png.j.id,instagram:true});assert.match(p.j.instagram.antwort,/JPEG/);
  p=await A(S,'POST','/api/admin/posts',{titel:'JPEG',text:'Text',media_id:jpg.j.id,instagram:true});assert.equal(p.j.instagram.status,'trockenlauf');
  assert.equal(S.metaCalls.length,0,'im Trockenlauf wird Meta nie aufgerufen');
  p=await A(S,'POST','/api/admin/posts',{titel:'Nur Website',text:'x',media_id:jpg.j.id});assert.equal(p.status,201);assert.equal(p.j.instagram,undefined,'Instagram ist optional');
  assert.equal((await S.call('GET','/api/s/autohaus/site')).j.posts.length,5,'Beiträge erscheinen auf der Website');
  assert.equal((await A(S,'POST','/api/admin/posts',{titel:'X',media_id:'ffffffffffffffffffffffff'})).status,400,'fremdes/unbekanntes Bild');
});

test('Instagram live (Meta gemockt): Zwei-Schritt-Ablauf, Bearer-Token, öffentliche Bild-URL; ohne GRAPH_VERSION Fehler',async t=>{
  const S=await boot({socialMode:'live',graphVersion:'v99.0'});t.after(()=>S.app.close());
  const r=await S.call('POST','/api/studio/sites',{key:KEY,body:{slug:'live1',name:'L',branche:'Kfz-Gutachter',owner_email:'chef@example.com',support_consent:true,doc:withDefaults(doc)}});
  S.cookie=(await S.call('POST','/api/admin/login',{body:{slug:'live1',email:'chef@example.com',passwort:r.j.initial_passwort}})).sc.split(';')[0];
  await A(S,'POST','/api/admin/passwort',{alt:r.j.initial_passwort,neu:'ein-neues-passwort-1'});
  const TOK='live-token-'+'q'.repeat(30);
  await A(S,'PUT','/api/admin/social/instagram',{modus:'api',profil_url:'https://www.instagram.com/gutachter_x',account_id:'17841400000000000',token:TOK});
  const jpg=await A(S,'POST','/api/admin/media',{datei:JPEG});
  const p=await A(S,'POST','/api/admin/posts',{titel:'Gutachten fertig',text:'Neu',media_id:jpg.j.id,instagram:true});
  assert.equal(p.j.instagram.status,'gesendet',JSON.stringify(p.j));
  const urls=S.metaCalls.map(c=>c.url);
  assert.match(urls[0],/^https:\/\/graph\.instagram\.com\/v99\.0\/17841400000000000\/media$/);assert.match(urls[1],/status_code/);assert.match(urls[2],/media_publish$/);
  assert.equal(S.metaCalls[0].opt.headers.Authorization,'Bearer '+TOK);
  const body=S.metaCalls[0].opt.body.toString();assert.ok(body.includes(encodeURIComponent('https://kunde.example/media/'+jpg.j.id)));assert.ok(!body.includes(TOK),'Token nicht im Body/URL');
  assert.ok(!urls.join('').includes(TOK));
  const jobs=(await A(S,'GET','/api/admin/social/jobs')).j.jobs;assert.equal(jobs[0].status,'gesendet');
  assert.equal((await A(S,'POST',`/api/admin/social/jobs/${jobs[0].id}/retry`,{})).status,400,'Gesendetes nicht erneut senden');
  const S2=await boot({socialMode:'live',graphVersion:''});t.after(()=>S2.app.close());
  const r2=await S2.call('POST','/api/studio/sites',{key:KEY,body:{slug:'live2',name:'L',owner_email:'chef@example.com',support_consent:true,doc:withDefaults(doc)}});
  S2.cookie=(await S2.call('POST','/api/admin/login',{body:{slug:'live2',email:'chef@example.com',passwort:r2.j.initial_passwort}})).sc.split(';')[0];
  await A(S2,'POST','/api/admin/passwort',{alt:r2.j.initial_passwort,neu:'ein-neues-passwort-1'});
  await A(S2,'PUT','/api/admin/social/instagram',{modus:'api',profil_url:'https://www.instagram.com/x_y',account_id:'17841400000000000',token:TOK});
  const j2=await A(S2,'POST','/api/admin/media',{datei:JPEG});
  const p2=await A(S2,'POST','/api/admin/posts',{titel:'T',text:'x',media_id:j2.j.id,instagram:true});
  assert.equal(p2.j.instagram.status,'fehler');assert.match(p2.j.instagram.antwort,/GRAPH_VERSION/);assert.equal(S2.metaCalls.length,0);
});

test('Empfehlungen (die wachsende KI) und Datenschutz: Export, Aufräumen',async t=>{
  const S=await ready(t);
  const e=(await A(S,'GET','/api/admin/empfehlungen')).j.empfehlungen;assert.ok(Array.isArray(e)&&e.length>0);
  await S.call('POST','/api/s/autohaus/anfrage',{body:{typ:'Anfrage',dsgvo:true,felder:[['Name','Eva'],['E-Mail','eva@example.com']]}});
  const id=(await A(S,'GET','/api/admin/anfragen')).j.anfragen[0].id;await A(S,'PATCH','/api/admin/anfragen/'+id,{status:'erledigt'});
  S.app.db.run('UPDATE anfragen SET created=1000');
  const ex=await A(S,'GET','/api/admin/export');assert.equal(ex.j.anfragen.length,1);
  assert.deepEqual((await A(S,'POST','/api/admin/aufraeumen',{tage:30})).j,{anfragen:1,bestellungen:0});
  assert.equal((await A(S,'GET','/api/admin/anfragen')).j.anfragen.length,0);
  assert.equal((await A(S,'POST','/api/admin/aufraeumen',{tage:0})).status,400);
});

test('Allgemein: unbekannte Route 404, zu große Anfrage 413, Sicherheits-Header, Healthcheck',async t=>{
  const S=await boot();t.after(()=>S.app.close());
  assert.equal((await S.call('GET','/api/gibts-nicht')).status,404);
  const h=await S.call('GET','/healthz');assert.equal(h.status,200);assert.equal(h.headers.get('x-frame-options'),'DENY');assert.match(h.headers.get('content-security-policy'),/default-src 'none'/);
  const big=await S.call('POST','/api/s/x/anfrage',{body:{pad:'a'.repeat(200_000)}});assert.ok([404,413].includes(big.status));
  const big2=await S.call('POST','/api/studio/sites',{key:KEY,body:{pad:'a'.repeat(200_000)}});assert.equal(big2.status,413);
});
