'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw=fs.readFileSync('sw.js','utf8');
function assert(ok,msg){if(!ok)throw new Error(msg)}
assert(manifest.version==='1.0.87','manifest version');
assert(html.includes('application-version="1.0.87"'),'application version');
assert(html.includes('touch-action:none'),'board touch contract');
assert(html.includes('canvas'),'canvas contract');
assert(html.includes("navigator.serviceWorker.register('./sw.js')"),'service worker registration');
assert(sw.includes("const CACHE='solitaire-royal-v80'"),'cache contract');
assert(!html.includes('netlify.app'),'netlify dependency');
console.log('solitaire-royal 1.0.87 layout/offline contract: PASS');
