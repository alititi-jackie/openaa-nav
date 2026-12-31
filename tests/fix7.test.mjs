import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {pages} from '../src/pages.mjs';
import Groups from '../assets/groups.js';import Cards from '../assets/cards.js';
const data=JSON.parse(fs.readFileSync('data/resources.json'));const site=JSON.parse(fs.readFileSync('site.config.json'));
const active=data.filter(r=>r.status==='active');const p=pages(data,site);
test('search type scope matches actual active records',()=>{
 assert.equal(active.filter(r=>Groups.matchesType(r,'网站')).length,active.filter(r=>['网站','机构'].includes(r.type)&&!r.address&&!r.map_query).length);
 assert.ok(active.filter(r=>Groups.matchesType(r,'网站')&&r.categories?.includes('政府办事')).length>=64);
 assert.ok(active.filter(r=>Groups.matchesType(r,'景点')).length>=135);
 assert.equal(active.filter(r=>Groups.matchesType(r,'景点')).length,active.filter(r=>Cards.isPlace(r)).length);
 assert.equal(active.filter(r=>Groups.matchesType(r,'商家')).length,active.filter(r=>r.type==='商家').length);
 assert.equal(active.filter(r=>Groups.matchesType(r,'APP')).length,active.filter(r=>r.type==='APP').length);
 assert.equal(active.filter(r=>Groups.matchesType(r,'工具')).length,10);
 assert.equal(active.filter(r=>Groups.matchesType(r,'全部')).length,active.length);
});
test('search chips drop duplicate agency type, label places as address, legacy type maps to website',()=>{
 const search=p['search/index.html'];
 assert.doesNotMatch(search,/data-type="机构"/);
 assert.match(search,/data-type="景点"[^>]*>地址</);
 assert.match(fs.readFileSync('assets/nav.js','utf8'),/p\.get\('type'\)==='机构'\?'网站'/);
 assert.match(fs.readFileSync('src/pages.mjs','utf8'),/NavGroups\.matchesType\(r,type\)/);
});
test('dead code removed',()=>{
 assert.equal(Groups.prioritize,undefined);
 assert.doesNotMatch(fs.readFileSync('assets/cards.js','utf8'),/const icons=/);
 assert.doesNotMatch(fs.readFileSync('assets/nav.css','utf8'),/nav-resource-icon/);
});
