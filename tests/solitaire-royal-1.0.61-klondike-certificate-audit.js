'use strict';
const fs=require('fs');
const vm=require('vm');
const html=fs.readFileSync('index.html','utf8');
const srcdoc=(html.match(/<iframe id="klondike"[\s\S]*?srcdoc="([\s\S]*?)"><\/iframe>/)||[])[1];
if(!srcdoc) throw new Error('Klondike srcdoc missing');
const decoded=srcdoc.replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&amp;','&');
const match=decoded.match(/\(function\(root\)\{[\s\S]*?root\.Royal=([\s\S]*?)\}\)\(globalThis\);/);
if(!match) throw new Error('Royal engine missing');
const engineScript=match[0];
const context={globalThis:{}};
vm.runInNewContext(engineScript,context);
const R=context.globalThis.Royal;
if(!R||typeof R.deal!=='function'||typeof R.hint!=='function') throw new Error('Royal API incomplete');
let audited=0, hints=0;
for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed, seed%2?3:1);
  if(!R.valid(g)) throw new Error('invalid deal '+seed);
  const h=R.hint(g,[],6,56);
  if(h){
    const legal=R.moves(g).some(m=>JSON.stringify(m)===JSON.stringify(h.move));
    if(!legal) throw new Error('illegal hint '+seed);
    hints++;
  }
  audited++;
}
console.log('1.0.61 klondike certificate audit passed: '+audited+' deterministic deals, '+hints+' legal hints');
