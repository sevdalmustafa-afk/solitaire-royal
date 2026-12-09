'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const src=html.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=[\\s\\S]*?<\\/script>/);
if(!src) throw new Error('Royal engine script not found');
const js=src[0].replace(/^<script>/,'').replace(/<\\/script>$/,'');
const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(js,sandbox);
const R=sandbox.module.exports;
if(!R||typeof R.deal!=='function'||typeof R.valid!=='function'||typeof R.hint!=='function') throw new Error('engine API incomplete');
let checked=0;
for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    if(!R.valid(g)) throw new Error('invalid deal '+seed+'/'+draw);
    const h=R.hint(g,[],4,32);
    if(h&&h.move){
      const legal=R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move));
      if(!legal) throw new Error('hint move not legal '+seed+'/'+draw);
    }
    const seen=new Set([R.visibleKey(g)]);
    let cur=g;
    for(let i=0;i<4;i++){
      const m=R.moves(cur).find(x=>x.from!=='stock');
      if(!m) break;
      cur=R.apply(cur,m);
      const k=R.visibleKey(cur);
      if(seen.has(k)) throw new Error('non-stock cycle '+seed+'/'+draw+'/'+i);
      seen.add(k);
      if(!R.valid(cur)) throw new Error('invalid successor '+seed+'/'+draw+'/'+i);
    }
    checked++;
  }
}
console.log('1.0.53 runtime contract passed: '+checked+' deals, legal hints, valid successors, no short non-stock cycles');
