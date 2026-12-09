'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html','utf8');

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

assert(html.includes('1.0.35'), 'missing release marker 1.0.35');
assert(html.includes('Geprüft lösbar'), 'missing verified-deal control');
assert(html.includes('const certificates='), 'missing embedded certificates');

const match = html.match(/const certificates=(\[.*?\]);/s);
assert(match, 'certificate payload not found');

const decoded = match[1]
  .replaceAll('&quot;', '"')
  .replaceAll('&#x27;', "'")
  .replaceAll('&amp;', '&')
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>');

let certificates;
try {
  certificates = JSON.parse(decoded);
} catch (error) {
  throw new Error('certificate payload is not valid JSON: ' + error.message);
}

assert(Array.isArray(certificates) && certificates.length >= 1, 'no certificates found');

const seeds = new Set();
for (const certificate of certificates) {
  assert(Number.isInteger(certificate.seed) && certificate.seed >= 0, 'invalid certificate seed');
  assert(!seeds.has(certificate.seed), 'duplicate certificate seed');
  seeds.add(certificate.seed);
  assert(Array.isArray(certificate.path) && certificate.path.length > 0, 'certificate path missing');
  for (const move of certificate.path) {
    assert(move && typeof move.from === 'string', 'certificate move source missing');
    if (move.from !== 'stock') {
      assert(Number.isInteger(move.i) && move.i >= 0, 'certificate move index missing');
      assert(Number.isInteger(move.j) && move.j >= 0, 'certificate move offset missing');
      assert(move.to === 't' || move.to === 'f', 'certificate move target invalid');
      assert(Number.isInteger(move.n) && move.n >= 0, 'certificate move destination missing');
    }
  }
}

assert(seeds.size >= 5, 'certificate set is too small for a release contract');
console.log('1.0.35 certificate contract passed:', seeds.size, 'certificates');
