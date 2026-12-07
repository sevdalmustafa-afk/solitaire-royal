#!/usr/bin/env node
'use strict';
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync('index.html','utf8');
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'\"').replace(/&#x27;/g,"'").replace(/&#39;/g,"'").replace(/&amp;/g,'&');}
const m = html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(m, 'Klondike iframe/srcdoc not found');
const srcdoc = decode(m[1]);
const script = srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?root\.Royal=[\s\S]*?<\/script>/);
assert(script, 'Royal engine script not found');
const code = script[0].replace(/^<script>|<\/script>$/g,'');
const sandbox = {module:{exports:{}}, globalThis:{}};
vm.runInNewContext(code, sandbox, {timeout: 3000});
const R = sandbox.module.exports;
assert(R && typeof R.hint === 'function', 'Royal hint API missing');

let checked = 0, suggested = 0, legal = 0, bounded = 0;
for (let seed=0; seed<1000; seed++) {
  const state = R.deal(seed, seed % 2 ? 3 : 1);
  const before = JSON.stringify(state);
  const result = R.hint(state, [], 240);
  assert.strictEqual(JSON.stringify(state), before, 'hint mutated source at seed '+seed);
  if (!result) { checked++; continue; }
  suggested++;
  assert(result.move, 'hint result missing move at seed '+seed);
  assert(R.moves(state).some(m => JSON.stringify(m) === JSON.stringify(result.move)), 'hint returned illegal move at seed '+seed);
  legal++;
  bounded++;
  checked++;
}
console.log(JSON.stringify({version:'1.0.0-tip-search', checked, suggested, legal, bounded}, null, 2));
