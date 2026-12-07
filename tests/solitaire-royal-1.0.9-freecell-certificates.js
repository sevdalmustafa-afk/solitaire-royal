'use strict';
const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const src = (html.match(/<iframe[^>]+id="freecell"[^>]+srcdoc="([^"]+)"/i) || [])[1];
if (!src) throw new Error('FreeCell srcdoc not found');
const decode = s => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const doc = decode(src);
const scripts = [...doc.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const apiScript = scripts.find(s => s.includes('verifiedDeal') && s.includes('module.exports=api'));
if (!apiScript) throw new Error('FreeCell engine script not found');
const sandbox = { module: { exports: {} }, globalThis: {} };
vm.runInNewContext(apiScript, sandbox, { timeout: 1000 });
const R = sandbox.module.exports;
let replayed = 0;
for (let seed = 0; seed < 1000; seed++) {
  const d = R.verifiedDeal(seed);
  if (!d || !d.g || !Array.isArray(d.solution)) throw new Error('invalid verified deal shape');
  let g = d.g;
  for (const move of d.solution) g = R.apply(g, move);
  if (!R.won(g)) throw new Error('verified solution did not finish seed ' + seed);
  replayed++;
}
console.log('1.0.9 verified FreeCell solution replay:', replayed);
