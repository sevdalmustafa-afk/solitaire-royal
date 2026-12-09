'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('1.0.42')) throw new Error('release marker missing');
if(!html.includes('royalDiagnostics')) throw new Error('runtime diagnostics missing');
const srcdoc=(html.match(/<iframe[^>]+srcdoc="([^"]+)"/)||[])[1];
if(!srcdoc) throw new Error('klondike srcdoc missing');
const decoded=srcdoc
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const match=decoded.match(/\(function\(root\)\{.*?root\.Royal=.*?\}\)\(globalThis\);/s);
if(!match) throw new Error('Royal engine not found');
const sandbox={globalThis:{}};
vm.runInNewContext(match[0],sandbox);
const R=sandbox.globalThis.Royal;
if(!R||typeof R.deal!=='function'||typeof R.valid!=='function'||typeof R.hint!=='function') throw new Error('Royal API incomplete');
function lcg(seed){return (seed>>>0);}
let checked=0;
for(let mode of [1,3]){
  for(let i=0;i<10000;i++){
    const seed=lcg(i*2654435761+mode);
    const g=R.deal(seed,mode);
    if(!R.valid(g)) throw new Error('invalid deal '+mode+'/'+i);
    const h=R.hint(g,[]);
    if(h&&h.move){
      const legal=R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move));
      if(!legal) throw new Error('illegal hint '+mode+'/'+i);
    }
    checked++;
  }
}
console.log(JSON.stringify({ok:true,checked}));
