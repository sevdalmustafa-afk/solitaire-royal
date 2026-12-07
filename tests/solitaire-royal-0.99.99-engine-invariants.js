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
assert(R && typeof R.deal === 'function' && typeof R.moves === 'function' && typeof R.apply === 'function' && typeof R.valid === 'function', 'Royal API incomplete');

let deals=0, movesChecked=0;
for(let seed=0; seed<10000; seed++){
  const state = R.deal(seed, 1);
  assert(R.valid(state), 'invalid deal at seed '+seed);
  const before = JSON.stringify(state);
  const ms = R.moves(state);
  const seen = new Set();
  for(const move of ms){
    const next = R.apply(state, move);
    assert(R.valid(next), 'generated move creates invalid state at seed '+seed);
    const fp = JSON.stringify(next);
    assert(!seen.has(fp), 'duplicate successor state for one source at seed '+seed);
    seen.add(fp);
    movesChecked++;
  }
  assert.strictEqual(JSON.stringify(state), before, 'moves/apply mutated source at seed '+seed);
  deals++;
}
console.log(JSON.stringify({version:'0.99.99', deals, movesChecked}, null, 2));
