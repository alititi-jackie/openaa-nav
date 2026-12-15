import fs from 'node:fs';
import pngjs from 'pngjs';
const {PNG}=pngjs;
function resizeLogo(size){const src=PNG.sync.read(fs.readFileSync('openaa-ui-kit/assets/brand/logo.png'));const dst=new PNG({width:size,height:size});for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(Math.floor(y*src.height/size)*src.width+Math.floor(x*src.width/size))*4;src.data.copy(dst.data,(y*size+x)*4,i,i+4)}return PNG.sync.write(dst)}
import {createHash} from 'node:crypto';
export function pwaFiles(out){
 const paths=Object.keys(out).filter(p=>p.endsWith('index.html')||/^api\/(resources|search-index|brands|regions|region-boundaries)\.json$/.test(p));
 const urls=new Set(paths.map(p=>'/'+p.replace(/index\.html$/,'')));
 for(const h of Object.values(out).filter(x=>x.startsWith('<!doctype html')||x.startsWith('<!DOCTYPE html'))){
  for(const m of h.matchAll(/(?:src|href)="(\/(?:assets|openaa-ui-kit)\/[^"#]+)"/g))urls.add(m[1]);
 }
 urls.add('/assets/pwa-register.js');urls.add('/manifest.webmanifest');urls.add('/offline.html');urls.add('/assets/pwa-icon-192.png');urls.add('/assets/pwa-icon-512.png');
 // Use the unmodified shared logo for iOS and generate genuine PNG install icons in build.
 const manifest={id:'/',name:'OpenAA Nav · 综合导航',short_name:'OpenAA Nav',lang:'zh-CN',start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#1a73e8',icons:[{src:'/assets/pwa-icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/assets/pwa-icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'}]};
 const offline='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>暂时离线｜OpenAA Nav</title><main><h1>暂时离线</h1><p>此页面尚未缓存，请联网后重试。已缓存的导航仍可浏览，外部网站需要联网。</p><a href="/">返回首页</a></main></html>';
 const list=[...urls].sort();
 const hash=createHash('sha256');for(const [k,v] of Object.entries(out).sort(([a],[b])=>a.localeCompare(b)))hash.update(k).update(v);for(const u of list){const p=u.split('?')[0].slice(1);if(p&&!Object.hasOwn(out,p)&&!/^assets\/pwa-icon-(192|512)\.png$/.test(p)&&!['manifest.webmanifest','offline.html'].includes(p)&&fs.existsSync(p)&&fs.statSync(p).isFile())hash.update(fs.readFileSync(p))}
 const template=fs.readFileSync('src/sw-template.js','utf8');hash.update(template).update(JSON.stringify(manifest)).update(offline);
 const icons={'assets/pwa-icon-192.png':resizeLogo(192),'assets/pwa-icon-512.png':resizeLogo(512)};for(const bytes of Object.values(icons))hash.update(bytes);
 return {...icons,'manifest.webmanifest':JSON.stringify(manifest,null,2)+'\n','offline.html':offline,'sw.js':template.replace('__CACHE_VERSION__',hash.digest('hex').slice(0,16)).replace('__PRECACHE_URLS__',JSON.stringify(list))};
}
