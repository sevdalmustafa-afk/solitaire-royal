'use strict';
const fs=require('fs');
const assert=require('assert');

const html=fs.readFileSync('index.html','utf8');
assert(html.includes('application-version" content="1.0.22"'));
assert(html.includes('Solitaire Royal Ultimate 1.0.22'));
assert(html.includes('Ultimate Edition · 1.0.22'));
assert(/button\{[^}]*touch-action:manipulation/.test(html),'outer buttons need touch-action: manipulation');
assert(html.includes('overscroll-behavior:contain'),'iframe overscroll containment missing');
assert(html.includes('touch-action:none'),'board touch-action missing');
assert(html.includes('id="royalProgress" aria-live="polite"'),'progress live region missing');
assert(html.includes('button:focus-visible'),'focus-visible accessibility style missing');
assert(!/(adsbygoogle|doubleclick|stripe|paypal|in-app purchase|€\s*\d)/i.test(html),'advertising/payment marker found');

const sw=fs.readFileSync('sw.js','utf8');
assert(sw.includes("solitaire-royal-v16"));
assert(sw.includes("'./index.html'"));
assert(sw.includes("self.skipWaiting()"));
assert(sw.includes("self.clients.claim()"));

const manifest=fs.readFileSync('manifest.webmanifest','utf8');
assert(manifest.includes('"version": "1.0.22"'));
assert(manifest.includes('"display": "standalone"'));
console.log('1.0.22 layout/release surface passed: version, touch, focus, progress, offline cache, no ad/payment markers');
