'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const ci=fs.readFileSync('.github/workflows/ci.yml','utf8');
function ok(c,m){if(!c)throw new Error(m)}
ok(index.includes('application-version" content="1.0.48"'),'index release marker missing');
ok(index.includes('Solitaire Royal 1.0.48'),'iframe release marker missing');
ok(manifest.includes('"version": "1.0.48"'),'manifest version missing');
ok(sw.includes("solitaire-royal-v42"),'offline cache v42 missing');
ok(!/\\n/.test(ci),'literal escaped newlines remain in CI');
for (const name of ['klondike','spider','freecell']) ok(index.includes('id="'+name+'"'),'missing mode frame '+name);
ok(index.includes('serviceWorker.register'), 'service worker registration missing');
ok(index.includes('touch-action'), 'touch support marker missing');
ok(index.includes('getContext'), 'canvas marker missing');
console.log('1.0.48 surface checks passed');
