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
console.log('eingebettet:',list.length,'Branchen =',list.length*4,'Templates,',(js.length/1024).toFixed(0),'KB');
