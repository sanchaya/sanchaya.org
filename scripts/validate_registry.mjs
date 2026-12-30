import {readFile,access} from 'node:fs/promises';
import {classify,key} from './catalog_rules.mjs';
const source = JSON.parse(await readFile('src/data/project-catalog.json','utf8'));
const curated = JSON.parse(await readFile('src/data/projects.json','utf8'));
const records = source.length ? source : curated;
if(process.argv.includes('--require-sync') && !source.length) throw Error('Catalogue sync required');
const slugs=new Set(),urls=new Set();
for(const p of records){
 for(const k of ['slug','nameKn','nameEn','category','summaryKn','url']) if(typeof p[k]!=='string'||!p[k].trim())throw Error('Missing '+k+' in '+p.slug);
 if(classify(p.url)!=='verified-sanchaya-domain')throw Error('External resource in registry '+p.url);
 if(urls.has(key(p.url)))throw Error('Duplicate URL '+p.url);urls.add(key(p.url));
 for(const slug of [p.slug,...p.aliases||[]]){if(!/^[a-z0-9][a-z0-9-]*$/.test(slug)||slugs.has(slug))throw Error('Invalid/duplicate slug '+slug);slugs.add(slug)}
 for(const image of [p.image,p.desktopImage,p.mobileImage]) if(image?.startsWith('/'))await access('public'+image);
}
console.log('Validated '+records.length+' projects and '+slugs.size+' slugs.');
