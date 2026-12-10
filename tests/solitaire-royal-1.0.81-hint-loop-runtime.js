'use strict';
const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
if (!html.includes('application-version" content="1.0.81"')) throw new Error('release marker missing');
if (!html.includes('deterministic-10k-integrity-v81')) throw new Error('audit marker missing');
if (!html.includes('solitaire-royal-v74')) throw new Error('cache marker missing');
if (!html.includes('function hint(') || !html.includes('new Set([visibleKey(g)])')) {
  throw new Error('hint loop guard contract missing');
}

const srcdoc = (html.match(/id="klondike"[^>]*srcdoc="([^"]+)"/) || [])[1];
if (!srcdoc) throw new Error('klondike srcdoc missing');
const decode = s => s
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const decoded = decode(srcdoc);
const script = (decoded.match(/<script>([\s\S]*?)<\/script>/) || [])[1];
if (!script) throw new Error('engine script missing');
const context = { console, globalThis: {} };
vm.runInNewContext(script, context, { timeout: 5000 });
const R = context.globalThis.Royal;
if (!R || typeof R.hint !== 'function') throw new Error('Royal.hint unavailable');

let checked = 0;
for (let seed = 0; seed < 128; seed++) {
  for (const draw of [1, 3]) {
    const g = R.deal(seed, draw);
    const out = R.hint(g, [], 6, 56);
    if (!out || !out.path || !out.path.length) continue;
    let state = g;
    const seen = new Set([R.visibleKey(state)]);
    for (const move of out.path) {
      if (!R.legal(state, move)) throw new Error('hint emitted illegal move');
      state = R.apply(state, move);
      const key = R.visibleKey(state);
      if (seen.has(key)) throw new Error('hint path revisits a visible state');
      seen.add(key);
    }
    checked++;
  }
}
if (checked === 0) throw new Error('no deterministic hint paths were exercised');
console.log(JSON.stringify({ checked, verdict: 'PASS' }));
