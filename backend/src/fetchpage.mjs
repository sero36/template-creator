// Seite serverseitig abrufen (der Browser darf fremde Seiten nicht laden: CORS). Schutz gegen SSRF:
// nur http/https auf Port 80/443, jede Zieladresse wird beim Verbinden geprüft (auch nach Weiterleitungen,
// auch gegen DNS-Rebinding), nie interne Netze, Größe/Zeit begrenzt.
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import net from 'node:net';
import zlib from 'node:zlib';
import {HttpError} from './validate.mjs';

const V4=[['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]];
const n4=ip=>ip.split('.').reduce((a,b)=>a*256+Number(b),0);
export function isBlockedIp(ip){
  ip=String(ip).toLowerCase().replace(/^\[|\]$/g,'').split('%')[0];
  const t=net.isIP(ip);if(!t)return true;
  if(t===4){const x=n4(ip);return V4.some(([b,m])=>Math.floor(x/2**(32-m))===Math.floor(n4(b)/2**(32-m)))}
  const mapped=/^(?:0{0,4}:){0,5}ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip)||/^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip);if(mapped)return isBlockedIp(mapped[1]);
  const hex=/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(ip);if(hex){const a=parseInt(hex[1],16),b=parseInt(hex[2],16);return isBlockedIp(`${a>>8}.${a&255}.${b>>8}.${b&255}`)}
  const w=ip.split(':')[0];const first=w===''?0:parseInt(w,16);
  if(/^[0:]+1?$/.test(ip))return true;                              // :: und ::1
  if((first&0xfe00)===0xfc00||(first&0xffc0)===0xfe80||(first&0xffc0)===0xfec0||(first&0xff00)===0xff00)return true;   // privat, link-local, site-local, multicast
  if(ip.startsWith('64:ff9b:')||ip.startsWith('2001:db8:')||ip.startsWith('2002:'))return true;                         // NAT64, Doku, 6to4
  return false;
}

const MAX_BYTES=2_000_000,MAX_REDIRECTS=5,TIMEOUT=10_000;
export async function fetchPage(rawUrl,{allowPrivate=false}={}){
  let url;
  for(let hop=0;;hop++){
    try{url=new URL(rawUrl)}catch{throw new HttpError(400,'Ungültige Adresse.')}
    if(!['http:','https:'].includes(url.protocol))throw new HttpError(400,'Nur http:// und https:// sind erlaubt.');
    if(url.username||url.password)throw new HttpError(400,'Adressen mit Zugangsdaten sind nicht erlaubt.');
    const port=url.port||(url.protocol==='https:'?'443':'80');if(!allowPrivate&&!['80','443'].includes(port))throw new HttpError(400,'Nur die Standard-Ports 80 und 443 sind erlaubt.');
    const host=url.hostname.replace(/^\[|\]$/g,'');
    if(!allowPrivate&&net.isIP(host)&&isBlockedIp(host))throw new HttpError(400,'Diese Adresse ist nicht erreichbar (interne Adresse).');
    if(!allowPrivate&&/^(localhost|.*\.localhost|.*\.local|.*\.internal)$/i.test(host))throw new HttpError(400,'Diese Adresse ist nicht erreichbar (interner Name).');
    const r=await once(url,allowPrivate);
    if([301,302,303,307,308].includes(r.status)&&r.location){if(hop>=MAX_REDIRECTS)throw new HttpError(400,'Zu viele Weiterleitungen.');rawUrl=new URL(r.location,url).href;continue}
    if(r.status>=400)throw new HttpError(502,`Die Seite antwortet mit Fehler ${r.status}.`);
    if(!/^(text\/html|application\/xhtml\+xml|text\/plain)/i.test(r.type))throw new HttpError(415,'Das ist keine HTML-Seite.');
    return{url:url.href,html:r.body};
  }
}

