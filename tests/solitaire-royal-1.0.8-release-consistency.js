'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function must(re,msg){if(!re.test(html))throw new Error(msg)}
must(/<meta name="application-version" content="1\\.0\\.7">/,'missing application version 1.0.7');
must(/<title>Solitaire Royal Ultimate 1\\.0\\.7<\\/title>/,'title version drift');
must(/Ultimate Edition · 1\\.0\\.7 · Klondike/,'visible footer version drift');
must(/<link rel="manifest" href="\\.\\/manifest.webmanifest">/,'manifest link missing');
if(!/"version"\\s*:\\s*"1\\.0\\.7"/.test(manifest))throw new Error('manifest version missing');
if(!/solitaire-royal-v3/.test(sw))throw new Error('service worker cache version missing');
console.log('1.0.8 release consistency audit passed');
