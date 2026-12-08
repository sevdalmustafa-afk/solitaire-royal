'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function must(ok,msg){if(!ok)throw new Error(msg)}
must(index.includes('application-version" content="1.0.27"'),'index version missing');
must(index.includes('theme-color" content="#081c16"'),'theme-color missing');
must((index.match(/button:focus-visible\{/g)||[]).length===1,'duplicate focus rule remains');
must(index.includes('touch-action:none'),'board touch-action missing');
must(index.includes('aria-live="polite"'),'live region missing');
must(manifest.includes('"version": "1.0.27"'),'manifest version missing');
must(manifest.includes('"display": "standalone"'),'standalone manifest missing');
must(sw.includes("solitaire-royal-v21"),'cache v21 missing');
must(!/ads?|paypal|stripe|in-app|purchase| Echtgeld/i.test(index),'ad/payment marker found');
console.log('1.0.27 surface checks passed');
