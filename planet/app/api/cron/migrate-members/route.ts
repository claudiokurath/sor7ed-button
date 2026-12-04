import { verifyMemberMigrationOperator } from '@/lib/content/automationPublisher'
import { transferLegacyMembers } from '@/lib/notion/buttonMembers'

export const maxDuration = 300
export async function POST(req: Request) {
  const headers = {'Cache-Control':'private, no-store'}
  try { await verifyMemberMigrationOperator((req.headers.get('authorization') || '').replace(/^Bearer /,'')) }
  catch { return Response.json({error:'Not authorised.'},{status:401,headers}) }
  const data = await req.json().catch(()=>null)
  if (!data || !['audit','import'].includes(data.mode) || Object.keys(data).length !== 1) return Response.json({error:'Choose audit or import.'},{status:400,headers})
  try { return Response.json(await transferLegacyMembers(data.mode === 'import'),{headers}) }
  catch { return Response.json({error:'The member transfer could not finish. Source records were retained.'},{status:503,headers}) }
}
