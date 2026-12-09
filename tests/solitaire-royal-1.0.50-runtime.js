'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function ok(c,m){if(!c)throw new Error(m)}
ok(index.includes('application-version" content="1.0.50"'),'index release marker missing');
ok(index.includes('Solitaire Royal 1.0.50'),'iframe release marker missing');
ok(manifest.includes('"version": "1.0.50"'),'manifest version missing');
ok(sw.includes('solitaire-royal-v44'),'offline cache v44 missing');

const script=(index.match(/<script>\(function\(root\)\{.*?root\.Royal=.*?<\/script>/s)||[])[0];
ok(script,'Royal engine script missing');
const body=script.replace(/^<script>/,'').replace(/<\/script>$/,'').replace(/\(function\(root\)\{/,'(function(root){').replace(/\}\)\(globalThis\);/,'})(globalThis);');
const module={exports:{}};
new Function('module','globalThis',body)(module,{});
const R=module.exports;
ok(R&&R.deal&&R.valid&&R.moves&&R.apply,'Royal API incomplete');

for(let draw of [1,3]){
  for(let seed=0;seed<10000;seed++){
    const g=R.deal(seed,draw);
    ok(R.valid(g),`invalid initial state draw=${draw} seed=${seed}`);
    const ms=R.moves(g);
    ok(Array.isArray(ms)&&ms.length>0,`no legal moves draw=${draw} seed=${seed}`);
    for(const m of ms.slice(0,8)){
      const h=R.apply(g,m);
      ok(R.valid(h),`invalid successor draw=${draw} seed=${seed}`);
    }
  }
}
console.log('1.0.50 runtime contract passed: 20000 deterministic deals with legal successor audit');
