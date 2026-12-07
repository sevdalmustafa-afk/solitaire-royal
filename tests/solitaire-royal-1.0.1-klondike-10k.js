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
vm.runInNewContext(code, sandbox, {timeout: 5000});
const R = sandbox.module.exports;
assert(R && typeof R.deal === 'function' && typeof R.moves === 'function' && typeof R.apply === 'function' && typeof R.hint === 'function', 'Royal API incomplete');

let deals = 0, states = 0, legalTransitions = 0, duplicateFree = 0;
for (let seed = 0; seed < 10000; seed++) {
  for (const draw of [1,3]) {
    const state = R.deal(seed, draw);
    assert(R.valid(state), 'invalid deal at seed '+seed+' draw '+draw);
    const before = JSON.stringify(state);
    const moves = R.moves(state);
    const unique = new Set(moves.map(m => JSON.stringify(m)));
    assert.strictEqual(unique.size, moves.length, 'duplicate moves at seed '+seed+' draw '+draw);
    const hint = R.hint(state, [], 120);
    assert.strictEqual(JSON.stringify(state), before, 'hint mutated source at seed '+seed+' draw '+draw);
    for (const move of moves.slice(0, 3)) {
      const next = R.apply(state, move);
      assert(R.valid(next), 'invalid successor at seed '+seed+' draw '+draw);
      assert.notStrictEqual(R.key(next), R.key(state), 'non-progressing successor at seed '+seed+' draw '+draw);
      states++;
      legalTransitions++;
    }
    duplicateFree++;
    deals++;
  }
}
console.log(JSON.stringify({version:'1.0.1-klondike-10k', deals, states, legalTransitions, duplicateFree}, null, 2));
