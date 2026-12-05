import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire, Module } from 'node:module'
import { fileURLToPath } from 'node:url'
const require=createRequire(import.meta.url)
const ts=require('typescript')
function load(file,stubs){
 const name=fileURLToPath(new URL(file,import.meta.url))
 const compiled=ts.transpileModule(readFileSync(name,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
 const mod=new Module(name);mod.filename=name;mod.paths=Module._nodeModulePaths(fileURLToPath(new URL('../../',import.meta.url)))
 mod.require=id=>id==='server-only'?{}:stubs[id]??require(id)
 mod._compile(compiled,name);return mod.exports
}

test('live publication coalesces reads, removes unpublished tools after expiry and never serves expired content on failure',async t=>{
 const realNow=Date.now;let now=100000,calls=0,fail=false,value={tools:['one','two','three'],articles:['guide']}
 Date.now=()=>now;t.after(()=>{Date.now=realNow})
 const live=load('./liveContent.ts',{'@/lib/notion/contentSync':{syncPublishedContent:async()=>{calls++;if(fail)throw Error('unavailable');return value}}})
 const [a,b]=await Promise.all([live.getLiveContent(),live.getLiveContent()]);assert.deepEqual(a,b);assert.equal(calls,1)
 value={tools:['one','three'],articles:['guide']};now+=30001
 assert.equal(await live.isContentPublished('two','Tool'),false);assert.equal(calls,2)
 fail=true;now+=30001;await assert.rejects(live.getLiveContent(),/unavailable/)
 await assert.rejects(live.isContentPublished('one','Tool'),/unavailable/);assert.equal(calls,4)
})

test('Notion publication reconciliation reads tools and guidebooks from the one Blog database by Content Type',async t=>{
 const before={secret:process.env.NOTION_SECRET,blogs:process.env.NOTION_BLOG_DB_ID,articles:process.env.NOTION_ARTICLES_DB_ID}
 Object.assign(process.env,{NOTION_SECRET:'test',NOTION_BLOG_DB_ID:'blogs'})
 t.after(()=>{for(const[k,v]of Object.entries({NOTION_SECRET:before.secret,NOTION_BLOG_DB_ID:before.blogs,NOTION_ARTICLES_DB_ID:before.articles})){if(v===undefined)delete process.env[k];else process.env[k]=v}})
 const time=new Date().toISOString()
 const rows=new Map([
  ['one',{slug:'one',type:'Tool',status:'Draft',last_synced_at:time,sync_status:'synced'}],
  ['removed',{slug:'removed',type:'Tool',status:'Published',last_synced_at:time}],
  ['other',{slug:'other',type:'Article',status:'Published',last_synced_at:'2026-01-01T00:00:00.000Z',sync_status:'synced'}],
 ])
 const page=(slug,title,contentType)=>({last_edited_time:time,properties:{Slug:{type:'rich_text',rich_text:[{plain_text:slug}]},Title:{type:'title',title:[{plain_text:title}]},'Content Type':{type:'select',select:contentType?{name:contentType}:null},
  // Tools use the unified "Gamma"; this guidebook still has only the retired field, proving the fallback.
  ...(contentType==='Tool'?{Gamma:{type:'url',url:'https://gamma.app/docs/tool'}}:{'Blog Post Gamma':{type:'url',url:'https://gamma.app/docs/guide'}})}})
 let tools=[page('one','Republished','Tool'),page('new','New tool','Tool')],failInsert=false,failArticles=false
 const articles=()=>[page('other','Article','Guidebook')]
 const quizzes=[page('quiz','A quiz','Quiz')]
 const queried=[]
 const wantsTools=f=>JSON.stringify(f).includes('"equals":"Tool"')
 class Notion{databases={query:async q=>{
  assert.equal(q.database_id,'blogs')
  const kind=wantsTools(q.filter)?'Tool':'Article';queried.push(kind)
  if(failArticles&&kind==='Article')throw Error('Blog access denied')
  // Simulate Notion's Content Type filter over the shared database.
  const all=[...tools,...articles(),...quizzes]
  const match=p=>{const ct=p.properties['Content Type'].select?.name;return kind==='Tool'?ct==='Tool':ct!=='Tool'&&ct!=='Quiz'}
  return {results:all.filter(match),has_more:false}
 }}}
 const db={from:()=>{
  let filters=[],update=null
  const q={select:()=>q,eq:(k,v)=>{filters.push(row=>row[k]===v);return q},in:(k,v)=>{filters.push(row=>v.includes(row[k]));return q},
   single:async()=>({data:[...rows.values()].find(row=>filters.every(f=>f(row)))??null,error:null}),
   update:data=>{update=data;return q},
   upsert:async row=>{if(failInsert)return {error:Error('failed')};rows.set(row.slug,{...rows.get(row.slug),...row});return {error:null}},
   then:resolve=>{const data=[...rows.values()].filter(row=>filters.every(f=>f(row)));if(update)data.forEach(row=>Object.assign(row,update));return Promise.resolve({data,error:null}).then(resolve)}
  };return q
 }}
 const sync=load('./contentSync.ts',{'@notionhq/client':{Client:Notion},'@supabase/supabase-js':{createClient:()=>db},'@/lib/content/coverStorage':{},'@/lib/content/notionProperties':{getNotionProperty:(p,n)=>p[n]}})
 const first=await sync.syncPublishedContent()
 assert.deepEqual(first.tools,['one','new']);assert.deepEqual(first.articles,['other'])
 assert.equal(rows.get('one').status,'Published');assert.equal(rows.get('one').title,'Republished');assert.equal(rows.get('new').type,'Tool')
 assert.equal(rows.get('removed').status,'Draft');assert.equal(rows.get('other').status,'Published');assert.equal(rows.has('quiz'),false)
 assert.equal(rows.get('other').blog_gamma_url,'https://gamma.app/docs/guide');assert.equal(rows.get('one').gamma_url,'https://gamma.app/docs/tool')
 tools=[page('new','New tool','Tool')];await sync.syncPublishedContent();assert.equal(rows.get('one').status,'Draft')
 failArticles=true;queried.length=0
 const isolated=await sync.syncPublishedContent('Tool');assert.deepEqual(isolated,{tools:['new'],articles:[]});assert.deepEqual(queried,['Tool'])
 await assert.rejects(sync.syncPublishedContent('Article'),/Blog access denied/);assert.equal(rows.get('new').status,'Published')
 failArticles=false
 delete process.env.NOTION_BLOG_DB_ID;delete process.env.NOTION_ARTICLES_DB_ID
 try {await assert.rejects(sync.syncPublishedContent('Tool'),/not configured/)} finally {process.env.NOTION_BLOG_DB_ID='blogs'}
 tools=[page('brand-new','Brand new','Tool')];failInsert=true;await assert.rejects(sync.syncPublishedContent(),/could not be synced/);assert.equal(rows.get('new').status,'Draft')
})

test('source-specific publication reads isolate Blog outages without serving stale or cross-type decisions', async t => {
 const realNow = Date.now
 let now = 100000, tools = ['one', 'two'], failTools = false
 const calls = { Tool: 0, Article: 0, all: 0 }
 Date.now = () => now
 t.after(() => { Date.now = realNow })
 const live = load('./liveContent.ts', { '@/lib/notion/contentSync': { syncPublishedContent: async type => {
  calls[type ?? 'all']++
  if (type !== 'Tool') throw Error('Blog unavailable')
  if (failTools) throw Error('Tools unavailable')
  return { tools, articles: [] }
 } } })
 const results = await Promise.allSettled([live.getLiveContent('Tool'), live.getLiveContent('Tool'), live.getLiveContent('Article')])
 assert.equal(results[0].status, 'fulfilled')
 assert.equal(results[1].status, 'fulfilled')
 assert.equal(results[2].status, 'rejected')
 assert.equal(calls.Tool, 1)
 assert.deepEqual(results[0].value, { tools: ['one', 'two'], articles: [] })
 assert.equal(await live.isContentPublished('two', 'Tool'), true)
 await assert.rejects(live.getLiveContent(), /Blog unavailable/)
 assert.equal(await live.isContentPublished('two', 'Tool'), true)
 assert.equal(calls.Tool, 1)
 tools = ['one']; now += 30001
 assert.equal(await live.isContentPublished('two', 'Tool'), false)
 failTools = true; now += 30001
 await assert.rejects(live.isContentPublished('one', 'Tool'), /Tools unavailable/)
 await assert.rejects(live.getLiveContent('Tool'), /Tools unavailable/)
 assert.equal(calls.Tool, 4)
})
