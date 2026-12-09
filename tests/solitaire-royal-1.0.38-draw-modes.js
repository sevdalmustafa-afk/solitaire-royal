'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const index=fs.readFileSync('index.html','utf8');
const srcdoc=(index.match(/<iframe[^>]+id="klondike"[^>]+srcdoc="([\\s\\S]*?)"><\\/iframe>/)||[])[1];
assert.ok(srcdoc,'Klondike srcdoc missing');
const html=srcdoc.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&amp;/g,'&');
const script=(html.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=[\\s\\S]*?<\\/script>/)||[])[0];
assert.ok(script,'engine script missing');
const body=script.slice(script.indexOf('>')+1,script.lastIndexOf('</script>'));
const sandbox={module:{exports:{}},globalThis:{}};
vm.runInNewContext(body,sandbox);
const R=sandbox.module.exports;
assert.ok(R&&R.deal&&R.valid&&R.moves&&R.apply,'Royal API incomplete');
let deals=0, successors=0;
for(let seed=0;seed<10000;seed++){
  for(const draw of [1,3]){
    const g=R.deal(seed,draw);
    assert.strictEqual(R.valid(g),true,'invalid initial state '+seed+'/'+draw);
    for(const m of R.moves(g).slice(0,8)){assert.strictEqual(R.valid(R.apply(g,m)),true,'invalid successor '+seed+'/'+draw);successors++;}
    deals++;
  }
}
assert.strictEqual(deals,20000);
console.log(JSON.stringify({version:'1.0.38',deals,successors,modes:[1,3],engine:'embedded-klondike'}));