import fs from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {feature}=require('topojson-client');
// Census 2017 simplified cartographic boundaries via us-atlas 3.0.1.
// Used for an approximate, user-confirmed regional recommendation only.
export function buildRegionBoundaries(regions){
 const topology=JSON.parse(fs.readFileSync(require.resolve('us-atlas/counties-10m.json'),'utf8'));
 const names=new Map(regions.filter(r=>r.kind==='state').map(r=>[r.state,r.id]));
 const items=feature(topology,topology.objects.states).features.filter(f=>names.has(f.properties.name)).map(f=>({id:names.get(f.properties.name),geometry:f.geometry}));
 const boroughs=new Set(['36005','36047','36061','36081','36085']);
 for(const f of feature(topology,topology.objects.counties).features.filter(f=>boroughs.has(String(f.id).padStart(5,'0'))))items.push({id:'nyc',geometry:f.geometry});
 if(new Set(items.filter(f=>f.id!=='nyc').map(f=>f.id)).size!==51||items.filter(f=>f.id==='nyc').length!==5)throw Error('Missing state or NYC boundaries');
 return {schema_version:'1.0',source:'US Census Bureau 2017 cartographic boundaries; us-atlas 3.0.1',items};
}
