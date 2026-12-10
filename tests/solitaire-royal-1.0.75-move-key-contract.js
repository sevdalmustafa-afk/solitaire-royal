'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('application-version="1.0.75"')) throw new Error('release mismatch');
if(!html.includes('deterministic-10k-integrity-v75')) throw new Error('audit marker mismatch');
if(!html.includes('solitaire-royal-v69')) throw new Error('offline cache mismatch');
if(!html.includes('function moveKey(m)')) throw new Error('moveKey missing');
if(!html.includes('root.Royal={visibleKey,searchKey,valid,deal,dealId,moves,moveKey,legal,apply,key,won,hint,rank,suit,red}')) throw new Error('moveKey export missing');
const srcdoc=(html.match(/<iframe id="klondike"[\s\S]*?srcdoc="([\s\S]*?)">/)||[])[1];
if(!srcdoc) throw new Error('srcdoc missing');
const decoded=srcdoc.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x27;/g,"'");
const script=(decoded.match(/<script>([\s\S]*?)<\/script>/)||[])[1];
if(!script) throw new Error('engine script missing');
const module={exports:{}};
new Function('globalThis','module',script)(globalThis,module);
const R=module.exports;
const g=R.deal(12345,1);
if(!R.valid(g)) throw new Error('deal invalid');
const ms=R.moves(g);
for(const m of ms) if(!R.legal(g,m)) throw new Error('enumerated move rejected');
if(ms.length){
 const a=ms[0], b={...a};
 if(R.moveKey(a)!==R.moveKey(b)) throw new Error('canonical move key unstable');
}
console.log('1.0.75 move-key contract passed');
