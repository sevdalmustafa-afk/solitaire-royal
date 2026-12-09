'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html','utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw = fs.readFileSync('sw.js','utf8');
function must(cond,msg){ if(!cond) throw new Error(msg); }
must(html.includes('application-version="1.0.43"'),'index release marker missing');
must(html.includes('Solitaire Royal Ultimate 1.0.43'),'title not synchronized');
must(manifest.version === '1.0.43','manifest version mismatch');
must(sw.includes("solitaire-royal-v37"),'service worker cache not rotated');
must(html.includes('royalDiagnostics'),'runtime diagnostics missing');
must(html.includes("CSS.supports('touch-action','manipulation')"),'touch readiness check missing');
must(html.includes("document.createElement('canvas').getContext"),'canvas readiness check missing');
must(!/adsense|doubleclick|stripe|paypal|purchase|in-app purchase/i.test(html),'advertising/payment marker found');
console.log('1.0.43 release/surface contract passed');
