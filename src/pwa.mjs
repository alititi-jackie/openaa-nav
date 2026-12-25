import fs from 'node:fs';
import pngjs from 'pngjs';
const {PNG}=pngjs;
function resizeLogo(src,size){const dst=new PNG({width:size,height:size});for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(Math.floor(y*src.height/size)*src.width+Math.floor(x*src.width/size))*4;src.data.copy(dst.data,(y*size+x)*4,i,i+4)}return PNG.sync.write(dst)}
import {createHash} from 'node:crypto';
export function pwaFiles(out){
 const paths=Object.keys(out).filter(p=>p.endsWith('index.html')||/^api\/(resources|search-index|brands|regions)\.json$/.test(p));
 const urls=new Set(paths.map(p=>'/'+p.replace(/index\.html$/,'')));
 for(const h of Object.values(out).filter(x=>x.startsWith('<!doctype html')||x.startsWith('<!DOCTYPE html'))){
  for(const m of h.matchAll(/(?:src|href)="(\/assets\/[^"#]+)"/g))urls.add(m[1]);
 }
 const policyImport = out['assets/nav-family.mjs']?.match(/["'](\.\/openaa-ui\/scripts\/family-links\.mjs\?v=[a-f0-9]+)["']/);
 if (policyImport) urls.add('/assets/' + policyImport[1].slice(2));
 urls.add('/assets/pwa-register.js');urls.add('/manifest.webmanifest');urls.add('/offline.html');urls.add('/assets/pwa-icon-192.png');urls.add('/assets/pwa-icon-512.png');
 // Use the unmodified shared logo for iOS and generate genuine PNG install icons in build.
 const manifest={id:'/',name:'OpenAA Nav · 综合导航',short_name:'OpenAA Nav',lang:'zh-CN',start_url:'/',scope:'/',display:'standalone',background_color:'#ffffff',theme_color:'#1a73e8',icons:[{src:'/assets/pwa-icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/assets/pwa-icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'}]};
 const offline="<!doctype html><html lang=\"zh-CN\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"referrer\" content=\"strict-origin-when-cross-origin\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; style-src 'sha256-RvKcAFlLzygENTB3tFZhxkvSk2MmxtOy+im7L/sUGBg='\"><meta name=\"theme-color\" content=\"#1a73e8\"><title>暂时离线｜OpenAA Nav</title><style>body{margin:0;padding:24px;font:16px/1.6 system-ui,sans-serif;color:#202124;background:#f5f6f8}main{box-sizing:border-box;max-width:460px;margin:12vh auto 0;padding:28px 24px;border:1px solid #dce0e4;border-radius:16px;background:#fff;text-align:center}.brand{display:inline-block;padding:8px 12px;border-radius:10px;background:#111;color:#fff;font-weight:700}h1{font-size:24px;margin:20px 0 8px}p{color:#5f6368}a{display:inline-block;margin-top:12px;padding:10px 22px;border-radius:999px;background:#1a73e8;color:#fff;text-decoration:none}a:focus-visible{outline:2px solid #1a73e8;outline-offset:3px}</style></head><body><main><span class=\"brand\">OpenAA Nav</span><h1>暂时离线</h1><p>此页面尚未缓存，请联网后重试。已缓存的导航仍可浏览，外部网站需要联网。</p><a href=\"/\">返回首页</a></main></body></html>";
 const list=[...urls].sort();
 const hash=createHash('sha256');for(const [k,v] of Object.entries(out).sort(([a],[b])=>a.localeCompare(b)))hash.update(k).update(v);for(const u of list){const p=u.split('?')[0].slice(1);if(p&&!Object.hasOwn(out,p)&&!/^assets\/pwa-icon-(192|512)\.png$/.test(p)&&!['manifest.webmanifest','offline.html'].includes(p)&&fs.existsSync(p)&&fs.statSync(p).isFile())hash.update(fs.readFileSync(p))}
 const template=fs.readFileSync('src/sw-template.js','utf8');hash.update(template).update(JSON.stringify(manifest)).update(offline);
 const logo=PNG.sync.read(fs.readFileSync('assets/openaa-ui/assets/brand/logo.png'));const icons={'assets/pwa-icon-192.png':resizeLogo(logo,192),'assets/pwa-icon-512.png':resizeLogo(logo,512)};for(const bytes of Object.values(icons))hash.update(bytes);
 return {...icons,'manifest.webmanifest':JSON.stringify(manifest,null,2)+'\n','offline.html':offline,'sw.js':template.replace('__CACHE_VERSION__',hash.digest('hex').slice(0,16)).replace('__PRECACHE_URLS__',JSON.stringify(list))};
}
