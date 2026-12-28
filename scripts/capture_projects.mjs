import {chromium} from 'playwright';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
const projects=JSON.parse(await readFile('src/data/project-catalog.json','utf8')).filter(p=>p.featured);
await mkdir('output/project-captures',{recursive:true});
const browser=await chromium.launch({headless:true});
const captures=[];
try{for(const project of projects){
 for(const [device,viewport] of [['desktop',{width:1440,height:900}],['mobile',{width:390,height:844}]]){
  const page=await browser.newPage({viewport,deviceScaleFactor:1});
  try{
   const response=await page.goto(project.url,{waitUntil:'domcontentloaded',timeout:30000});
   if(!response?.ok()||!/(^|\.)sanchaya\.(org|net)$/.test(new URL(page.url()).hostname))throw Error('Page unavailable or unexpected redirect');
   await page.waitForTimeout(2000);
   const path='output/project-captures/'+project.slug+'-'+device+'.png';
   await page.screenshot({path});captures.push({slug:project.slug,device,path,url:page.url(),title:await page.title(),checkedAt:new Date().toISOString()});
  }catch(e){captures.push({slug:project.slug,device,error:e.message})}
  finally{await page.close()}
 }
}}finally{await browser.close()}
await writeFile('output/project-captures/report.json',JSON.stringify(captures,null,2));
