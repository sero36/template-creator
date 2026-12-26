// Studio-Recherche mit bösartiger KI-Antwort (Stub): HTML in Titel/Adresse/Telefon, javascript:-Quellen, falsche Typen.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1400,height:900}});
await ctx.addInitScript(()=>{const f=async()=>({});f.json=async()=>({branche:'zahnarzt',sicher:true,titel:'<img src=x onerror=window.__pwn=1>Praxis',unter:'<script>window.__pwn=2<\/script>Unter',adresse:'"><img src=x onerror=window.__pwn=3>',telefon:'"><svg onload=window.__pwn=4> +49 176 123',fakten:['<b onmouseover=window.__pwn=5>x</b>',42,null],quellen:['javascript:window.__pwn=6','https://ok.example/seite','http://unsicher.example']});window.claude={use:async n=>n==='sample'?f:null}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
await p.click('#stuBtn');await p.click('[data-t=vorl]');await p.fill('#kfirma','Testfirma');await p.fill('#kdesc','Zahnreinigung');await p.click('#kai');await p.waitForSelector('#kmatch [data-ai]',{timeout:5000});
ok('Studio-Anzeige: kein eingeschleustes Element',await p.evaluate(()=>!document.querySelector('#kmatch [onerror],#kmatch [onload],#kmatch [onmouseover],#kmatch script')));
ok('Quellen: nur https-Links, kein javascript:/http:',await p.evaluate(()=>{const a=[...document.querySelectorAll('#kmatch a')].map(x=>x.getAttribute('href'));return a.length===1&&a[0]==='https://ok.example/seite'}));
await p.click('#kmatch [data-ai]');await p.waitForTimeout(300);
const html=await p.evaluate(()=>TC.exportHtml());
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/');await q.waitForTimeout(500);
ok('Einschleusversuch kam auf der Seite an (als sichtbarer Text)',await q.evaluate(()=>/<img src=x/.test(document.body.textContent)));
ok('Seite: kein eingeschleustes Element',await q.evaluate(()=>!document.querySelector('[onerror],[onload],[onmouseover]')&&![...document.querySelectorAll('script')].some(s=>!/json/.test(s.type)&&/__pwn/.test(s.textContent))));
ok('Eingebettete Daten bleiben Daten (JSON-Block nicht ausbrechbar, keine zusätzlichen Skriptblöcke aus Text)',await q.evaluate(()=>[...document.querySelectorAll('script')].every(s=>/json/.test(s.type)||!/pwn/.test(s.textContent))&&!/<script>window/.test(document.body.innerHTML)));
ok('Seite: Skript nicht ausgeführt',await q.evaluate(()=>window.__pwn===undefined));
ok('Seite: keine javascript:-Links, tel:-Link nur Ziffern',await q.evaluate(()=>[...document.querySelectorAll('a[href]')].every(a=>!/^\s*javascript:/i.test(a.getAttribute('href'))&&(!/^tel:/i.test(a.getAttribute('href'))||/^tel:\+?[0-9]+$/.test(a.getAttribute('href'))))));
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
