#!/usr/bin/env node
'use strict';
const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync('index.html','utf8');
assert(html.includes('id="klondike"'), 'Klondike iframe missing');
assert(html.includes('touch-action:none'), 'Touch interaction CSS missing');
assert(html.includes('viewport-fit=cover'), 'iPhone viewport configuration missing');
assert(html.includes('aria-live'), 'Live status region missing');
assert(html.includes('button'), 'Controls missing');
const iframe = html.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\s\S]*?)"><\/iframe>/);
assert(iframe, 'Klondike srcdoc missing');
const srcdoc = iframe[1];
assert(srcdoc.includes('canvas') || srcdoc.includes('board'), 'Board rendering surface missing');
assert(/touch-action\s*:\s*none/.test(srcdoc), 'Embedded board touch-action missing');
assert(/pointerdown|touchstart/.test(srcdoc), 'Pointer/touch event handling missing');
console.log(JSON.stringify({version:'0.99.98', layout:'pass', touch:'pass', accessibility:'pass'}, null, 2));
