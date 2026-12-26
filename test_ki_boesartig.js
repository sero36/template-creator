// Bösartige KI-Antwort (Stub): HTML-Einschleusung, javascript:-Links, Operationsflut, Müll. Nichts davon darf auf der Seite wirken.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.join(__dirname,'index.html'));const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const html=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='zahnarzt'),'klassisch'));return TC.exportHtml()});
const ctx=await b.newContext({viewport:{width:1200,height:900}});
await ctx.addInitScript(()=>{window.__mode=+(localStorage.getItem('m')||0);const f=async()=>({});f.json=async(pr)=>{const m=pr.match(/Aktuelle Bausteine \(JSON\): (\[.*?\])\. Erlaubte/);const bl=m?JSON.parse(m[1]):[];const ops=[];
 for(const b of bl)for(const k of Object.keys(b.props))ops.push({op:'set',type:b.type,prop:k,value:/link|href|url|ziel|mail|tel/i.test(k)?'javascript:window.__pwn=1':'<img src=x onerror=window.__pwn=1><script>window.__pwn=2<\/script>'});
 if(window.__mode===1)return {ops:'kein Array'};if(window.__mode===2)return null;if(window.__mode===3)return {ops:[{op:'add',type:'__proto__'},{op:'set',type:'hero',prop:'__proto__',value:'x'},{op:'remove',type:'nav'},{op:'remove',type:'footer'},5,null,'x']};return {ops}};
 window.claude={use:async n=>n==='sample'?f:null}});
await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:html}));
const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));
const open=async()=>{await q.goto('http://tc.test/#admin');if(await q.locator('#pin').count()){await q.fill('#pin','1234');await q.click('#pinGo')}await q.click('[data-tab=prompt]');await q.fill('#prT','Bitte mach die Seite freundlicher und wärmer');await q.click('[data-act=prPrev]');await q.waitForFunction(()=>/KI|verworfen|nicht/.test(document.querySelector('#prOut').innerText),null,{timeout:5000}).catch(()=>{})};
await open();
const o=await q.locator('#prOut').innerText();ok('Vorschau erscheint, höchstens 6 Operationen übernommen',(o.match(/→|verworfen/g)||[]).length<=6);
if(await q.locator('#prDo').count()){await q.click('#prDo');await q.waitForTimeout(200)}
await q.goto('http://tc.test/');await q.waitForTimeout(300);
ok('Einschleusversuch kam an (als Text sichtbar, nicht als HTML)',await q.evaluate(()=>/<img src=x/.test(document.body.textContent)));
ok('kein eingeschleustes Element mit onerror',await q.evaluate(()=>!document.querySelector('[onerror]')&&!document.querySelector('script:not([src])[data-x]')));
ok('Skript aus der KI-Antwort wurde nicht ausgeführt',await q.evaluate(()=>window.__pwn===undefined));
ok('kein javascript:-Link',await q.evaluate(()=>![...document.querySelectorAll('a[href]')].some(a=>/^\s*javascript:/i.test(a.getAttribute('href')))));
for(const mode of [1,2,3]){await q.evaluate(m=>{localStorage.setItem('m',m)},mode);await q.goto('http://tc.test/#admin');await q.click('[data-tab=prompt]');await q.fill('#prT','Bitte mach die Seite freundlicher und wärmer');await q.click('[data-act=prPrev]');await q.waitForTimeout(400)}
await q.evaluate(()=>localStorage.removeItem('m'));await q.goto('http://tc.test/');ok('Seite nach Müll-Antworten noch intakt (Kopf und Fußzeile)',await q.evaluate(()=>!!document.querySelector('.nav')&&!!document.querySelector('.foot,footer')));
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
