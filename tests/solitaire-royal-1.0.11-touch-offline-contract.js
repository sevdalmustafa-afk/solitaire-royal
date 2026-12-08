'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const VERSION='1.0.11';
function must(cond,msg){if(!cond)throw new Error(msg)}
must(html.includes('application-version" content="'+VERSION+'"'),'outer application version drift');
must(html.includes('<title>Solitaire Royal Ultimate '+VERSION+'</title>'),'outer title version drift');
must(html.includes('Ultimate Edition · '+VERSION+' · Klondike'),'visible footer version drift');
must(html.includes('<title>Solitaire Royal '+VERSION+'</title>'),'embedded Klondike title drift');
must(html.includes('overscroll-behavior:none'),'outer overscroll containment missing');
must(html.includes('overscroll-behavior:contain'),'iframe overscroll containment missing');
must(html.includes('touch-action:none'),'board touch-action missing');
must(html.includes('aria-live="polite"'),'status/progress live region missing');
must(manifest.includes('"version": "'+VERSION+'"'),'manifest version drift');
must(sw.includes('solitaire-royal-v5'),'service worker cache version drift');
must(!html.match(/(adsbygoogle|googletagmanager|stripe|paypal|inapp|purchase)/i),'advertising/payment marker found');
console.log('1.0.11 touch/offline/release contract passed');
