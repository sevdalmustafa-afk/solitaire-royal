const fs=require('fs');const assert=require('assert');const vm=require('vm');
const raw=fs.readFileSync('index.html','utf8');
const src=raw.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\"').replace(/&#x27;/g,"'");
const start=src.indexOf("(function(root){'use strict';const rank=");
const end=src.indexOf('</script>',start);
assert(start>0&&end>start,'embedded Royal engine found');
const engine=src.slice(start,end);
const sandbox={module:{exports:{}},globalThis:{},console};
vm.runInNewContext(engine,sandbox,{timeout:15000});
const R=sandbox.module.exports;
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.hint,'function');
let states=0,hints=0;
for(let seed=0;seed<5000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert(R.valid(g),'valid deal');
    const before=R.visibleKey(g);
    const h=R.hint(g,[],6,56);
    if(h){
      hints++;
      assert(R.legal(g,h.move),'hint legal');
      let cur=g;const seen=new Set([R.visibleKey(cur)]);
      for(const m of (h.path||[h.move])){
        assert(R.legal(cur,m),'path legal');
        cur=R.apply(cur,m);
        const k=R.visibleKey(cur);
        assert(!seen.has(k),'hint path loop');
        seen.add(k);
      }
    }
    assert.equal(before,R.visibleKey(g),'search must not mutate source');
    states++;
  }
}
assert.equal(states,10000,'10k states');
assert(hints>0,'nonempty hint coverage');
console.log('solitaire-royal 1.0.95 search stability: PASS',states,hints);