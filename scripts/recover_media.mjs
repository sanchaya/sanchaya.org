import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {load} from 'cheerio';
const posts=JSON.parse(await readFile('src/data/legacy-posts.json','utf8'));
const root=resolve('public');
const assets=new Set();
for(const p of posts){
 const $=load(p.content);
 $('img[src],a[href]').each((_,el)=>{try{const u=new URL($(el).attr(el.tagName==='img'?'src':'href'));if(u.hostname==='sanchaya.org'&&/^\/(storage|wp-content\/uploads)\//.test(u.pathname))assets.add(u.href)}catch{}})
}
const list=[...assets],result=new Array(list.length);
let i=0;
async function worker(){while(i<list.length){
 const j=i++,u=new URL(list[j]);
 if(!/\.(png|jpe?g|webp|gif|avif)$/i.test(u.pathname)){result[j]={url:u.href,result:'other-media-review'};continue}
 try{
  const r=await fetch(u,{signal:AbortSignal.timeout(20000)});
  if(!r.ok||new URL(r.url).hostname!=='sanchaya.org'||!/^image\/(png|jpeg|webp|gif|avif)/.test(r.headers.get('content-type')||''))throw Error('Not a same-origin image: '+r.status);
  const size=Number(r.headers.get('content-length')||0);if(size>12e6)throw Error('Image exceeds 12 MB cap');
  const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length>12e6)throw Error('Image exceeds 12 MB cap');
  const out=resolve(root,decodeURIComponent(u.pathname).replace(/^\/+/,''));if(!out.startsWith(root+'/'))throw Error('Unsafe media path');
  await mkdir(dirname(out),{recursive:true});await writeFile(out,bytes);result[j]={url:u.href,result:'recovered',path:u.pathname,bytes:bytes.length};
 }catch(e){result[j]={url:u.href,result:'unconfirmed',error:e.message}}
}}
await Promise.all(Array.from({length:12},worker));
await mkdir('output',{recursive:true});await writeFile('output/media-review.json',JSON.stringify(result,null,2)+'\n');
console.log('Media audit:',result.reduce((a,r)=>(a[r.result]=(a[r.result]||0)+1,a),{}));
