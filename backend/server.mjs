// Template-Creator-Backend: Mehrmandanten-API ohne Abhängigkeiten (Node 22+, eingebautes SQLite).
// Rollen: öffentlich (Besucher der Kundenseite) · Admin (Kunde, Cookie-Sitzung) · Studio (wir, Schlüssel; Inhalt immer, Kundendaten nur nach Freigabe).
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {openDb} from './src/db.mjs';
import {hashPw,verifyPw,sha256,token,rid,safeEqual,makeVault} from './src/crypto.mjs';
import {META,HttpError,bad,EMAIL,cleanDoc,formFields,parsePairs,isDate,daysBetween,today,str,decodeImage} from './src/validate.mjs';
import {checkProfil,runJob} from './src/social.mjs';
import {empfehlungen,hashtagVorschlag,themenIdeen} from './src/ki.mjs';
import {fetchPageFull as fetchPage} from './src/fetchpage.mjs';
import {readFileSync} from 'node:fs';

const SLUG=/^[a-z0-9][a-z0-9-]{1,38}$/,ORIGIN=/^https?:\/\/[A-Za-z0-9.-]+(:\d+)?$/;
const STATI={buchung:['offen','bestätigt','storniert'],anfrage:['offen','erledigt'],bestellung:['offen','versendet','storniert']};
const num=v=>{const n=typeof v==='number'?v:parseFloat(String(v).replace(',','.'));return Number.isFinite(n)?n:NaN};

