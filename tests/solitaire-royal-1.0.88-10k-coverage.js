const fs=require('fs');const vm=require('vm');const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const m=html.match(/<iframe id="klondike"[\\s\\S]*?srcdoc="([\\s\\S]*?)"><\\/iframe>/);assert(m,'klondike iframe missing');
const src=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const s=src.match(/<script>\\(function\\(root\\)\\{[\\s\\S]*?root\\.Royal=[\\s\\S]*?\\<\\/script>/);assert(s,'Royal engine missing');
const code=s[0].replace(/^<script>|<\\/script>$/g,'');const ctx={module:{exports:{}},globalThis:{}};vm.runInNewContext(code,ctx);const R=ctx.module.exports;
let checked=0, legal=0;
for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);assert(R.valid(g),'invalid deal '+seed+'/'+draw);const ms=R.moves(g);for(const move of ms.slice(0,12)){assert(R.legal(g,move),'illegal enumerated move');const h=R.apply(g,move);assert(R.valid(h),'invalid successor');legal++;}checked++;
  }
}
assert.strictEqual(checked,20000);assert(legal>0);console.log('solitaire-royal 1.0.88 10k coverage: PASS',JSON.stringify({deals:10000,states:20000,legalMovesChecked:legal}));
