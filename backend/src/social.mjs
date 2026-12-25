// Social-Anbindung. Zwei Stufen, damit jeder Betrieb sofort etwas hat:
//  Stufe 1 "link": nur das Profil verlinken (kein Konto, keine Genehmigung nötig).
//  Stufe 2 "api":  Beiträge automatisch auf Instagram veröffentlichen (offizielle Meta-API, Business-/Creator-Konto).
// Es werden nie Instagram-Passwörter gespeichert oder abgefragt; nur ein vom Kunden bei Meta erteilter Zugangstoken, verschlüsselt.
import {bad} from './validate.mjs';

export const IG_PROFIL=/^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._]{1,30}\/?$/;
export function checkProfil(url){if(!IG_PROFIL.test(String(url||'').trim()))bad('Bitte den Instagram-Profillink angeben, z. B. https://www.instagram.com/ihrname');return String(url).trim()}

export function buildCaption({titel,text,hashtags=[]}){
  const tags=[...new Set(hashtags.map(h=>String(h).replace(/[^\p{L}\p{N}_]/gu,'')).filter(Boolean))].slice(0,30).map(h=>'#'+h).join(' ');
  let c=[titel,text].filter(Boolean).join('\n\n');
  if(tags)c+=`\n\n${tags}`;
  return c.length>2200?c.slice(0,2197)+'…':c; // Instagram-Grenze für Bildunterschriften
}

const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// Offizielle Reihenfolge laut Meta-Doku: (1) Container mit image_url anlegen, (2) Status abwarten, (3) media_publish.
// Hinweis: Instagram akzeptiert für Feed-Bilder nur JPEG und holt das Bild selbst von einer öffentlich erreichbaren URL.
// Diese Funktion ist gegen eine Attrappe getestet, NICHT gegen die echte Meta-API (kein Konto/Token vorhanden).
export async function publishInstagram({fetchImpl,host,version,igId,token,imageUrl,caption,wait=sleep,tries=10}){
  const base=`https://${host}/${version}`;
  const call=async(url,opt)=>{const r=await fetchImpl(url,opt);let j={};try{j=await r.json()}catch{}if(!r.ok||j.error)throw new Error('Meta-API: '+(j.error?.message||('HTTP '+r.status)));return j};
  const auth={Authorization:'Bearer '+token};
  const form=p=>({method:'POST',headers:{...auth,'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(p)});
  const c=await call(`${base}/${igId}/media`,form({image_url:imageUrl,caption}));
  for(let i=0;;i++){
    const s=await call(`${base}/${c.id}?fields=status_code`,{headers:auth});
    if(s.status_code==='FINISHED')break;
    if(s.status_code==='ERROR'||s.status_code==='EXPIRED')throw new Error('Meta-API: Container '+s.status_code);
    if(i>=tries)throw new Error('Meta-API: Container wurde nicht rechtzeitig fertig');
    await wait(2000);
  }
  const p=await call(`${base}/${igId}/media_publish`,form({creation_id:c.id}));
  return p.id;
}

// Ein Veröffentlichungsauftrag. Rückgabe: {status, antwort}. Fehler werden nie geworfen, sondern als Status gespeichert (wiederholbar).
export async function runJob(ctx,job){
  const {db,vault,cfg,fetchImpl,wait}=ctx;
  const post=db.get('SELECT * FROM posts WHERE id=? AND site_id=?',job.post_id,job.site_id);
  const sc=db.get('SELECT * FROM social WHERE site_id=? AND plattform=?',job.site_id,job.plattform);
  if(!post)return{status:'fehler',antwort:'Beitrag nicht gefunden'};
  if(!sc)return{status:'uebersprungen',antwort:'Instagram ist nicht verbunden'};
  if(sc.modus!=='api')return{status:'uebersprungen',antwort:'Nur der Profil-Link ist hinterlegt (kein automatisches Posten)'};
  const m=post.media_id&&db.get('SELECT mime FROM media WHERE id=? AND site_id=? AND privat=0',post.media_id,job.site_id);
  if(!m)return{status:'uebersprungen',antwort:'Instagram braucht ein Bild: bitte dem Beitrag ein Bild hinzufügen'};
  if(m.mime!=='image/jpeg')return{status:'uebersprungen',antwort:'Instagram akzeptiert für Feed-Bilder nur JPEG (Bild ist '+m.mime+')'};
  const caption=buildCaption({titel:post.titel,text:post.text,hashtags:JSON.parse(job.hashtags||'[]')});
  if(cfg.socialMode!=='live')return{status:'trockenlauf',antwort:'Trockenlauf (SOCIAL_MODE≠live): würde posten: '+caption.slice(0,120)};
  if(!cfg.graphVersion)return{status:'fehler',antwort:'GRAPH_VERSION ist nicht gesetzt (aktuelle API-Version aus der Meta-Doku eintragen)'};
  if(!cfg.baseUrl||!/^https:\/\//.test(cfg.baseUrl))return{status:'fehler',antwort:'BASE_URL (öffentlich, https) fehlt: Instagram muss das Bild abrufen können'};
  try{
    const id=await publishInstagram({fetchImpl,host:cfg.graphHost,version:cfg.graphVersion,igId:sc.account_id,token:vault.dec(sc.token_enc),imageUrl:`${cfg.baseUrl}/media/${post.media_id}`,caption,wait});
    return{status:'gesendet',antwort:'Instagram-Beitrag '+id};
  }catch(e){return{status:'fehler',antwort:String(e.message).slice(0,300)}}
}
