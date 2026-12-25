// Bettet katalog/branchen/*.json in index.html ein (zwischen den Markern). Aufruf: node tools/bauen.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {pruefe} from './pruefe_branche.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),dir=path.join(root,'katalog/branchen');
const list=fs.readdirSync(dir).filter(f=>f.endsWith('.json')).sort().map(f=>{const j=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8')),r=pruefe(j,f);if(r.e.length){console.error('FEHLER',f,r.e);process.exit(1)}return j});
const ids=new Set();for(const j of list){if(ids.has(j.id)){console.error('doppelte id',j.id);process.exit(1)}ids.add(j.id)}
const js=JSON.stringify(list).replace(/</g,'\\u003c');
const f=path.join(root,'index.html');let h=fs.readFileSync(f,'utf8');
const a='<script type="application/json" id="katalogdaten">',i=h.indexOf(a);if(i<0){console.error('Marker fehlt');process.exit(1)}
const e=h.indexOf('</script>',i);h=h.slice(0,i+a.length)+js+h.slice(e);fs.writeFileSync(f,h);
const md=path.join(root,'katalog/motive');let mot={};if(fs.existsSync(md))for(const f2 of fs.readdirSync(md).filter(f=>f.endsWith('.svg')).sort()){const t=fs.readFileSync(path.join(md,f2),'utf8').trim();if(/<script|<style|href="(?!#)|xlink:href="(?!#)|<image|\son\w+=/i.test(t)){console.error('Motiv unzulässig:',f2);process.exit(1)}mot[f2.replace('.svg','')]=t}
{const m1='<script type="application/json" id="motivdaten">',j1=h.indexOf(m1);if(j1<0){console.error('Marker motivdaten fehlt');process.exit(1)}const e1=h.indexOf('</script>',j1);h=h.slice(0,j1+m1.length)+JSON.stringify(mot).replace(/</g,'\\u003c')+h.slice(e1);fs.writeFileSync(f,h)}
console.log('Motive:',Object.keys(mot).length);console.log('eingebettet:',list.length,'Branchen =',list.length*4,'Templates,',(js.length/1024).toFixed(0),'KB');
