'use strict';
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const index = fs.readFileSync('index.html','utf8');
const srcdoc = (index.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\\s\\S]*?)"><\\/iframe>/) || [])[1];
assert.ok(srcdoc, 'Klondike srcdoc missing');
const html = srcdoc.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const script = (html.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=[\\s\\S]*?<\\/script>/) || [])[0];
assert.ok(script, 'Klondike engine script missing');
const body = script.slice(script.indexOf('>')+1, script.lastIndexOf('</script>'));
const sandbox = {module:{exports:{}}, globalThis:{}};
vm.runInNewContext(body, sandbox);
const R = sandbox.module.exports;
assert.ok(R && R.deal && R.moves && R.apply && R.valid, 'Royal API incomplete');
let checked=0, stockMoves=0, recycleChecks=0;
for(let seed=0; seed<1000; seed++){
  const g=R.deal(seed,3);
  assert.strictEqual(g.draw,3);
  assert.strictEqual(R.valid(g),true);
  const stock=R.moves(g).find(m=>m.from==='stock');
  assert.ok(stock,'draw-3 deal must expose stock action');
  let h=R.apply(g,stock);
  assert.strictEqual(R.valid(h),true);
  stockMoves++;
  while(h.s.length) h=R.apply(h,{from:'stock'});
  assert.strictEqual(h.s.length,0);
  assert.strictEqual(R.valid(h),true);
  const recycled=R.apply(h,{from:'stock'});
  assert.strictEqual(R.valid(recycled),true);
  assert.strictEqual(recycled.s.length>0,true);
  recycleChecks++;
  checked++;
}
console.log(JSON.stringify({version:'1.0.32',draw:3,checked,stockMoves,recycleChecks}));
