#!/usr/bin/env node
'use strict';
const fs=require('fs');
const index=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const ci=fs.readFileSync('.github/workflows/ci.yml','utf8');
function must(x,m){if(!x)throw new Error(m)}
must(index.includes('application-version" content="1.0.47"'),'index version');
must(index.includes('Solitaire Royal Ultimate 1.0.47'),'title version');
must(manifest.includes('"version": "1.0.47"'),'manifest version');
must(sw.includes("const CACHE='solitaire-royal-v41';"),'cache version');
for(const p of ['./','./index.html','./sw.js','./manifest.webmanifest','./icon.svg']) must(sw.includes(p),'precache '+p);
must(index.includes('touch-action:none'),'touch marker');
must(index.includes('<canvas'),'canvas marker');
must(index.includes('height:calc(100dvh - 205px)'),'mobile viewport');
must(!ci.includes('\\n'),'literal escaped newlines remain');
must(ci.includes('tests/solitaire-royal-1.0.46-release-surface.js'),'previous test retained');
console.log('1.0.47 integrity/layout contract passed');
