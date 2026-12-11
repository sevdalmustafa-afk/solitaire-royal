const fs=require('fs');const vm=require('vm');const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const m=html.match(/<iframe id="klondike"[\\s\\S]*?srcdoc="([\\s\\S]*?)"><\\/iframe>/);assert(m,'klondike iframe missing');
const src=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const s=src.match(/<script>\\(function\\(root\\)\\{[\\s\\S]*?root\\.Royal=[\\s\\S]*?<\\/script>/);assert(s,'Royal engine missing');
const code=s[0].replace(/^<script>|<\\/script>$/g,'');const ctx={module:{exports:{}},globalThis:{}};vm.runInNewContext(code,ctx);const R=ctx.module.exports;
let cases=0, deterministic=0, foundationChecks=0, legalMovesChecked=0;
for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const a=R.deal(seed,draw), b=R.deal(seed,draw);
    assert(R.valid(a),'invalid deal '+seed+'/'+draw);
    assert.strictEqual(R.key(a),R.key(b),'non-deterministic deal '+seed+'/'+draw); deterministic++;
    for(const move of R.moves(a).slice(0,12)){
      const before=a.f.map(p=>p.length);
      const h=R.apply(a,move);
      assert(R.valid(h),'invalid successor '+seed+'/'+draw);
      for(let i=0;i<4;i++){assert(h.f[i].length>=before[i],'foundation regressed '+seed+'/'+draw);foundationChecks++;}
      legalMovesChecked++;
    }
    cases++;
  }
}
assert.strictEqual(cases,20000);assert.strictEqual(deterministic,20000);assert(legalMovesChecked>0);
console.log('solitaire-royal 1.0.89 determinism/foundation: PASS',JSON.stringify({deals:10000,states:20000,deterministic,foundationChecks,legalMovesChecked}));
