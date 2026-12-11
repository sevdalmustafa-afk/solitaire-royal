const fs=require('fs');const assert=require('assert');const vm=require('vm');
const raw=fs.readFileSync('index.html','utf8');
const src=raw.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\"').replace(/&#x27;/g,"'");
const start=src.indexOf('(function(root){\'use strict\';const rank=');
const end=src.indexOf('</script>',start);
assert(start>0&&end>start,'embedded Royal engine found');
const engine=src.slice(start,end);
const sandbox={module:{exports:{}},globalThis:{},console};
vm.runInNewContext(engine,sandbox,{timeout:5000});
const R=sandbox.module.exports;
assert.equal(typeof R.dealId,'function','dealId export');
assert.equal(R.dealId(42,1),'klondike-42-1');
assert.equal(R.dealId(42,3),'klondike-42-3');
let checked=0;
for(let seed=0;seed<1000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert(R.valid(g),'valid deal');
    const before=R.visibleKey(g);
    const h=R.hint(g,[],6,56);
    if(!h) continue;
    assert(R.legal(g,h.move),'hint legal');
    let cur=g; const seen=new Set([R.visibleKey(cur)]);
    for(const m of h.path||[h.move]){
      assert(R.legal(cur,m),'path legal');
      cur=R.apply(cur,m);
      const k=R.visibleKey(cur);
      assert(!seen.has(k),'hint path loop');
      seen.add(k);
    }
    assert.equal(before,R.visibleKey(g),'hint must not mutate source');
    checked++;
  }
}
assert(checked>0,'checked hint paths');
console.log('solitaire-royal 1.0.92 search contract: PASS',checked);
