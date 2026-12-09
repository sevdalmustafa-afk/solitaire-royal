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
for(let seed=0;seed<N;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    if(!R.valid(g)) throw new Error(`invalid deal seed=${seed} draw=${draw}`);
    const seen=new Set([R.visibleKey(g)]);
    const ms=R.moves(g).slice(0,8);
    for(const move of ms){
      const h=R.apply(g,move);
      if(!R.valid(h)) throw new Error(`invalid successor seed=${seed} draw=${draw}`);
      const k=R.visibleKey(h);
      if(seen.has(k) && move.from!=='stock') throw new Error(`immediate visible loop seed=${seed}`);
      seen.add(k);
    }
  }
}
console.log(`1.0.39 monte-carlo contract passed: ${N*2} deals, up to ${N*2*8} successors checked`);
