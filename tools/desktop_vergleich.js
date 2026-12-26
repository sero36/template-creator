// Vergleicht die Desktop-Bilder in bewertung/bilder mit der gespeicherten Basis (Prüfsummen).
// node tools/desktop_vergleich.js          -> vergleichen
// node tools/desktop_vergleich.js --basis  -> aktuellen Stand als Basis speichern
const fs=require('fs'),cr=require('crypto'),path=require('path');
const dir=path.join(__dirname,'..','bewertung','bilder'),bf=path.join(__dirname,'..','bewertung','desktop_basis.json');
const now={};for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('_desktop.png')).sort())now[f]=cr.createHash('md5').update(fs.readFileSync(path.join(dir,f))).digest('hex');
if(process.argv.includes('--basis')){fs.writeFileSync(bf,JSON.stringify(now,null,1));console.log('Basis gespeichert:',Object.keys(now).length,'Bilder');process.exit(0)}
const base=JSON.parse(fs.readFileSync(bf,'utf8'));const diff=Object.keys(now).filter(k=>base[k]&&base[k]!==now[k]);
console.log(diff.length?'GEÄNDERT (Desktop): '+diff.join(', '):'Desktop unverändert ('+Object.keys(base).length+' Bilder)');
