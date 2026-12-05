import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createRequire,Module} from 'node:module'
import {fileURLToPath} from 'node:url'
import ts from 'typescript'
import {relaySignature,verifyRelay} from '../whatsapp/buttonRelayAuth.ts'

test('legacy export is signed, bounded and keeps verification separate from user metadata',async()=>{
 const require=createRequire(import.meta.url),file=fileURLToPath(new URL('./buttonMembers.ts',import.meta.url))
 const id='11111111-1111-4111-8111-111111111111'
 const records={users:[{user_id:id,first_name:'Member',whatsapp_number:'447700900123',whatsapp_verified:false,whatsapp_opted_out:true,last_inbound_at:null}],
   saved_items:[{id:'22222222-2222-4222-8222-222222222222',user_id:null,url:'https://example.org',title:'Example',saved_at:'2026-01-01T00:00:00Z'}],
   notion_crm_sync:[{user_id:id,notion_page_id:'33333333-3333-4333-8333-333333333333',contact_hash:null}]}
 const admin={auth:{admin:{listUsers:async()=>({data:{users:[{id,email:'member@example.test',email_confirmed_at:null,created_at:'2026-01-01T00:00:00Z',user_metadata:{whatsapp_verified:true}}]},error:null})}},
   from:table=>({select:()=>({limit:async()=>({data:records[table],error:null})})})}
 const compiled=new Module(file)
 compiled.require=name=>name==='../supabase/server'?{createServiceClient:()=>admin}:name==='../whatsapp/buttonRelayAuth'?{relaySignature}:name==='./syncUserToCrm'?{syncUserToCrm:()=>{throw new Error('Notion must not run during export')}}:require(name)
 compiled._compile(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file)
 const original=globalThis.fetch,old=process.env.BUTTON_RELAY_SECRET;process.env.BUTTON_RELAY_SECRET='test-transfer-secret'
 const bodies=[]
 globalThis.fetch=async(url,options)=>{
  assert.equal(url,'https://api.sor7ed.com/api/internal/legacy-members');assert.equal(options.redirect,'error');assert.equal(options.cache,'no-store')
  assert.equal(verifyRelay('test-transfer-secret','legacy-members',options.headers['x-sor7ed-ts'],options.headers['x-sor7ed-id'],options.body,options.headers['x-sor7ed-signature']),true)
  bodies.push(JSON.parse(options.body));return Response.json({members:1,applied:false})
 }
 try {
  await compiled.exports.transferLegacyMembers(false)
  assert.equal(bodies[0].apply,false);assert.equal(bodies[0].members[0].phoneVerified,false)
  assert.equal(bodies[0].members[0].emailVerified,false);assert.equal(bodies[0].members[0].optedOut,true)
  assert.equal(bodies[0].members[0].crmRemoved,true);assert.equal(bodies[0].saves[0].userId,null)
  records.users.push({...records.users[0]})
  await assert.rejects(compiled.exports.transferLegacyMembers(true),/ownership requires review/)
  assert.equal(bodies.length,1)
 } finally {globalThis.fetch=original;if(old===undefined)delete process.env.BUTTON_RELAY_SECRET;else process.env.BUTTON_RELAY_SECRET=old}
})
