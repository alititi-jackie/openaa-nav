import fs from 'node:fs';
const brands=JSON.parse(fs.readFileSync(new URL('../data/brands.json',import.meta.url),'utf8'));
const regionData=JSON.parse(fs.readFileSync(new URL('../data/regions.json',import.meta.url),'utf8'));
import * as OpenCC from 'opencc-js';
import {pinyin} from 'pinyin-pro';
import Search from '../assets/search.js';
const s2t=OpenCC.Converter({from:'cn',to:'tw'}),t2s=OpenCC.Converter({from:'tw',to:'cn'});
const uniq=xs=>[...new Set(xs.filter(Boolean).map(Search.norm).filter(Boolean))];
const variants=xs=>uniq(xs.filter(x=>typeof x==='string'&&x.trim()).flatMap(x=>[x,s2t(x),t2s(x)]));
export function buildSearchIndex(data,dictionary){
const concepts=dictionary.concepts.map(g=>variants(g));
const variantsMap={};for(const g of concepts)for(const t of g){const v=Search.norm(s2t(t));if(v!==t)variantsMap[t]=v}
const items=data.filter(r=>r.status==='active').map(r=>{
const brand=brands.find(b=>b.id===r.brand_id);const names=variants([r.name]),aliases=variants([...(r.aliases||[]),...(brand?.aliases||[]),brand?.name,dictionary.states[r.state],/伊利诺伊/.test(r.name)?'IL':/田纳西/.test(r.name)?'TN':/俄克拉荷马/.test(r.name)?'OK':null]);
const categories=variants([r.type,...(r.categories||[])]),inherited=(r.categories||[]).includes('地图出行')?['地图','导航']:[] ,keywords=variants([...(r.keywords||[]),...inherited]).filter(k=>!categories.includes(k));
const domains=variants([r.links?.web].map(u=>{try{const host=new URL(u).hostname;return /^(apps\.apple\.com|play\.google\.com|maps\.apple\.com)$/.test(host)||(/(^|\.)google\.com$/.test(host)&&r.address)?'':host}catch{return ''}}));
const fields=variants([r.description,r.address,r.map_query,r.state,r.region]);
const phonetic=uniq([...names,...aliases,...keywords,r.description].filter(x=>typeof x==='string'&&/[\u3400-\u9fff]/.test(x)).flatMap(x=>{const s=t2s(x);return [s,...(s.match(/[\u3400-\u9fff]+/g)||[])].flatMap(t=>[pinyin(t,{toneType:'none',type:'array',nonZh:'removed'}).join(''),pinyin(t,{pattern:'first',toneType:'none',type:'array',nonZh:'removed'}).join('')])}));
const stateName=regionData.find(x=>x.kind==='state'&&x.state===r.state)?.name;
const actual=r.region==='全国'&&stateName?stateName:r.region;
const regionNames=[...new Set([actual,stateName,...(r.service_regions||[])].filter(Boolean))];
return {id:r.id,names,aliases,keywords,categories,domains,fields,phonetic,regionNames,serviceRegions:r.service_regions||[]};
});
const py=x=>[pinyin(x,{toneType:'none',type:'array',nonZh:'removed'}).join(''),pinyin(x,{pattern:'first',toneType:'none',type:'array',nonZh:'removed'}).join('')];
const communities=[['法拉盛','Flushing'],['布鲁克林','Brooklyn'],['曼哈顿','Manhattan'],['皇后区','Queens'],['布朗克斯','Bronx'],['史坦顿岛','Staten Island'],['长岛','Long Island'],['八大道','8th Avenue'],['唐人街','Chinatown']];
const regionTerms=[];
for(const reg of regionData){if(reg.id==='us')continue;
 const names=reg.id==='ny'?['纽约州','纽约市']:reg.kind==='state'?[reg.name,...regionData.filter(x=>x.parent===reg.id).map(x=>x.name)]:[reg.name];
 const base=[reg.name,reg.name.replace(/州$|市$/,''),reg.state,reg.code,...py(reg.name)];
 if(reg.id==='ny')base.push('纽约','New York','NY','niuyue');
 if(reg.id==='nyc')base.push('NYC','New York City','niuyueshi');
 if(reg.id==='nj')base.push('新泽西州','xinzexi');
 if(reg.id==='pa')base.push('宾夕法尼亚','宾夕法尼亚州','Pennsylvania');
 for(const term of variants(base))if(term.length>=2)regionTerms.push({term,names,code:term===(reg.code||'').toLowerCase()});
}
for(const [zh,en] of communities)for(const term of variants([zh,en,...py(zh)]))if(term.length>=2)regionTerms.push({term,names:[],text:variants([zh,en])});
const vocab=[...new Set(items.flatMap(e=>[...e.names,...e.aliases,...e.keywords,...e.categories]).flatMap(x=>x.match(/[\u3400-\u9fff]{2,8}/g)||[]))].sort();
return {schema_version:'2.1',dictionary:{concepts,variants:variantsMap,regions:regionTerms,vocab},items};
}
