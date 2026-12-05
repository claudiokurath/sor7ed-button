import { verifyAutomationPublisher, CRM_SYNC_AUDIENCE } from '@/lib/content/automationPublisher'
import { reconcileButtonMembers } from '@/lib/notion/buttonMembers'

export const maxDuration = 300
export async function GET(req: Request) {
  const headers = { 'Cache-Control': 'private, no-store' }
  const authorization = req.headers.get('authorization') || ''
  if (!process.env.CRON_SECRET || authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    try { await verifyAutomationPublisher(authorization.replace(/^Bearer /, ''), CRM_SYNC_AUDIENCE) }
    catch { return Response.json({error:'Not authorised.'},{status:401,headers}) }
  }
  try {
    const counts = await reconcileButtonMembers()
    return Response.json(counts,{status:counts.failed ? 503 : 200,headers})
  } catch { return Response.json({error:'SOR7ED member CRM sync is unavailable. No legacy fallback was used.'},{status:503,headers}) }
}
