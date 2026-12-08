const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const index = fs.readFileSync('index.html','utf8');
const srcdoc = (index.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\\s\\S]*?)"><\\/iframe>/) || [])[1];
assert.ok(srcdoc, 'Klondike srcdoc missing');
const html = srcdoc
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const script = (html.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=[\\s\\S]*?<\\/script>/) || [])[0];
assert.ok(script, 'Klondike engine script missing');
const body = script.slice(script.indexOf('>')+1, script.lastIndexOf('</script>'));
const sandbox = {module:{exports:{}}, globalThis:{}};
vm.runInNewContext(body, sandbox);
const R = sandbox.module.exports;
assert.ok(R && R.deal && R.valid && R.moves && R.apply && R.hint, 'Royal API incomplete');
let states = 0, successors = 0, hints = 0;
for (let seed=0; seed<10000; seed++) {
  const g = R.deal(seed, 1);
  assert.strictEqual(R.valid(g), true, 'invalid deal at seed '+seed);
  const ms = R.moves(g).slice(0,8);
  for (const m of ms) { const h = R.apply(g,m); assert.strictEqual(R.valid(h), true, 'invalid successor at seed '+seed); successors++; }
  if (seed < 1000) {
    const h = R.hint(g, []);
    if (h && h.move) { const n = R.apply(g,h.move); assert.strictEqual(R.valid(n), true, 'illegal hint at seed '+seed); hints++; }
  }
  states++;
}
console.log(JSON.stringify({version:'1.0.29', deals:states, successors, hints, engine:'embedded-klondike'}));