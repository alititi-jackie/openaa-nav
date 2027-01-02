import {parse} from 'parse5';
import {familyHtmlTransform,familyBrowserModule} from '../assets/openaa-ui/scripts/family-html.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../assets/openaa-ui/',import.meta.url));
// Public resources are immutable for one build; avoid rereading them for each page.
const resources=new Map();
const read=p=>{if(!resources.has(p))resources.set(p,fs.readFileSync(path.join(root,p),'utf8'));return resources.get(p)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const versions=new Map();
const versioned=(c,p)=>{if(!versions.has(p))versions.set(p,createHash('sha256').update(read(p)).digest('hex').slice(0,12));return c.uiBase+p+'?v='+versions.get(p)};
const css=['tokens.css','layout.css','header.css','footer.css','navigation.css','controls.css','content.css','feedback.css','subnav.css','install.css','floating-navigation.css','progress.css','themes/theme.css'];
const js=['scripts/actions.js','toast.js','scripts/install.js','floating-navigation.js','progress.js'];
function config(c){if(!c||typeof c.siteName!=='string'||!c.siteName.trim()||typeof c.siteId!=='string'||!c.siteId.trim())throw Error('siteId and siteName required');const base=c.uiBase||'/assets/openaa-ui/';if(!/^\/(?!\/)[A-Za-z0-9/_-]*\/$/.test(base))throw Error('uiBase must be a same-site absolute directory');return {...c,uiBase:base,home:c.home||'/',label:c.label||c.siteName}}
const sites = JSON.parse(read('sites.json'));
const runtime = familyBrowserModule(sites, 'https://nav.openaa.com', './openaa-ui/scripts/family-links.mjs?v=' + versionsForPolicy());
function versionsForPolicy() { return createHash('sha256').update(read('scripts/family-links.mjs')).digest('hex').slice(0,12); }
export const familyRuntime = runtime;
const transformLinks = familyHtmlTransform(parse, sites, 'https://nav.openaa.com', '/assets/nav-family.mjs?v=' + createHash('sha256').update(runtime).digest('hex').slice(0,12));
function url(v){if(typeof v!=='string'||!(/^(\/(?!\/)|https:\/\/)/.test(v))||/[\s<>\\]/.test(v))throw Error('Invalid link: '+v);return esc(v)}
function link(x,c){const current=x.id===c.siteId;return '<a href="'+url(x.url)+'"'+(current?' aria-current="page"':' target="_blank" rel="noopener noreferrer"')+'>'+esc(x.label)+'</a>'}
function family(c){const s=JSON.parse(read('sites.json'));return s.map(x=>link(x,c)).join('')}
function header(c){const h=read('templates/header.html');return h.replace('<a class="oa-brand">','<a class="oa-brand" href="'+url(c.home)+'">').replace('src="/logo.png"','src="'+c.uiBase+'assets/brand/logo.png"').replace('<small></small>','<small>'+esc(c.label)+'</small>').replace('aria-label="OpenAA 家族站点"></button>','aria-label="OpenAA 家族站点">'+read('icons/grid.svg')+'</button>').replace('id="sitesMenu" hidden></nav>','id="sitesMenu" hidden>'+family(c)+'</nav>').replace('aria-label="分享当前页面"></button>','aria-label="分享当前页面">'+read('icons/share.svg')+'</button>')}
function footer(c){return read('templates/footer.html').replace('aria-label="页脚导航"></nav>','aria-label="页脚导航">'+'<a href="/about/">关于本站</a><a href="/privacy/">隐私政策</a><a href="https://go.openaa.com/feedback/?site='+esc(encodeURIComponent(c.siteId))+'" target="_blank" rel="noopener noreferrer">联系与反馈</a><button type="button" data-install>添加到桌面</button>'+'</nav>').replace('aria-label="OpenAA 家族站点"></nav>','aria-label="OpenAA 家族站点">'+family(c)+'</nav>').replace('<p class="oa-footer-copy"></p>','<p class="oa-footer-copy">© '+esc(c.year||new Date().getUTCFullYear())+' OpenAA · '+esc(c.siteName)+(c.description?' · '+esc(c.description):'')+'</p>')}
function themeScript(){return 'window.OpenAAThemeConfig='+JSON.stringify(JSON.parse(read('themes/config.json'))).replace(/</g,'\\u003c')+';'}
function head(c){const theme=JSON.stringify(JSON.parse(read('themes/config.json'))).replace(/</g,'\\u003c');return '<meta name="theme-color" content="#1a73e8"><link rel="icon" href="'+c.uiBase+'assets/brand/favicon.ico">'+css.map(p=>'<link rel="stylesheet" href="'+versioned(c,p)+'">').join('')+'<script>'+themeScript()+'</script><script src="'+c.uiBase+'themes/theme.js"></script>'}
function scripts(c){return '<script defer src="https://openaa.com/analytics/tracker.js"></script>'+js.map(p=>'<script defer src="'+versioned(c,p)+'"></script>').join('')+'<script defer src="/assets/ui-shell.js?v='+createHash('sha256').update(fs.readFileSync('assets/ui-shell.js')).digest('hex').slice(0,12)+'"></script>'}
export function renderShell(html,site){const c=config(site);html=html.replace('__THEME_SCRIPT_HASH__',createHash('sha256').update(themeScript()).digest('base64'));const markers={'<!-- OA:HEAD -->':head(c),'<!-- OA:HEADER -->':header(c),'<!-- OA:FOOTER -->':footer(c),'<!-- OA:SCRIPTS -->':scripts(c)};for(const [k,v] of Object.entries(markers)){if(html.split(k).length!==2)throw Error('Exactly one '+k+' required');html=html.replace(k,()=>v)}return transformLinks(html,'/')}
export function render404(site){const c=config(site);let h=read('templates/404.html').replace(/<link rel="preconnect" href="https:\/\/fonts\.(?:googleapis|gstatic)\.com"[^>]*>\n?/g,'').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\n?/,'');const style=h.match(/<style>([\s\S]*?)<\/style>/)?.[1]||'';const hash=createHash('sha256').update(style).digest('base64');h=h.replace('<meta name="robots" content="noindex">','<meta name="robots" content="noindex"><meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' \'sha256-'+hash+'\'; img-src \'self\' data:; font-src \'self\'; connect-src \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'">');return h.replaceAll('{{SITE_NAME}}',esc(c.siteName)).replace('href="/favicon.ico"','href="'+c.uiBase+'assets/brand/favicon.ico"').replace('src="/logo.png"','src="'+c.uiBase+'assets/brand/logo.png"').replace('href="/">回首页','href="'+url(c.home)+'">回首页')}

