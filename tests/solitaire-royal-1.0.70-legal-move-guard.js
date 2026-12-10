'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert.match(html,/application-version\" content=\"1\.0\.70/);
assert.match(html,/deterministic-10k-integrity-v70/);
assert.match(fs.readFileSync('manifest.webmanifest','utf8'),/\"version\": \"1\.0\.70\"/);
assert.match(fs.readFileSync('sw.js','utf8'),/solitaire-royal-v64/);

const m=html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(m,'Klondike iframe srcdoc missing');
const srcdoc=m[1].replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const scriptMatch=srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?<\/script>/);
assert(scriptMatch,'Klondike engine script missing');
const engineScript=scriptMatch[0].slice('<script>'.length,-'</script>'.length);
const context={module:{exports:{}},globalThis:{}};
vm.runInNewContext(engineScript,context,{timeout:1000});
const R=context.module.exports;
assert.equal(typeof R.legal,'function');

for(const draw of [1,3]){
  const g=R.deal(70,draw);
  const illegal={from:'t',i:0,j:0,to:'f',n:0};
  if(!R.moves(g).some(x=>JSON.stringify(x)===JSON.stringify(illegal))){
    const h=R.apply(g,illegal);
    assert.deepEqual(h,g,'illegal move mutated state');
  }
  for(const move of R.moves(g)) assert.equal(R.legal(g,move),true);
}
console.log('PASS 1.0.70 legal-move guard: illegal moves are no-ops; enumerated moves remain legal');
