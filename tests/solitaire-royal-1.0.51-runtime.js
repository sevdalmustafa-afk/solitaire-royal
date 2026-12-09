'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function ok(c,m){if(!c)throw new Error(m)}
ok(index.includes('application-version" content="1.0.51"'),'index release marker missing');
ok(index.includes('Solitaire Royal 1.0.51'),'iframe release marker missing');
ok(manifest.includes('"version": "1.0.51"'),'manifest version missing');
ok(sw.includes('solitaire-royal-v45'),'offline cache v45 missing');
const script=(index.match(/<script>\(function\(root\)\{.*?root\.Royal=.*?<\/script>/s)||[])[0];
ok(script,'Royal engine script missing');
const body=script.replace(/^<script>/,'').replace(/<\/script>$/,'');
const module={exports:{}};
new Function('module','globalThis',body)(module,{});
const R=module.exports;
ok(R&&R.deal&&R.valid&&R.moves&&R.apply&&R.hint,'Royal API incomplete');
function sameMove(a,b){return JSON.stringify(a)===JSON.stringify(b)}
for(const draw of [1,3]){
  for(let seed=0;seed<10000;seed++){
    let g=R.deal(seed,draw);
    ok(R.valid(g),`invalid initial state draw=${draw} seed=${seed}`);
    const seen=new Set([R.visibleKey(g)]);
    for(let ply=0;ply<12;ply++){
      const moves=R.moves(g);
      ok(moves.length>0,`dead frontier draw=${draw} seed=${seed} ply=${ply}`);
      const h=R.hint(g,[],4,24);
      if(h) ok(moves.some(m=>sameMove(m,h.move)),`illegal hint draw=${draw} seed=${seed} ply=${ply}`);
      const m=moves[(seed+ply*17)%moves.length];
      g=R.apply(g,m);
      ok(R.valid(g),`invalid replay state draw=${draw} seed=${seed} ply=${ply}`);
      const k=R.visibleKey(g);
      ok(!seen.has(k)||m.from==='stock',`unexpected non-stock cycle draw=${draw} seed=${seed} ply=${ply}`);
      seen.add(k);
    }
  }
}
console.log('1.0.51 runtime contract passed: 20000 deals x 12 plies with legal hint audit');
