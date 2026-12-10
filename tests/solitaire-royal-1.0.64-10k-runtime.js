'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const m=html.match(/<script>\(function\(root\)\{.*?root\.Royal=.*?\}\)\(globalThis\);<\\/script>/s);
assert(m,'Royal engine script not found');
const sandbox={globalThis:{},console};
vm.runInNewContext(m[0].replace(/^<script>|<\\/script>$/g,''),sandbox);
const R=sandbox.globalThis.Royal;
assert(R&&R.deal&&R.valid&&R.hint&&R.moves);
let dealsChecked=0,hintsChecked=0;
for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert(R.valid(g),'invalid deal '+seed+'/'+draw);
    dealsChecked++;
    const h=R.hint(g,[],6,56);
    if(!h) continue;
    hintsChecked++;
    assert(R.moves(g).some(x=>JSON.stringify(x)===JSON.stringify(h.move)),'illegal hint '+seed+'/'+draw);
  }
}
console.log(JSON.stringify({version:'1.0.64',dealsChecked,hintsChecked}));
