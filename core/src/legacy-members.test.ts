import {describe,it,expect} from 'vitest';
import {memberDestination,type LegacyMember,type CurrentMember} from './legacy-members.js';
const legacy:LegacyMember={id:'11111111-1111-4111-8111-111111111111',email:'member@example.org',emailVerified:true,name:'Member',phone:'447700900123',phoneVerified:true,optedOut:false,lastInboundAt:null,signedUp:'2026-01-01T00:00:00Z',notionPageId:null,crmRemoved:false};
const current:CurrentMember={id:'22222222-2222-4222-8222-222222222222',email:'member@example.org',email_verified:true,whatsapp_number:'447700900123',whatsapp_verified:true};
describe('legacy member identity transfer',()=>{
  it('links independently verified email or phone and preserves existing button ID',()=>{
    expect(memberDestination(legacy,[current])).toBe(current.id);
    expect(memberDestination({...legacy,emailVerified:false},[{...current,email_verified:false}])).toBe(current.id);
  });
  it('never uses names or an unverified contact claim as an account merge',()=>{
    expect(()=>memberDestination({...legacy,emailVerified:false,phoneVerified:false},[current])).toThrow();
    expect(()=>memberDestination(legacy,[{...current,email_verified:false,whatsapp_verified:false}])).toThrow();
  });
  it('rejects separate email/phone owners and unproven UUID collisions',()=>{
    expect(()=>memberDestination(legacy,[{...current,whatsapp_number:null},{...current,id:'33333333-3333-4333-8333-333333333333',email:null}])).toThrow();
    expect(()=>memberDestination(legacy,[{...current,id:legacy.id,email:null,whatsapp_number:null}])).toThrow();
  });
  it('new unmatched members keep their source identity without claiming verification',()=>{
    expect(memberDestination({...legacy,emailVerified:false,phoneVerified:false},[])).toBe(legacy.id);
  });
});
