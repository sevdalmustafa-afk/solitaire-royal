'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert(html.includes('application-version" content="1.0.22"'));
assert(html.includes('Solitaire Royal Ultimate 1.0.22'));
assert(html.includes('Ultimate Edition · 1.0.22'));
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>decode(m[1]));
const src=scripts.find(s=>s.includes('root.Royal='));
assert(src,'embedded Klondike engine missing');
const sb={module:{exports:{}},globalThis:{}};
vm.runInNewContext(src,sb,{timeout:5000});
const R=sb.module.exports;
assert.equal(typeof R.valid,'function');
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.moves,'function');
assert.equal(typeof R.apply,'function');
assert.equal(typeof R.hint,'function');

let successorCount=0;
for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed,seed%2?3:1);
  assert(R.valid(g),`invalid deal ${seed}`);
  const ms=R.moves(g);
  assert(Array.isArray(ms),`moves not array ${seed}`);
  for(const m of ms.slice(0,8)){
    const next=R.apply(g,m);
    assert(R.valid(next),`invalid successor ${seed}`);
    successorCount++;
  }
}
let hintCount=0;
for(let seed=0;seed<1000;seed++){
  const g=R.deal(seed,1);
  const h=R.hint(g,[],5,32);
  if(!h) continue;
  assert(h.move);
  assert(R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move)),`illegal hint ${seed}`);
  hintCount++;
}
console.log(`1.0.22 contract passed: 10000 deals, ${successorCount} successor states, ${hintCount} legal hints`);
