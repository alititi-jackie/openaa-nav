(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NavRegions=api})(typeof globalThis==='object'?globalThis:this,function(){
function available(value,regions){return regions.some(r=>r.name===value)}
function ancestors(value,regions){const out=[];let node=regions.find(r=>r.name===value);while(node&&!out.includes(node.name)){out.push(node.name);node=regions.find(r=>r.id===node.parent)}return out}
function matches(row,value,regions){if(value==='全美国')return true;const state=row.state?regions.find(r=>r.kind==='state'&&(r.state===row.state||r.code===row.state)):null;const actual=state?.name||row.region;if(actual==='全国')return true;if(actual===value)return true;return ancestors(actual,regions).includes(value)||ancestors(value,regions).filter(x=>x!=='全美国').includes(actual)}
function preference(explicit,saved,fallback,regions){return [explicit,saved,fallback,'全美国'].find(v=>available(v,regions))||'全美国'}
return {available,ancestors,matches,preference};
});
