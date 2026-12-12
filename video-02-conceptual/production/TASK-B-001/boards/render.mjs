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
const hash=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const previous=new Set(existsSync('SHA256SUMS')?readFileSync('SHA256SUMS','utf8').trim().split(/\r?\n/):[]);
const checksum=file=>hash(file)+'  '+file;
try {
  const opts={serveUrl, browserExecutable, puppeteerInstance};
  const comps=await getCompositions(serveUrl,{browserExecutable,puppeteerInstance});
  for (const name of names) {
    const composition=comps.find(c=>c.id===name);
    const full='full/'+name+'.png', small='preview/'+name+'.png';
    const outputs=['vector/'+name+'.svg',full,small];
    files.push(...outputs);
    // Keep the approved-for-reuse pair only when the SVG and both PNGs still match.
    if (/^K0[34]-/.test(name) && outputs.every(f=>existsSync(f) && previous.has(checksum(f)))) {
      console.log(name,'reused (3 checksums unchanged)');
      continue;
    }
    const png=await renderStill({...opts,composition,imageFormat:'png',frame:0});
    await sharp(png.buffer).removeAlpha().png({compressionLevel:9}).toFile(full);
    await sharp(full).resize(360).png().toFile(small);
    console.log(name, '1920x1080 + 360w');
  }
} finally {
  await puppeteerInstance.close({silent:true});
}
const sums=files.map(checksum);
writeFileSync('SHA256SUMS',sums.join('\n')+'\n');
