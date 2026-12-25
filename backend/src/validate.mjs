import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export const META=JSON.parse(readFileSync(fileURLToPath(new URL('../shared/meta.json',import.meta.url)),'utf8'));
export class HttpError extends Error{constructor(status,msg){super(msg);this.status=status}}
export const bad=(m)=>{throw new HttpError(400,m)};

export const EMAIL=/^[^@\s]{1,64}@[^@\s]{1,190}\.[^@\s]{2,}$/;
const THEMES=['modern','hell','warm'];
// Bildfelder dürfen nur auf eigene Medien, https-Adressen oder kleine eingebettete Bilder zeigen (nie javascript:, nie http:)
const IMG_OK=/^(https:\/\/[^\s"'<>]{1,500}|\/media\/[a-f0-9]{24}|data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+)$/;

export function cleanDoc(d,fallback={}){
  if(!d||typeof d!=='object'||!Array.isArray(d.blocks))bad('Kein gültiges Template (blocks fehlt).');
  const out={version:1,name:String(d.name??fallback.name??'').slice(0,80),theme:THEMES.includes(d.theme)?d.theme:(fallback.theme||'modern'),blocks:[]};
  let i=0;
  for(const b of d.blocks.slice(0,60)){
    const m=b&&typeof b.type==='string'&&Object.hasOwn(META,b.type)?META[b.type]:null;if(!m)continue;
    const props={};
    for(const k of Object.keys(m.d)){
      const v=b.props&&b.props[k];
      if(typeof v!=='string'){props[k]=m.d[k];continue}
      if(k==='logo'||k==='src')props[k]=v===''||(IMG_OK.test(v)&&v.length<200000)?v:'';
      else props[k]=v.slice(0,1200);
    }
    out.blocks.push({id:'b'+(i++)+rand4(),type:b.type,props});
  }
  if(!out.blocks.length)bad('Keine gültigen Bausteine gefunden.');
  const s=JSON.stringify(out);if(s.length>1_500_000)bad('Template ist zu groß.');
  return out;
}
const rand4=()=>Math.random().toString(36).slice(2,6);

// Felder eines Anfrageformulars aus dem Template lesen ("Name*|text;E-Mail*|email;…")
export const parsePairs=s=>String(s||'').split(';').map(x=>x.trim()).filter(Boolean).map(x=>x.split('|').map(y=>y.trim()));
export function formFields(doc,typ){
  const b=doc.blocks.find(x=>x.type==='anfrage'&&x.props.typ===typ);if(!b)return null;
  return parsePairs(b.props.felder).map(([l,t],i)=>({label:l.replace(/\*$/,''),req:l.endsWith('*'),type:t||'text',i}));
}
export const isDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
export const daysBetween=(a,b)=>Math.round((Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/864e5);
export const today=()=>new Date().toISOString().slice(0,10);
export const str=(v,max,name,{req=true}={})=>{if(typeof v!=='string')v=v==null?'':String(v);v=v.trim();if(req&&!v)bad(`„${name}“ fehlt.`);if(v.length>max)bad(`„${name}“ ist zu lang.`);return v};

// Bilder prüfen: nur echte PNG/JPEG/WebP/GIF (an den ersten Bytes erkannt), nie SVG
export function sniffImage(buf){
  if(buf.length>12&&buf[0]===0xff&&buf[1]===0xd8&&buf[2]===0xff)return 'image/jpeg';
  if(buf.length>8&&buf.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])))return 'image/png';
  if(buf.length>12&&buf.subarray(0,4).toString('latin1')==='RIFF'&&buf.subarray(8,12).toString('latin1')==='WEBP')return 'image/webp';
  if(buf.length>6&&['GIF87a','GIF89a'].includes(buf.subarray(0,6).toString('latin1')))return 'image/gif';
  return null;
}
export function decodeImage(b64,maxBytes){
  const raw=String(b64||'').replace(/^data:image\/[a-z+]+;base64,/,'');
  if(!/^[A-Za-z0-9+/=\s]+$/.test(raw))bad('Bild ist keine gültige Base64-Datei.');
  const buf=Buffer.from(raw,'base64');if(buf.length>maxBytes)bad(`Bild ist zu groß (max. ${Math.round(maxBytes/1e6*10)/10} MB).`);
  const mime=sniffImage(buf);if(!mime)bad('Nur Bilder (PNG, JPEG, WebP, GIF) sind erlaubt.');
  return{buf,mime};
}
