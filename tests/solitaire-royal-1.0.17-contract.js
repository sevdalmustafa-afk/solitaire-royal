'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('application-version\" content=\"1.0.17\"'));
assert(html.includes('Solitaire Royal Ultimate 1.0.17'));
assert(html.includes('Ultimate Edition · 1.0.17'));
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');}
const scripts=[...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].map(m=>decode(m[1]));
const src=scripts.find(s=>s.includes('root.Royal=')); assert(src);
const sb={module:{exports:{}},globalThis:{}}; vm.runInNewContext(src,sb,{timeout:5000}); const R=sb.module.exports;
for(let seed=0;seed<10000;seed++){const g=R.deal(seed,seed%2?3:1);assert(R.valid(g));for(const m of R.moves(g).slice(0,6))assert(R.valid(R.apply(g,m)));}
for(let seed=0;seed<1000;seed++){const g=R.deal(seed,1);const h=R.hint(g,[],5,24);if(h)assert(R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move)));}
console.log('1.0.17 contract passed');
