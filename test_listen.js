// Listen-Editor (Zeilen statt Text), Skizze, Einklappen des Inspektors, Menü überlappt Marke nicht
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);const errs=[];
const url='file://'+path.join(__dirname,'index.html');
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));await p.goto(url);
await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='kfz-gutachter'),'klassisch'));sel=doc.blocks.find(x=>x.type==='anfrage').id;draw()});
const n0=await p.evaluate(()=>document.querySelectorAll('#insp .lr').length);ok('Formularfelder als Zeilen ('+n0+')',n0>=5&&await p.evaluate(()=>!document.querySelector('#insp textarea[data-k=felder]')));
const f0=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder);
await p.click('#insp .led .la');const n1=await p.evaluate(()=>document.querySelectorAll('#insp .lr').length);
ok('Zeile hinzufügen ('+n1+')',n1===n0+1);
await p.fill('#insp .lr:last-child .lc input:not([type=checkbox])','Werkstatt');
let f1=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder);ok('Neues Feld im Text gespeichert',/Werkstatt\|text/.test(f1));
await p.click('#insp .lr:last-child .ld');f1=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder);ok('Zeile löschen',!/Werkstatt/.test(f1)&&f1===f0);
// Verschieben per Pfeiltaste
await p.focus('#insp .lr:nth-child(2) .lg');await p.keyboard.press('ArrowUp');
let f2=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder.split(';')[0]);const a2=f0.split(';')[1];ok('Zeile nach oben per Pfeiltaste ('+f2+')',f2===a2);
// Verschieben per Ziehen am Griff
const g=await p.evaluate(()=>{const e=document.querySelector('#insp .lr:nth-child(1) .lg').getBoundingClientRect();const e3=document.querySelector('#insp .lr:nth-child(3)').getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2,e3.y+e3.height/2+10]});
const before=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder.split(';')[0]);
await p.mouse.move(g[0],g[1]);await p.mouse.down();await p.mouse.move(g[0],g[2],{steps:10});await p.mouse.up();
const after=await p.evaluate(()=>doc.blocks.find(x=>x.type==='anfrage').props.felder.split(';'));ok('Zeile per Ziehen verschoben ('+before+' nicht mehr oben)',after[0]!==before&&after.includes(before));
// Öffnungszeiten-Spalten
await p.evaluate(()=>{sel=doc.blocks.find(x=>x.type==='oeffnung').id;draw()});
ok('Öffnungszeiten: je Zeile Tage und Zeiten',await p.evaluate(()=>document.querySelectorAll('#insp .lr .lc input').length>=2&&document.querySelector('#insp .lr .lc input').placeholder==='Tage'));
// Hilfetext + deutsche Beschriftung
await p.evaluate(()=>{sel=doc.blocks.find(x=>x.type==='nav').id;draw()});
const h=await p.evaluate(()=>document.querySelector('#insp .bhelp').textContent+'|'+[...document.querySelectorAll('#insp .field label')].map(l=>l.textContent).join(','));
ok('Navigation erklärt, Felder deutsch ('+h.slice(0,50)+')',/Menüleiste/.test(h)&&/Name oben links/.test(h)&&!/\bmarke\b/.test(h.split('|')[1]));
// Menü liegt nicht über dem nächsten Baustein
const ov=await p.evaluate(()=>{const n=document.querySelector('#page .nav'),pos=getComputedStyle(n).position;return pos});ok('Navigation überlappt nicht (position '+ov+')',ov!=='sticky'&&ov!=='fixed');
// Einklappen
await p.click('#inspMin');let vis=await p.evaluate(()=>[getComputedStyle(document.querySelector('aside.r')).display,getComputedStyle(document.querySelector('#inspMini')).display]);ok('Einklappen: Inspektor weg, Leiste unten ('+vis+')',vis[0]==='none'&&vis[1]!=='none');
await p.click('#inspMini');vis=await p.evaluate(()=>getComputedStyle(document.querySelector('aside.r')).display);ok('Wieder öffnen',vis==='block');
// Skizze
await p.evaluate(()=>document.getElementById('skzBtn').click());const nb=await p.evaluate(()=>document.querySelectorAll('.skb').length),ovl=await p.evaluate(()=>{const a=[...document.querySelectorAll('.skb')].map(e=>e.getBoundingClientRect());return a[0].bottom>a[1].top&&a[0].left<a[1].right});
ok('Skizze: ein Kasten je Baustein, anfangs überlappend ('+nb+')',nb===(await p.evaluate(()=>doc.blocks.length))&&ovl);
const bx=await p.evaluate(()=>{const e=[...document.querySelectorAll('.skb')].pop().getBoundingClientRect(),c=document.getElementById('skzC').getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/3,c.y+3]});
await p.mouse.move(bx[0],bx[1]);await p.mouse.down();await p.mouse.move(bx[0],bx[2],{steps:8});await p.mouse.up();
{const e=await p.evaluate(()=>{const r=[...document.querySelectorAll('.skb')][3].getBoundingClientRect();return[r.x+30,r.y+4]});await p.mouse.move(e[0],e[1]);await p.mouse.down();await p.mouse.up()}
const rz=await p.evaluate(()=>{const e=[...document.querySelectorAll('.skb')][3],q=e.querySelector('.rz').getBoundingClientRect(),w0=e.getBoundingClientRect().width;return[q.x+q.width/2,q.y+q.height/2,w0]});
await p.mouse.move(rz[0],rz[1]);await p.mouse.down();await p.mouse.move(rz[0]-80,rz[1],{steps:6});await p.mouse.up();
const w1=await p.evaluate(()=>[...document.querySelectorAll('.skb')][3].getBoundingClientRect().width);ok('Skizze: Größe änderbar ('+Math.round(rz[2])+'→'+Math.round(w1)+')',w1<rz[2]-40);
await p.click('#skzOk');const first=await p.evaluate(()=>doc.blocks[0].type);ok('Skizze übernommen: letzter Baustein jetzt oben ('+first+')',first==='footer');
ok('keine JS-Fehler ('+errs.join('|')+')',errs.length===0);
console.log(r.join('\n'));await b.close()})();
