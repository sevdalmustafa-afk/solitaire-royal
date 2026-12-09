'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html','utf8');
function assert(c,m){if(!c) throw new Error(m);}
assert(html.includes('1.0.36'),'missing release marker 1.0.36');
const match=html.match(/const certificates=(\[.*?\]);/s);
assert(match,'certificate payload not found');
const decoded=match[1].replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
let certificates; try{certificates=JSON.parse(decoded)}catch(e){throw new Error('invalid certificate JSON: '+e.message)}
assert(Array.isArray(certificates) && certificates.length>=5,'too few certificates');
const seeds=new Set();
for(const c of certificates){
  assert(Number.isInteger(c.seed),'invalid seed');
  assert(!seeds.has(c.seed),'duplicate certificate seed: '+c.seed);
  seeds.add(c.seed);
  assert(Array.isArray(c.path) && c.path.length>0,'empty certificate path for seed '+c.seed);
}
assert(html.includes('Geprüft lösbar'),'verified-deal control missing');
assert(html.includes('const certificates='),'embedded certificates missing');
console.log('1.0.36 certificate uniqueness contract passed:', certificates.length, 'certificates');
