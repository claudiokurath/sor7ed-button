import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { verifyRelay, importLegacyMembers, listMemberCrmContacts, acknowledgeMemberCrm } from '@sor7ed/core';

const notionId=z.string().regex(/^(?:[a-f0-9]{32}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i);
const member=z.object({id:z.uuid(),email:z.email().nullable(),emailVerified:z.boolean(),name:z.string().max(500),
  phone:z.string().regex(/^\+?\d{7,15}$/).nullable(),phoneVerified:z.boolean(),optedOut:z.boolean(),
  lastInboundAt:z.iso.datetime().nullable(),signedUp:z.iso.datetime(),notionPageId:notionId.nullable(),crmRemoved:z.boolean()}).strict();
const save=z.object({id:z.uuid(),userId:z.uuid().nullable(),url:z.string().max(4000),title:z.string().max(2000),savedAt:z.iso.datetime()}).strict();
const operations=z.discriminatedUnion('operation',[
  z.object({operation:z.literal('import'),apply:z.boolean(),members:z.array(member).max(100),saves:z.array(save).max(1000)}).strict(),
  z.object({operation:z.literal('crm-list')}).strict(),
  z.object({operation:z.literal('crm-ack'),id:z.uuid(),pageId:notionId.nullable(),removed:z.boolean(),failed:z.boolean()}).strict(),
]);

/** An admin-to-admin channel using the existing purpose-bound relay trust.
 * No normal browser/session/API key can import or export member records.
 */
export async function memberImportRoutes(app: FastifyInstance) {
  app.post('/api/internal/legacy-members',{bodyLimit:1024*1024},async(req,reply)=>{
    reply.header('Cache-Control','private, no-store');
    if (!req.rawBody || !verifyRelay(process.env['WHATSAPP_RELAY_SECRET'],'legacy-members',
      req.headers['x-sor7ed-ts'] as string|undefined,req.headers['x-sor7ed-id'] as string|undefined,
      req.rawBody.toString('utf8'),req.headers['x-sor7ed-signature'] as string|undefined)) {
      return reply.code(401).send({error:'Not authorised.'});
    }
    const parsed=operations.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({error:'Invalid member operation.'});
    try {
      const data=parsed.data;
      if (data.operation==='import') return await importLegacyMembers(data.members,data.saves,data.apply);
      if (data.operation==='crm-list') return await listMemberCrmContacts();
      await acknowledgeMemberCrm(data.id,data.pageId,data.removed,data.failed);
      return {acknowledged:true};
    } catch { return reply.code(409).send({error:'The member operation could not finish. No partial import was committed.'}); }
  });
}
