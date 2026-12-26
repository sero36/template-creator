// Import einer feindlichen Fremdseite: Skripte, Event-Handler, javascript:-Bild/-Link, </script> im Text dürfen nie wirken.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1300,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>{errs.push('DIALOG');d.dismiss()});
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const X='<img src=x onerror=window.__pwn=1>';
const bad=`<html><head><title>Böse GmbH ${X}</title><meta name="description" content="&lt;svg onload=window.__pwn=2&gt; Beschreibung"><link rel="icon" href="javascript:window.__pwn=3"><meta property="og:image" content="javascript:window.__pwn=4"></head><body onload="window.__pwn=5"><script>window.__pwn=6</script><nav><a href="javascript:window.__pwn=7">Start</a><a href="/kontakt">Kontakt</a></nav><h1>Willkommen ${X}</h1><img src="javascript:window.__pwn=8" alt="logo"><img src="data:text/html,<script>parent.__pwn=9</script>"><p>Über uns "></script><script>window.__pwn=10</script></p><a href="jav&#x61;script:window.__pwn=11">x</a><a href="&#106;avascript:window.__pwn=12">y</a><a href=" \tJaVa\nScript:window.__pwn=13">z</a><img src="&#x6a;avascript:window.__pwn=14"><footer>© ${X}</footer></body></html>`;
const html=await p.evaluate(h=>{runImport(h,'https://boese.example/');return TC.exportHtml()},bad);
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));q.on('dialog',d=>{errs.push('DIALOG');d.dismiss()});await q.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));await q.goto('http://tc.test/');await q.waitForTimeout(600);
ok('Seite enthält Inhalt aus dem Import',await q.evaluate(()=>/Böse GmbH|Willkommen/.test(document.body.textContent)));
ok('kein Element mit Event-Handler',await q.evaluate(()=>!document.querySelector('[onerror],[onload],[onclick]')));
ok('kein javascript:/data:text/html in src/href',await q.evaluate(()=>![...document.querySelectorAll('[src],[href]')].some(e=>/^(javascript:|data:text\/html)/i.test((e.getAttribute('src')||e.getAttribute('href')||'').replace(/[\u0000-\u0020]/g,'')))));
ok('nichts ausgeführt (window.__pwn)',await q.evaluate(()=>window.__pwn===undefined));
ok('keine JS-Fehler/Dialoge '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
