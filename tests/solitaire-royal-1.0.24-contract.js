'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('application-version" content="1.0.24"'));
assert(html.includes('Solitaire Royal Ultimate 1.0.24'));
assert(html.includes('Ultimate Edition · 1.0.24'));
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>decode(m[1]));
const src=scripts.find(s=>s.includes('root.Royal='));
assert(src,'embedded Klondike engine missing');
const sb={module:{exports:{}},globalThis:{}};
vm.runInNewContext(src,sb,{timeout:5000});
const R=sb.module.exports;
for(const name of ['valid','deal','moves','apply','hint']) assert.equal(typeof R[name],'function',name);
let successors=0;
for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed,seed%2?3:1);
  assert(R.valid(g),`invalid deal ${seed}`);
  for(const m of R.moves(g).slice(0,8)){ assert(R.valid(R.apply(g,m)),`invalid successor ${seed}`); successors++; }
}
let hints=0;
for(let seed=0;seed<1000;seed++){
  const g=R.deal(seed,1), h=R.hint(g,[],5,32);
  if(!h) continue;
  assert(R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move)),`illegal hint ${seed}`);
  hints++;
}
console.log(`1.0.24 contract passed: 10000 deals, ${successors} successor states, ${hints} legal hints`);
