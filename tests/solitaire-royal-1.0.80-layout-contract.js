'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const required=[
  ['viewport meta', /<meta name="viewport" content="[^"]*width=device-width/],
  ['touch-action', /touch-action:(?:none|manipulation)/],
  ['canvas usage', /<canvas/],
  ['service worker registration', /serviceWorker\.register\('\.\/sw\.js'\)/],
  ['offline marker', /deterministic-10k-integrity-v80/]
];
for(const [name,re] of required) if(!re.test(html)) throw new Error('missing '+name);
if(/netlify\.app/i.test(html)) throw new Error('netlify dependency present');
if(!/application-version" content="1\.0\.80"/.test(html)) throw new Error('release mismatch');
console.log('1.0.80 layout/offline contract passed');