export function createApp(opts={}){
  const cfg={port:8787,dbPath:'./data/tc.db',studioKey:'',secret:'',baseUrl:'',socialMode:'dryrun',allowPrivateFetch:false,graphHost:'graph.instagram.com',graphVersion:'',secureCookie:false,trustProxy:false,sessionHours:8,...opts};
  if(!cfg.studioKey||cfg.studioKey.length<24)throw new Error('STUDIO_KEY fehlt oder ist zu kurz (mind. 24 Zeichen)');
  const vault=makeVault(cfg.secret),db=openDb(cfg.dbPath),fetchImpl=opts.fetchImpl||fetch,wait=opts.wait;
  const now=()=>Date.now();

  // ---- einfache Ratenbegrenzung (im Speicher; bei mehreren Servern durch gemeinsamen Speicher ersetzen)
  const hits=new Map();
  const limit=(key,max,win)=>{const t=now();let h=hits.get(key);if(!h||h.r<t){h={n:0,r:t+win};hits.set(key,h)}if(++h.n>max)throw new HttpError(429,'Zu viele Anfragen. Bitte später erneut versuchen.');if(hits.size>5000)for(const [k,v] of hits)if(v.r<t)hits.delete(k)};

  const audit=(siteId,akteur,aktion,detail='')=>db.run('INSERT INTO audit(site_id,t,akteur,aktion,detail) VALUES(?,?,?,?,?)',siteId,now(),akteur,aktion,String(detail).slice(0,300));
  const mail=(siteId,an,betreff,text)=>{if(an)db.run('INSERT INTO outbox(site_id,an,betreff,text,created) VALUES(?,?,?,?,?)',siteId,an,betreff.slice(0,150),text.slice(0,4000),now())};
  const getSite=slug=>{const s=SLUG.test(slug||'')&&db.get('SELECT * FROM sites WHERE slug=?',slug);if(!s)throw new HttpError(404,'Seite nicht gefunden');return s};
  const docOf=s=>JSON.parse(s.doc);
  const saveDoc=(site,doc,von,beschr)=>db.tx(()=>{const j=JSON.stringify(doc);db.run('UPDATE sites SET doc=? WHERE id=?',j,site.id);db.run('INSERT INTO versions(site_id,t,von,beschr,doc) VALUES(?,?,?,?,?)',site.id,now(),von,beschr,j);
    db.run('DELETE FROM versions WHERE site_id=? AND id NOT IN (SELECT id FROM versions WHERE site_id=? ORDER BY id DESC LIMIT 50)',site.id,site.id)});
  const addLuecken=(branche,list)=>{for(const t of (Array.isArray(list)?list:[]).slice(0,20)){const x=String(t?.t??t).slice(0,200);if(x)db.run('INSERT INTO luecken(branche,text) VALUES(?,?) ON CONFLICT(branche,text) DO UPDATE SET n=n+1',String(branche||'Allgemein').slice(0,40),x)}};
  const seed=(siteId,doc)=>{
    const fl=doc.blocks.find(b=>b.type==='flotte'),kt=doc.blocks.find(b=>b.type==='katalog');
    if(fl)parsePairs(fl.props.autos).forEach(([name,klasse,preis,sitze,getriebe],i)=>{const p=num(preis);if(name&&p>0)db.run('INSERT OR IGNORE INTO autos(site_id,id,name,klasse,preis,sitze,getriebe) VALUES(?,?,?,?,?,?,?)',siteId,'a'+(i+1),name,klasse||'',p,sitze||'',getriebe||'')});
    if(kt)parsePairs(kt.props.items).forEach(([name,kat,preis,text],i)=>{if(name)db.run('INSERT OR IGNORE INTO katalog(site_id,id,name,kat,preis,text,sort) VALUES(?,?,?,?,?,?,?)',siteId,'k'+(i+1),name,kat||'',Math.max(0,num(preis)||0),text||'',i)});
  };

  // ---- Routing
  const routes=[];
  const add=(method,path,auth,h,o={})=>routes.push({method,re:new RegExp('^'+path.replace(/:(\w+)/g,'(?<$1>[^/]+)')+'$'),auth,h,max:o.max||100_000});
  const get=(p,a,h,o)=>add('GET',p,a,h,o),post=(p,a,h,o)=>add('POST',p,a,h,o),put=(p,a,h,o)=>add('PUT',p,a,h,o),patch=(p,a,h,o)=>add('PATCH',p,a,h,o),del=(p,a,h,o)=>add('DELETE',p,a,h,o);

  // ===== Studio (wir): Schlüssel nötig
  post('/api/studio/sites','studio',c=>{
    const b=c.body,slug=str(b.slug,39,'slug').toLowerCase();if(!SLUG.test(slug))bad('slug: nur a–z, 0–9, Bindestrich (2–39 Zeichen).');
    if(db.get('SELECT 1 FROM sites WHERE slug=?',slug))throw new HttpError(409,'Diese Adresse ist vergeben.');
    const name=str(b.name,80,'name'),email=str(b.owner_email,254,'owner_email').toLowerCase();if(!EMAIL.test(email))bad('owner_email ungültig.');
    if(b.support_consent!==true)bad('Der Support-Zugang muss mit dem Kunden vereinbart sein (support_consent: true).');
    const doc=cleanDoc(b.doc,{name}),origins=(Array.isArray(b.origins)?b.origins:[]).slice(0,5).map(o=>{if(!ORIGIN.test(o))bad('origins: ungültig');return o});
    const pw=token(9);let id;
    db.tx(()=>{id=Number(db.run('INSERT INTO sites(slug,name,branche,doc,owner_email,origins,support_consent_at,created) VALUES(?,?,?,?,?,?,?,?)',slug,name,String(b.branche||'Allgemein').slice(0,40),JSON.stringify(doc),email,JSON.stringify(origins),now(),now()).lastInsertRowid);
      db.run('INSERT INTO users(site_id,email,pw_hash,must_change,created) VALUES(?,?,?,1,?)',id,email,hashPw(pw),now());
      db.run('INSERT INTO versions(site_id,t,von,beschr,doc) VALUES(?,?,?,?,?)',id,now(),'Studio','Auslieferung',JSON.stringify(doc));seed(id,doc)});
    addLuecken(b.branche,b.luecken);audit(id,'Studio','Seite angelegt',slug);
    return[201,{slug,admin_email:email,initial_passwort:pw,hinweis:'Passwort wird nur jetzt angezeigt; der Kunde muss es beim ersten Login ändern.'}];
  });
  get('/api/studio/sites','studio',()=>({seiten:db.all('SELECT slug,name,branche,created FROM sites ORDER BY id')}));
  get('/api/studio/sites/:slug/doc','studio',c=>{const s=getSite(c.params.slug);audit(s.id,'Support','Inhalt gelesen');return{doc:docOf(s)}});
  put('/api/studio/sites/:slug/doc','studio',c=>{const s=getSite(c.params.slug),doc=cleanDoc(c.body.doc,{name:s.name,theme:docOf(s).theme});
    saveDoc(s,doc,'Support',str(c.body.beschr||'Änderung durch Support',120,'beschr'));audit(s.id,'Support','Inhalt geändert',c.body.beschr||'');return{ok:true}},{max:2_000_000});
  get('/api/studio/sites/:slug/daten','studio',c=>{const s=getSite(c.params.slug);
    if(s.data_grant_until<now()){audit(s.id,'Support','Zugriff auf Kundendaten verweigert (keine Freigabe)');throw new HttpError(403,'Der Kunde hat keine Freigabe für Kundendaten erteilt.')}
    audit(s.id,'Support','Kundendaten gelesen');return siteData(s)});
  get('/api/studio/luecken','studio',()=>({luecken:db.all('SELECT branche,text,n FROM luecken ORDER BY n DESC, id LIMIT 200')}));

  // Seite für die Analyse abrufen (serverseitig, mit Schutz gegen interne Adressen)
  post('/api/studio/fetch','studio',async c=>{limit('fetch:'+c.ip,20,60e3);const u=str(c.body.url,2000,'Adresse');return await fetchPage(/^[a-z][a-z0-9+.-]*:/i.test(u)?u:'https://'+u,{allowPrivate:cfg.allowPrivateFetch})});
  // Editor mit Studio-Konsole vom selben Server ausliefern (gleiche Herkunft: kein Browser-Block, kein offener Zugriff von außen)
  get('/studio','none',()=>({raw:readFileSync(new URL('../index.html',import.meta.url)),mime:'text/html; charset=utf-8',headers:{'Content-Security-Policy':"default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src https: data:; connect-src 'self'; frame-ancestors 'none'",'Cache-Control':'no-store'}}));

  // ===== Öffentlich (Besucher der Kundenseite)
  const pub=slug=>getSite(slug);
  const mediaUrl=id=>id?`/media/${id}`:null;
  get('/api/s/:slug/site','public',c=>{const s=pub(c.params.slug),soc=db.get("SELECT profil_url FROM social WHERE site_id=? AND plattform='instagram'",s.id);
    return{name:s.name,branche:s.branche,doc:docOf(s),
      autos:db.all('SELECT id,name,klasse,preis,sitze,getriebe FROM autos WHERE site_id=? ORDER BY rowid',s.id),
      katalog:db.all('SELECT id,name,kat,preis,text FROM katalog WHERE site_id=? ORDER BY sort,rowid',s.id),
      social:soc?{instagram:soc.profil_url}:{},
      posts:db.all('SELECT id,titel,text,media_id,created FROM posts WHERE site_id=? ORDER BY id DESC LIMIT 10',s.id).map(p=>({id:p.id,titel:p.titel,text:p.text,bild:mediaUrl(p.media_id),created:p.created}))}});
  get('/api/s/:slug/verfuegbarkeit','public',c=>{const s=pub(c.params.slug),q=c.url.searchParams,auto=q.get('auto'),von=q.get('von'),bis=q.get('bis');
    if(!isDate(von||'')||!isDate(bis||'')||bis<=von)bad('Zeitraum ungültig.');return{frei:!overlaps(s.id,auto,von,bis)}});
  const overlaps=(sid,auto,von,bis)=>!!db.get("SELECT 1 FROM buchungen WHERE site_id=? AND auto=? AND status!='storniert' AND ?<bis AND ?>von",sid,auto,von,bis);
  const honey=c=>{if(c.body.website)return true;return false};   // Köder-Feld: Bots füllen es aus
  const consent=c=>{if(c.body.dsgvo!==true)bad('Bitte den Datenschutzhinweisen zustimmen.')};

  post('/api/s/:slug/buchung','public',c=>{
    const s=pub(c.params.slug);limit('pub:'+c.ip,20,60e3);limit('site:'+s.slug,300,60e3);if(honey(c))return[201,{id:'B0000'}];consent(c);
    const b=c.body,name=str(b.name,100,'Name'),email=str(b.email,254,'E-Mail').toLowerCase();if(!EMAIL.test(email))bad('Bitte eine gültige E-Mail-Adresse angeben.');
    const von=str(b.von,10,'Abholung'),bis=str(b.bis,10,'Rückgabe'),auto=str(b.auto,20,'Fahrzeug');
    if(!isDate(von)||!isDate(bis))bad('Datum ungültig.');if(von<today())bad('Die Abholung darf nicht in der Vergangenheit liegen.');if(bis<=von)bad('Die Rückgabe muss nach der Abholung liegen.');
    const tage=daysBetween(von,bis);if(tage>90)bad('Maximal 90 Tage pro Buchung.');
    const r=db.tx(()=>{const a=db.get('SELECT * FROM autos WHERE site_id=? AND id=?',s.id,auto);if(!a)bad('Fahrzeug nicht gefunden.');
      if(overlaps(s.id,auto,von,bis))throw new HttpError(409,'Dieses Fahrzeug ist im gewählten Zeitraum leider nicht verfügbar.');
      const id='B'+db.next(s.id,'B',1001),summe=Math.round(tage*a.preis*100)/100;   // Preis immer serverseitig berechnet
      db.run('INSERT INTO buchungen(site_id,id,kunde,email,auto,von,bis,tage,summe,status,dsgvo_at,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',s.id,id,name,email,auto,von,bis,tage,summe,'offen',now(),now());return{id,tage,summe,auto:a.name}});
    mail(s.id,s.owner_email,`Neue Buchungsanfrage ${r.id}`,`${r.auto}, ${von} bis ${bis} (${r.tage} Tage), ${r.summe} €. Details im Admin-Bereich.`);
    mail(s.id,email,`Ihre Buchungsanfrage ${r.id}`,`Danke! Wir haben Ihre Anfrage für ${r.auto} (${von} bis ${bis}) erhalten und bestätigen sie in Kürze.`);
    return[201,{id:r.id,tage:r.tage,summe:r.summe}]});

  post('/api/s/:slug/bestellung','public',c=>{
    const s=pub(c.params.slug);limit('pub:'+c.ip,20,60e3);limit('site:'+s.slug,300,60e3);if(honey(c))return[201,{id:'O0000'}];consent(c);
    if(!docOf(s).blocks.some(b=>b.type==='katalog'&&b.props.modus==='shop'))bad('Diese Seite hat keinen Shop.');
    const b=c.body,name=str(b.name,100,'Name'),email=str(b.email,254,'E-Mail').toLowerCase(),adr=str(b.adr,300,'Adresse');if(!EMAIL.test(email))bad('Bitte eine gültige E-Mail-Adresse angeben.');
    if(!Array.isArray(b.pos)||!b.pos.length||b.pos.length>50)bad('Der Warenkorb ist leer.');
    const r=db.tx(()=>{const pos=b.pos.map(p=>{const k=db.get('SELECT * FROM katalog WHERE site_id=? AND id=?',s.id,String(p.id));const m=Number(p.menge);if(!k)bad('Produkt nicht gefunden.');if(!Number.isInteger(m)||m<1||m>99)bad('Menge ungültig.');return{id:k.id,name:k.name,menge:m,preis:k.preis}});
      const summe=Math.round(pos.reduce((x,p)=>x+p.preis*p.menge,0)*100)/100,id='O'+db.next(s.id,'O',2001);
      db.run('INSERT INTO bestellungen(site_id,id,kunde,email,adr,pos,summe,status,dsgvo_at,created) VALUES(?,?,?,?,?,?,?,?,?,?)',s.id,id,name,email,adr,JSON.stringify(pos),summe,'offen',now(),now());return{id,summe}});
    mail(s.id,s.owner_email,`Neue Bestellung ${r.id}`,`Summe ${r.summe} €. Details im Admin-Bereich.`);mail(s.id,email,`Ihre Bestellung ${r.id}`,`Danke für Ihre Bestellung (${r.summe} €). Zahlung und Versand klären wir mit Ihnen.`);
    return[201,r]});

  post('/api/s/:slug/anfrage','public',c=>{
    const s=pub(c.params.slug);limit('pub:'+c.ip,20,60e3);limit('site:'+s.slug,300,60e3);if(honey(c))return[201,{id:'A0000'}];consent(c);
    const b=c.body,typ=str(b.typ,60,'Art'),F=formFields(docOf(s),typ);if(!F)bad('Unbekanntes Formular.');
    const given=new Map((Array.isArray(b.felder)?b.felder:[]).filter(x=>Array.isArray(x)).map(([l,v])=>[String(l),v]));
    const felder=[];let mailTo=null;
    for(const f of F){if(f.type==='datei')continue;
      let v=given.has(f.label)?str(given.get(f.label),f.type==='area'?4000:300,f.label,{req:false}):'';
      if(f.req&&!v)bad(`„${f.label}“ fehlt.`);
      if(v){if(f.type==='email'){if(!EMAIL.test(v))bad('Bitte eine gültige E-Mail-Adresse angeben.');mailTo=v.toLowerCase()}
        else if(f.type==='date'&&!isDate(v))bad(`„${f.label}“: Datum ungültig.`);
        else if(f.type==='time'&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(v))bad(`„${f.label}“: Uhrzeit ungültig.`);
        else if(f.type==='number'&&!Number.isFinite(num(v)))bad(`„${f.label}“: keine Zahl.`);
        else if(f.type==='tel'&&!/^[+\d][\d\s()\/-]{4,30}$/.test(v))bad(`„${f.label}“: Telefonnummer ungültig.`)}
      felder.push([f.label,v]);}
    const wantsFiles=F.some(f=>f.type==='datei'),fotos=Array.isArray(b.fotos)?b.fotos:[];if(fotos.length&&!wantsFiles)bad('Dieses Formular nimmt keine Fotos an.');if(fotos.length>4)bad('Maximal 4 Fotos.');
    const imgs=fotos.map(x=>decodeImage(x,1_500_000));
    const id=db.tx(()=>{const id='A'+db.next(s.id,'A',3001),ids=imgs.map(m=>{const mid=rid();db.run('INSERT INTO media(id,site_id,mime,bytes,privat,created) VALUES(?,?,?,?,1,?)',mid,s.id,m.mime,m.buf,now());return mid});   // Kundenfotos sind privat
      db.run('INSERT INTO anfragen(site_id,id,typ,felder,fotos,status,dsgvo_at,created) VALUES(?,?,?,?,?,?,?,?)',s.id,id,typ,JSON.stringify(felder),JSON.stringify(ids),'offen',now(),now());return id});
    mail(s.id,s.owner_email,`Neue Anfrage ${id} (${typ})`,'Details im Admin-Bereich.');if(mailTo)mail(s.id,mailTo,`Ihre Anfrage ${id}`,`Danke! Wir haben Ihre Anfrage (${typ}) erhalten und melden uns bei Ihnen.`);
    return[201,{id}]},{max:8_000_000});

  // ===== Admin (Kunde)
  post('/api/admin/login','none',c=>{
    const slug=str(c.body.slug,39,'slug'),email=str(c.body.email,254,'E-Mail').toLowerCase(),pw=str(c.body.passwort,200,'Passwort');
    limit('login:'+c.ip,10,60e3);limit('login:'+slug,20,60e3);
    const s=SLUG.test(slug)&&db.get('SELECT * FROM sites WHERE slug=?',slug),u=s&&db.get('SELECT * FROM users WHERE site_id=? AND email=?',s.id,email);
    const ok=verifyPw(pw,u?u.pw_hash:'s1$AAAAAAAAAAAAAAAAAAAAAA==$AAAA')&&!!u;   // gleiche Rechenzeit, auch wenn der Nutzer nicht existiert
    if(!ok){if(s)audit(s.id,'Unbekannt','Login fehlgeschlagen',email);throw new HttpError(401,'Anmeldung fehlgeschlagen.')}
    db.run('DELETE FROM sessions WHERE expires<?',now());const t=token(),exp=now()+cfg.sessionHours*3600e3;
    db.run('INSERT INTO sessions(token_hash,user_id,site_id,expires) VALUES(?,?,?,?)',sha256(t),u.id,s.id,exp);audit(s.id,'Kunde','Login',email);
    c.cookie=`tc_sid=${t}; HttpOnly; SameSite=Strict; Path=/api; Max-Age=${cfg.sessionHours*3600}${cfg.secureCookie?'; Secure':''}`;
    return{ok:true,muss_passwort_aendern:!!u.must_change}});
  post('/api/admin/logout','admin',c=>{db.run('DELETE FROM sessions WHERE token_hash=?',c.sess);c.cookie='tc_sid=; HttpOnly; SameSite=Strict; Path=/api; Max-Age=0';return{ok:true}});
  get('/api/admin/me','admin',c=>({slug:c.site.slug,name:c.site.name,branche:c.site.branche,email:c.user.email,muss_passwort_aendern:!!c.user.must_change,support_daten_freigabe_bis:c.site.data_grant_until>now()?c.site.data_grant_until:null}));
  post('/api/admin/passwort','admin',c=>{const alt=str(c.body.alt,200,'altes Passwort'),neu=str(c.body.neu,200,'neues Passwort');
    if(!verifyPw(alt,c.user.pw_hash))throw new HttpError(401,'Das alte Passwort stimmt nicht.');if(neu.length<10)bad('Das neue Passwort braucht mindestens 10 Zeichen.');if(neu===alt)bad('Bitte ein neues Passwort wählen.');
    db.run('UPDATE users SET pw_hash=?,must_change=0 WHERE id=?',hashPw(neu),c.user.id);db.run('DELETE FROM sessions WHERE user_id=? AND token_hash!=?',c.user.id,c.sess);audit(c.site.id,'Kunde','Passwort geändert');return{ok:true}});

  get('/api/admin/doc','admin',c=>({doc:docOf(c.site)}));
  put('/api/admin/doc','admin',c=>{const doc=cleanDoc(c.body.doc,{name:c.site.name,theme:docOf(c.site).theme});saveDoc(c.site,doc,'Kunde',str(c.body.beschr||'Website bearbeitet',120,'beschr'));audit(c.site.id,'Kunde','Inhalt geändert');return{ok:true,doc}},{max:2_000_000});
  get('/api/admin/versions','admin',c=>({versionen:db.all('SELECT id,t,von,beschr FROM versions WHERE site_id=? ORDER BY id DESC LIMIT 50',c.site.id)}));
  post('/api/admin/versions/:id/restore','admin',c=>{const v=db.get('SELECT * FROM versions WHERE site_id=? AND id=?',c.site.id,Number(c.params.id));if(!v)throw new HttpError(404,'Version nicht gefunden');
    saveDoc(c.site,cleanDoc(JSON.parse(v.doc),{name:c.site.name}),'Kunde',`Version vom ${new Date(v.t).toISOString().slice(0,16)} wiederhergestellt`);audit(c.site.id,'Kunde','Version wiederhergestellt',v.id);return{ok:true}});

  const siteData=s=>({buchungen:db.all('SELECT id,kunde,email,auto,von,bis,tage,summe,status,created FROM buchungen WHERE site_id=? ORDER BY created DESC',s.id),
    anfragen:db.all('SELECT id,typ,felder,fotos,status,created FROM anfragen WHERE site_id=? ORDER BY created DESC',s.id).map(a=>({...a,felder:JSON.parse(a.felder),fotos:JSON.parse(a.fotos)})),
    bestellungen:db.all('SELECT id,kunde,email,adr,pos,summe,status,created FROM bestellungen WHERE site_id=? ORDER BY created DESC',s.id).map(o=>({...o,pos:JSON.parse(o.pos)}))});
  get('/api/admin/buchungen','admin',c=>({buchungen:siteData(c.site).buchungen}));
  get('/api/admin/anfragen','admin',c=>({anfragen:siteData(c.site).anfragen}));
  get('/api/admin/bestellungen','admin',c=>({bestellungen:siteData(c.site).bestellungen}));
  const statusRoute=(path,table,kind)=>patch(path,'admin',c=>{const st=str(c.body.status,20,'status');if(!STATI[kind].includes(st))bad('Status ungültig.');
    const r=db.run(`UPDATE ${table} SET status=? WHERE site_id=? AND id=?`,st,c.site.id,c.params.id);if(!r.changes)throw new HttpError(404,'Nicht gefunden');audit(c.site.id,'Kunde',`${kind} ${c.params.id} → ${st}`);return{ok:true}});
  statusRoute('/api/admin/buchungen/:id','buchungen','buchung');statusRoute('/api/admin/anfragen/:id','anfragen','anfrage');statusRoute('/api/admin/bestellungen/:id','bestellungen','bestellung');
  del('/api/admin/anfragen/:id','admin',c=>{const a=db.get('SELECT fotos FROM anfragen WHERE site_id=? AND id=?',c.site.id,c.params.id);if(!a)throw new HttpError(404,'Nicht gefunden');
    db.tx(()=>{for(const m of JSON.parse(a.fotos))db.run('DELETE FROM media WHERE id=? AND site_id=?',m,c.site.id);db.run('DELETE FROM anfragen WHERE site_id=? AND id=?',c.site.id,c.params.id)});audit(c.site.id,'Kunde','Anfrage gelöscht',c.params.id);return{ok:true}});

  // Fahrzeuge / Katalog
  get('/api/admin/autos','admin',c=>({autos:db.all('SELECT id,name,klasse,preis,sitze,getriebe FROM autos WHERE site_id=? ORDER BY rowid',c.site.id)}));
  post('/api/admin/autos','admin',c=>{const b=c.body,p=num(b.preis);if(!(p>0))bad('Preis ungültig.');const id='a'+db.next(c.site.id,'auto',100);
    db.run('INSERT INTO autos(site_id,id,name,klasse,preis,sitze,getriebe) VALUES(?,?,?,?,?,?,?)',c.site.id,id,str(b.name,80,'Name'),str(b.klasse,40,'Klasse',{req:false}),p,str(b.sitze,5,'Sitze',{req:false}),str(b.getriebe,30,'Getriebe',{req:false}));return[201,{id}]});
  del('/api/admin/autos/:id','admin',c=>{if(db.get("SELECT 1 FROM buchungen WHERE site_id=? AND auto=? AND status!='storniert' AND bis>=?",c.site.id,c.params.id,today()))throw new HttpError(409,'Fahrzeug hat aktive Buchungen.');
    if(!db.run('DELETE FROM autos WHERE site_id=? AND id=?',c.site.id,c.params.id).changes)throw new HttpError(404,'Nicht gefunden');return{ok:true}});
  get('/api/admin/katalog','admin',c=>({katalog:db.all('SELECT id,name,kat,preis,text FROM katalog WHERE site_id=? ORDER BY sort,rowid',c.site.id)}));
  post('/api/admin/katalog','admin',c=>{const b=c.body,p=num(b.preis);if(!(p>=0))bad('Preis ungültig.');const n=db.next(c.site.id,'kat',100);
    db.run('INSERT INTO katalog(site_id,id,name,kat,preis,text,sort) VALUES(?,?,?,?,?,?,?)',c.site.id,'k'+n,str(b.name,100,'Name'),str(b.kat,60,'Kategorie',{req:false}),p,str(b.text,400,'Beschreibung',{req:false}),n);return[201,{id:'k'+n}]});
  patch('/api/admin/katalog/:id','admin',c=>{const k=db.get('SELECT * FROM katalog WHERE site_id=? AND id=?',c.site.id,c.params.id);if(!k)throw new HttpError(404,'Nicht gefunden');const b=c.body,p=b.preis===undefined?k.preis:num(b.preis);if(!(p>=0))bad('Preis ungültig.');
    db.run('UPDATE katalog SET name=?,kat=?,preis=?,text=? WHERE site_id=? AND id=?',b.name===undefined?k.name:str(b.name,100,'Name'),b.kat===undefined?k.kat:str(b.kat,60,'Kategorie',{req:false}),p,b.text===undefined?k.text:str(b.text,400,'Beschreibung',{req:false}),c.site.id,k.id);return{ok:true}});
  del('/api/admin/katalog/:id','admin',c=>{if(!db.run('DELETE FROM katalog WHERE site_id=? AND id=?',c.site.id,c.params.id).changes)throw new HttpError(404,'Nicht gefunden');return{ok:true}});

  // Medien
  post('/api/admin/media','admin',c=>{const m=decodeImage(c.body.datei,6_000_000),id=rid();db.run('INSERT INTO media(id,site_id,mime,bytes,privat,created) VALUES(?,?,?,?,0,?)',id,c.site.id,m.mime,m.buf,now());return[201,{id,url:'/media/'+id,mime:m.mime}]},{max:9_000_000});
  get('/api/admin/media/:id','admin',c=>{const m=db.get('SELECT mime,bytes FROM media WHERE id=? AND site_id=?',c.params.id,c.site.id);if(!m)throw new HttpError(404,'Nicht gefunden');return{raw:m.bytes,mime:m.mime}});
  get('/media/:id','public',c=>{const m=/^[a-f0-9]{24}$/.test(c.params.id)&&db.get('SELECT mime,bytes FROM media WHERE id=? AND privat=0',c.params.id);if(!m)throw new HttpError(404,'Nicht gefunden');return{raw:m.bytes,mime:m.mime,publicCache:true}});

  // Beiträge + Social
  const jobOut=j=>({id:j.id,post_id:j.post_id,plattform:j.plattform,status:j.status,antwort:j.antwort,versuche:j.versuche,updated:j.updated});
  const process=async(site,job)=>{const r=await runJob({db,vault,cfg,fetchImpl,wait},job);db.run('UPDATE social_jobs SET status=?,antwort=?,versuche=versuche+1,updated=? WHERE id=?',r.status,r.antwort,now(),job.id);return jobOut(db.get('SELECT * FROM social_jobs WHERE id=?',job.id))};
  get('/api/admin/posts','admin',c=>({posts:db.all('SELECT id,titel,text,media_id,created FROM posts WHERE site_id=? ORDER BY id DESC LIMIT 100',c.site.id)}));
  post('/api/admin/posts','admin',async c=>{const b=c.body,titel=str(b.titel,120,'Titel'),text=str(b.text,2000,'Text',{req:false});
    let mid=null;if(b.media_id){mid=str(b.media_id,24,'Bild');if(!db.get('SELECT 1 FROM media WHERE id=? AND site_id=? AND privat=0',mid,c.site.id))bad('Bild nicht gefunden.')}
    const id=Number(db.run('INSERT INTO posts(site_id,titel,text,media_id,created) VALUES(?,?,?,?,?)',c.site.id,titel,text,mid,now()).lastInsertRowid);audit(c.site.id,'Kunde','Beitrag veröffentlicht',titel);
    const out={id};
    if(b.instagram===true){const tags=Array.isArray(b.hashtags)?b.hashtags.slice(0,30).map(x=>String(x).slice(0,40)):hashtagVorschlag(c.site.branche);
      const jid=Number(db.run("INSERT INTO social_jobs(site_id,post_id,plattform,status,hashtags,created,updated) VALUES(?,?,?,?,?,?,?)",c.site.id,id,'instagram','wartet',JSON.stringify(tags),now(),now()).lastInsertRowid);
      out.instagram=await process(c.site,db.get('SELECT * FROM social_jobs WHERE id=?',jid));}
    return[201,out]});
  del('/api/admin/posts/:id','admin',c=>{if(!db.run('DELETE FROM posts WHERE site_id=? AND id=?',c.site.id,Number(c.params.id)).changes)throw new HttpError(404,'Nicht gefunden');return{ok:true}});
  get('/api/admin/social','admin',c=>{const r=db.get("SELECT modus,profil_url,account_id,updated FROM social WHERE site_id=? AND plattform='instagram'",c.site.id);
    return{instagram:r?{modus:r.modus,profil_url:r.profil_url,automatisch:r.modus==='api',account_id:r.account_id}:null,hashtags_vorschlag:hashtagVorschlag(c.site.branche),themenideen:themenIdeen(c.site.branche),modus_server:cfg.socialMode}});
  put('/api/admin/social/instagram','admin',c=>{const b=c.body,modus=str(b.modus,5,'Modus'),url=checkProfil(b.profil_url);if(!['link','api'].includes(modus))bad('Modus ungültig.');
    let acc=null,enc=null;if(modus==='api'){acc=str(b.account_id,25,'Instagram-Konto-ID');if(!/^\d{5,25}$/.test(acc))bad('Die Konto-ID besteht nur aus Ziffern.');const tk=str(b.token,600,'Zugangstoken');if(tk.length<20)bad('Zugangstoken ungültig.');enc=vault.enc(tk)}
    db.run("INSERT INTO social(site_id,plattform,modus,profil_url,account_id,token_enc,updated) VALUES(?,?,?,?,?,?,?) ON CONFLICT(site_id,plattform) DO UPDATE SET modus=excluded.modus,profil_url=excluded.profil_url,account_id=excluded.account_id,token_enc=excluded.token_enc,updated=excluded.updated",c.site.id,'instagram',modus,url,acc,enc,now());
    audit(c.site.id,'Kunde','Instagram '+(modus==='api'?'automatisch verbunden':'verlinkt'));return{ok:true,modus,automatisch:modus==='api'}});
  del('/api/admin/social/instagram','admin',c=>{db.run("DELETE FROM social WHERE site_id=? AND plattform='instagram'",c.site.id);audit(c.site.id,'Kunde','Instagram getrennt');return{ok:true}});
  get('/api/admin/social/jobs','admin',c=>({jobs:db.all('SELECT * FROM social_jobs WHERE site_id=? ORDER BY id DESC LIMIT 50',c.site.id).map(jobOut)}));
  post('/api/admin/social/jobs/:id/retry','admin',async c=>{const j=db.get('SELECT * FROM social_jobs WHERE site_id=? AND id=?',c.site.id,Number(c.params.id));if(!j)throw new HttpError(404,'Nicht gefunden');if(j.status==='gesendet')bad('Bereits gesendet.');return await process(c.site,j)});

  // Support-Freigabe, Protokoll, Empfehlungen, Datenschutz
  post('/api/admin/support/daten','admin',c=>{const h=Number(c.body.stunden);if(!Number.isInteger(h)||h<1||h>72)bad('Stunden: 1 bis 72.');const bis=now()+h*3600e3;db.run('UPDATE sites SET data_grant_until=? WHERE id=?',bis,c.site.id);audit(c.site.id,'Kunde','Support-Zugriff auf Kundendaten freigegeben',`${h} h`);return{bis}});
  del('/api/admin/support/daten','admin',c=>{db.run('UPDATE sites SET data_grant_until=0 WHERE id=?',c.site.id);audit(c.site.id,'Kunde','Freigabe für Kundendaten widerrufen');return{ok:true}});
  get('/api/admin/audit','admin',c=>({protokoll:db.all('SELECT t,akteur,aktion,detail FROM audit WHERE site_id=? ORDER BY id DESC LIMIT 200',c.site.id)}));
  get('/api/admin/empfehlungen','admin',c=>{const doc=docOf(c.site),soc=db.get("SELECT modus FROM social WHERE site_id=? AND plattform='instagram'",c.site.id),lp=db.get('SELECT MAX(created) t FROM posts WHERE site_id=?',c.site.id);
    const alt=db.get("SELECT COUNT(*) n FROM anfragen WHERE site_id=? AND status='offen' AND created<?",c.site.id,now()-2*864e5);
    return{empfehlungen:empfehlungen({doc,branche:c.site.branche,social:soc,letzterPost:lp&&lp.t,offeneAnfragenAlt:alt.n})}});
  get('/api/admin/export','admin',c=>({exportiert:now(),seite:{slug:c.site.slug,name:c.site.name,doc:docOf(c.site)},...siteData(c.site),beitraege:db.all('SELECT * FROM posts WHERE site_id=?',c.site.id)}));
  post('/api/admin/aufraeumen','admin',c=>{const t=Number(c.body.tage);if(!Number.isInteger(t)||t<1||t>3650)bad('Tage: 1 bis 3650.');const lim=now()-t*864e5;
    const a=db.run("DELETE FROM anfragen WHERE site_id=? AND created<? AND status!='offen'",c.site.id,lim).changes,o=db.run("DELETE FROM bestellungen WHERE site_id=? AND created<? AND status!='offen'",c.site.id,lim).changes;
    db.run('DELETE FROM media WHERE site_id=? AND privat=1 AND id NOT IN (SELECT value FROM anfragen,json_each(anfragen.fotos) WHERE anfragen.site_id=?)',c.site.id,c.site.id);
    audit(c.site.id,'Kunde','Alte Daten gelöscht',`>${t} Tage: ${a} Anfragen, ${o} Bestellungen`);return{anfragen:a,bestellungen:o}});
  get('/healthz','none',()=>({ok:true}));

  // ---- Anfragebehandlung
  const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'",'Cache-Control':'no-store'};
  const readBody=(req,max)=>new Promise((res,rej)=>{let n=0;const ch=[];req.on('data',d=>{n+=d.length;if(n>max){if(n-d.length<=max){rej(new HttpError(413,'Anfrage ist zu groß.'));req.pause()}}else ch.push(d)});req.on('end',()=>res(Buffer.concat(ch)));req.on('error',rej)});
  const server=http.createServer(async(req,res)=>{
    const send=(status,body,extra={})=>{if(body&&body.raw){res.writeHead(status,{...SEC,'Content-Type':body.mime,'Content-Length':body.raw.length,...(body.publicCache?{'Cache-Control':'public, max-age=3600'}:{}),...(body.headers||{}),...extra});return res.end(Buffer.from(body.raw))}
      const j=JSON.stringify(body);res.writeHead(status,{...SEC,'Content-Type':'application/json; charset=utf-8','Content-Length':Buffer.byteLength(j),...extra});res.end(j)};
    try{
      const url=new URL(req.url,'http://x'),ip=cfg.trustProxy&&req.headers['x-forwarded-for']?String(req.headers['x-forwarded-for']).split(',')[0].trim():req.socket.remoteAddress||'?';
      // CORS nur für freigegebene Herkunft der jeweiligen Kundenseite
      const cors={},sm=/^\/api\/s\/([^/]+)\//.exec(url.pathname);
      if(sm&&req.headers.origin){const s=SLUG.test(sm[1])&&db.get('SELECT origins FROM sites WHERE slug=?',sm[1]);if(s&&JSON.parse(s.origins).includes(req.headers.origin)){cors['Access-Control-Allow-Origin']=req.headers.origin;cors['Vary']='Origin';cors['Access-Control-Allow-Headers']='Content-Type';cors['Access-Control-Allow-Methods']='GET,POST,OPTIONS'}}
      if(req.method==='OPTIONS'){res.writeHead(204,{...SEC,...cors});return res.end()}
      const r=routes.find(x=>x.method===req.method&&x.re.test(url.pathname));
      if(!r)throw new HttpError(404,'Nicht gefunden');
      const c={req,url,ip,params:{...r.re.exec(url.pathname).groups},body:{}};
      if(r.auth==='studio'){const m=/^Bearer (.+)$/.exec(req.headers.authorization||'');limit('studio:'+ip,60,60e3);if(!m||!safeEqual(m[1],cfg.studioKey))throw new HttpError(401,'Nicht berechtigt')}
      if(r.auth==='admin'){
        const ck=Object.fromEntries(String(req.headers.cookie||'').split(/;\s*/).map(x=>x.split('=')).filter(x=>x[0]).map(([k,...v])=>[k,v.join('=')]));
        const h=ck.tc_sid&&sha256(ck.tc_sid),row=h&&db.get('SELECT * FROM sessions WHERE token_hash=? AND expires>?',h,now());
        if(!row)throw new HttpError(401,'Bitte anmelden.');
        c.sess=h;c.user=db.get('SELECT * FROM users WHERE id=?',row.user_id);c.site=db.get('SELECT * FROM sites WHERE id=?',row.site_id);
        if(req.method!=='GET'&&req.headers['x-tc']!=='1')throw new HttpError(403,'Anfrage abgelehnt.');   // Schutz vor fremden Formularen (CSRF)
        if(c.user.must_change&&!/\/(passwort|logout|me)$/.test(url.pathname))throw new HttpError(403,'Bitte zuerst das Passwort ändern.');
      }
      if(!['GET','DELETE'].includes(req.method)){
        if(!/^application\/json/i.test(req.headers['content-type']||''))throw new HttpError(415,'Nur JSON erlaubt.');
        const raw=await readBody(req,r.max);try{c.body=raw.length?JSON.parse(raw.toString('utf8')):{}}catch{throw new HttpError(400,'Ungültiges JSON.')}
        if(!c.body||typeof c.body!=='object'||Array.isArray(c.body))throw new HttpError(400,'JSON-Objekt erwartet.');
      }
      let out=await r.h(c);let status=200;if(Array.isArray(out)&&typeof out[0]==='number')[status,out]=out;
      send(status,out,{...cors,...(c.cookie?{'Set-Cookie':c.cookie}:{})});
    }catch(e){
      if(e instanceof HttpError){send(e.status,{fehler:e.message},e.status===413?{Connection:'close'}:{});if(e.status===413)res.on('finish',()=>req.destroy())}
      else{console.error('Fehler:',e&&e.stack||e);send(500,{fehler:'Interner Fehler'})}
    }
  });
  return{server,db,cfg,outbox:()=>db.all('SELECT * FROM outbox ORDER BY id'),close:()=>new Promise(r=>server.close(()=>{db.close();r()}))};
}

// Start: PORT, DB_PATH, STUDIO_KEY, SERVER_SECRET, BASE_URL, SOCIAL_MODE (dryrun|live), GRAPH_VERSION, GRAPH_HOST, COOKIE_SECURE=1, TRUST_PROXY=1
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const e=process.env;
  const app=createApp({port:Number(e.PORT||8787),dbPath:e.DB_PATH||'./data/tc.db',studioKey:e.STUDIO_KEY||'',secret:e.SERVER_SECRET||'',baseUrl:(e.BASE_URL||'').replace(/\/$/,''),socialMode:e.SOCIAL_MODE||'dryrun',allowPrivateFetch:e.ALLOW_PRIVATE_FETCH==='1',graphVersion:e.GRAPH_VERSION||'',graphHost:e.GRAPH_HOST||'graph.instagram.com',secureCookie:e.COOKIE_SECURE==='1',trustProxy:e.TRUST_PROXY==='1'});
  app.server.listen(app.cfg.port,e.HOST||'127.0.0.1',()=>console.log(`Backend läuft auf http://${e.HOST||'127.0.0.1'}:${app.cfg.port} (Social: ${app.cfg.socialMode})`));
}
