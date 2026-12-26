const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const r=[],ok=(n,c)=>r.push((c?'OK     ':'FEHLER ')+n);
for(const w of [1000,1100,1300,1450,1600,1800,2200]){const p=await b.newPage({viewport:{width:w,height:700}});await p.goto('file://'+__dirname+'/index.html');await p.waitForTimeout(250);
const x=await p.evaluate(()=>{const h=document.querySelector('header');const els=[...h.querySelectorAll(':scope>*')].filter(e=>e.getBoundingClientRect().width>0&&!e.hidden);const rc=els.map(e=>[e.id||e.className||e.tagName,e.getBoundingClientRect()]);let ov=[];for(let i=0;i<rc.length;i++)for(let j=i+1;j<rc.length;j++){const a=rc[i][1],c=rc[j][1];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)ov.push(rc[i][0]+'×'+rc[j][0])}
return {ov,out:rc.filter(([n,q])=>q.right>innerWidth+1||q.left<-1).map(a=>a[0]),sw:h.scrollWidth-h.clientWidth,hh:Math.round(h.getBoundingClientRect().height),bodyOver:document.documentElement.scrollWidth-innerWidth}});
ok(`Kopfzeile ${w}px: keine Überdeckung, nichts abgeschnitten (Höhe ${x.hh}) ${JSON.stringify(x.ov)} ${JSON.stringify(x.out)}`,!x.ov.length&&!x.out.length&&x.sw<=1&&x.bodyOver<=1);await p.close()}
console.log(r.join('\n'));await b.close()})();
