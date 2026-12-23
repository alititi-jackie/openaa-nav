import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import Groups from '../assets/groups.js';import Cards from '../assets/cards.js';
const rows=JSON.parse(fs.readFileSync('data/resources.json')).filter(r=>r.status==='active');
test('P1 explicit subcategory/place filter is a true intersection',()=>{
 const amazon=rows.find(r=>r.id==='amazon');
 assert.equal(Groups.matches(amazon,'购物','超市食品','全部'),false);
 assert.equal(Groups.matches(amazon,'购物','综合购物','全部'),true);
 assert.equal(Groups.matches(amazon,'购物','全部','全部'),true);
 const costco=rows.find(r=>r.id==='costco');
 assert.equal(Groups.matches(costco,'购物','超市食品','全部'),true);
});
test('P1 APP platform filter drops apps missing the selected store',()=>{
 const apps=rows.filter(r=>r.type==='APP');
 const android=apps.filter(r=>Cards.hasStore(r,'android'));
 assert.ok(android.length<apps.length);
 assert.ok(android.every(r=>r.links.android));
 assert.ok(!android.some(r=>r.name.includes('Apple')));
 assert.equal(apps.filter(r=>Cards.hasStore(r,'ios')).length,apps.filter(r=>r.links.ios).length);
 assert.equal(Cards.hasStore({type:'网站',links:{web:'https://example.com'}},'android'),true);
});
test('P1 nav wiring: explicit filters drop other results, bars stay clearable, store in URL',()=>{
 const nav=fs.readFileSync('assets/nav.js','utf8');
 assert.match(nav,/const explicit=\(mode==='search'/);
 assert.match(nav,/rows=found\.current\.filter\(r=>NavGroups\.matches\(r,groupKey,sub,place\)\);other=\[\]/);
 assert.match(nav,/stores\.hidden=type!=='APP'/);
 assert.match(nav,/el\.hidden=searching&&mode==='search'&&id==='sub-categories'/);
 assert.match(nav,/store:type==='APP'\?store:null/);
 assert.match(nav,/if\(\['ios','android'\]\.includes\(p\.get\('store'\)\)\)store=p\.get\('store'\)/);
 assert.doesNotMatch(nav,/NavGroups\.prioritize\(found\.current/);
});
