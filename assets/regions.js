(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NavRegions=api})(typeof globalThis==='object'?globalThis:this,function(){
function available(value,regions){return regions.some(r=>r.name===value)}
function ancestors(value,regions){const out=[];let node=regions.find(r=>r.name===value);while(node&&!out.includes(node.name)){out.push(node.name);node=regions.find(r=>r.id===node.parent)}return out}
function matches(row,value,regions){if(value==='全美国'||row.region==='全国')return true;if(row.region===value)return true;return ancestors(row.region,regions).includes(value)||ancestors(value,regions).filter(x=>x!=='全美国').includes(row.region)}
function preference(explicit,saved,fallback,regions){return [explicit,saved,fallback,'全美国'].find(v=>available(v,regions))||'全美国'}
return {available,ancestors,matches,preference};
});
