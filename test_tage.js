// Öffnungszeiten per Prompt: Termin-Zeitfenster und Tageslogik (Bewertung 27 N2/N3)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+path.join(__dirname,'index.html'));
const sess=async(id,wuensche)=>{const html=await p.evaluate(i=>{TC.load(katDoc(TC_KAT.find(s=>s.id===i),'klassisch'));return TC.exportHtml()},id);const ctx=await b.newContext({viewport:{width:1200,height:900}});await ctx.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:html}));const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/#admin');await q.fill('#pin','1234');await q.click('#pinGo');await q.click('[data-tab=prompt]');
 const out=[];for(const w of wuensche){await q.fill('#prT',w);await q.click('[data-act=prPrev]');const m=(await q.locator('#prOut').innerText()).replace(/\s+/g,' ');if(!(await q.locator('#prDo').isVisible())){out.push(m);continue}await q.click('#prDo');await q.waitForTimeout(150);await q.click('[data-tab=prompt]');out.push(m)}
 const d=await q.evaluate(()=>{const k=Object.keys(localStorage).find(k=>/-doc$/.test(k));return JSON.parse(localStorage.getItem(k))});await ctx.close();return {d,out}};
const g=(d,t)=>d.blocks.find(x=>x.type===t);
{const {d}=await sess('zahnarzt',['Öffnungszeiten Mo-Do 8-18 Uhr, Fr 8-14 Uhr']);const t=g(d,'termin').props,o=g(d,'oeffnung').props.zeiten;
 ok('N2: Termin-Fenster bleibt sinnvoll ('+t.zeiten+' | '+o+')',/Mo.Do\|8–18/.test(o)&&/Fr\|8–14/.test(o)&&String(t.zeiten).split(',').every(x=>+x.split(':')[0]<14)&&String(t.zeiten).split(',').length>=4)}
{const {d}=await sess('zahnarzt',['Freitag 9-14 Uhr']);const o=g(d,'oeffnung').props.zeiten;const fr=o.split(';').filter(x=>/^Fr/.test(x));ok('N2: „Freitag 9–14“ ergibt genau eine Fr-Zeile ('+o+')',fr.length===1&&/9–14/.test(fr[0]))}
{const {d}=await sess('yoga-studio',['Mittwoch geschlossen']);const L=String(g(d,'termin').props.leistungen);ok('N3: Kurse am Mittwoch entfernt ('+L.slice(0,120)+')',!/Mi \d/.test(L)&&/Mo \d/.test(L))}
{const {d,out}=await sess('friseur',['Ändere die E-Mail-Adresse auf info@salon-test.de']);const ad=g(d,'oeffnung').props.adresse,ft=g(d,'footer').props.text;ok('N8: E-Mail ändert nicht die Straßenadresse ('+ad+' | '+ft.slice(-40)+')',!/@/.test(ad)&&/info@salon-test\.de/.test(ft))}
ok('keine JS-Fehler '+errs.join('|'),errs.length===0);console.log(r.join('\n'));await b.close()})();
