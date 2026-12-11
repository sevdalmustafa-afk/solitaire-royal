const fs=require('fs');const vm=require('vm');const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const m=html.match(/<iframe id="klondike"[\\s\\S]*?srcdoc="([\\s\\S]*?)"><\\/iframe>/);assert(m,'klondike iframe missing');
const src=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const s=src.match(/<script>\\(function\\(root\\)\\{[\\s\\S]*?root\\.Royal=[\\s\\S]*?<\\/script>/);assert(s,'Royal engine missing');
const code=s[0].replace(/^<script>|<\\/script>$/g,'');const ctx={module:{exports:{}},globalThis:{}};vm.runInNewContext(code,ctx);const R=ctx.module.exports;
let cases=0, movesChecked=0, hintsChecked=0;
for(let seed=0;seed<512;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);assert(R.valid(g),'invalid deal '+seed+'/'+draw);
    const before=R.key(g);const ms=R.moves(g);
    for(const move of ms.slice(0,20)){
      const h=R.apply(g,move);assert(R.valid(h),'invalid successor '+seed+'/'+draw);assert.strictEqual(R.key(g),before,'apply mutated source '+seed+'/'+draw);movesChecked++;
    }
    const h=R.hint(g,[],6,40);
    if(h){
      assert(R.legal(g,h.move),'hint illegal '+seed+'/'+draw);
      const seen=new Set([R.visibleKey(g)]);
      let node=g;
      for(const move of (h.path||[])){
        assert(R.legal(node,move),'hint path illegal '+seed+'/'+draw);
        node=R.apply(node,move);
        const k=R.visibleKey(node);assert(!seen.has(k),'hint loop '+seed+'/'+draw);seen.add(k);
      }
      hintsChecked++;
    }
    cases++;
  }
}
assert.strictEqual(cases,1024);assert(movesChecked>0);assert(hintsChecked>0);
console.log('solitaire-royal 1.0.88 engine regression: PASS',JSON.stringify({cases,movesChecked,hintsChecked}));
