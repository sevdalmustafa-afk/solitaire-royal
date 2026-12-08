'use strict';
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const index = fs.readFileSync('index.html','utf8');
assert.ok(index.includes('application-version" content="1.0.33"'), 'release marker missing');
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
assert.ok(R && R.deal && R.valid, 'Royal API incomplete');
let reproducible=0;
for(let seed=0; seed<1000; seed++){
  const a=R.deal(seed,1), b=R.deal(seed,1);
  assert.deepStrictEqual(a,b,'same seed must reproduce same deal');
  assert.strictEqual(R.valid(a),true);
  reproducible++;
}
console.log(JSON.stringify({version:'1.0.33',checked:reproducible,property:'seed-reproducibility'}));
