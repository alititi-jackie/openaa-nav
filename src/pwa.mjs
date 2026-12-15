import fs from 'node:fs';
import {createHash} from 'node:crypto';
export function pwaFiles(out){
 const paths=Object.keys(out).filter(p=>p.endsWith('index.html')||/^api\/(resources|search-index|brands|regions|region-boundaries)\.json$/.test(p));
 const urls=new Set(paths.map(p=>'/'+p.replace(/index\.html$/,'')));
 for(const h of Object.values(out).filter(x=>x.startsWith('<!doctype html')||x.startsWith('<!DOCTYPE html'))){
  for(const m of h.matchAll(/(?:src|href)="(\/(?:assets|openaa-ui-kit)\/[^"#]+)"/g))urls.add(m[1]);
 }
 urls.add('/assets/pwa-register.js');urls.add('/manifest.webmanifest');urls.add('/offline.html');
 const icon=(size)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'"><image href="/openaa-ui-kit/assets/brand/logo.png" width="'+size+'" height="'+size+'"/></svg>';
 // Use the unmodified shared logo for iOS and generate genuine PNG install icons in build.
 const manifest={id:'/',name:'OpenAA Nav · 综合导航',short_name:'OpenAA Nav',lang:'zh-CN',start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#1a73e8',icons:[{src:'/assets/pwa-icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/assets/pwa-icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'}]};
 const offline='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>暂时离线｜OpenAA Nav</title><main><h1>暂时离线</h1><p>此页面尚未缓存，请联网后重试。已缓存的导航仍可浏览，外部网站需要联网。</p><a href="/">返回首页</a></main></html>';
 const list=[...urls].sort();
 const hash=createHash('sha256');for(const [k,v] of Object.entries(out).sort(([a],[b])=>a.localeCompare(b)))hash.update(k).update(v);for(const u of list){const p=u.split('?')[0].slice(1);if(p&&fs.existsSync(p)&&fs.statSync(p).isFile())hash.update(fs.readFileSync(p))}
 const template=fs.readFileSync('src/sw-template.js','utf8');hash.update(template).update(JSON.stringify(manifest)).update(offline);
 return {'manifest.webmanifest':JSON.stringify(manifest,null,2)+'\n','offline.html':offline,'sw.js':template.replace('__CACHE_VERSION__',hash.digest('hex').slice(0,16)).replace('__PRECACHE_URLS__',JSON.stringify(list))};
}
