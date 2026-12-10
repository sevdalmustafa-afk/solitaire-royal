'use strict';
const fs = require('fs');
const assert = require('assert');
const index = fs.readFileSync('index.html','utf8');
const sw = fs.readFileSync('sw.js','utf8');

assert.match(index, /<meta name="application-version" content="1\.0\.68">/);
assert.match(index, /<title>Solitaire Royal Ultimate 1\.0\.68<\/title>/);
assert.match(index, /Ultimate Edition · 1\.0\.68 · Klondike/);
assert.match(sw, /const CACHE='solitaire-royal-v62';/);
assert.match(sw, /const CORE=\['\.\/','\.\/index\.html','\.\/sw\.js','\.\/manifest\.webmanifest','\.\/icon\.svg'\];/);
console.log('1.0.6 version/release-surface audit passed');
