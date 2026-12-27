// Prüft JEDES Katalog-Template (Branche x 4 Varianten) automatisch. Ergebnis: Zahlen je Kriterium, kein Eigenlob.
const {chromium}=require('playwright');const path=require('path');
const ONLY=process.env.ONLY;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load|net::/.test(m.text())&&errs.push(m.text()));
await p.goto('file://'+path.join(__dirname,'index.html'));
const specs=await p.evaluate(()=>window.TC_KAT.map(s=>s.id));
const V=['klassisch','bold','minimal','glas'];
const F={ // Kriterium -> Anzahl Fehler
 Aufbau:[],Handy:[],Desktop:[],Kontrast:[],Tippziele:[],Formulare:[],Admin:[],Konsole:[],Inhalt:[]};
let n=0;let page2,cur='';const e2=[];
const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.route('http://tc.test/**',r=>r.fulfill({contentType:'text/html; charset=utf-8',body:cur}));
const fresh=async html=>{if(page2)await page2.close();cur=html;page2=await ctx.newPage();page2.on('pageerror',e=>e2.push(e.message));page2.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load|net::/.test(m.text())&&e2.push(m.text()));await page2.goto('http://tc.test/x?'+Math.random())};
const fail=(k,id,v,t)=>F[k].push(id+'/'+v+': '+t);
for(const id of specs){if(ONLY&&!ONLY.split(',').includes(id))continue;
 for(const v of V){n++;
  let html;try{html=await p.evaluate(([id,v])=>{const sp=TC_KAT.find(s=>s.id===id),d=katDoc(sp,v);TC.load(d);const o=TC.doc;if(!o||o.blocks.length<6)throw Error('zu wenige Bausteine: '+(o&&o.blocks.length));if(o.variante!==v)throw Error('Variante nicht übernommen');const kb=sp.kern.concat(v==='klassisch'?Object.entries(sp.zusatz||{}).map(([k,p])=>[k,p]):[]);for(const [ty,pr] of kb){const bl=o.blocks.find(b=>b.type===ty);if(!bl)throw Error('Baustein fehlt: '+ty);for(const [kk,vv] of Object.entries(pr))if(typeof vv==='string'&&bl.props[kk]!==vv)throw Error('Inhalt verändert/abgeschnitten: '+ty+'.'+kk)}if(!o.akzent)throw Error('Akzent fehlt');return TC.exportHtml()},[id,v])}catch(e){fail('Aufbau',id,v,e.message.slice(0,120));continue}
  // Inhalt
  const txt=html.replace(/<script[\s\S]*?<\/script>/g,' ').replace(/<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ');
  if(/lorem|platzhalter|produkt [abc]\b|musterstra/i.test(txt))fail('Inhalt',id,v,'Platzhaltertext');
  if(txt.replace(/\s+/g,' ').length<1500)fail('Inhalt',id,v,'zu wenig Text');
  // Handy
  e2.length=0;await fresh(html);
  const m=await page2.evaluate(()=>{const de=document.documentElement,over=de.scrollWidth-de.clientWidth;
   const small=[...document.querySelectorAll('.page button:not([hidden]),.page a.btn1,.page a.btn2,.page .slot,.page input:not([type=checkbox]),.page select,.page textarea')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<40||r.width<40)}).length;
   const sel=[...document.querySelectorAll('.page *')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible'&&e.children.length===0&&e.getBoundingClientRect().right>innerWidth+1).length;
   const h=document.querySelector('.page h1');return{over,small,sel,h1:h?h.getBoundingClientRect().right:0,w:innerWidth}});
  if(m.over>1)fail('Handy',id,v,'horizontal scrollbar +'+m.over+'px');if(m.sel)fail('Handy',id,v,m.sel+' Elemente ragen heraus');if(m.h1>m.w)fail('Handy',id,v,'Überschrift ragt heraus');
  if(m.small>0)fail('Tippziele',id,v,m.small+' Elemente < 40 px');
  // Kontrast: Haupttext/Hintergrund und Knopf
  const k=await page2.evaluate(()=>{const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);const a=m.slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]},cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
   const pg=document.querySelector('.page'),cs=getComputedStyle(pg);const bg=cs.backgroundColor,res={};
   res.text=cr(cs.color,bg);const mu=document.querySelector('.page .card p, .page p');if(mu)res.muted=cr(getComputedStyle(mu).color,bg);
   const bt=document.querySelector('.page .btn1');if(bt){const bs=getComputedStyle(bt);let bgc=bs.backgroundColor;if(/rgba\(0, 0, 0, 0\)|transparent/.test(bgc)||bs.backgroundImage!=='none'){const g=bs.backgroundImage.match(/rgb\([^)]+\)/g);if(g)res.btn=Math.min(...g.map(c=>cr(bs.color,c)))}else res.btn=cr(bs.color,bgc)}
   return res});
  if(k.text<7)fail('Kontrast',id,v,'Text '+k.text.toFixed(1));if(k.muted&&k.muted<4.5)fail('Kontrast',id,v,'Nebentext '+k.muted.toFixed(1));if(k.btn&&k.btn<4.5)fail('Kontrast',id,v,'Knopf '+k.btn.toFixed(1));
  // Desktop
  await page2.setViewportSize({width:1280,height:900});await page2.waitForTimeout(30);
  const d=await page2.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);if(d>1)fail('Desktop',id,v,'horizontal +'+d);
  // Formulare + Admin (nur einmal je Branche, Variante klassisch, sonst zu langsam; Varianten teilen die Logik)
  if(v==='klassisch'){
   await page2.setViewportSize({width:390,height:844});
   const fr=await page2.evaluate(async()=>{const out={forms:0,ok:0,msgs:[],termin:0,dbl:null};
    const sleep=ms=>new Promise(r=>setTimeout(r,ms));
    // Anfragen
    for(const f of [...document.querySelectorAll('form[data-fc=anfrage]')]){out.forms++;
     for(const el of f.querySelectorAll('[data-l]')){const t=el.dataset.t;if(t==='datei')continue;if(el.tagName==='SELECT'){el.selectedIndex=1;continue}el.value=t==='email'?'test@example.org':t==='tel'?'0221 123456':t==='date'?(/unfall|geburt|schaden|vorfall|ereignis|kauf|rechnung|zulassung/i.test(el.dataset.l)?'2024-05-06':new Date(Date.now()+864e5*(/abreise|rückgabe|ende|bis/i.test(el.dataset.l)?7:5)).toISOString().slice(0,10)):t==='time'?'10:00':t.startsWith('number')?(el.min||'3'):'Testeingabe';el.dispatchEvent(new Event('input',{bubbles:true}))}
     {const ad=f.querySelector('[name=adr]');if(ad)ad.value='Hafenstraße 5, 24103 Kiel'}{const ti=f.querySelector('[name=tier]');if(ti)ti.value='Hund'}f.querySelector('[name=dsgvo]').checked=true;let tries=0;for(;;){f.requestSubmit();await sleep(120);const mt=f.querySelector('.fmsg').textContent;if(!f.querySelector('.fmsg.ok')&&/geschlossen|geöffnet/.test(mt)&&tries++<8){const di2=f.querySelector('[data-t=date]');if(di2){const nd=new Date(new Date(di2.value+'T12:00:00').getTime()+864e5).toISOString().slice(0,10);di2.value=nd}const tm2=f.querySelector('[data-t=time]'),mm=mt.match(/von (\d+:\d+) bis/);if(tm2&&mm)tm2.value=mm[1].padStart(5,'0');continue}break}if(f.querySelector('.fmsg.ok'))out.ok++;else out.msgs.push(f.querySelector('.fmsg').textContent)}
    // Termine
    for(const f of [...document.querySelectorAll('form[data-fc=termin]')]){out.forms++;out.termin++;
     const di=f.querySelector('[name=datum]');let day=null;for(let i=1;i<14;i++){const d=new Date(Date.now()+864e5*i).toISOString().slice(0,10);di.value=d;di.dispatchEvent(new Event('input',{bubbles:true}));if(f.querySelector('.slot:not(.off)')){day=d;break}}
     if(!day){out.msgs.push('kein freier Slot');continue}
     const slot=f.querySelector('.slot:not(.off)');slot.click();f.querySelector('[name=name]').value='Test Person';f.querySelector('[name=email]').value='t@example.org';{const ad=f.querySelector('[name=adr]');if(ad)ad.value='Hafenstraße 5, 24103 Kiel'}{const ti=f.querySelector('[name=tier]');if(ti)ti.value='Hund'}f.querySelector('[name=dsgvo]').checked=true;f.requestSubmit();await sleep(120);
     if(f.querySelector('.fmsg.ok')){out.ok++;di.value=day;di.dispatchEvent(new Event('input',{bubbles:true}));const again=[...f.querySelectorAll('.slot')].find(x=>x.dataset.t===slot.dataset.t);const ls=String(f.dataset.leist||'').split(';').map(x=>x.split('|')),le=f.querySelector('[name=leistung]'),sel=ls[+(le?le.value:0)]||[];out.kurs=!!sel[3];out.dbl=out.kurs?(!!again&&!again.disabled):(!!again&&again.disabled)}else out.msgs.push(f.querySelector('.fmsg').textContent)}
    // Buchung (Mietwagen)
    const bf=document.querySelector('form[data-fc=buchung]');if(bf){out.forms++;const a=new Date(Date.now()+864e5*3).toISOString().slice(0,10),c=new Date(Date.now()+864e5*5).toISOString().slice(0,10);bf.querySelector('[name=dsgvo]').checked=true;bf.querySelector('[name=name]').value='Test Person';bf.querySelector('[name=email]').value='t@example.org';const sl=bf.querySelector('[name=auto]');if(sl&&sl.options.length>1)sl.selectedIndex=1;bf.querySelector('[name=von]').value=a;bf.querySelector('[name=bis]').value=c;bf.requestSubmit();await sleep(100);if(bf.querySelector('.fmsg.ok'))out.ok++;else out.msgs.push(bf.querySelector('.fmsg').textContent)}
    return out});
   const shop=await page2.evaluate(()=>!!document.querySelector('[data-modus=shop]'));if(fr.forms===0&&!shop)fail('Formulare',id,v,'keine Funktion auf der Seite');
   if(fr.ok!==fr.forms)fail('Formulare',id,v,`${fr.ok}/${fr.forms} Formulare ok: ${fr.msgs.join(' | ').slice(0,140)}`);
   if(fr.termin&&fr.dbl!==true)fail('Formulare',id,v,'Doppelbuchung nicht verhindert');
   // Admin zeigt die Eingänge
   const ad=await page2.evaluate(async()=>{location.hash='#admin';await new Promise(r=>setTimeout(r,200));const a=document.getElementById('adm');if(!a||a.hidden)return{err:'Admin nicht sichtbar'};const pin=a.querySelector('#pin');if(pin){pin.value='1234';a.querySelector('#pinGo').click();await new Promise(r=>setTimeout(r,200))}
    const tabs=[...a.querySelectorAll('.tab')].map(x=>x.dataset.tab),rows=n=>{const t=[...a.querySelectorAll('.tab')].find(x=>x.dataset.tab===n);if(!t)return -1;t.click();return a.querySelectorAll('tbody tr').length};
    return{tabs,anf:rows('anfragen'),ter:rows('termine'),buch:rows('buchungen')}});
   if(ad.err)fail('Admin',id,v,ad.err);else{
    const need=(fr.forms-fr.termin-(await page2.evaluate(()=>document.querySelectorAll('form[data-fc=buchung]').length)));
    const hasA=await page2.evaluate(()=>document.querySelectorAll('form[data-fc=anfrage]').length),hasT=fr.termin,hasB=await page2.evaluate(()=>document.querySelectorAll('form[data-fc=buchung]').length);
    if(hasA&&!(ad.anf>=1))fail('Admin',id,v,'Anfrage kommt im Admin nicht an');if(hasT&&!(ad.ter>=1))fail('Admin',id,v,'Termin kommt im Admin nicht an');if(hasB&&!(ad.buch>=1))fail('Admin',id,v,'Buchung kommt im Admin nicht an')}
  }
  if(e2.length)fail('Konsole',id,v,e2[0].slice(0,100));
 }
}
if(errs.length)F.Konsole.push('Editor: '+errs[0]);
let bad=0;console.log('Templates geprüft:',n,'(Branchen:',specs.length+')');
for(const [k,v] of Object.entries(F)){console.log((v.length?'FEHLER ':'OK     ')+k+': '+(v.length?v.length+' Verstöße':'0 Verstöße'));v.slice(0,12).forEach(x=>console.log('    '+x));bad+=v.length}
console.log(bad?'GESAMT: '+bad+' Verstöße':'GESAMT: 0 Verstöße');await b.close();process.exit(bad?1:0)})();
