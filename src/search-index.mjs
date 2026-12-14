import fs from 'node:fs';
const brands=JSON.parse(fs.readFileSync(new URL('../data/brands.json',import.meta.url),'utf8'));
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
const fields=variants([r.description,r.address,r.state,r.region,r.type,...(r.categories||[]),...(r.keywords||[]),...Object.values(r.links||{}).map(u=>{try{return new URL(u).hostname}catch{return ''}})]);
const phonetic=uniq([r.name,r.description,...(r.aliases||[]),...(r.categories||[]),...(r.keywords||[])].filter(x=>/[\u3400-\u9fff]/.test(x)).flatMap(x=>{const s=t2s(x);return [pinyin(s,{toneType:'none',type:'array',nonZh:'removed'}).join(''),pinyin(s,{pattern:'first',toneType:'none',type:'array',nonZh:'removed'}).join('')]}));
return {id:r.id,names,aliases,fields,phonetic};
});
return {schema_version:'2.0',dictionary:{concepts,variants:variantsMap},items};
}
