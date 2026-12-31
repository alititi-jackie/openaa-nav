import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import Search from '../assets/search.js';import Cards from '../assets/cards.js';import Regions from '../assets/regions.js';
import {buildSearchIndex} from '../src/search-index.mjs';import {pages} from '../src/pages.mjs';
const rows=JSON.parse(fs.readFileSync('data/resources.json')).filter(r=>r.status==='active');
const dict=JSON.parse(fs.readFileSync('data/search-dictionary.json')),idx=buildSearchIndex(rows,dict);
const site=JSON.parse(fs.readFileSync('site.config.json'));
const all=q=>Search.find(rows,idx,q,'全美国',()=>true).current;
const ids=q=>all(q).map(r=>r.id);
test('NAV-011 region filter off by default, no controls, region pages retained',()=>{
 assert.equal(site.regionFilterEnabled,false);
 const p=pages(rows,site);
 for(const h of Object.values(p)){assert.doesNotMatch(h,/id="area"|locate-region|查看当地导航/);assert.match(h,/data-region-filter="off"/)}
 assert.ok(p['region/nyc/index.html'].includes('纽约市导航'));
 assert.ok(p['search/index.html'].includes(`${rows.length} 项导航资料`));
});
test('NAV-011 APP exempt from region matching',()=>{
 const regionData=JSON.parse(fs.readFileSync('data/regions.json'));
 assert.ok(Regions.matches({type:'APP',region:'纽约市'},'宾州',regionData));
 assert.ok(!Regions.matches({type:'机构',region:'纽约市'},'宾州',regionData));
});
test('NAV-011 region labels',()=>{
 const by=id=>rows.find(r=>r.id===id);
 assert.match(Cards.render(by('nydmv')),/nav-region-tag">纽约州</);
 assert.match(Cards.render(by('njmvc')),/nav-region-tag">新泽西</);
 assert.match(Cards.render(by('mta')),/nav-region-tag">纽约市</);
 assert.doesNotMatch(Cards.render(by('uscis')),/nav-region-tag/);
 assert.doesNotMatch(Cards.render(by('amazon')),/nav-region-tag/);
 const app=rows.find(r=>r.type==='APP'&&r.region!=='全国');if(app)assert.doesNotMatch(Cards.render(app),/nav-region-tag/);
 assert.match(Cards.render(by('airport-ewr')),/nav-region-tag">新泽西</);
});
test('NAV-011 region+name combo search',()=>{
 for(const q of ['纽约 DMV','纽约DMV','DMV纽约','NY DMV','紐約DMV','niuyue DMV']){const results=ids(q);assert.ok(results.includes('nydmv'),q);assert.ok(results.every(id=>rows.find(r=>r.id===id).region.startsWith('纽约')),q);}
 for(const q of ['新泽西 DMV','NJ DMV','新泽西DMV'])assert.deepEqual(ids(q),['njmvc'],q);
 assert.ok(ids('纽约苹果店').length&&ids('纽约苹果店').every(id=>rows.find(r=>r.id===id).region.startsWith('纽约')));
 assert.ok(!ids('纽约 Apple').includes('shop-apple'));
 assert.ok(ids('新泽西Costco').length&&ids('新泽西Costco').every(id=>rows.find(r=>r.id===id).region==='新泽西'));
 assert.ok(ids('纽约地铁').includes('mta'));
 assert.ok(ids('法拉盛超市').length>=3);
 assert.deepEqual(ids('布鲁克林银行'),[]);
 assert.ok(ids('苹果').includes('shop-apple'));
 assert.ok(ids('EWR').includes('airport-ewr'));
 assert.ok(ids('纽约').length>20);assert.ok(ids('新泽西').length>5);
 assert.deepEqual(ids('宾州 DMV'),['padot']);
});
