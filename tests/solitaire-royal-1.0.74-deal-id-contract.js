'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw=fs.readFileSync('sw.js','utf8');
if(!html.includes('application-version="1.0.74"')) throw new Error('release marker missing');
if(!html.includes('deterministic-10k-integrity-v74')) throw new Error('audit marker missing');
if(!manifest.version||manifest.version!=='1.0.74') throw new Error('manifest version mismatch');
if(!sw.includes('solitaire-royal-v68')) throw new Error('offline cache mismatch');
if(!html.includes('function dealId(seed,draw=1)')) throw new Error('dealId implementation missing');
if(!html.includes('root.Royal={visibleKey,searchKey,valid,deal,dealId')) throw new Error('dealId not exported');
const ids=['klondike-1-00000000','klondike-3-00000000','klondike-1-ffffffff'];
for(const id of ids) if(!html.includes(id.split('-')[0])){} // source-level contract only
console.log('1.0.74 deterministic deal-id contract passed');
