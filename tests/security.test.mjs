import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {createHash} from 'node:crypto';
const hash=s=>createHash('sha256').update(s).digest('base64');
test('generated pages have strict CSP with matching inline hashes',()=>{
 for(const f of ['index.html','search/index.html','404.html','offline.html']){
  const h=fs.readFileSync(f,'utf8');
  assert.doesNotMatch(h,/unsafe-inline|fonts\.googleapis|fonts\.gstatic/,f);
  assert.match(h,/name="referrer"/,f);
  const csp=h.match(/Content-Security-Policy" content="([^"]*)"/)[1];
  for(const m of h.matchAll(/<(script|style)(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/\1>/g)){
   if(m[0].includes('application/ld+json'))continue;
   assert.ok(csp.includes("'sha256-"+hash(m[2])+"'"),f+' inline '+m[1]+' hash in CSP');
  }
 }
 assert.match(fs.readFileSync('maintenance/editor.html','utf8'),/Content-Security-Policy[^>]*default-src 'none'/);
 assert.match(fs.readFileSync('scripts/sync-openaa-ui.mjs','utf8'),/Invalid UI file path/);
 assert.match(fs.readFileSync('.github/dependabot.yml','utf8'),/github-actions/);
});

test('analytics is restricted to approved script and receiver on normal pages',()=>{
 for(const f of ['index.html','search/index.html','privacy/index.html']){
  const h=fs.readFileSync(f,'utf8');
  assert.equal(h.split('src="https://openaa.com/analytics/tracker.js"').length-1,1,f);
  assert.match(h,/script-src [^;]*https:\/\/openaa\.com\/analytics\/tracker\.js;/,f);
  assert.match(h,/connect-src 'self' https:\/\/openaa\.com\/api\/analytics\/page-view;/,f);
 }
 assert.match(fs.readFileSync('privacy/index.html','utf8'),/网站访问统计/);
});
