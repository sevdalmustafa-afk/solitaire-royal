'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('application-version" content="1.0.25"'));
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');}
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>decode(m[1]));
const src=scripts.find(s=>s.includes('root.Royal='));
assert(src,'embedded Klondike engine missing');
const sb={module:{exports:{}},globalThis:{}};
vm.runInNewContext(src,sb,{timeout:5000});
const R=sb.module.exports;
for(const name of ['valid','deal','moves','apply','hint','visibleKey']) assert.equal(typeof R[name],'function',name);
let checked=0;
for(let seed=0;seed<256;seed++){
  const g=R.deal(seed,1);
  assert(R.valid(g),`invalid deal ${seed}`);
  const h=R.hint(g,[],6,48);
  if(!h||!h.path||!h.path.length) continue;
  let cur=g; const states=new Set([R.visibleKey(cur)]);
  for(const move of h.path){
    assert(R.moves(cur).some(m=>JSON.stringify(m)===JSON.stringify(move)),`illegal hint path move ${seed}`);
    cur=R.apply(cur,move);
    const k=R.visibleKey(cur);
    assert(!states.has(k),`hint loop detected ${seed}`);
    states.add(k);
  }
  checked++;
}
console.log(`1.0.25 hint-path regression passed: ${checked} deterministic hint paths`);
