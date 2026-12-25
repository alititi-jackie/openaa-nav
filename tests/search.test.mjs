import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import Search from '../assets/search.js';import Cards from '../assets/cards.js';import {buildSearchIndex} from '../src/search-index.mjs';
const rows=JSON.parse(fs.readFileSync('data/resources.json')).filter(r=>r.status==='active'),dict=JSON.parse(fs.readFileSync('data/search-dictionary.json')),idx=buildSearchIndex(rows,dict);
const all=q=>Search.find(rows,idx,q,'全美国',()=>true).current;
test('multilingual terms, accents, domains and phonetics',()=>{for(const q of ['银行','銀行','bank','banco','yinhang','yh'])assert.ok(all(q).some(r=>r.id==='bank-chase'||r.id==='bank-bankofamerica'),q);for(const q of ['驾照','駕照','licencia de conducir','driver license','jiazhao','DMV'])assert.ok(all(q).some(r=>r.id==='nydmv'),q);assert.ok(all('dmv.ny.gov').some(r=>r.id==='nydmv'));assert.ok(all('NY DMV').some(r=>r.id==='nydmv'));assert.ok(all('dirección').length===all('direccion').length);assert.ok(all('10013').some(r=>r.address?.includes('10013')))});
test('search partitions all matching IDs without duplicates or region exclusion',()=>{const f=Search.find(rows,idx,'Apple','纽约市',r=>r.categories?.includes('购物')&&!Cards.isPlace(r));assert.ok(f.current.length);assert.ok(f.other.length);assert.equal(new Set([...f.current,...f.other].map(r=>r.id)).size,f.current.length+f.other.length);assert.equal(f.current.length+f.other.length,all('Apple').length)});
test('highlight visible matching text and escape HTML',()=>{const h=Search.highlighter('Banco',idx);assert.match(h('大通银行'),/<mark class="nav-search-hit">银行<\/mark>/);assert.match(h('銀行'),/<mark/);assert.equal(h('<script>'),'&lt;script&gt;');assert.doesNotMatch(h('不相关'),/<mark/);const r=rows.find(r=>r.id==='bank-chase');assert.match(Cards.render(r,'ios',h),/<mark/)});

import Groups from '../assets/groups.js';
const fixedQueries=[["美国移民局","uscis"],["美國移民局","uscis"],["USCIS","uscis"],["美国国税局","irs"],["IRS","irs"],["纽约 DMV","nydmv"],["NY DMV","nydmv"],["dmv.ny.gov","nydmv"],["宾州 PennDOT","padot"],["新泽西 MVC","njmvc"],["亚马逊","amazon"],["沃尔玛","walmart"],["好市多","costco"],["大华超市","ranch"],["Target","target"],["Best Buy","bestbuy"],["CVS","cvs"],["家得宝","homedepot"],["中央公园","central"],["中央公園","central"],["自由女神像","nyc-自由女神batterypark"],["自由钟","liberty"],["纽约公共图书馆","nypl"],["纽约 MTA","mta"],["微信","wechat"],["谷歌地图","maps"],["Apple 支持","apple-support"],["大通银行","bank-chase"],["富国银行","bank-wellsfargo"],["美国银行","bank-bankofamerica"],["国泰银行","bank-国泰银行"],["华美银行","bank-华美银行"],["中国银行","bank-中国银行"],["信用查询","bank-annualcreditreport"],["支付宝","apps-支付宝alipay"],["铁路12306","apps-铁路12306chinarailway12306"],["谷歌翻译","apps-谷歌翻译googletranslate"],["小红书","apps-小红书rednote"],["企业微信","apps-企业微信wecom"],["钉钉","apps-钉钉dingtalk"],["优步","apps-优步uber"],["爱彼迎","apps-爱彼迎airbnb"],["淘宝","shop-淘宝taobao"],["天猫","shop-天猫tmall"],["京东","shop-京东jd"],["拼多多","shop-拼多多"],["时代广场","nyc-时代广场timessquare"],["布鲁克林大桥","nyc-布鲁克林大桥brooklynbridge"],["帝国大厦","nyc-帝国大厦empirestatebuilding"],["法拉盛缅街地铁站","nyc-法拉盛缅街地铁站flushingmainstreet"]];
test('50 fixed Chinese and multilingual search cases: at least 45 top-three hits',()=>{assert.equal(fixedQueries.length,50);const missed=fixedQueries.filter(([q,id])=>!all(q).slice(0,3).some(r=>r.id===id));console.log('Top-three hits:',50-missed.length,'/50; misses:',JSON.stringify(missed));assert.ok(missed.length<=5,JSON.stringify(missed))});
test('index excludes absent values and all groups partition without duplicates',()=>{for(const e of idx.items)for(const k of ['names','aliases','fields','phonetic'])assert.ok(!e[k].some(v=>v==='undefined'||v==='null'));for(const q of ['undefined','null'])assert.equal(all(q).length,0);for(const k of ['全部','购物','APP','AI','银行金融','DMV','地址','商家','工具','通讯','视频','社交','生活服务','政府办事','其它']){const ids=Groups.groups(rows,k).flatMap(g=>g.rows.map(r=>r.id));assert.equal(ids.length,rows.length,k);assert.equal(new Set(ids).size,rows.length,k)}});
test('multiword concepts in mixed query and exact names',()=>{assert.ok(all('new york DMV').some(r=>r.id==='nydmv'));assert.ok(all('parque central').some(r=>r.id==='central'));assert.equal(all('美国移民局 USCIS')[0].id,'uscis')});

