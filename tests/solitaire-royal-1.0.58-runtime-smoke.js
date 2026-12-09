'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const srcdoc=html.match(/<iframe id="klondike"[\s\S]*?srcdoc="([\s\S]*?)"><\/iframe>/)[1];
const decoded=srcdoc.replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const script=decoded.match(/<script>([\s\S]*?)<\/script>/)[1];
const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(script,sandbox,{timeout:1000});
const R=sandbox.module.exports;
if(typeof R.deal!=='function'||typeof R.moves!=='function'||typeof R.valid!=='function') throw new Error('engine exports missing');
let tipCount=0, moveCount=0;
for(let seed=0;seed<10000;seed++){
  const draw=seed%2?3:1;
  const g=R.deal(seed,draw);
  if(!R.valid(g)) throw new Error('invalid deal '+seed);
  const ms=R.moves(g);
  moveCount+=ms.length;
  for(const m of ms.slice(0,6)){
    const h=R.apply(g,m);
    if(!R.valid(h)) throw new Error('invalid successor '+seed);
  }
  const hint=R.hint(g,[],4,24);
  if(hint){
    tipCount++;
    if(!ms.some(m=>JSON.stringify(m)===JSON.stringify(hint.move))) throw new Error('illegal hint '+seed);
  }
}
console.log('1.0.58 runtime smoke passed: 10000 deals, '+moveCount+' legal moves enumerated, '+tipCount+' hints validated');