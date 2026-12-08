'use strict';
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html','utf8');

function decode(s){
  return s
    .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
    .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
}
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>decode(m[1]));
const apiScript = scripts.find(s=>s.includes('verifiedDeal') && s.includes('const api={deal,verifiedDeal'));
if (!apiScript) throw new Error('FreeCell API script not found');
const sandbox = { module: { exports: {} }, globalThis: {} };
vm.runInNewContext(apiScript, sandbox, { timeout: 5000 });
const R = sandbox.module.exports;
if (!R || typeof R.verifiedDeal !== 'function') throw new Error('FreeCell API did not load');

let solved = 0;
for (let seed = 0; seed < 1000; seed++) {
  const cert = R.verifiedDeal(seed);
  if (!cert || !cert.g || !Array.isArray(cert.solution)) throw new Error('invalid certificate shape at seed '+seed);
  let g = cert.g;
  for (const move of cert.solution) g = R.apply(g, move);
  if (!R.won(g)) throw new Error('certificate did not solve seed '+seed);
  solved++;
}
console.log('1.0.14 FreeCell certificate contract: '+solved+' deterministic seeds solved');
