'use strict';
const fs = require('fs');
const assert = require('assert');

const index = fs.readFileSync('index.html','utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw = fs.readFileSync('sw.js','utf8');

assert.match(index, /application-version="1\.0\.60"/);
assert.match(index, /Solitaire Royal Ultimate 1\.0\.60/);
assert.match(index, /const ENGINE_CONTRACT='1\.0\.60'/);
assert.strictEqual(manifest.version, '1.0.60');
assert.match(sw, /solitaire-royal-v54/);
assert.match(sw, /request\.mode === 'navigate'/);
assert.match(sw, /caches\.match\('\.\/index\.html'\)/);
assert.match(sw, /self\.clients\.claim\(\)/);
assert.match(index, /serviceWorker\.register\('\.\/sw\.js'\)/);
assert.match(index, /touch-action/);
assert.match(index, /canvas/);
assert(!/https?:\/\//.test(index), 'shell must not embed external URLs');
console.log('1.0.60 offline-shell contract passed');
