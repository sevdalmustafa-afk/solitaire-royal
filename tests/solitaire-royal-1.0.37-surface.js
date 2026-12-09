'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function assert(c,m){if(!c)throw new Error(m)}
assert(html.includes('application-version="1.0.37"'),'index version');
assert(html.includes('touch-action:none'),'touch-action none');
assert(html.includes('role="status"'),'status region');
assert(html.includes('canvas'),'canvas present');
assert(html.includes('function hint('),'search hint present');
assert(html.includes('new Set'),'loop/state dedupe present');
assert(!/adsense|doubleclick|paypal|stripe|purchase|in-app purchase/i.test(html),'no ad/payment marker');
assert(manifest.includes('"version": "1.0.37"'),'manifest version');
assert(sw.includes("solitaire-royal-v31"),'cache v31');
console.log('1.0.37 surface contract passed');
