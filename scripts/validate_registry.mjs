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
const briefs=JSON.parse(await readFile('src/data/project-briefs.json','utf8')),terms=JSON.parse(await readFile('src/data/brief-terms.json','utf8'));
const kannada=/[\u0c80-\u0cff]/;
for(const [slug,b] of Object.entries(briefs)){
 if(!records.some(p=>p.slug===slug))throw Error('Brief for unknown project '+slug);
 for(const f of b.facts||[])if(!terms.labels[f.label]||!f.en||!f.kn)throw Error('Bad fact in brief '+slug);
 for(const u of b.uses||[])if(!terms.audiences[u.who]||!u.en||kannada.test(u.en)||!kannada.test(u.kn))throw Error('Bad use in brief '+slug);
}
for(const p of records)if(!briefs[p.slug]?.uses&&!terms.shared[p.categoryKey])throw Error('No uses written for '+p.slug);
console.log('Validated '+Object.keys(briefs).length+' project briefs.');
const events=JSON.parse(await readFile('src/data/timeline.json','utf8')),starts=JSON.parse(await readFile('src/data/project-starts.json','utf8'));
const dated=/^20\d\d(-\d\d(-\d\d)?)?$/;
for(const e of events)if(!dated.test(e.date)||!e.source||!e.en.title||!e.en.text||kannada.test(e.en.title+e.en.text)||!kannada.test(e.kn.title)||!kannada.test(e.kn.text))throw Error('Bad timeline event '+e.date);
for(const [slug,s] of Object.entries(starts))if(!records.some(p=>p.slug===slug)||!(s.told?dated:/^20\d\d-\d\d-\d\d$/).test(s.date)||[s.repo,s.post,s.told].filter(Boolean).length!==1)throw Error('Bad start date for '+slug);
console.log('Validated '+events.length+' timeline events and '+Object.keys(starts).length+' project dates.');
