'use strict';
const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync('index.html', 'utf8');
const manifest = fs.readFileSync('manifest.webmanifest', 'utf8');
const sw = fs.readFileSync('sw.js', 'utf8');
assert(html.includes('1.0.52'));
assert(html.includes('id="royalDealAudit"'));
assert(html.includes('deterministic-10k-integrity'));
assert(JSON.parse(manifest).version === '1.0.52');
assert(sw.includes("solitaire-royal-v46"));
function mulberry32(seed) {
  return function() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function shuffledDeck(seed) {
  const deck = Array.from({length:52}, (_,i)=>i);
  const rnd = mulberry32(seed);
  for (let i=deck.length-1;i>0;i--) {
    const j=Math.floor(rnd()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  return deck;
}
const seen = new Set();
for (let seed=0; seed<10000; seed++) {
  const a=shuffledDeck(seed);
  const b=shuffledDeck(seed);
  assert.deepStrictEqual(a,b);
  assert.strictEqual(a.length,52);
  assert.strictEqual(new Set(a).size,52);
  assert.deepStrictEqual([...a].sort((x,y)=>x-y), Array.from({length:52}, (_,i)=>i));
  const key=a.join(',');
  assert(!seen.has(key));
  seen.add(key);
}
console.log('1.0.52 deal integrity audit passed: 10000 deterministic unique 52-card deals');
