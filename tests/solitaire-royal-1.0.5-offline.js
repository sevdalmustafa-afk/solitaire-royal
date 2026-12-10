#!/usr/bin/env node
'use strict';
const fs = require('fs');
const sw = fs.readFileSync('sw.js','utf8');
const html = fs.readFileSync('index.html','utf8');
const checks = [
  ['cache-marker', /solitaire-royal-v\d+/.test(sw)],
  ['core-shell', /CORE=\['\.\/','\.\/index\.html','\.\/sw\.js'/.test(sw)],
  ['skip-waiting', /self\.skipWaiting\(\)/.test(sw)],
  ['claim-clients', /self\.clients\.claim\(\)/.test(sw)],
  ['old-cache-cleanup', /caches\.keys\(\)[\s\S]*caches\.delete/.test(sw)],
  ['navigation-fallback', /request\.mode === 'navigate'[\s\S]*index\.html/.test(sw)],
  ['worker-registered', /serviceWorker\.register\('\.\/sw\.js'\)/.test(html)],
  ['cache-first-lookup', /caches\.match\(request\)/.test(sw)]
];
const failed = checks.filter(([,ok])=>!ok);
if (failed.length) { console.error('Offline audit failed:', failed.map(([n])=>n).join(', ')); process.exit(1); }
console.log('Offline audit passed:', checks.length + '/' + checks.length);
