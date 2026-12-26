const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file://'+__dirname+'/index.html');const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
for(const id of ['elektriker','zahnarzt','restaurant']){
const h=await p.evaluate(id=>{TC.load(katDoc(TC_KAT.find(s=>s.id===id),'klassisch'));return TC.exportHtml()},id);
for(const [w,exp] of [[1280,true],[390,false]]){const c=await b.newContext({viewport:{width:w,height:800}});await c.route('http://tc.test/**',x=>x.fulfill({contentType:'text/html; charset=utf-8',body:h}));const q=await c.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto('http://tc.test/');await q.waitForTimeout(300);
const v=await q.evaluate(()=>{const a=document.querySelector('#navtel');if(!a)return null;const n=a.parentElement.getBoundingClientRect(),t=a.getBoundingClientRect();return{h:a.getAttribute('href'),t:a.textContent,vis:getComputedStyle(a).display!=='none',inside:t.right<=n.right+0.5&&t.left>=n.left&&t.height<60}});
ok(id+' Breite '+w+': Telefon im Kopf '+(exp?'sichtbar, innerhalb':'ausgeblendet'),!!v&&/^tel:\+?\d{6,}$/.test(v.h)&&/^Tel\. /.test(v.t)&&v.vis===exp&&(!exp||v.inside));await c.close()}}
ok('keine JS-Fehler '+errs.join('|'),!errs.length);console.log(r.join('\n'));await b.close();process.exit(r.some(x=>x.startsWith('FEHLER'))?1:0)})();
