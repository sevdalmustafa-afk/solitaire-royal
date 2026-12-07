#!/usr/bin/env node
'use strict';
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync('index.html','utf8');
function decode(s){return s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&#39;/g,"'").replace(/&amp;/g,'&');}
const m = html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(m, 'Klondike iframe/srcdoc not found');
const srcdoc = decode(m[1]);
const script = srcdoc.match(/<script>\(function\(root\)\{[\s\S]*?root\.Royal=[\s\S]*?<\/script>/);
assert(script, 'Royal engine script not found');
const code = script[0].replace(/^<script>|<\/script>$/g,'');
const sandbox = {module:{exports:{}}, globalThis:{}};
vm.runInNewContext(code, sandbox, {timeout: 2000});
const R = sandbox.module.exports;
assert(R && typeof R.deal === 'function' && typeof R.moves === 'function' && typeof R.apply === 'function', 'Royal API incomplete');
let valid = 0, deterministic = 0, legal = 0, unique = new Set();
for(let seed=0; seed<10000; seed++){
  const a = R.deal(seed, 1), b = R.deal(seed, 1);
  assert(R.valid(a), 'invalid deal at seed '+seed);
  assert.deepStrictEqual(a,b, 'non-deterministic deal at seed '+seed);
  deterministic++;
  unique.add(JSON.stringify(a));
  const moves = R.moves(a);
  if(moves.length){ const next = R.apply(a, moves[0]); assert(R.valid(next), 'illegal successor at seed '+seed); legal++; }
  valid++;
}
assert.strictEqual(unique.size, 10000, 'duplicate fingerprints found');
console.log(JSON.stringify({version:'0.99.97', deals:valid, deterministic, unique:unique.size, legalSuccessors:legal}, null, 2));
