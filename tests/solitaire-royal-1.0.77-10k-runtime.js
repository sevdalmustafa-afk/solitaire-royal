'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('application-version="1.0.77"')) throw new Error('release mismatch');
if(!html.includes('deterministic-10k-integrity-v77')) throw new Error('audit marker mismatch');
const srcdoc=(html.match(/<iframe id="klondike"[\s\S]*?srcdoc="([\s\S]*?)">/)||[])[1];
if(!srcdoc) throw new Error('srcdoc missing');
const decoded=srcdoc.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x27;/g,"'");
const script=(decoded.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
if(!script) throw new Error('engine script missing');
const module={exports:{}};
new Function('globalThis','module',script)(globalThis,module);
const R=module.exports;
let checked=0;
for(let seed=0;seed<10000;seed++){
  const draw=seed%2?3:1;
  const a=R.deal(seed,draw), b=R.deal(seed,draw);
  if(!R.valid(a)||!R.valid(b)) throw new Error('invalid deal '+seed);
  if(JSON.stringify(a)!==JSON.stringify(b)) throw new Error('non-deterministic deal '+seed);
  const moves=R.moves(a);
  for(const mv of moves.slice(0,3)){
    if(!R.legal(a,mv)) throw new Error('enumerated move rejected '+seed);
    const next=R.apply(a,mv);
    if(!R.valid(next)) throw new Error('invalid successor '+seed);
  }
  checked++;
}
console.log('1.0.77 deterministic runtime audit passed: '+checked+' deals');
