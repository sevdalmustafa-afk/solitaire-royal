'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const ci=fs.readFileSync('.github/workflows/ci.yml','utf8');
function must(x,m){if(!x)throw new Error(m)}
must(html.includes('application-version="1.0.67"'),'missing shell version');
must(html.includes('Solitaire Royal 1.0.67'),'missing embedded title version');
must(html.includes("ENGINE_CONTRACT='1.0.67'"),'missing engine contract');
must(html.includes('deterministic-10k-integrity-v67'),'missing audit marker');
must(manifest.includes('"version": "1.0.67"'),'manifest not synchronized');
must(sw.includes("CACHE='solitaire-royal-v61'"),'offline cache not rotated');
must(ci.includes('tests/solitaire-royal-1.0.31-10k-regression.js'),'10k regression missing from CI');
must(ci.includes('tests/solitaire-royal-1.0.5-offline.js'),'offline audit missing from CI');
console.log('1.0.67 release and CI repair contract passed');
