'use strict';
const fs = require('fs');
const assert = require('assert');

const html = fs.readFileSync('index.html', 'utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
const sw = fs.readFileSync('sw.js', 'utf8');

assert.match(html, /application-version="1\.0\.46"/);
assert.match(html, /Solitaire Royal Ultimate 1\.0\.46/);
assert.strictEqual(manifest.version, '1.0.46');
assert.match(sw, /solitaire-royal-v40/);
assert.match(html, /id="royalDiagnostics"/);
assert.match(html, /serviceWorker\.register\('\.\/sw\.js'\)/);
assert.doesNotMatch(html, /https?:\/\/[^"' ]+/);
assert.doesNotMatch(sw, /https?:\/\//);

console.log('1.0.46 release surface passed');
