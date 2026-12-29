import assert from 'node:assert/strict';
import { classify, mergeCatalog } from './catalog_rules.mjs';
assert.equal(classify('https://vachana.sanchaya.net/'),'verified-sanchaya-domain');
for(const url of ['https://sanchaya.net.example.com/','https://sanchaya.github.io/tool','https://someone.org/','ftp://sanchaya.org','https://sanchaya.org@other.org/']) assert.equal(classify(url),'review-required');
const common={nameKn:'ಕನ್ನಡ',nameEn:'Kannada',category:'Test',summaryKn:'ಪಠ್ಯ'};
const {projects,review}=mergeCatalog([{...common,slug:'old',url:'https://tool.sanchaya.net',featured:true,summaryEn:'Description'}],[{...common,slug:'new',url:'https://tool.sanchaya.net/',image:'/project-images/new.webp'},{...common,slug:'partner',url:'https://external.org'}]);
assert.equal(projects.length,1);assert.equal(projects[0].slug,'old');assert.equal(projects[0].summaryEn,'Description');assert.equal(projects[0].image,'/project-images/new.webp');assert.deepEqual(projects[0].aliases,['new']);assert.equal(review.length,1);
console.log('Catalogue classification, deduplication and legacy aliases passed');
