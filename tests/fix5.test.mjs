import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {pages} from '../src/pages.mjs';
import Cards from '../assets/cards.js';import Groups from '../assets/groups.js';
const data=JSON.parse(fs.readFileSync('data/resources.json'));const site=JSON.parse(fs.readFileSync('site.config.json'));
const p=pages(data,site);
test('address entries unified: /places/ matches address channel scope',()=>{
 const count=h=>h.match(/(\d+) 项导航资料/)?.[1];
 assert.equal(count(p['places/index.html']),count(p['category/nyc-address/index.html']));
 assert.match(p['places/index.html'],/data-mode="address" data-type="全部"[^>]*data-category="纽约地址"/);
 assert.match(p['index.html'],/href="\/category\/nyc-address\/"><span[^>]*>[\s\S]*?地址导航/);
 for(const place of ['景点','购物','品牌店','实用'])assert.match(p['places/index.html'],new RegExp('data-place="'+place+'"'));
 assert.match(p['places/index.html'],/Chelsea Market/);assert.match(p['places/index.html'],/Apple Fifth Avenue/);
});
test('merchant group names match card labels',()=>{
 const biz=data.filter(r=>r.status==='active'&&r.type==='商家');
 for(const g of Groups.groups(biz,'商家'))for(const r of g.rows){
  const label=Cards.render(r).match(/nav-place-title[\s\S]*?oa-card-desc">([^<]+)</)?.[1];
  assert.equal(label,g.name,r.name);
 }
 assert.equal(Groups.classify(biz.find(r=>r.name.startsWith('Chelsea Market')),'商家'),'购物商场');
 assert.equal(Groups.classify(biz.find(r=>r.name.startsWith('36街 Costco')),'商家'),'超市');
});
