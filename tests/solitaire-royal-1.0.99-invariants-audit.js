const fs=require('fs');const assert=require('assert');const vm=require('vm');
const raw=fs.readFileSync('index.html','utf8');
const src=raw.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\"').replace(/&#x27;/g,"'");
const start=src.indexOf("(function(root){'use strict';const rank=");
const end=src.indexOf('</script>',start);
assert(start>0&&end>start,'embedded Royal engine found');
const sandbox={module:{exports:{}},globalThis:{},console};
vm.runInNewContext(src.slice(start,end),sandbox,{timeout:15000});
const R=sandbox.module.exports;
const signature=g=>JSON.stringify([g.s,g.w,g.f,g.t]);
let checked=0;
for(let seed=0;seed<5000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert(R.valid(g),'initial deal valid');
    const before=signature(g);
    const legalMoves=R.moves(g);
    for(const move of legalMoves.slice(0,8)){
      const h=R.apply(g,move);
      assert(R.valid(h),'applied legal move keeps card invariants');
      assert.equal(new Set([...h.s,...h.w,...h.f.flat(),...h.t.flatMap(p=>p.c)]).size,52,'no duplicate cards after move');
    }
    const hint=R.hint(g,[],6,56);
    if(hint){
      assert(R.legal(g,hint.move),'hint must be legal');
      assert(hint.path.length>=1,'hint path non-empty');
    }
    assert.equal(signature(g),before,'analysis must not mutate source');
    checked++;
  }
}
assert.equal(checked,10000,'10k deal/move states');
console.log('solitaire-royal 1.0.99 invariants audit: PASS',checked);
