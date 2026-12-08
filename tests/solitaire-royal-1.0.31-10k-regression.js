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
assert.ok(R && R.deal && R.valid && R.moves && R.apply, 'Royal API incomplete');

let deals = 0, validSuccessors = 0, legalHintMoves = 0, hinted = 0;
for (let seed = 0; seed < 10000; seed++) {
  const g = R.deal(seed, 1);
  assert.strictEqual(R.valid(g), true, 'invalid initial state at seed '+seed);
  for (const move of R.moves(g).slice(0, 8)) {
    const next = R.apply(g, move);
    assert.strictEqual(R.valid(next), true, 'invalid successor at seed '+seed);
    validSuccessors++;
  }
  if (seed < 1000 && typeof R.hint === 'function') {
    const suggestion = R.hint(g, []);
    if (suggestion && suggestion.move) {
      const next = R.apply(g, suggestion.move);
      assert.strictEqual(R.valid(next), true, 'illegal hint at seed '+seed);
      legalHintMoves++;
    }
    hinted++;
  }
  deals++;
}
assert.strictEqual(deals, 10000);
assert.strictEqual(hinted, 1000);
console.log(JSON.stringify({version:'1.0.31', deals, validSuccessors, hinted, legalHintMoves, engine:'embedded-klondike'}));
