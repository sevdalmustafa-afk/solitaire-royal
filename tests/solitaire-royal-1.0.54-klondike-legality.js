'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('1.0.54')) throw new Error('release marker missing');
const src=html.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=[\\s\\S]*?<\\/script>/);
if(!src) throw new Error('Royal engine script not found');
const js=src[0].replace(/^<script>/,'').replace(/<\\/script>$/,'');
const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(js,sandbox);
const R=sandbox.module.exports;
for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed, seed%2?1:3);
  if(!R.valid(g)) throw new Error('invalid deal '+seed);
  if(R.moves(g).some(m=>m.from==='f')) throw new Error('foundation reversal exposed '+seed);
  for(const m of R.moves(g)){
    if(m.from==='f') throw new Error('foundation source legal move '+seed);
  }
}
console.log('1.0.54 klondike legality passed: 10000 deals contain no foundation-to-tableau source moves');
