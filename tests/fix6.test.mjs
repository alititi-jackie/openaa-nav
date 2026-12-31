import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {pages} from '../src/pages.mjs';
import Cards from '../assets/cards.js';import Groups from '../assets/groups.js';
const data=JSON.parse(fs.readFileSync('data/resources.json'));const site=JSON.parse(fs.readFileSync('site.config.json'));
const active=data.filter(r=>r.status==='active');const p=pages(data,site);
test('website overview includes government agencies',()=>{
 const web=p['web/index.html'];
 for(const name of ['美国国税局 IRS','美国移民局 USCIS','SSA','USA.gov'])assert.match(web,new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
 const gov=web.match(/政府办事<\/h2>([\s\S]*?)<\/section>/)?.[1]||'';
 assert.ok((gov.match(/nav-resource/g)||[]).length>=13,'government group should list non-DMV agencies');
 assert.match(fs.readFileSync('assets/nav.js','utf8'),/NavGroups\.matchesType\(r,type\)/);
});
test('APP subcategories have no empty group on either store',()=>{
 const apps=active.filter(r=>r.type==='APP');
 for(const store of ['ios','android']){
  const rows=apps.filter(r=>Cards.hasStore(r,store));
  for(const g of Groups.groups(rows,'APP'))assert.ok(g.rows.length>0,store+' '+g.name);
  assert.ok(!Groups.groups(rows,'APP').some(g=>g.name==='其它'),store+' should not show empty 其它');
 }
 assert.ok(!p['apps/index.html'].includes('data-sub="其它"'));
});
test('every NYC address card has an official/info link',()=>{
 const places=active.filter(r=>r.categories?.includes('纽约地址')&&Cards.isPlace(r));
 assert.ok(places.length>=134,'existing address coverage must not shrink');
 for(const r of places)assert.match(Cards.render(r),/官方|米其林指南/,r.name);
});
