import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {join,resolve} from 'node:path';
const mappings=JSON.parse(await readFile('src/data/legacy-urls.json','utf8').catch(()=> '[]'));
const root=resolve('dist'), report=[];
for(const m of mappings){
 const src=new URL(m.legacy,'https://sanchaya.org'), dest=new URL(m.destination,'https://sanchaya.org');
 if(src.hostname!=='sanchaya.org'||dest.hostname!=='sanchaya.org'||!dest.pathname.startsWith('/archive/'))continue;
 if(src.search||src.pathname==='/'){report.push({...m,outcome:'server redirect required'});continue}
 const pathname=decodeURIComponent(src.pathname).replace(/^\/+|\/+$/g,'');
 const output=resolve(root,pathname,'index.html');
 if(!output.startsWith(root+'/'))throw Error('Unsafe redirect '+m.legacy);
 const exists=await access(output).then(()=>true,()=>false);
 if(exists){report.push({...m,outcome:'existing route preserved; review'});continue}
 const path=dest.pathname.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
 await mkdir(join(root,pathname),{recursive:true});
 await writeFile(output,`<!doctype html><html lang="kn"><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="https://sanchaya.org${path}"><meta http-equiv="refresh" content="0;url=${path}"><title>Moved · ಪುಟ ಸ್ಥಳಾಂತರಗೊಂಡಿದೆ</title><p><a href="${path}">Continue to the archive</a></p></html>`);
 report.push({...m,outcome:'static fallback generated'});
}
await mkdir('output',{recursive:true});
await writeFile('output/redirect-audit.json',JSON.stringify(report,null,2)+'\n');
console.log('Legacy redirect outcomes:',report.length);
