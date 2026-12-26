const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
const h=await p.evaluate(()=>{TC.load(katDoc(TC_KAT.find(s=>s.id==='elektriker'),'klassisch'));return TC.exportHtml()});
for(const [w,exp] of [[390,true],[1280,false]]){const c=await b.newContext({viewport:{width:w,height:800}});await c.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:h}));const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/');
const v=await q.evaluate(()=>{const a=document.querySelector('#callfab');return a?{h:a.getAttribute('href'),vis:a.offsetParent!==null||getComputedStyle(a).position==='fixed'&&getComputedStyle(a).display!=='none'}:null});
ok('Breite '+w+': Anruf-Knopf '+(exp?'sichtbar mit tel-Link':'ausgeblendet'),!!v&&/^tel:\+?\d{6,}$/.test(v.h)&&v.vis===exp)}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close()})();
