const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('application-version" content="1.0.55"')) throw new Error('release marker missing');
if(!html.includes('Solitaire Royal Ultimate 1.0.55')) throw new Error('outer title missing');
if(!html.includes('Solitaire Royal 1.0.55')) throw new Error('inner title missing');
if(!html.includes('Foundation cards are not legal move sources in Klondike.')) throw new Error('foundation guard missing');
const src=html.match(/<script>\(function\(root\).*?<\\/script>/s)?.[0];
if(!src) throw new Error('engine block missing');
const body=src.replace(/^<script>/,'').replace(/<\\/script>$/,'').replace(/\(function\(root\)/,'(function(root)').replace(/root\.Royal=/,'root.Royal=');
const vm=require('vm'); const ctx={globalThis:{},module:{exports:{}}}; vm.runInNewContext(body,ctx); const R=ctx.globalThis.Royal;
for(let seed=0;seed<10000;seed++){
  const g=R.deal(seed, seed%2?3:1);
  if(!R.valid(g)) throw new Error('invalid deal '+seed);
  const ms=R.moves(g);
  if(ms.some(x=>x.from==='f')) throw new Error('foundation source exposed '+seed);
  const h=R.hint(g,[],3,24);
  if(h && !ms.some(x=>JSON.stringify(x)===JSON.stringify(h.move))) throw new Error('illegal hint '+seed);
}
console.log('1.0.55 klondike legality passed: 10000 mixed draw deals; no foundation-source moves; legal hints');
