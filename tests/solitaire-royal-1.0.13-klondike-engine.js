const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
const match=html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(match,'Klondike srcdoc not found');

const decode=s=>s
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');

const srcdoc=decode(match[1]);
const script=srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?root\.Royal=[\s\S]*?<\/script>/);
assert(script,'Embedded Royal engine not found');

const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(script[0].replace(/^<script>|<\/script>$/g,''),sandbox,{timeout:5000});
const R=sandbox.module.exports;
assert.equal(typeof R.deal,'function');
assert.equal(typeof R.valid,'function');
assert.equal(typeof R.moves,'function');
assert.equal(typeof R.apply,'function');
assert.equal(typeof R.hint,'function');

for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed, seed%2?3:1);
  assert(R.valid(g),'invalid deal at seed '+seed);
  for(const m of R.moves(g).slice(0,8)){
    const h=R.apply(g,m);
    assert(R.valid(h),'invalid successor at seed '+seed);
  }
}

for(let seed=0;seed<1000;seed++){
  const g=R.deal(seed,1);
  const h=R.hint(g,[],5,24);
  if(h) assert(R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move)),'hint is not legal at seed '+seed);
}

console.log('1.0.13 Klondike engine contract: 10000 deals, legal successors sampled, 1000 hints verified');
