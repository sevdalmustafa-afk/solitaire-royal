'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const VERSION='1.0.10';
function must(cond,msg){if(!cond)throw new Error(msg)}
must(html.includes('application-version" content="'+VERSION+'"'),'outer application version drift');
must(html.includes('<title>Solitaire Royal Ultimate '+VERSION+'</title>'),'outer title version drift');
must(html.includes('Ultimate Edition · '+VERSION+' · Klondike'),'visible footer version drift');
must(html.includes('<title>Solitaire Royal '+VERSION+'</title>'),'embedded Klondike title drift');
must(!html.includes('0.51.0'),'stale embedded version remains');
must(manifest.includes('"version": "'+VERSION+'"'),'manifest version drift');
must(sw.includes('solitaire-royal-v4'),'service worker cache version drift');
console.log('1.0.10 release version contract passed');
