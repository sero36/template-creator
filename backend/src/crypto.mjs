import {scryptSync,randomBytes,timingSafeEqual,createHash,createCipheriv,createDecipheriv} from 'node:crypto';

export const sha256=s=>createHash('sha256').update(s).digest('hex');
export const token=(n=32)=>randomBytes(n).toString('base64url');
export const rid=(n=12)=>randomBytes(n).toString('hex');

// Passwörter: scrypt mit Salt. Format: s1$salt$hash
export function hashPw(pw){const salt=randomBytes(16);return `s1$${salt.toString('base64')}$${scryptSync(pw,salt,64,{N:16384,r:8,p:1}).toString('base64')}`}
export function verifyPw(pw,stored){
  const [v,s,h]=String(stored||'').split('$');if(v!=='s1'||!s||!h)return false;
  const got=scryptSync(pw,Buffer.from(s,'base64'),64,{N:16384,r:8,p:1}),want=Buffer.from(h,'base64');
  return got.length===want.length&&timingSafeEqual(got,want);
}
export function safeEqual(a,b){const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)}

// Zugangstokens (z. B. Instagram) werden verschlüsselt gespeichert (AES-256-GCM). Schlüssel kommt aus SERVER_SECRET, nie aus der Datenbank.
export function makeVault(secret){
  if(!secret||secret.length<32)throw new Error('SERVER_SECRET muss mindestens 32 Zeichen lang sein');
  const key=scryptSync(secret,'tc-vault-v1',32);
  return{
    enc(text){const iv=randomBytes(12),c=createCipheriv('aes-256-gcm',key,iv),ct=Buffer.concat([c.update(text,'utf8'),c.final()]);return [iv,c.getAuthTag(),ct].map(b=>b.toString('base64')).join('.')},
    dec(blob){const [iv,tag,ct]=String(blob).split('.').map(x=>Buffer.from(x,'base64'));const d=createDecipheriv('aes-256-gcm',key,iv);d.setAuthTag(tag);return Buffer.concat([d.update(ct),d.final()]).toString('utf8')}
  };
}
