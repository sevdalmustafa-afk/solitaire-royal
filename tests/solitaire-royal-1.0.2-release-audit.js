#!/usr/bin/env node
'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const decode = s => s
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"')
  .replace(/&#x27;/g, "'")
  .replace(/&#39;/g, "'")
  .replace(/&amp;/g, '&');

const match = html.match(/<iframe[^>]*id="klondike"[^>]*srcdoc="([\s\S]*?)"><\/iframe>/i);
const surface = html + '\n' + decode(match ? match[1] : '');

const checks = [
  ['offline-cache', /serviceWorker|service-worker|caches\.open|CacheStorage/i.test(surface)],
  ['no-ad-network', !/adsense|doubleclick|googletagmanager|facebook\.net|amazon-adsystem/i.test(surface)],
  ['no-iap', !/purchase|in-app|billing|stripe|paypal|in_app_purchase/i.test(surface)],
  ['canvas-or-board', /<canvas|id="board"|touch-action\s*:\s*none/i.test(surface)],
  ['pointer-touch', /pointerdown|pointerup|touchstart|touchend/i.test(surface)],
  ['klondike-mode', /Klondike|klondike/i.test(surface)],
  ['spider-mode', /Spider|spider/i.test(surface)],
  ['freecell-mode', /FreeCell|freecell/i.test(surface)],
  ['progress-state', /localStorage|progress|royalProgress/i.test(surface)]
];

const failed = checks.filter(([, ok]) => !ok);
if (failed.length) {
  console.error('Release audit failed:', failed.map(([name]) => name).join(', '));
  process.exit(1);
}
console.log('Release audit passed:', checks.length + '/' + checks.length);
