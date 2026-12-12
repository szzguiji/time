import assert from 'node:assert/strict';
import {openBrowser} from '@remotion/renderer';
import {writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {muted,writeJSON} from './tools.mjs';

const browser=await openBrowser('chrome',{browserExecutable:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe'});
try {
  const page=await browser.newPage({context:()=>null,logLevel:'error',indent:false,pageIndex:0,onBrowserLog:null,onLog:()=>{}});
  await page.setViewport({width:360,height:203,deviceScaleFactor:1});
  writeFileSync('out/play.html','<style>body{margin:0}</style><video width="360" muted playsinline src="'+muted.split('/').pop()+'"></video>');
  await page.goto({url:pathToFileURL('out/play.html').href,timeout:15000});
  await page.evaluate(async()=>{const v=document.querySelector('video'); v.muted=true; await v.play();});
  const log=[];
  for(let i=0;i<90;i++){
    await new Promise(resolve=>setTimeout(resolve,1000));
    const point=await page.evaluate(()=>{
      const v=document.querySelector('video'),q=v.getVideoPlaybackQuality();
      return {time:v.currentTime,width:v.clientWidth,muted:v.muted,ended:v.ended,error:v.error?.code||0,total:q.totalVideoFrames,dropped:q.droppedVideoFrames};
    });
    log.push(point);
    assert.ok(!point.error && point.muted && point.width===360);
    if(point.ended) break;
  }
  writeJSON('out/audit/playback.json',log);
  console.log(log.at(-1));
  assert.ok(log.at(-1).ended && log.at(-1).time===70);
} finally {await browser.close({silent:true});}
