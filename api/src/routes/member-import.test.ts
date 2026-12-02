import Fastify from 'fastify';
import {describe,it,expect,vi} from 'vitest';
import {createHmac} from 'node:crypto';
const calls=vi.hoisted(()=>({import:vi.fn(),list:vi.fn(),ack:vi.fn()}));
vi.mock('@sor7ed/core',async()=>{
  const {verifyRelay}=await vi.importActual<{verifyRelay: (...args: unknown[]) => boolean}>('@sor7ed/core/src/relay-auth.js');
  return {verifyRelay,importLegacyMembers:calls.import,listMemberCrmContacts:calls.list,acknowledgeMemberCrm:calls.ack};
});
import {memberImportRoutes} from './member-import.js';
describe('private member transfer channel',()=>{
  it('rejects browsers, wrong-purpose signatures and edited operations before touching members',async()=>{
    const app=Fastify();app.decorateRequest('rawBody',undefined);
    app.addContentTypeParser('application/json',{parseAs:'buffer'},(req,body,done)=>{req.rawBody=body as Buffer;done(null,JSON.parse((body as Buffer).toString()));});
    const previous=process.env['WHATSAPP_RELAY_SECRET'];process.env['WHATSAPP_RELAY_SECRET']='isolated-import-secret';
    await app.register(memberImportRoutes);const payload=JSON.stringify({operation:'crm-list'}),ts=String(Date.now()),id='request-id-for-fixtures';
    const sign=(purpose:string,body=payload)=>createHmac('sha256','isolated-import-secret').update(`${purpose}\n${ts}\n${id}\n${body}`).digest('hex');
    const headers=(purpose:string)=>({'content-type':'application/json','x-sor7ed-ts':ts,'x-sor7ed-id':id,'x-sor7ed-signature':sign(purpose)});
    try {
      expect((await app.inject({method:'POST',url:'/api/internal/legacy-members',payload,headers:{'content-type':'application/json'}})).statusCode).toBe(401);
      expect((await app.inject({method:'POST',url:'/api/internal/legacy-members',payload,headers:headers('inbound')})).statusCode).toBe(401);
      expect((await app.inject({method:'POST',url:'/api/internal/legacy-members',payload:JSON.stringify({operation:'crm-ack'}),headers:headers('legacy-members')})).statusCode).toBe(401);
      expect(calls.list).not.toHaveBeenCalled();
      calls.list.mockResolvedValue({contacts:[],deleted:[]});
      const result=await app.inject({method:'POST',url:'/api/internal/legacy-members',payload,headers:headers('legacy-members')});
      expect(result.statusCode).toBe(200);expect(result.headers['cache-control']).toBe('private, no-store');expect(calls.list).toHaveBeenCalledOnce();
      const ack=JSON.stringify({operation:'crm-ack',id:'11111111-1111-4111-8111-111111111111',pageId:'41d0d6014acc8189b995e5effe185009',removed:true,failed:false});
      const accepted=await app.inject({method:'POST',url:'/api/internal/legacy-members',payload:ack,headers:{...headers('legacy-members'),'x-sor7ed-signature':sign('legacy-members',ack)}});
      expect(accepted.statusCode).toBe(200);expect(calls.ack).toHaveBeenCalledWith('11111111-1111-4111-8111-111111111111','41d0d6014acc8189b995e5effe185009',true,false);
      const account={id:'11111111-1111-4111-8111-111111111111',email:'example@example.org',emailVerified:false,name:'Example',phone:null,phoneVerified:false,optedOut:false,lastInboundAt:null,signedUp:'2026-01-01T00:00:00.000Z',notionPageId:'41d0d6014acc8189b995e5effe185009',crmRemoved:true};
      calls.import.mockResolvedValue({applied:false,members:1});
      const input=JSON.stringify({operation:'import',apply:false,members:[account],saves:[]});
      expect((await app.inject({method:'POST',url:'/api/internal/legacy-members',payload:input,headers:{...headers('legacy-members'),'x-sor7ed-signature':sign('legacy-members',input)}})).statusCode).toBe(200);
      expect(calls.import).toHaveBeenCalledWith([account],[],false);
    } finally {if(previous===undefined)delete process.env['WHATSAPP_RELAY_SECRET'];else process.env['WHATSAPP_RELAY_SECRET']=previous;await app.close();}
  });
});
