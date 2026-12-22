(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NavRegions=api})(typeof globalThis==='object'?globalThis:this,function(){
function available(value,regions){return regions.some(r=>r.name===value)}
function ancestors(value,regions){const out=[];let node=regions.find(r=>r.name===value);while(node&&!out.includes(node.name)){out.push(node.name);node=regions.find(r=>r.id===node.parent)}return out}
function matches(row,value,regions){if(row.type==='APP'||value==='全美国')return true;const state=row.state?regions.find(r=>r.kind==='state'&&(r.state===row.state||r.code===row.state)):null;const actual=row.region==='全国'&&state?state.name:row.region;if(actual==='全国')return true;const local=region=>region===value||ancestors(region,regions).includes(value)||(!(row.address||row.map_query)&&ancestors(value,regions).filter(x=>x!=='全美国').includes(region));return local(actual)||(row.service_regions||[]).some(local)}
function preference(explicit,saved,fallback,regions){return [explicit,saved,fallback,'全美国'].find(v=>available(v,regions))||'全美国'}

// Ray casting with longitude unwrapping for Alaska's Aleutian islands.
function insideRing(lon,lat,ring){
 if(!Array.isArray(ring)||ring.length<4)return false;
 let x=ring[0][0],prev=x;const points=[[x,ring[0][1]]];
 for(let i=1;i<ring.length;i++){x=ring[i][0];while(x-prev>180)x-=360;while(x-prev< -180)x+=360;points.push([x,ring[i][1]]);prev=x}
 while(lon-points[0][0]>180)lon-=360;while(lon-points[0][0]< -180)lon+=360;
 let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [xi,yi]=points[i],[xj,yj]=points[j];if((yi>lat)!==(yj>lat)&&lon<(xj-xi)*(lat-yi)/(yj-yi)+xi)inside=!inside}return inside;
}
function insideGeometry(lon,lat,g){const polygons=g?.type==='Polygon'?[g.coordinates]:g?.type==='MultiPolygon'?g.coordinates:[];return polygons.some(p=>insideRing(lon,lat,p[0])&&!p.slice(1).some(r=>insideRing(lon,lat,r)))}
function recommendRegion(coords,items){
 const {longitude:lon,latitude:lat,accuracy}=coords||{};
 if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>90||!Number.isFinite(accuracy)||accuracy<0||accuracy>50000)return null;
 if(!Array.isArray(items))return null;
 const states=[...new Set(items.filter(f=>f.id!=='nyc'&&insideGeometry(lon,lat,f.geometry)).map(f=>f.id))];
 if(states.length!==1)return null;
 if(states[0]==='ny'&&accuracy<=5000&&items.some(f=>f.id==='nyc'&&insideGeometry(lon,lat,f.geometry)))return 'nyc';
 return states[0];
}
return {available,ancestors,matches,preference,insideGeometry,recommendRegion};
});
