import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {pages} from '../src/pages.mjs';
const data=JSON.parse(fs.readFileSync('data/resources.json'));const site=JSON.parse(fs.readFileSync('site.config.json'));
const p=pages(data,site);
test('naming: primary labels match landing titles, website nav lands on overview',()=>{
 assert.match(p['index.html'],/href="\/web\/"/);assert.doesNotMatch(p['index.html'],/网站导航<\/a>[\s\S]{0,80}category\/shopping/);
 assert.match(p['business/index.html'],/<h1 class="nav-topic-title">生活商家<\/h1>/);
 assert.match(p['tools/index.html'],/<h1 class="nav-topic-title">实用工具<\/h1>/);
 assert.match(p['apps/index.html'],/<h1 class="nav-topic-title">常用APP<\/h1>/);
 assert.match(p['category/nyc-address/index.html'],/<h1 class="nav-topic-title">地址导航<\/h1>/);
 assert.match(p['web/index.html'],/<h1 class="nav-topic-title">网站导航<\/h1>/);
});
test('filter group labels, store default, channel search scope',()=>{
 assert.match(p['search/index.html'],/nav-chip-label[^>]*>类型</);assert.match(p['search/index.html'],/nav-chip-label[^>]*>分类</);
 assert.match(p['search/index.html'],/nav-chip-label[^>]*>商店</);assert.match(p['apps/index.html'],/data-store="ios" aria-current="true"/);
 assert.match(p['business/index.html'],/placeholder="搜索生活商家"/);assert.doesNotMatch(p['business/index.html'],/placeholder="搜索全站/);
 const nav=fs.readFileSync('assets/nav.js','utf8');
 assert.match(nav,/const explicit=mode!=='search'/);assert.match(nav,/data-clear-filters/);
 assert.match(nav,/if\(mode==='search'\)\{type='全部';category='全部'/);
});
test('data cleaning: no empty or name-duplicate descriptions',()=>{
 const bad=data.filter(r=>r.status==='active'&&(!r.description||r.name.endsWith(r.description)||r.description===r.name));
 assert.deepEqual(bad.map(r=>r.name),[]);
 const tt=data.find(r=>r.name==='今日头条');assert.ok(!tt.categories.includes('视频'));
});
