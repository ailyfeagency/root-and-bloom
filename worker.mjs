import {createRemoteJWKSet,jwtVerify} from 'jose';
import './catalog.js';
const catalog=globalThis.bloomKeys;
const app='https://ailyfeagency.github.io/root-and-bloom/';
const origin=new URL(app).origin;
const issuer='https://empty-night-d9dd.cloudflareaccess.com';
const jwks=createRemoteJWKSet(new URL(issuer+'/cdn-cgi/access/certs'));
const json=(data,status=200)=>Response.json(data,{status,headers:{
 'Cache-Control':'no-store','Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
 'Access-Control-Allow-Headers':'Authorization, Content-Type','X-Content-Type-Options':'nosniff'
}});
const error=(message,status=400)=>json({error:message},status);
const token=()=>crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
async function hash(value){
 const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
 return Array.from(new Uint8Array(data),x=>x.toString(16).padStart(2,'0')).join('');
}
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
async function route(req,env){
 const u=new URL(req.url),path=u.pathname, now=Date.now(),db=env.DB;
 const sql=(q,...args)=>db.prepare(q).bind(...args);
 const get=req.method==='GET';
 if(path==='/report'||path==='/exchange'||path==='/login'){
   const {success}=await env.PILOT_RATE.limit({key:path+':'+(req.headers.get('CF-Connecting-IP')||'local')});
   if(!success)return error('Too many requests. Please retry in a minute.',429);
 }
 if(path==='/login'&&get){
   const proof=u.searchParams.get('challenge'),role=u.searchParams.get('role');
   if(!valid(proof)||!Object.hasOwn(catalog,role))return error('Start from a roadmap.');
   let identity;
   try{
     if(!env.ACCESS_AUD)throw Error();
     const {payload}=await jwtVerify(req.headers.get('Cf-Access-Jwt-Assertion')||'',jwks,{
       issuer,audience:env.ACCESS_AUD,algorithms:['RS256'],requiredClaims:['exp','sub','email']
     });
     if(payload.type!=='app'||!payload.sub||!payload.email)throw Error();
     identity=await hash('bloom:'+payload.sub);
   }catch{return error('Email verification required. Please return to the roadmap and sign in.',401)}
   // A one-use grant alone cannot start a session. The original tab also holds the verifier.
   const code=token();
   await db.batch([sql('DELETE FROM codes WHERE expires<=?',now),sql('DELETE FROM sessions WHERE expires<=?',now),
     sql('INSERT OR REPLACE INTO codes(owner,proof,expires) VALUES(?,?,?)',identity,await hash(code+proof),now+90000)]);
   return new Response(null,{status:302,headers:{Location:app+(role==='accounts'?'accounts.html':'')+'#grant='+code,
     'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
 }
 if(req.method==='OPTIONS')return json({});
 if(path==='/report'&&get){
   const rows=await db.prepare(`SELECT p.ref,p.nickname,r.role,r.updated,c.item,c.done FROM paths r
   JOIN people p ON p.owner=r.owner LEFT JOIN checks c ON c.owner=r.owner AND c.role=r.role
   WHERE r.visible=1 ORDER BY r.updated DESC,p.ref,r.role`).all();
   const roster=new Map();
   for(const {ref,nickname,role,updated,item,done} of rows.results){
     const k=ref+role;
     if(!roster.has(k))roster.set(k,{ref,nickname,role,updated,items:{}});
     if(item)roster.get(k).items[item]=done;
   }
   return json({rows:[...roster.values()]});
 }
 if(req.headers.get('origin')!==origin||req.method!=='POST'||req.headers.get('content-type')!=='application/json')return error('Request denied.',403);
 if(Number(req.headers.get('content-length'))>1024)return error('Request too large.',413);
 const body=await req.json().catch(()=>null);
 if(!body||!Object.hasOwn(catalog,body.role)||typeof body.role!=='string')return error('Choose a roadmap.');
 const {role}=body;
 if(path==='/exchange'){
   if(!valid(body.code)||!valid(body.verifier))return error('Start sign-in again.',401);
   const proof=await hash(body.code+await hash(body.verifier));
   const record=await sql('DELETE FROM codes WHERE proof=? AND expires>? RETURNING owner',proof,now).first();
   if(!record)return error('This sign-in expired. Please sign in again.',401);
   const key=token();
   await sql('INSERT INTO sessions(digest,owner,expires) VALUES(?,?,?)',await hash(key),record.owner,now+3600000).run();
   return json({key});
 }
 const auth=req.headers.get('authorization')||'';
 if(!/^Bearer [a-f0-9]{64}$/.test(auth))return error('Please sign in.',401);
 const digest=await hash(auth.slice(7));
 const session=await sql('SELECT owner FROM sessions WHERE digest=? AND expires>?',digest,now).first();
 if(!session)return error('Your session expired. Sign in again.',401);
 const {owner}=session;
 if(path==='/logout'){
   await sql('DELETE FROM sessions WHERE digest=?',digest).run();
   return json({ok:true});
 }
 if(path==='/join'){
   const nickname=typeof body.nickname==='string'?body.nickname.normalize('NFKC').trim().replace(/ +/g,' '):'';
   if(body.consent!==true||!/^\p{L}[\p{L}\p{M} ’'-]{1,29}$/u.test(nickname))return error('Use 2–30 letters, spaces, apostrophes or hyphens.');
   try{
     await db.batch([sql('INSERT INTO people(owner,ref,nickname,folded) VALUES(?,?,?,?) ON CONFLICT(owner) DO NOTHING',owner,crypto.randomUUID(),nickname,nickname.toLowerCase()),
       sql('INSERT INTO paths(owner,role,updated,visible) VALUES(?,?,?,1) ON CONFLICT(owner,role) DO UPDATE SET visible=1,updated=excluded.updated',owner,role,now)]);
   }catch(e){if(String(e).includes('people.folded'))return error('That display name is taken. Try another.',409);throw e}
 }else if(path==='/leave'){
   await sql('UPDATE paths SET visible=0 WHERE owner=? AND role=?',owner,role).run();
 }else if(path==='/check'){
   const {item,checked}=body;
   if(!catalog[role].flat().includes(item)||typeof checked!=='boolean')return error('Unknown checklist item.');
   const active='SELECT 1 FROM paths WHERE owner=? AND role=? AND visible=1';
   const update=checked?sql('INSERT OR IGNORE INTO checks(owner,role,item,done) SELECT ?,?,?,? WHERE EXISTS('+active+')',owner,role,item,now,owner,role):
     sql('DELETE FROM checks WHERE owner=? AND role=? AND item=? AND EXISTS('+active+')',owner,role,item,owner,role);
   await db.batch([update,sql('UPDATE paths SET updated=? WHERE owner=? AND role=? AND visible=1',now,owner,role)]);
 }else if(path!=='/me')return error('Page unavailable.',404);
 const info=await sql('SELECT nickname,visible FROM people p LEFT JOIN paths r ON p.owner=r.owner AND r.role=? WHERE p.owner=?',role,owner).first();
 const results=await sql('SELECT item FROM checks WHERE owner=? AND role=?',owner,role).all();
 return json({nickname:info?.nickname||'',visible:!!info?.visible,items:results.results.map(x=>x.item)});
}
export default {async fetch(req,env){
 try{return await route(req,env)}catch{return error('Could not reach your records. Please retry.',503)}
}};
