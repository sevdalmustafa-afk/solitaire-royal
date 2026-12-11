const fs=require('fs');
const src=fs.readFileSync('index.html','utf8');
const m=src.match(/<script>\(function\(root\)\{[\\s\\S]*?root\.Royal=\{[\\s\\S]*?\}\)\(globalThis\);<\\/script>/);
if(!m) throw new Error('engine block not found');
const body=m[0].replace(/^<script>/,'').replace(/<\\/script>$/,'');
const vm=require('vm'); const ctx={console}; vm.runInNewContext(body+'\\nthis.Royal=root.Royal;',ctx);
const R=ctx.Royal;
for(const draw of [1,3]){
  for(let seed=0;seed<128;seed++){
    const g=R.deal(seed,draw); if(!R.valid(g)) throw new Error('invalid deal '+seed+'/'+draw);
    const h=R.hint(g,[],5,24); if(h){ if(!R.legal(g,h.move)) throw new Error('illegal hint '+seed+'/'+draw); const next=R.apply(g,h.move); if(!R.valid(next)) throw new Error('invalid hint result '+seed+'/'+draw); const keys=new Set(h.path.map(R.moveKey)); if(keys.size!==h.path.length) throw new Error('duplicate move key '+seed+'/'+draw); }
  }
}
console.log('1.0.84 search invariant passed');
