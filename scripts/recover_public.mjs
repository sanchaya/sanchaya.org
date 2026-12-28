import {load} from 'cheerio';
import {mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const origin='https://sanchaya.org';
const get=async u=>{
 const r=await fetch(u,{signal:AbortSignal.timeout(25000),headers:{'user-agent':'Sanchaya public archive migration'}});
 if(!r.ok)throw Error('HTTP '+r.status);return r;
};
const locs=xml=>[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&'));
const index=locs(await (await get(origin+'/wp-sitemap.xml')).text());
const seeds=[];
for(const sitemap of index.filter(x=>/wp-sitemap-posts-(post|page|project)-\d+\.xml$/.test(x))){
 const type=sitemap.match(/wp-sitemap-posts-(post|page|project)-/)[1];
 for(const url of locs(await (await get(sitemap)).text())) seeds.push({type,url});
}
const allowed=new Set('p div span br hr h1 h2 h3 h4 h5 h6 ul ol li dl dt dd blockquote pre code a img figure figcaption table thead tbody tfoot tr th td strong b em i u s sup sub'.split(' '));
const allowedAttrs=new Set('alt title width height colspan rowspan lang id'.split(' '));
const discovered=new Array(seeds.length);
let cursor=0;
async function worker(){
 while(cursor<seeds.length){
  const i=cursor++,seed=seeds[i];
  try {
   const res=await get(seed.url);
   if(new URL(res.url).hostname!=='sanchaya.org')throw Error('External redirect');
   if(decodeURI(new URL(res.url).pathname)!==decodeURI(new URL(seed.url).pathname))throw Error('Unexpected redirect to '+res.url);
   const $=load(await res.text());
   const article=$('article[id^="post-"]').first();
   const body=$('body');
   const candidate=article.find('.entry-content').first();
   const content=candidate.length?candidate:$('#main-content .entry-content').first().length?$('#main-content .entry-content').first():$('#main-content .et_pb_post_content').first();
   if(!content.length)throw Error('No reliable content selector');
   const rawTitle=$('meta[property="og:title"]').attr('content')||article.find('h1').first().text()||$('#main-content h1').first().text();
   if(!rawTitle.trim())throw Error('No title');
   const idMatch=(article.attr('id')||body.attr('class')||'').match(/(?:post-|page-id-|postid-)(\d+)/);
   const wpId=idMatch?Number(idMatch[1]):null;
   const id=wpId||Number.parseInt(createHash('sha1').update(seed.url).digest('hex').slice(0,10),16);
   const slug=decodeURIComponent(new URL(seed.url).pathname.split('/').filter(Boolean).at(-1)||'homepage');
   const date=$('meta[property="article:published_time"]').attr('content')||'';
   const author=article.find('.author.vcard').first().text().trim()||'';
   content.find('script,style,iframe,object,embed,form,svg,math,template,nav,button,.comment-list,.comment-respond,.et_pb_comments_module,.et_pb_blog_grid,.et_pb_social_media_follow').remove();
   const media=[];
   content.find('*').each((_,el)=>{
    const node=$(el);
    if(!allowed.has(el.tagName)){node.replaceWith(node.contents());return}
    for(const [key,value] of Object.entries(el.attribs||{})){
     if(['src','href'].includes(key)){
      if(value.startsWith('#'))continue;
      try{const link=new URL(value,seed.url);if(!['https:','http:','mailto:'].includes(link.protocol)||(key==='src'&&link.protocol==='mailto:'))node.removeAttr(key);else{node.attr(key,link.href);if(link.hostname==='sanchaya.org'&&(/^(?:\/storage\/|\/wp-content\/uploads\/)/.test(link.pathname)))media.push(link.href)}}catch{node.removeAttr(key)}
     }else if(!allowedAttrs.has(key))node.removeAttr(key);
    }
   });
   const cleaned=content.html()?.trim()||'';
   if(!content.text().trim()&&!content.find('img').length)throw Error('Empty extracted content');
   const excerpt=content.text().replace(/\s+/g,' ').trim().slice(0,220);
   discovered[i]={...seed,media:[...new Set(media)],post:{id,wpId,type:seed.type,title:rawTitle.trim(),slug,date,author,excerpt,content:cleaned,sourceUrl:seed.url,lang:$('html').attr('lang')?.startsWith('en')?'en':'kn'}};
  }catch(e){discovered[i]={...seed,error:e.message};}
 }
}
await Promise.all(Array.from({length:12},worker));
const posts=discovered.filter(x=>x.post).map(x=>x.post);
const slugs=new Set();
for(const p of posts){if(slugs.has(p.slug))p.slug+='-'+p.id;slugs.add(p.slug)}
posts.sort((a,b)=>b.date.localeCompare(a.date));
const urls=posts.flatMap(p=>[{legacy:new URL(p.sourceUrl).pathname,destination:'/archive/'+encodeURIComponent(p.slug)+'/',status:301,wp_id:p.wpId},...(p.wpId?[{legacy:'/?p='+p.wpId,destination:'/archive/'+encodeURIComponent(p.slug)+'/',status:301,wp_id:p.wpId}]:[])]);
await mkdir('output',{recursive:true});
await writeFile('src/data/legacy-posts.json',JSON.stringify(posts,null,2)+'\n');
await writeFile('src/data/legacy-urls.json',JSON.stringify(urls,null,2)+'\n');
await writeFile('output/public-migration-report.json',JSON.stringify({source:origin+'/wp-sitemap.xml',inventoryCount:seeds.length,recovered:posts.length,failures:discovered.filter(x=>x.error),media:[...new Set(discovered.flatMap(x=>x.media||[]))],missingDates:posts.filter(p=>!p.date).map(p=>p.sourceUrl)},null,2)+'\n');
console.log('Public recovery:',posts.length,'of',seeds.length,'entries. Review output/public-migration-report.json before cutover.');
if(!posts.length)process.exitCode=1;
