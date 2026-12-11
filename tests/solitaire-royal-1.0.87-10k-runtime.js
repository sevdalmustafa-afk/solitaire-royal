'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw=fs.readFileSync('sw.js','utf8');
const version=manifest.version;
if(!/^1\\.0\\.87$/.test(version)) throw new Error('unexpected release '+version);
if(!html.includes('application-version="'+version+'"')) throw new Error('release mismatch');
if(!html.includes('deterministic-10k-integrity-v87')) throw new Error('audit marker mismatch');
if(!sw.includes('solitaire-royal-v80')) throw new Error('service worker cache mismatch');
const srcdoc=(html.match(/<iframe id="klondike"[\\s\\S]*?srcdoc="([\\s\\S]*?)">/)||[])[1];
if(!srcdoc) throw new Error('srcdoc missing');
const decoded=srcdoc.replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#x27;/g,"'");
const script=(decoded.match(/<script>([\\s\\S]*?)<\\/script>/)||[])[1];
if(!script) throw new Error('engine script missing');
const mod={exports:{}};
new Function('globalThis','module',script)(globalThis,mod);
const R=mod.exports;
if(typeof R.deal!=='function'||typeof R.valid!=='function'||typeof R.moves!=='function'||typeof R.apply!=='function'||typeof R.legal!=='function') throw new Error('engine contract missing');
let checked=0, successors=0;
for(let seed=0;seed<10000;seed++){
  const draw=seed%2?3:1;
  const a=R.deal(seed,draw), b=R.deal(seed,draw);
  if(!R.valid(a)||!R.valid(b)) throw new Error('invalid deal '+seed);
  if(JSON.stringify(a)!==JSON.stringify(b)) throw new Error('non-deterministic deal '+seed);
  for(const mv of R.moves(a).slice(0,3)){
    if(!R.legal(a,mv)) throw new Error('enumerated move rejected '+seed);
    const next=R.apply(a,mv);
    if(!R.valid(next)) throw new Error('invalid successor '+seed);
    successors++;
  }
  checked++;
}
console.log('1.0.87 deterministic runtime audit passed: '+checked+' deals, '+successors+' successor checks');
