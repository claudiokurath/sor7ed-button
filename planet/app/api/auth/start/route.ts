/** Planet Sorted has no membership. Never create another legacy account here. */
export async function POST() {
  return Response.json({error:'Sign in or create your SOR7ED account to continue.',
    accountUrl:'https://www.sor7ed.com/account'},{status:410,headers:{'Cache-Control':'no-store'}})
}
