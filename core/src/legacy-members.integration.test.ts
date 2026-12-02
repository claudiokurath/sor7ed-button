import pg from 'pg';
import {beforeAll,afterAll,beforeEach,describe,it,expect} from 'vitest';
import {importLegacyMembers,type LegacyMember,type LegacySave} from './legacy-members.js';

const raw=process.env['SORTED_MEMBER_IMPORT_TEST_DATABASE_URL'];
if(raw){const u=new URL(raw);if(!['127.0.0.1','localhost'].includes(u.hostname)||u.username!=='sor7ed_test'||!['/members_test','/sor7ed_member_tests'].includes(u.pathname))throw new Error('Member import tests require a dedicated local fixture database');}
const test=raw?describe:describe.skip;
const member:LegacyMember={id:'11111111-1111-4111-8111-111111111111',email:'one@example.test',emailVerified:true,name:'Example',phone:'447700900123',phoneVerified:true,optedOut:true,lastInboundAt:'2026-01-01T00:00:00Z',signedUp:'2026-01-01T00:00:00Z',notionPageId:'33333333-3333-4333-8333-333333333333',crmRemoved:true};
const save:LegacySave={id:'44444444-4444-4444-8444-444444444444',userId:member.id,url:'https://example.org/article',title:'Example article',savedAt:'2026-01-01T00:00:00Z'};
test('real Postgres legacy member transfer',()=>{
 const db=new pg.Pool({connectionString:raw,max:2});
 beforeAll(async()=>{await db.query(`CREATE TABLE users(id uuid PRIMARY KEY,email text UNIQUE,google_id text,display_name text,whatsapp_number text UNIQUE,whatsapp_verified boolean NOT NULL DEFAULT false,whatsapp_opted_out_at timestamptz,last_inbound_message_at timestamptz,created_at timestamptz NOT NULL DEFAULT now());
 CREATE TABLE saved_items(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),user_id uuid REFERENCES users(id) ON DELETE CASCADE,url text,title text,source text,source_host text,idempotency_key text,delivery_status text,delivery_reason text,created_at timestamptz);`);});
 beforeEach(async()=>{await db.query('TRUNCATE users CASCADE');for(const table of ['legacy_member_imports','legacy_save_imports','member_crm_sync'])await db.query(`DROP TABLE IF EXISTS ${table}`);});
 afterAll(async()=>{await db.query('DROP TABLE saved_items CASCADE; DROP TABLE users CASCADE; DROP TABLE IF EXISTS member_crm_sync,legacy_member_imports,legacy_save_imports CASCADE; DROP FUNCTION IF EXISTS clear_deleted_legacy_contact() CASCADE');await db.end();});
 it('audit changes neither members nor schema',async()=>{
  const result=await importLegacyMembers([member],[save],false,db);
  expect(result.created).toBe(1);expect(result.messagesSent).toBe(0);
  expect((await db.query('SELECT count(*)::int AS n FROM users')).rows[0].n).toBe(0);
  expect((await db.query("SELECT to_regclass('public.legacy_member_imports') AS t")).rows[0].t).toBeNull();
 });
 it('imports once, preserves STOP/tombstones, archives ownerless saves, and does not resurrect deletions',async()=>{
  const orphan={...save,id:'55555555-5555-4555-8555-555555555555',userId:null};
  const result=await importLegacyMembers([member],[save,orphan],true,db);
  expect(result.importedSaves).toBe(1);expect(result.archivedSaves).toBe(1);
  expect((await db.query('SELECT whatsapp_opted_out_at FROM users')).rows[0].whatsapp_opted_out_at).not.toBeNull();
  expect((await db.query('SELECT removed FROM member_crm_sync')).rows[0].removed).toBe(true);
  expect((await db.query('SELECT delivery_status,delivery_reason FROM saved_items')).rows[0]).toEqual({delivery_status:'unknown',delivery_reason:'legacy_import_no_send'});
  const second=await importLegacyMembers([member],[save,orphan],true,db);expect(second.alreadyImported).toBe(1);expect(second.existingSaves).toBe(2);
  await db.query('DELETE FROM users WHERE id=$1',[member.id]);
  const third=await importLegacyMembers([member],[save,orphan],true,db);expect(third.deleted).toBe(1);expect(third.created).toBe(0);
  expect((await db.query('SELECT member_id,verified_email FROM legacy_member_imports')).rows[0]).toEqual({member_id:null,verified_email:null});
 });
 it('links a proven phone owner, keeps their ID and STOP, fills missing email, and rolls back conflicting imports',async()=>{
  const id='22222222-2222-4222-8222-222222222222';
  await db.query('INSERT INTO users(id,whatsapp_number,whatsapp_verified,whatsapp_opted_out_at) VALUES($1,$2,true,now())',[id,member.phone]);
  const linked=await importLegacyMembers([{...member,optedOut:false}],[save],true,db);expect(linked.linked).toBe(1);
  expect((await db.query('SELECT id,email,whatsapp_opted_out_at FROM users')).rows[0]).toMatchObject({id,email:member.email});
  expect((await db.query('SELECT user_id FROM saved_items')).rows[0].user_id).toBe(id);
  const conflict={...member,id:'66666666-6666-4666-8666-666666666666',emailVerified:false,phoneVerified:false};
  await expect(importLegacyMembers([conflict],[],true,db)).rejects.toThrow();
  expect((await db.query('SELECT count(*)::int AS n FROM users')).rows[0].n).toBe(1);
 });
});
