import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import Search from '../assets/search.js';import {buildSearchIndex} from '../src/search-index.mjs';
const rows=JSON.parse(fs.readFileSync('data/resources.json')).filter(r=>r.status==='active'),index=buildSearchIndex(rows,JSON.parse(fs.readFileSync('data/search-dictionary.json')));
const find=q=>Search.find(rows,index,q,'全美国',()=>true);
const ids=q=>find(q).current.map(r=>r.id);
test('Chinese brand nicknames, simplified/traditional, pinyin and region combinations',()=>{
 for(const [q,id] of [['纽约北脸','nyc-outdoor-northface'],['紐約始祖鳥','nyc-outdoor-arcteryx'],['纽约 arcteryx','nyc-outdoor-arcteryx'],['纽约 shizuniao','nyc-outdoor-arcteryx'],['纽约 szn','nyc-outdoor-arcteryx'],['法拉盛优衣库','expand-place-uniqlo-skyview'],['法拉盛优衣哭','expand-place-uniqlo-skyview'],['法拉盛蔻驰','expand-place-coach-skyview'],['纽约大鹅','nyc-outdoor-canadagoose'],['新泽西开市客','nyc-costco-nj']]){
  if(q==='新泽西开市客'){assert.ok(find(q).current.some(r=>r.region==='新泽西'&&/costco/i.test(r.name)),q);continue}
  assert.ok(ids(q).includes(id),q+' -> '+ids(q).slice(0,10));
 }
});
test('fuzzy results tolerate transposed letters, missing letters and Chinese typos',()=>{
 for(const [q,id] of [['applle','shop-apple'],['arcteyrx','expand-arcteryx'],['优衣哭','expand-place-uniqlo-skyview'],['始祖乌','nyc-outdoor-arcteryx']]){
  const f=find(q);assert.ok(f.current.some(r=>r.id===id),q+' -> '+f.current.map(r=>r.id));assert.ok(f.approximate,q);
 }
 assert.ok(!find('优衣库').approximate);assert.ok(!ids('苹果').includes('wechat'));assert.deepEqual(ids('布鲁克林银行'),[]);assert.deepEqual(ids('纽约 DMV 无关xyz'),[]);
});
test('everyday colloquial searches and punctuation-insensitive brands',()=>{
 for(const [q,id] of [['交停车费','expand-parknyc'],['扫街时间','expand-asp'],['纽约停车罚款','expand-nycpay'],['法拉盛联邦速递','expand-place-fedex-shipspace'],['newbalance','expand-newbalance'],['找工作','expand-indeed'],['看医生','expand-zocdoc']]){
  if(q==='纽约停车罚款'){assert.ok(find(q).current.some(r=>/罚单/.test(r.name)),q);continue}
  assert.ok(ids(q).includes(id),q+' -> '+ids(q).slice(0,10));
 }
});
test('no results in a category can navigate directly to all-site search',()=>{const nav=fs.readFileSync('assets/nav.js','utf8');assert.match(nav,/搜索全站/);assert.match(nav,/compositionstart/);assert.match(nav,/cancelSearch/);});
