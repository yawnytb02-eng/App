// shared mock for logbook_sync + helpers
const UID='11111111-1111-1111-1111-111111111111';
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
function session(){const exp=Math.floor(Date.now()/1000)+3600*5;const jwt=b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:UID,email:'tester@example.com',role:'authenticated',exp,aud:'authenticated'})+'.sig';
 return {access_token:jwt,refresh_token:'rt',expires_in:18000,expires_at:exp,token_type:'bearer',user:{id:UID,email:'tester@example.com',aud:'authenticated',role:'authenticated',created_at:'2026-01-01T00:00:00Z',last_sign_in_at:'2026-01-01T00:00:00Z',app_metadata:{},user_metadata:{}}}}
function makeServer(){const S={row:null,log:[],fail:null,rev:0};
 S.handler=async(r)=>{const req=r.request();const u=req.url();const m=req.method();
  if(/rpc\/get_flags/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'{}'});
  if(!/rest\/v1\/logbook_sync/.test(u))return r.fulfill({status:200,contentType:'application/json',body:'[]'});
  const ent={m,at:Date.now(),url:u.replace(/^.*logbook_sync/,'')};S.log.push(ent);
  const f=S.fail&&S.fail(ent,S);if(f){if(f==='hang')return;if(f==='abort')return r.abort('connectionfailed');if(typeof f==='object'&&f.status)return r.fulfill({status:f.status,contentType:'application/json',body:JSON.stringify(f.body||{})});}
  const json=b=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(b)});
  if(m==='GET'){return json(S.row?[{data:S.row.data,rev:S.row.rev,edit_at:S.row.edit_at,device:S.row.device,updated_at:S.row.updated_at}]:[])}
  if(m==='POST'){if(S.row)return r.fulfill({status:409,contentType:'application/json',body:'{"code":"23505","message":"duplicate key"}'});const b=JSON.parse(req.postData());S.row={...b,updated_at:new Date().toISOString()};ent.applied=true;if(S.afterApply&&S.afterApply(ent,S)==='lose')return r.abort('connectionfailed');return r.fulfill({status:201,contentType:'application/json',body:JSON.stringify([S.row])})}
  if(m==='PATCH'){const b=JSON.parse(req.postData());const want=+(/rev=eq\.(\d+)/.exec(u)||[])[1];if(!S.row||S.row.rev!==want)return json([]);S.row={...S.row,...b,updated_at:new Date().toISOString()};ent.applied=true;if(S.afterApply&&S.afterApply(ent,S)==='lose')return r.abort('connectionfailed');return json([S.row])}
  r.fulfill({status:200,contentType:'application/json',body:'[]'})};
 return S}
module.exports={UID,session,makeServer};
