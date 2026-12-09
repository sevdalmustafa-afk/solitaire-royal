'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html','utf8');
const manifest = fs.readFileSync('manifest.webmanifest','utf8');
const sw = fs.readFileSync('sw.js','utf8');

function assert(condition, message){ if(!condition) throw new Error(message); }

assert(html.includes('application-version" content="1.0.56"'), 'missing outer release marker');
assert(html.includes('Solitaire Royal 1.0.56'), 'embedded title not synchronized');
assert(html.includes('Ultimate Edition · 1.0.56 · Klondike'), 'visible footer not synchronized');
assert(manifest.includes('"version": "1.0.56"'), 'manifest version not synchronized');
assert(sw.includes("solitaire-royal-v50"), 'offline cache not rotated');
assert(html.includes("from:'f'") && html.includes("if(p.k!=='f'"), 'foundation source guard missing');
assert(html.includes('touch-action:none'), 'board touch handling missing');
assert(html.includes('canvas'), 'canvas rendering missing');
assert(!/https?:\/\//.test(html.replace(/https?:\/\/github\.com[^"' ]*/g,'')), 'unexpected external URL in app shell');

console.log('1.0.56 release/layout contract passed');
