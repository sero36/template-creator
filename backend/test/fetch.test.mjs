import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import zlib from 'node:zlib';
import {createApp} from '../server.mjs';
import {isBlockedIp,fetchPage} from '../src/fetchpage.mjs';

const KEY='k'.repeat(30);
test('isBlockedIp: interne, Loopback, Link-Local, Cloud-Metadaten, IPv6-Varianten blockiert; öffentliche erlaubt',()=>{
  for(const ip of ['127.0.0.1','10.1.2.3','172.16.0.1','172.31.255.255','192.168.1.1','169.254.169.254','0.0.0.0','100.64.0.1','224.0.0.1','255.255.255.255','::1','::','fe80::1','fc00::1','fd12:3456::1','::ffff:127.0.0.1','::ffff:7f00:1','::ffff:10.0.0.1','64:ff9b::1','ff02::1','kein-ip'])assert.equal(isBlockedIp(ip),true,ip);
  for(const ip of ['8.8.8.8','93.184.216.34','172.15.0.1','172.32.0.1','1.1.1.1','2606:4700:4700::1111'])assert.equal(isBlockedIp(ip),false,ip);
});

async function target(handler){const s=http.createServer(handler);await new Promise(r=>s.listen(0,'127.0.0.1',r));return{s,url:`http://127.0.0.1:${s.address().port}`,close:()=>new Promise(r=>s.close(r))}}
async function boot(extra={}){
  const app=createApp({dbPath:':memory:',studioKey:KEY,secret:'s'.repeat(40),...extra});await new Promise(r=>app.server.listen(0,'127.0.0.1',r));
  const base=`http://127.0.0.1:${app.server.address().port}`;
  return{app,base,post:(url,key=KEY)=>fetch(base+'/api/studio/fetch',{method:'POST',headers:{'content-type':'application/json',...(key?{authorization:'Bearer '+key}:{})},body:JSON.stringify({url})}).then(async r=>({status:r.status,j:await r.json()}))};
}

test('Abruf: Schlüssel Pflicht; interne Adressen/Schemas/Ports abgelehnt (Standard)',async t=>{
  const S=await boot();t.after(()=>S.app.close());
  assert.equal((await S.post('https://example.com',null)).status,401);
  for(const u of ['http://127.0.0.1/','http://localhost/','http://169.254.169.254/latest/meta-data/','http://[::1]/','http://10.0.0.5/','file:///etc/passwd','ftp://x.example/','https://user:pw@example.com/','http://example.com:22/','http://intern.local/','nicht gültig ::'])
    assert.equal((await S.post(u)).status,400,u);
});

test('Abruf: HTML wird geladen (Weiterleitung, gzip, Zeichensatz); Nicht-HTML und Übergröße abgelehnt',async t=>{
  const T=await target((req,res)=>{
    if(req.url==='/a'){res.writeHead(302,{Location:'/b'});return res.end()}
    if(req.url==='/b'){const z=zlib.gzipSync('<html><title>Café ä</title><h1>Hallo</h1></html>');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Content-Encoding':'gzip'});return res.end(z)}
    if(req.url==='/latin'){res.writeHead(200,{'Content-Type':'text/html; charset=iso-8859-1'});return res.end(Buffer.from('<h1>Grüße</h1>','latin1'))}
    if(req.url==='/json'){res.writeHead(200,{'Content-Type':'application/json'});return res.end('{}')}
    if(req.url==='/big'){res.writeHead(200,{'Content-Type':'text/html'});return res.end('x'.repeat(2_100_000))}
    if(req.url==='/loop'){res.writeHead(302,{Location:'/loop'});return res.end()}
    if(req.url==='/404'){res.writeHead(404);return res.end('nope')}
    res.writeHead(200,{'Content-Type':'text/html'});res.end('<p>ok</p>')});
  t.after(T.close);
  const S=await boot({allowPrivateFetch:true});t.after(()=>S.app.close());
  const ok=await S.post(T.url+'/a');assert.equal(ok.status,200,JSON.stringify(ok.j));assert.equal(ok.j.url,T.url+'/b');assert.match(ok.j.html,/Café ä/);
  assert.match((await S.post(T.url+'/latin')).j.html,/Grüße/);
  assert.equal((await S.post(T.url+'/json')).status,415);
  assert.equal((await S.post(T.url+'/big')).status,413);
  assert.equal((await S.post(T.url+'/loop')).status,400);
  assert.equal((await S.post(T.url+'/404')).status,502);
  assert.equal((await S.post('127.0.0.1:1/')).status,502,'nicht erreichbar');
});

test('Editor wird unter /studio ausgeliefert (mit eigener Schutz-Richtlinie)',async t=>{
  const S=await boot();t.after(()=>S.app.close());
  const r=await fetch(S.base+'/studio');assert.equal(r.status,200);const h=await r.text();
  assert.match(h,/Template Creator/);assert.match(r.headers.get('content-security-policy'),/connect-src 'self'/);assert.match(r.headers.get('content-security-policy'),/frame-ancestors 'none'/);
});

test('Frameset: Teilseiten derselben Domain werden zusammengesetzt; fremde Domains, file: und mehr als 6 ignoriert',async t=>{
  const T=await target((req,res)=>{res.writeHead(200,{'Content-Type':'text/html'});
    if(req.url==='/start.html')return res.end('<html><head><title>Test-Firma GmbH</title></head><frameset rows="20%,*"><frame src="oben.html"><frame src=\'main.html\'><frame src="http://fremd.example/x.html"><frame src="file:///etc/passwd"><noframes><body><a href="/a">Leistungen</a></body></noframes></frameset></html>');
    if(req.url==='/oben.html')return res.end('<html><body><h1>Willkommen</h1></body></html>');
    if(req.url==='/main.html')return res.end('<html><body><h2>Vermessung</h2><p>Wir messen Gelände und Gebäude genau und schnell für Bauherren.</p></body></html>');
    res.end('<p>?</p>')});
  t.after(T.close);
  const S=await boot({allowPrivateFetch:true});t.after(()=>S.app.close());
  const r=await S.post(T.url+'/start.html');assert.equal(r.status,200,JSON.stringify(r.j));
  assert.match(r.j.html,/Willkommen/);assert.match(r.j.html,/Vermessung/);assert.match(r.j.html,/Leistungen/);assert.match(r.j.html,/<title>Test-Firma GmbH<\/title>/);
  assert.doesNotMatch(r.j.html,/fremd\.example|etc\/passwd/);
  const plain=await S.post(T.url+'/main.html');assert.doesNotMatch(plain.j.html,/data-frame/);
});
