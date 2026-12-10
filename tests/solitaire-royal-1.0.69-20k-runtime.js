'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert.match(html,/application-version\" content=\"1\.0\.69/);
assert.match(html,/deterministic-10k-integrity-v69/);
assert.match(fs.readFileSync('manifest.webmanifest','utf8'),/\"version\": \"1\.0\.69\"/);
assert.match(fs.readFileSync('sw.js','utf8'),/solitaire-royal-v63/);

const m=html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(m,'Klondike iframe srcdoc missing');
const srcdoc=m[1]
  .replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'")
  .replace(/&lt;/g,'<')
  .replace(/&gt;/g,'>')
  .replace(/&amp;/g,'&');
const scriptMatch=srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?<\/script>/);
assert(scriptMatch,'Klondike engine script missing');
const engineScript=scriptMatch[0].slice('<script>'.length,-'</script>'.length);
const context={module:{exports:{}},globalThis:{}};
vm.runInNewContext(engineScript,context,{timeout:1000});
const R=context.module.exports;
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.valid,'function');
assert.equal(typeof R.moves,'function');
assert.equal(typeof R.hint,'function');

for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert.equal(R.valid(g),true,'invalid deal '+seed+'/'+draw);
    for(const move of R.moves(g)){
      const h=R.apply(g,move);
      assert.equal(R.valid(h),true,'invalid successor '+seed+'/'+draw);
    }
    const h=R.hint(g,[],4,24);
    if(h&&h.move) assert(R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move)),'illegal hint '+seed+'/'+draw);
  }
}
console.log('PASS 20,000 deterministic Klondike deals: valid states, legal successors, legal hints');
