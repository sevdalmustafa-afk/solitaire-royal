'use strict';
const fs=require('fs'), vm=require('vm'), assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const src=html.match(/<script>\(function\(root\)\{.*?<\/script>/s)?.[0];
assert(src,'embedded Klondike engine missing');
const code=src.replace(/^<script>/,'').replace(/<\/script>$/,'');
const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(code,sandbox);
const R=sandbox.module.exports;
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.moves,'function');
assert.equal(typeof R.apply,'function');
assert.equal(typeof R.valid,'function');
let checked=0, legal=0;
for(let seed=0;seed<10000;seed++){
  const draw=seed%2?1:3;
  const g=R.deal(seed,draw);
  assert(R.valid(g),`invalid deal ${seed}`);
  for(const m of R.moves(g)){
    assert.notEqual(m.from,'f',`foundation source leaked at seed ${seed}`);
    const h=R.apply(g,m);
    assert(R.valid(h),`invalid successor ${seed}`);
    legal++;
  }
  checked++;
}
console.log(`1.0.59 engine invariant audit passed: ${checked} deals, ${legal} legal successors`);