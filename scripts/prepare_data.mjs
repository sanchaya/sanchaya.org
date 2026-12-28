import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {mergeCatalog} from './catalog_rules.mjs';
const legacy='src/data/legacy-posts.json';
const existing=JSON.parse(await readFile(legacy,'utf8'));
if(!existing.length){
 const snapshot=await readFile('snapshots/legacy-posts.json.gz').catch(()=>null);
 if(snapshot)await writeFile(legacy,gunzipSync(snapshot));
}
const current=JSON.parse(await readFile('src/data/project-catalog.json','utf8'));
const curated=JSON.parse(await readFile('src/data/projects.json','utf8'));
const projects=current.length?current:mergeCatalog(curated,[]).projects;
const manifest={schemaVersion:'1.1',source:'https://classicalkannada.org/sanchaya/',projects};
await mkdir('public/ecosystem',{recursive:true});
await writeFile('public/ecosystem/projects.json',JSON.stringify(manifest,null,2)+'\n');
await writeFile('public/ecosystem/projects.js','window.SanchayaEcosystem=Object.freeze('+JSON.stringify(manifest)+');\n');
