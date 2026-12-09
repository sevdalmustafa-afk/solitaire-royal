'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const src=html.match(/<script>\(function\(root\).*?<\/script>/s);
if(!src) throw new Error('embedded Royal engine not found');
const js=src[0].replace(/^<script>/,'').replace(/<\/script>$/,'');
const sandbox={globalThis:{}};
vm.runInNewContext(js,sandbox);
const R=sandbox.globalThis.Royal;
if(!R) throw new Error('Royal engine missing');
const N=10000;
let checked=0, hints=0;
for(let seed=0;seed<N;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    if(!R.valid(g)) throw new Error(`invalid deal seed=${seed} draw=${draw}`);
    const h=R.hint(g,[],4,32);
    if(h && h.move){
      const legal=R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move));
      if(!legal) throw new Error(`illegal hint seed=${seed} draw=${draw}`);
      hints++;
    }
    checked++;
  }
}
console.log(`1.0.40 hint contract passed: ${checked} deals, ${hints} legal hints`);
