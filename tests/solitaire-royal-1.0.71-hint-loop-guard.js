'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert.match(html,/application-version\" content=\"1\.0\.71/);
assert.match(html,/deterministic-10k-integrity-v71/);
assert.match(fs.readFileSync('manifest.webmanifest','utf8'),/\"version\": \"1\.0\.71\"/);
assert.match(fs.readFileSync('sw.js','utf8'),/solitaire-royal-v65/);

const m=html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(m,'Klondike iframe srcdoc missing');
const srcdoc=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const scriptMatch=srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?<\/script>/);
assert(scriptMatch,'Klondike engine script missing');
const engineScript=scriptMatch[0].slice('<script>'.length,-'</script>'.length);
const context={module:{exports:{}},globalThis:{}};
vm.runInNewContext(engineScript,context,{timeout:1000});
const R=context.module.exports;
assert.equal(typeof R.hint,'function');
assert.equal(typeof R.visibleKey,'function');

for(const draw of [1,3]){
  for(let seed=0;seed<20;seed++){
    const g=R.deal(seed,draw);
    const history=[];
    let current=g;
    for(let step=0;step<12;step++){
      const h=R.hint(current,history,4,24);
      if(!h||!h.move) break;
      const before=R.visibleKey(current);
      assert(!history.includes(before),'history already contains current visible state');
      history.push(before);
      const next=R.apply(current,h.move);
      assert.notEqual(R.visibleKey(next),before,'hint returned a visible no-op');
      current=next;
    }
  }
}
console.log('PASS 1.0.71 hint loop guard: deterministic smoke set produced no visible no-op cycles');
