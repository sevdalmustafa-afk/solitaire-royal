'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw=fs.readFileSync('sw.js','utf8');
const ci=fs.readFileSync('.github/workflows/ci.yml','utf8');
function assert(ok,msg){if(!ok)throw new Error(msg)}
assert(index.includes('application-version="1.0.86"'),'index application version');
assert(index.includes('Solitaire Royal Ultimate 1.0.86'),'index title');
assert(index.includes('deterministic-10k-integrity-v86'),'audit marker');
assert(index.includes('Ultimate Edition · 1.0.86 · Klondike'),'visible footer release');
assert(!index.includes('1.0.82'),'stale 1.0.82 reference remains');
assert(manifest.version==='1.0.86','manifest version');
assert(sw.includes("solitaire-royal-v79"),'service worker cache');
assert(ci.includes('solitaire-royal-1.0.86-release-contract.js'),'CI includes current contract');
console.log('solitaire-royal 1.0.86 release contract: PASS');
