#!/usr/bin/env node
'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const manifest=fs.readFileSync('manifest.webmanifest','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const appVersion=(html.match(/application-version" content="([^"]+)"/)||[])[1];
const titleVersion=(html.match(/<title>[^<]*?([0-9]+\\.[0-9]+\\.[0-9]+)<\\/title>/)||[])[1];
const manifestVersion=(manifest.match(/"version"\\s*:\\s*"([^"]+)"/)||[])[1];
if(!appVersion||!manifestVersion) throw Error('missing visible/manifest version');
if(appVersion!==manifestVersion) throw Error('index/manifest version mismatch');
if(titleVersion && titleVersion!==appVersion) throw Error('title/application version mismatch');
if(!/solitaire-royal-v\\d+/.test(sw)) throw Error('missing cache version');
if(!/serviceWorker\\.register\\('\.\\/sw\\.js'\\)/.test(html)) throw Error('service worker registration missing');
console.log('release consistency audit: PASS', appVersion);
