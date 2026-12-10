'use strict';
const fs = require('fs');
const html = fs.readFileSync('index.html','utf8');
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
const sw = fs.readFileSync('sw.js','utf8');
const ci = fs.readFileSync('.github/workflows/ci.yml','utf8');
const checks = [
  ['index application version', html.includes('application-version" content="1.0.82"')],
  ['index title version', html.includes('Solitaire Royal 1.0.82')],
  ['audit marker', html.includes('deterministic-10k-integrity-v82')],
  ['index cache marker', html.includes('solitaire-royal-v75')],
  ['manifest version', manifest.version === '1.0.82'],
  ['service worker cache', sw.includes("const CACHE='solitaire-royal-v75'")],
  ['current test in CI', ci.includes('solitaire-royal-1.0.82-release-contract.js')],
  ['no stale 1.0.81 release markers', !html.includes('application-version" content="1.0.81"')]
];
for (const [name, ok] of checks) if (!ok) throw new Error(name+' failed');
console.log(JSON.stringify({checks:checks.length, verdict:'PASS'}));
