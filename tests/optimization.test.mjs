import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('CSP, slim api, precache and lockfile',()=>{
 assert.match(fs.readFileSync('index.html','utf8'),/Content-Security-Policy[^>]*default-src 'self'/);
 const api=fs.readFileSync('api/resources.json','utf8');assert.ok(!api.includes('\n'));assert.doesNotMatch(api,/"sources"|official_source/);
 assert.doesNotMatch(fs.readFileSync('sw.js','utf8'),/region-boundaries/);
 assert.ok(fs.existsSync('package-lock.json'));
 for(const f of ['.github/workflows/check.yml','.github/workflows/regenerate.yml'])assert.match(fs.readFileSync(f,'utf8'),/npm ci/);
});
