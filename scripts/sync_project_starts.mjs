// Dates each project from the first commit in its public repository: npm run sync-timeline
// Known dates are never refetched, so a corrected entry in project-starts.json stays. Read new dates before committing:
// a repository copied from another starts with the older one's history.
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {tmpdir} from 'node:os';
const run=promisify(execFile),file='src/data/project-starts.json';
// Repositories whose name is not the first part of the site's address.
const renamed={'vachana-sanchaya':'vachanasanchaya','pustaka-sanchaya':'pustakasanchaya','samooha-sanchaya-net':'samoohasanchaya','pada-sanchaya':'padasanchaya','ocr-sanchaya-net':'ocrsanchaya','isbn-sanchaya-net':'isbn-kannada','archaeology-sanchaya-net':'archaeology.kar','kutuhali-sanchaya-net':'kuthuhali','samvaada-sanchaya-net':'samvaada-maasika','converter-sanchaya-net':'kannada-font-converter','vyakarana-sanchaya-net':'kannada-grammar','typekannada-sanchaya-net':'typing-kannada','typetest-sanchaya-net':'typetest-kannada','trainocr-sanchaya-net':'tesseract-training-kannada','karnata-sanchaya':'karnata-sanchaya','bhasha-sanchaya':'bhashasanchaya','radio-sanchaya':'radiosanchaya','tv-sanchaya':'tvsanchaya','podcast-sanchaya-net':'podcastsanchaya','cinema-sanchaya-net':'chitrasanchaya','news-sanchaya-net':'newssanchaya','classical-kannada-sanchaya':'classical-kannada','ekikarana-sanchaya':'ekikarana-sanchaya'};
const projects=JSON.parse(await readFile('src/data/project-catalog.json','utf8')),starts=JSON.parse(await readFile(file,'utf8').catch(()=>'{}'));
const queue=projects.filter(p=>!starts[p.slug]),undated=[];
const tmp=await mkdtemp(tmpdir()+'/starts-');
await Promise.all(Array.from({length:8},async()=>{
 for(let p;p=queue.shift();){
  const {hostname,pathname}=new URL(p.url),repo=renamed[p.slug]||(hostname==='sanchaya.github.io'?pathname.split('/')[1]:hostname.split('.')[0]);
  try{
   await run('git',['clone','-q','--bare','--filter=tree:0','https://github.com/sanchaya/'+repo,`${tmp}/${p.slug}`],{env:{...process.env,GIT_TERMINAL_PROMPT:'0'},timeout:60000});
   const {stdout}=await run('git',['-C',`${tmp}/${p.slug}`,'log','--format=%as'],{maxBuffer:1e8});
   starts[p.slug]={date:stdout.trim().split('\n').sort()[0],repo};console.log(starts[p.slug].date,p.slug);
  }catch{undated.push(p.slug)}
 }
}));
await rm(tmp,{recursive:true});
await writeFile(file,JSON.stringify(Object.fromEntries(Object.entries(starts).sort((a,b)=>a[1].date.localeCompare(b[1].date)||a[0].localeCompare(b[0]))),null,1)+'\n');
console.log(`${Object.keys(starts).length} projects dated. No public history found for: ${undated.join(', ')||'none'}`);
