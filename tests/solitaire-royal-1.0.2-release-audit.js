const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const checks=[
  ['offline-cache', /serviceWorker|service-worker|caches\\.open|CacheStorage/i.test(html)],
  ['no-ad-network', !/adsense|doubleclick|googletagmanager|facebook\\.net|amazon-adsystem/i.test(html)],
  ['no-iap', !/purchase|in-app|billing|stripe|paypal| Echtgeld|Kauf/i.test(html)],
  ['canvas-or-board', /<canvas|id="board"|touch-action\\s*:\\s*none/i.test(html)],
  ['pointer-touch', /pointerdown|pointerup|touchstart|touchend/i.test(html)],
  ['klondike-mode', /Klondike|klondike/i.test(html)],
  ['spider-mode', /Spider|spider/i.test(html)],
  ['freecell-mode', /FreeCell|freecell/i.test(html)],
  ['progress-state', /localStorage|progress|royalProgress/i.test(html)]
];
const failed=checks.filter(([,ok])=>!ok);
if(failed.length){console.error('Release audit failed:',failed.map(x=>x[0]).join(', '));process.exit(1);}
console.log('Release audit passed:',checks.length+'/'+checks.length);