import {bundle} from '@remotion/bundler';
import {openBrowser,getCompositions,renderStill} from '@remotion/renderer';
import {resolve} from 'node:path';
import {mkdirSync,existsSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {names} from './src/names.mjs';

const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const browserExecutable=process.env.CHROME_PATH || (existsSync(chrome)?chrome:undefined);
const serveUrl=await bundle({entryPoint:resolve('src/stills.jsx'),publicDir:resolve('vector')});
const puppeteerInstance=await openBrowser('chrome',{browserExecutable});
mkdirSync('preview',{recursive:true});
mkdirSync('full',{recursive:true});
const files=['card-original','card-question','card-filled','shadow-strip-1','shadow-strip-2'].map(n=>'vector/'+n+'.svg');
try {
  const opts={serveUrl, browserExecutable, puppeteerInstance};
  const comps=await getCompositions(serveUrl,{browserExecutable,puppeteerInstance});
  for (const name of names) {
    const composition=comps.find(c=>c.id===name);
    const full='full/'+name+'.png', small='preview/'+name+'.png';
    const png=await renderStill({...opts,composition,imageFormat:'png',frame:0});
    await sharp(png.buffer).removeAlpha().png({compressionLevel:9}).toFile(full);
    await sharp(full).resize(360).png().toFile(small);
    files.push('vector/'+name+'.svg',full,small);
    console.log(name, '1920x1080 + 360w');
  }
} finally {
  await puppeteerInstance.close({silent:true});
}
const sums=files.map(f=>createHash('sha256').update(readFileSync(f)).digest('hex')+'  '+f);
writeFileSync('SHA256SUMS',sums.join('\n')+'\n');
