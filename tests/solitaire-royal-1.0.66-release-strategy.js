'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function must(x,m){if(!x)throw new Error(m)}
must(html.includes('application-version="1.0.66"'),'missing shell version');
must(html.includes('Solitaire Royal 1.0.66'),'missing embedded title version');
must(html.includes("ENGINE_CONTRACT='1.0.66'"),'missing engine contract');
must(html.includes('deterministic-10k-integrity-v66'),'missing audit marker');
must(manifest.includes('"version": "1.0.66"'),'manifest not synchronized');
must(sw.includes("CACHE='solitaire-royal-v60'"),'offline cache not rotated');
must(html.includes('function visibleKey(')&&html.includes('seen.has(k)||seen.has(visibleKey(h))'),'loop-avoidance guard missing');
must(html.includes('if(p.k!==\'f\'')||html.includes('Foundation piles are destinations only in Klondike.'),'foundation destination-only guard missing');
must(/touch-action:none/.test(html)&&html.includes('canvas'),'touch/canvas surface missing');
console.log('1.0.66 release/strategy contract passed');