function once(url,allowPrivate){
  return new Promise((resolve,reject)=>{
    const mod=url.protocol==='https:'?https:http;let done=false;const fail=(s,m)=>{if(!done){done=true;reject(new HttpError(s,m))}};
    const lookup=(hostname,opts,cb)=>dns.lookup(hostname,{all:true,verbatim:true},(err,addrs)=>{   // jede Adresse prüfen, die wir wirklich nutzen
      if(err)return cb(err);
      if(!allowPrivate&&addrs.some(a=>isBlockedIp(a.address)))return cb(Object.assign(new Error('blocked'),{code:'BLOCKED'}));
      if(opts&&opts.all)cb(null,addrs);else cb(null,addrs[0].address,addrs[0].family)});
    const req=mod.request({protocol:url.protocol,hostname:url.hostname.replace(/^\[|\]$/g,''),port:url.port||undefined,path:url.pathname+url.search,method:'GET',lookup,
      headers:{'User-Agent':'TemplateCreatorBot/0.1 (Seitenanalyse auf Wunsch des Inhabers)','Accept':'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1','Accept-Encoding':'gzip, deflate, br','Accept-Language':'de,en;q=0.5'}},res=>{
      const loc=res.headers.location;if([301,302,303,307,308].includes(res.statusCode)){res.resume();done=true;return resolve({status:res.statusCode,location:loc})}
      const ch=[];let n=0;
      res.on('data',d=>{n+=d.length;if(n>MAX_BYTES){fail(413,'Die Seite ist zu groß (max. 2 MB).');req.destroy()}else ch.push(d)});
      res.on('error',()=>fail(502,'Verbindung abgebrochen.'));
      res.on('end',()=>{if(done)return;try{
        let buf=Buffer.concat(ch);const enc=String(res.headers['content-encoding']||'').toLowerCase(),o={maxOutputLength:MAX_BYTES};
        if(enc==='gzip')buf=zlib.gunzipSync(buf,o);else if(enc==='deflate')buf=zlib.inflateSync(buf,o);else if(enc==='br')buf=zlib.brotliDecompressSync(buf,o);else if(enc&&enc!=='identity')return fail(415,'Unbekannte Kompression.');
        const type=String(res.headers['content-type']||''),cs=/charset=([\w-]+)/i.exec(type)?.[1]||/<meta[^>]+charset=["']?([\w-]+)/i.exec(buf.subarray(0,2048).toString('latin1'))?.[1]||'utf-8';
        let body;try{body=new TextDecoder(cs).decode(buf)}catch{body=buf.toString('utf8')}
        done=true;resolve({status:res.statusCode,type,body})}catch{fail(502,'Antwort nicht lesbar (zu groß oder beschädigt).')}});
    });
    req.setTimeout(TIMEOUT,()=>{fail(504,'Die Seite antwortet nicht rechtzeitig.');req.destroy()});
    req.on('error',e=>fail(e.code==='BLOCKED'?400:502,e.code==='BLOCKED'?'Diese Adresse ist nicht erreichbar (interne Adresse).':(e.code==='ENOTFOUND'?'Adresse nicht gefunden.':'Die Seite ist nicht erreichbar.')));
    req.end();
  });
}


// Frameset-Seiten: Der Inhalt steht in den Teilseiten. Wir laden sie mit denselben Schutzregeln (jede Adresse wird
// wie ein eigener Abruf geprüft), nur von derselben Domain, höchstens 6 Teilseiten, insgesamt höchstens 1,5 MB.
export async function fetchPageFull(rawUrl,opts={}){
  const first=await fetchPage(rawUrl,opts);
  if(!/<frameset\b/i.test(first.html))return first;
  const base=new URL(first.url),srcs=[];
  for(const m of first.html.matchAll(/<frame\b[^>]*?\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)){
    const raw=(m[1]??m[2]??m[3]??'').trim();if(!raw)continue;
    let u;try{u=new URL(raw,base)}catch{continue}
    if(!['http:','https:'].includes(u.protocol)||u.hostname!==base.hostname)continue;
    if(!srcs.includes(u.href))srcs.push(u.href);
    if(srcs.length>=6)break;
  }
  const parts=[];let total=first.html.length;
  for(const u of srcs){
    try{const r=await fetchPage(u,opts);total+=r.html.length;if(total>1_500_000)break;
      const b=/<body\b[^>]*>([\s\S]*?)(?:<\/body>|$)/i.exec(r.html);
      parts.push(`<div data-frame="${u.replace(/"/g,'')}">`+(b?b[1]:r.html.replace(/<head\b[\s\S]*?<\/head>/i,''))+'</div>')}
    catch{/* eine Teilseite fehlt: die übrigen zählen trotzdem */}
  }
  if(!parts.length)return first;
  const head=/<head\b[\s\S]*?<\/head>/i.exec(first.html)?.[0]||'',nf=/<noframes\b[^>]*>([\s\S]*?)<\/noframes>/i.exec(first.html)?.[1]||'';
  return{url:first.url,html:`<html>${head}<body>${parts.join('\n')}${nf?'<div data-noframes>'+nf+'</div>':''}</body></html>`,frames:parts.length};
}
