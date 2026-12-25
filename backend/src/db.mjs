import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';

const SCHEMA=`
PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS sites(id INTEGER PRIMARY KEY, slug TEXT UNIQUE NOT NULL, name TEXT NOT NULL, branche TEXT, doc TEXT NOT NULL,
  owner_email TEXT, origins TEXT NOT NULL DEFAULT '[]', support_consent_at INTEGER, data_grant_until INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, email TEXT NOT NULL, pw_hash TEXT NOT NULL, must_change INTEGER NOT NULL DEFAULT 1, created INTEGER NOT NULL, UNIQUE(site_id,email));
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE, site_id INTEGER NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS counters(site_id INTEGER NOT NULL, name TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY(site_id,name));
CREATE TABLE IF NOT EXISTS autos(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, id TEXT NOT NULL, name TEXT NOT NULL, klasse TEXT, preis REAL NOT NULL, sitze TEXT, getriebe TEXT, PRIMARY KEY(site_id,id));
CREATE TABLE IF NOT EXISTS katalog(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, id TEXT NOT NULL, name TEXT NOT NULL, kat TEXT, preis REAL NOT NULL, text TEXT, sort INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(site_id,id));
CREATE TABLE IF NOT EXISTS buchungen(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, id TEXT NOT NULL, kunde TEXT NOT NULL, email TEXT NOT NULL, auto TEXT NOT NULL, von TEXT NOT NULL, bis TEXT NOT NULL, tage INTEGER NOT NULL, summe REAL NOT NULL, status TEXT NOT NULL DEFAULT 'offen', dsgvo_at INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(site_id,id));
CREATE INDEX IF NOT EXISTS buch_zeit ON buchungen(site_id,auto,von,bis);
CREATE TABLE IF NOT EXISTS anfragen(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, id TEXT NOT NULL, typ TEXT NOT NULL, felder TEXT NOT NULL, fotos TEXT NOT NULL DEFAULT '[]', status TEXT NOT NULL DEFAULT 'offen', dsgvo_at INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(site_id,id));
CREATE TABLE IF NOT EXISTS bestellungen(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, id TEXT NOT NULL, kunde TEXT NOT NULL, email TEXT NOT NULL, adr TEXT NOT NULL, pos TEXT NOT NULL, summe REAL NOT NULL, status TEXT NOT NULL DEFAULT 'offen', dsgvo_at INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(site_id,id));
CREATE TABLE IF NOT EXISTS versions(id INTEGER PRIMARY KEY, site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, t INTEGER NOT NULL, von TEXT NOT NULL, beschr TEXT NOT NULL, doc TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS media(id TEXT PRIMARY KEY, site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, mime TEXT NOT NULL, bytes BLOB NOT NULL, privat INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY, site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, titel TEXT NOT NULL, text TEXT NOT NULL, media_id TEXT, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS social(site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, plattform TEXT NOT NULL, modus TEXT NOT NULL, profil_url TEXT NOT NULL, account_id TEXT, token_enc TEXT, updated INTEGER NOT NULL, PRIMARY KEY(site_id,plattform));
CREATE TABLE IF NOT EXISTS social_jobs(id INTEGER PRIMARY KEY, site_id INTEGER NOT NULL REFERENCES sites(id) ON DELETE CASCADE, post_id INTEGER NOT NULL, plattform TEXT NOT NULL, status TEXT NOT NULL, antwort TEXT, hashtags TEXT NOT NULL DEFAULT '[]', versuche INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL, updated INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY, site_id INTEGER, t INTEGER NOT NULL, akteur TEXT NOT NULL, aktion TEXT NOT NULL, detail TEXT);
CREATE TABLE IF NOT EXISTS outbox(id INTEGER PRIMARY KEY, site_id INTEGER NOT NULL, an TEXT NOT NULL, betreff TEXT NOT NULL, text TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'wartet', created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS luecken(id INTEGER PRIMARY KEY, branche TEXT NOT NULL, text TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 1, UNIQUE(branche,text));
`;

export function openDb(path){
  if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});
  const db=new DatabaseSync(path);db.exec(SCHEMA);
  const q=(sql)=>db.prepare(sql);
  return{
    raw:db,
    run:(sql,...p)=>q(sql).run(...p),
    get:(sql,...p)=>q(sql).get(...p),
    all:(sql,...p)=>q(sql).all(...p),
    // Transaktion: bei Fehler Rollback (z. B. Doppelbuchungsprüfung + Einfügen atomar)
    tx(fn){db.exec('BEGIN IMMEDIATE');try{const r=fn();db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}},
    next(siteId,name,start){
      const r=db.prepare('SELECT n FROM counters WHERE site_id=? AND name=?').get(siteId,name),n=r?r.n+1:start;
      db.prepare('INSERT INTO counters(site_id,name,n) VALUES(?,?,?) ON CONFLICT(site_id,name) DO UPDATE SET n=excluded.n').run(siteId,name,n);return n;
    },
    close:()=>db.close()
  };
}
