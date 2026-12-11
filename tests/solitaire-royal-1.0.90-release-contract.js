const fs=require('fs');const assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const ci=fs.readFileSync('.github/workflows/ci.yml','utf8');
assert(html.includes('1.0.90'),'index release');assert(html.includes('deterministic-10k-integrity-v90'),'audit marker');assert(manifest.includes('"version": "1.0.90"'),'manifest release');assert(sw.includes('solitaire-royal-v83'),'cache release');assert(ci.includes('tests/solitaire-royal-1.0.90-release-contract.js'),'ci wiring');assert(!ci.includes('\\n'),'literal newline escape in ci');assert(!html.includes('netlify.app'),'netlify dependency');console.log('solitaire-royal 1.0.90 release contract: PASS');
