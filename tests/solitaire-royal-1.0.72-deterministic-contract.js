'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert.match(html,/application-version\" content=\"1\.0\.72/);
assert.match(html,/deterministic-10k-integrity-v72/);
assert.match(fs.readFileSync('manifest.webmanifest','utf8'),/\"version\": \"1\.0\.72\"/);
assert.match(fs.readFileSync('sw.js','utf8'),/solitaire-royal-v66/);

const m=html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\\/iframe>/);
assert(m,'Klondike iframe srcdoc missing');
const srcdoc=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const scriptMatch=srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?<\\/script>/);
assert(scriptMatch,'Klondike engine script missing');
const engineScript=scriptMatch[0].slice('<script>'.length,-'</script>'.length);
const context={module:{exports:{}},globalThis:{}};
vm.runInNewContext(engineScript,context,{timeout:1000});
const R=context.module.exports;

for(const draw of [1,3]){
  for(let seed=0;seed<64;seed++){
    const a=R.deal(seed,draw), b=R.deal(seed,draw);
    assert.deepStrictEqual(a,b,'deal must be reproducible');
    assert(R.valid(a),'initial deal must be valid');
    const before=R.key(a);
    const moves=R.moves(a);
    if(moves.length){
      assert(R.legal(a,moves[0]),'enumerated move must be legal');
      const next=R.apply(a,moves[0]);
      assert(R.valid(next),'applied state must remain valid');
      assert.notStrictEqual(R.key(next),before,'legal move must change state');
    }
    const h=R.hint(a,[],5,32);
    if(h&&h.move){
      assert(R.legal(a,h.move),'hint must be legal');
      assert.notStrictEqual(R.key(R.apply(a,h.move)),before,'hint must not be a no-op');
    }
  }
}
console.log('PASS 1.0.72 deterministic Klondike contract: 128 deals, reproducibility, validity, legal move and hint checks');
