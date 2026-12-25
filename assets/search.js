(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NavSearch=api})(typeof globalThis==='object'?globalThis:this,function(){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').normalize('NFKC').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim().replace(/\s+/g,' ');
const short=t=>/^[a-z0-9]+$/.test(t)&&t.length<=3;
const contains=(s,t)=>{if(!t)return false;if(short(t))return s.split(/[^a-z0-9]+/).includes(t);return s.includes(t)};
function alternatives(q,dict){const n=norm(q);return [...new Set([n,...(dict.concepts||[]).filter(g=>g.some(x=>norm(x)===n)).flatMap(g=>g.map(norm))])].filter(Boolean)}
const conceptSet=dict=>dict._conceptSet||(dict._conceptSet=new Set((dict.concepts||[]).flatMap(g=>g.map(norm))));
function segmentCjk(run,dict){
 const vocab=dict._vocabSet||(dict._vocabSet=new Set([...(dict.vocab||[]),...(dict.concepts||[]).flat()].map(norm).filter(t=>/^[\u3400-\u9fff]{2,}$/.test(t))));
 const out=[];let i=0,unknown='';
 const flush=()=>{if(!unknown)return;if(out.length&&unknown.length===1){unknown='';return}if(unknown.length<=2)out.push(unknown);else for(let j=0;j+1<unknown.length;j++)out.push(unknown.slice(j,j+2));unknown=''};
 while(i<run.length){
  let hit='';
  for(let end=Math.min(run.length,i+8);end>i+1;end--){const t=run.slice(i,end);if(vocab.has(t)){hit=t;break}}
  if(hit){flush();out.push(hit);i+=hit.length}else{unknown+=run[i];i++}
 }
 flush();return out.length?out:[run];
}
function segmentWord(word,dict){
 if(conceptSet(dict).has(word)||/^[a-z0-9]+(?:\.[a-z0-9]+)+$/.test(word))return [word];
 const runs=word.match(/[a-z0-9]+(?:['-][a-z0-9]+)*|[\u3400-\u9fff]+|[^a-z0-9\u3400-\u9fff]+/g)||[word];
 const out=[];
 for(const run of runs){
  if(/^[\u3400-\u9fff]+$/.test(run))out.push(...segmentCjk(run,dict));
  else if(/^[a-z0-9]/.test(run))out.push(run);
 }
 return out.length?out:[word];
}
function tokens(q,dict){const cache=dict._tokenCache||(dict._tokenCache=new Map());if(cache.has(q))return cache.get(q);const out=tokensUncached(q,dict);cache.set(q,out);return out}
function tokensUncached(q,dict){const n=norm(q);if(!n)return [];if((dict.concepts||[]).some(g=>g.some(x=>norm(x)===n)))return [alternatives(n,dict)];const words=n.split(/\s+/).filter(Boolean),out=[];for(let i=0;i<words.length;){let end=words.length;for(;end>i+1;end--){const phrase=words.slice(i,end).join(' ');if((dict.concepts||[]).some(g=>g.some(x=>norm(x)===phrase)))break}if(end>i+1){out.push(alternatives(words.slice(i,end).join(' '),dict));i=end}else{for(const t of segmentWord(words[i],dict))out.push(alternatives(t,dict));i++}}return out}
const edit1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1};
function match(entry,q,dict){const ts=tokens(q,dict);if(!ts.length)return 0;const full=norm(q),compact=full.replace(/\s+/g,'');if(entry.names.includes(full)||entry.names.some(s=>s.replace(/\s+/g,'')===compact))return 0;if(entry.aliases.includes(full)||entry.aliases.some(s=>s.replace(/\s+/g,'')===compact))return 1;let score=0,matched=0;for(const alts of ts){let best=Infinity;for(const t of alts){const direct=t===alts[0]?0:.25;if(entry.names.includes(t))best=Math.min(best,direct);if(entry.aliases.includes(t))best=Math.min(best,1+direct);if(entry.names.some(s=>s.split(/[^a-z0-9\u3400-\u9fff]+/).some(w=>w.startsWith(t)&&t.length>=3)))best=Math.min(best,2+direct);if(entry.names.some(s=>contains(s,t)))best=Math.min(best,3+direct);if(entry.aliases.some(s=>contains(s,t)))best=Math.min(best,4+direct);if((entry.keywords||[]).some(s=>s===t))best=Math.min(best,2.5+direct);if((entry.keywords||[]).some(s=>contains(s,t)))best=Math.min(best,4.5+direct);if((entry.domains||[]).some(s=>contains(s,t)))best=Math.min(best,4.5+direct);if((entry.categories||[]).includes(t))best=Math.min(best,6+direct);if(entry.fields.some(s=>contains(s,t)))best=Math.min(best,6.5+direct);if(alts.length===1&&t===alts[0]&&entry.phonetic.some(s=>s===t||(!short(t)&&t.length>=4&&s.startsWith(t))))best=Math.min(best,7+direct);if(t===alts[0]&&/^[a-z]{5,}$/.test(t)&&[...entry.names,...entry.aliases,...(entry.keywords||[]),...(entry.domains||[])].some(s=>s.split(/[^a-z]+/).some(w=>w.length>=5&&edit1(t,w))))best=Math.min(best,6+direct)}if(Number.isFinite(best)){matched++;score+=best}}if(!matched||matched/ts.length<.5)return -1;return score/matched+2+(ts.length-matched)*4}

function parseRegion(q,dict){
 const n=norm(q),terms=[...(dict.regions||[])].sort((a,b)=>b.term.length-a.term.length);
 for(const t of terms){
  let from=0;
  while(from<n.length){
   const at=n.indexOf(t.term,from);if(at<0)break;from=at+t.term.length;
   const before=n[at-1]||'',after=n[at+t.term.length]||'';
   // ASCII codes/names need a boundary on at least the outer side facing ASCII text
   if(/^[a-z0-9 ]+$/.test(t.term)&&(/[a-z0-9]/.test(before)||/[a-z0-9]/.test(after)))continue;
   if(t.code){const atStart=!n.slice(0,at).trim(),atEnd=!n.slice(at+t.term.length).trim();const raw=String(q).slice(at,at+t.term.length);if(!atStart&&!atEnd)continue;if(atEnd&&!atStart&&raw!==raw.toUpperCase())continue}
   const rest=(n.slice(0,at)+' '+n.slice(at+t.term.length)).replace(/\s+/g,' ').trim();
   return {region:t,rest,term:t.term};
  }
 }
 return null;
}
function regionOk(entry,region){
 if(!region)return true;
 if(region.names?.length)return (entry.regionNames||[]).some(x=>region.names.includes(x));
 const hay=[...entry.names,...entry.aliases,...entry.fields];
 return (region.text||[]).some(t=>hay.some(s=>contains(s,t)));
}
function find(rows,index,q,region,preferred){
 const entries=new Map(index.items.map(e=>[e.id,e]));
 const parsed=parseRegion(q,index.dictionary);
 let hits;
 if(parsed&&!parsed.rest){
  hits=rows.filter(r=>entries.has(r.id)&&regionOk(entries.get(r.id),parsed.region)).map(r=>({r,score:5}));
 }else if(parsed){
  hits=rows.map(r=>{const e=entries.get(r.id);if(!e||!regionOk(e,parsed.region))return{r,score:-1};return{r,score:match(e,parsed.rest,index.dictionary)}}).filter(x=>x.score>=0);
 }else{
  hits=rows.map(r=>({r,score:entries.has(r.id)?match(entries.get(r.id),q,index.dictionary):-1})).filter(x=>x.score>=0);
 }
 hits.sort((a,b)=>a.score-b.score||Number(b.r.official_verified===true)-Number(a.r.official_verified===true)||Number(b.r.region===region)-Number(a.r.region===region)||Number(/tools\.openaa\.com/.test(b.r.links?.web||''))-Number(/tools\.openaa\.com/.test(a.r.links?.web||''))||(a.r.priority??999)-(b.r.priority??999)||a.r.id.localeCompare(b.r.id));
 return {current:hits.filter(x=>preferred(x.r)).map(x=>x.r),other:hits.filter(x=>!preferred(x.r)).map(x=>x.r)};
}
function highlighter(q,index){const dict=index.dictionary;const terms=[...new Set(tokens(q,dict).flat().flatMap(t=>[t,dict.variants?.[t]||t]))].filter(Boolean).sort((a,b)=>b.length-a.length);return function(value){const s=String(value??'');if(!s||!terms.length)return esc(s);const chars=[...s];let normalized='',map=[];for(let i=0;i<chars.length;i++){const n=norm(chars[i]);const v=n||(/\s/.test(chars[i])?' ':'');normalized+=v;for(let j=0;j<v.length;j++)map.push(i)}const ranges=[];for(const t of terms){let from=0;while(from<normalized.length){const at=normalized.indexOf(t,from);if(at<0)break;from=at+t.length;if(short(t)&&(/[a-z0-9]/.test(normalized[at-1]||'')||/[a-z0-9]/.test(normalized[from]||'')))continue;ranges.push([map[at],map[from-1]+1])}}ranges.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);const merged=[];for(const r of ranges){const last=merged.at(-1);if(last&&r[0]<last[1])last[1]=Math.max(last[1],r[1]);else merged.push(r)}let out='',pos=0;for(const [a,b] of merged){out+=esc(chars.slice(pos,a).join(''))+'<mark class="nav-search-hit">'+esc(chars.slice(a,b).join(''))+'</mark>';pos=b}return out+esc(chars.slice(pos).join(''))}}
return {norm,tokens,match,find,highlighter,parseRegion,regionOk};
});
