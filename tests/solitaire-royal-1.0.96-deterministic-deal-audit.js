const fs=require('fs');const assert=require('assert');const vm=require('vm');
const raw=fs.readFileSync('index.html','utf8');
const src=raw.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\\"').replace(/&#x27;/g,"'");
const start=src.indexOf("(function(root){'use strict';const rank=");
const end=src.indexOf('</script>',start);
assert(start>0&&end>start,'embedded Royal engine found');
const engine=src.slice(start,end);
const sandbox={module:{exports:{}},globalThis:{},console};
vm.runInNewContext(engine,sandbox,{timeout:15000});
const R=sandbox.module.exports;
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.dealId,'function');
assert.equal(typeof R.valid,'function');
let states=0,uniqueIds=new Set();
for(let seed=0;seed<5000;seed++){
  for(const draw of [1,3]){
    const a=R.deal(seed,draw), b=R.deal(seed,draw);
    assert(R.valid(a),'valid deal');
    assert.deepEqual(a,b,'deal reproducible');
    const id=R.dealId(seed,draw);
    assert.equal(id,'klondike-'+(seed>>>0)+'-'+draw,'deal id format');
    uniqueIds.add(id);
    const before=R.visibleKey(a);
    const h=R.hint(a,[],6,56);
    if(h) assert(R.legal(a,h.move),'hint legal');
    assert.equal(before,R.visibleKey(a),'hint must not mutate source');
    states++;
  }
}
assert.equal(states,10000,'10k states');
assert.equal(uniqueIds.size,10000,'unique deal ids');
console.log('solitaire-royal 1.0.96 deterministic deal audit: PASS',states,uniqueIds.size);