'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function must(cond,msg){if(!cond)throw new Error(msg)}
must(html.includes('application-version" content="1.0.63"'),'missing 1.0.63 shell marker');
must(html.includes('deterministic-10k-integrity-v63'),'missing v63 audit marker');
must(html.includes('Solitaire Royal 1.0.63'),'missing embedded engine title');
must(manifest.includes('"version": "1.0.63"'),'manifest not on 1.0.63');
must(sw.includes("solitaire-royal-v57"),'service-worker cache not on v57');
must(sw.includes("if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();"),'update handshake missing');
must(sw.includes("if (request.mode === 'navigate') return caches.match('./index.html');"),'offline navigation fallback missing');
const external=[...html.matchAll(/https?:\/\//g)].map(m=>m[0]);
must(external.length===0,'unexpected external URL in offline shell');
must(/touch-action/.test(html),'touch interaction contract missing');
must(/<canvas/.test(html),'canvas rendering contract missing');
console.log('1.0.63 offline/release contract passed');
