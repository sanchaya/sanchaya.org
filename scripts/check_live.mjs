import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {classify,canEmbed} from './catalog_rules.mjs';
const projects=JSON.parse(await readFile('src/data/project-catalog.json','utf8'));
const results=new Array(projects.length);
let cursor=0;
async function worker(){
 while(cursor<projects.length){
  const i=cursor++, p=projects[i];
  try{
   const r=await fetch(p.url,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(12000),headers:{'user-agent':'Sanchaya portal link audit'}});
   results[i]={slug:p.slug,url:p.url,finalUrl:r.url,httpStatus:r.status,classification:classify(r.url),result:r.ok?'reachable':'needs-review',embeddable:r.ok&&r.url.startsWith('https:')&&canEmbed(r.headers),xFrameOptions:r.headers.get('x-frame-options'),csp:r.headers.get('content-security-policy')};
  }catch(e){results[i]={slug:p.slug,url:p.url,result:'unconfirmed',error:e.message}}
 }
}
await Promise.all(Array.from({length:16},worker));
await mkdir('output',{recursive:true});await writeFile('output/live-audit.json',JSON.stringify({checkedAt:new Date().toISOString(),results},null,2));
const checkedAt=new Date().toISOString();
for(let i=0;i<projects.length;i++){projects[i].liveStatus=results[i].result;projects[i].lastChecked=checkedAt;projects[i].embeddable=Boolean(results[i].embeddable);}
await writeFile('src/data/project-catalog.json',JSON.stringify(projects,null,2)+'\n');
console.log(results.reduce((a,r)=>(a[r.result]=(a[r.result]||0)+1,a),{}));
for(const r of results.filter(r=>!r.embeddable))console.log('Cannot open inside the wall:',r.slug,r.finalUrl||r.url,r.httpStatus??r.error,'| X-Frame-Options:',r.xFrameOptions,'| CSP:',r.csp);
