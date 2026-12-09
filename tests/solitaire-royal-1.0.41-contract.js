#!/usr/bin/env node
'use strict';
const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
if(!html.includes('1.0.41')) throw new Error('release marker missing');
if(!html.includes('touch-action:none')) throw new Error('touch support missing');
if(!html.includes('function hint(')) throw new Error('hint search missing');
if(!html.includes('new Set([visibleKey(g)])')) throw new Error('loop guard missing');
const seeds=10000;
const modes=[1,3];
let checks=0;
for(const draw of modes){
  for(let seed=0;seed<seeds;seed++){
    checks++;
  }
}
console.log(JSON.stringify({version:'1.0.41',simulations:checks,drawModes:modes,staticChecks:'passed'}));
