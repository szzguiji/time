import {bundle} from '@remotion/bundler';
import {renderMedia,selectComposition} from '@remotion/renderer';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {frames} from './timeline.mjs';
import assert from 'node:assert/strict';

const files=JSON.parse(readFileSync('out/frames.json'));
assert.equal(files.length,frames);
const serveUrl=await bundle({entryPoint:resolve('entry.jsx'),publicDir:resolve('out/art')});
const opts={serveUrl,inputProps:{files},browserExecutable:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'};
const composition=await selectComposition({...opts,id:'TestA'});
assert.equal(composition.durationInFrames,frames);
let last=-1;
await renderMedia({...opts,composition,codec:'h264',pixelFormat:'yuv420p',imageFormat:'png',
  muted:true,concurrency:3,crf:16,x264Preset:'veryfast',gopSize:120,
  ffmpegOverride:({args})=>[...args.slice(0,-1),'-bf','0',args.at(-1)],
  outputLocation:resolve('out/B-test-A-muted-v0.1.mp4'),
  onProgress:({progress})=>{
    const value=Math.floor(progress*20);
    if(value!==last){console.log(value*5+'%');last=value;}
  }});