test('Statue of Liberty search returns exactly two ferry departures instead of the island record',()=>{const ids=all('自由女神像').map(r=>r.id);assert.ok(ids.includes('nyc-自由女神batterypark'));assert.ok(ids.includes('nj-statue-ferry'));assert.ok(!rows.some(r=>r.id==='statue'));});

test('government directory and SSA appear in correct groups',()=>{const u=rows.find(r=>r.id==='government-uscis-office-locator'),s=rows.find(r=>r.id==='main-ssa');assert.ok(u.categories.includes('政府办事'));assert.equal(Groups.classify(u,'政府办事'),'移民领事');assert.equal(Groups.classify(s,'政府办事'),'税务社保');assert.ok(all('社会安全局').some(r=>r.id==='main-ssa'));});

test('QA-001 app store platform hosts do not pollute brand search',()=>{
 for(const q of ['苹果','蘋果','Apple']){
  const hits=all(q);
  assert.ok(hits.some(r=>r.id==='shop-apple'),q);
  assert.ok(hits.some(r=>r.id==='apple-support'),q);
  assert.ok(hits.some(r=>r.id==='apps-苹果地图applemaps'),q);
  assert.ok(!hits.some(r=>r.id==='wechat'),q);
  assert.ok(hits.every(r=>/apple|苹果|蘋果/i.test(r.name)||r.brand_id==='apple'||/\bapple\b/i.test(r.address||'')),JSON.stringify(hits.map(r=>r.id)));
 }
 assert.ok(idx.items.every(e=>!(e.domains||[]).some(s=>/apps\.apple\.com|play\.google\.com/.test(s))));
 assert.ok(all('Red Apple Ct').some(r=>r.id==='nyc-woodburycommon名牌折扣村'));
});
test('QA-002 abbreviation boundaries and phonetic concept isolation',()=>{
 assert.ok(all('SSA').some(r=>r.id==='main-ssa'));
 assert.ok(!all('SSA').some(r=>r.id==='dmv-麻州rmv'));
 assert.doesNotMatch(Search.highlighter('SSA',idx)('Massachusetts'),/<mark/);
 for(const q of ['驾照','DMV','licencia de conducir']){
  const ids=all(q).map(r=>r.id);
  assert.ok(ids.includes('main-dmv各州模拟考试'),q);
  assert.ok(!ids.includes('tool-ledger'),q);
  assert.ok(!ids.includes('tool-life-english'),q);
 }
 for(const q of ['银行','bank','banco']){
  const ids=all(q).map(r=>r.id);
  assert.ok(ids.includes('bank-chase'),q);
  assert.ok(!ids.includes('bank-fidelity'),q);
  assert.ok(!ids.includes('bank-vanguard'),q);
  assert.ok(!ids.includes('bank-experian'),q);
 }
 assert.ok(all('地铁').some(r=>r.id==='mta'));
 assert.ok(all('银行金融').some(r=>r.id==='bank-fidelity'));
 assert.ok(all('投资').some(r=>r.id==='bank-fidelity'));
});

test('dictionary pinyin concepts use same scope as Chinese and initials',()=>{const ids=q=>all(q).map(r=>r.id).sort();for(const q of ['yinhang','yh','銀行'])assert.deepEqual(ids(q),ids('银行'),q);assert.deepEqual(ids('jiazhao'),ids('驾照'));assert.ok(all('weixin').some(r=>r.id==='wechat'));});

test('fuzzy: concatenated, compound, typo and partial queries find entries',()=>{
 const top=(q,id,n=3)=>assert.ok(all(q).slice(0,n).some(r=>r.id===id),q+' -> '+all(q).slice(0,n).map(r=>r.id));
 top('Google地图','maps',1);top('google地图','maps',1);top('Apple地图','apps-苹果地图applemaps',1);
 top('苹果导航','apps-苹果地图applemaps',1);top('导航地图','maps',2);top('导航','apps-苹果地图applemaps',5);
 top('chase银行','bank-chase');top('uber打车','apps-优步uber',1);top('youtube视频','apps-youtube');
 top('amazon购物','amazon');top('订机票','apps-expedia',5);top('酒店预订','apps-expedia',5);
 top('dmv题库','main-dmv各州模拟考试',1);top('gogle','maps',5);top('appel maps','apps-苹果地图applemaps',5);
 top('waz','apps-waze',1);
});
test('nav.js accepts the generated search index schema version',()=>{const nav=fs.readFileSync('assets/nav.js','utf8');assert.ok(!nav.includes("schema_version!=='2.0'"),'stale exact schema check breaks online search');assert.match(nav,/schema_version/);assert.ok(new RegExp('^2\\.').test(idx.schema_version))});
