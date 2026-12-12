import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {names} from './src/names.mjs';

const read=file=>readFileSync(file,'utf8');
const files=new Map(read('SHA256SUMS').trim().split(/\r?\n/).map(row=>{
  const [hash,path]=row.split('  ');
  return [path,hash];
}));
const svg=names.map(n=>read('vector/'+n+'.svg'));
const captures=(s,regex)=>Array.from(s.matchAll(regex),m=>m[1]);
const count=(s,token)=>s.split(token).length-1;

assert.equal(files.size,20);
for(const [file,hash] of files){
  assert.equal(createHash('sha256').update(readFileSync(file)).digest('hex'),hash,file);
}
for(const [i,n] of names.entries()){
  const s=svg[i];
  assert.ok(files.has('vector/'+n+'.svg'));
  assert.match(s,/viewBox="0 0 1920 1080"/);
  assert.doesNotMatch(s,/<image|<script|<text|href=|NaN|undefined/);
  assert.match(s,/思想实验／非真实城市与日期/);
  assert.ok(captures(s,/data-size="(\d+)"/g).every(v=>Number(v)>=36));
  assert.equal(count(s,'aria-label="09:00"'),[2,1,2,0,0][i]);
  assert.equal(count(s,'data-event="ring"'),[0,1,0,0,1][i]);
  for (const [dir,w,h] of [['full',1920,1080],['preview',360,203]]) {
    const file=dir+'/'+n+'.png';
    assert.ok(files.has(file));
    const {width,height,format,channels}=await sharp(file).metadata();
    assert.deepEqual([width,height,format,channels],[w,h,'png',3]);
  }
  const full='full/'+n+'.png';
  const pixels=await sharp(full).raw().toBuffer();
  let red=0;
  for(let j=0;j<pixels.length;j+=3) {
    if(pixels[j]-pixels[j+1]>45){
      red++;
      const x=j/3%1920, y=Math.floor(j/3/1920);
      assert.ok(x>=96 && x<1824 && y>=54 && y<1026,n+' red outside safe area');
    }
  }
  assert.equal(red>0,i<3);
  const resized=await sharp(full).resize(360).raw().toBuffer();
  assert.ok(resized.equals(await sharp('preview/'+n+'.png').raw().toBuffer()));
  console.log(n,'SVG, PNG 1920x1080 + 360x203, accent pixels',red);
}

const [arrivals,meeting,checks,maps,windows]=svg;
const scenes=captures(arrivals+meeting,/(<svg [^>]*data-scene=.*?<\/svg>)/g);
assert.equal(scenes.length,3);
const bases=scenes.map(s=>s.slice(s.indexOf('<g data-set='),s.indexOf('<path data-shadow=')));
assert.ok(bases[0].includes('data-pole="735 726"') && new Set(bases).size===1);
assert.deepEqual(captures(scenes.join(''),/data-shadow="(.)" transform="translate\(735 726\)"/g),['1','2','1']);
assert.deepEqual(scenes.map(s=>count(s,'data-person=')),[1,1,2]);
assert.match(scenes[1],/data-mask="watch-insert"/);
assert.doesNotMatch(scenes[1],/data-clock="station"/);
for (const s of [arrivals,meeting,checks]) {
  assert.deepEqual(captures(s,/data-clock="(\w+)"/g),['station','watch']);
  assert.deepEqual(captures(s,/data-mark="(\w+)"/g),['square','triangle']);
  const hands=captures(s,/data-hand="\w+" transform="rotate\(([\d.]+)\)"/g);
  assert.equal(hands.length,4);
  assert.deepEqual(hands.slice(0,2),['270','0']);
  if(s===meeting) assert.ok(Number(hands[2])<270 && hands[3]!=='0');
  else assert.deepEqual(hands.slice(2),['270','0']);
  assert.ok(captures(s,/aria-label="09:00" data-size="(\d+)"/g).every(v=>Number(v)>=100));
}
assert.equal(count(checks,'data-check="hand"'),2);
assert.equal(count(meeting,'960 971" stroke='),4); // both paths plus their paper knockouts
assert.match(meeting,/data-axis="time" transform="translate\(960 971\)"/);
assert.equal(count(maps,'data-mark="square"'),3);
assert.equal(new Set(captures(maps,/data-origin="(\d+)"/g)).size,3);
assert.equal(count(maps,'aria-label="0°"'),1);
assert.equal(count(maps,'data-axis="time"'),1);
assert.equal(count(windows,'data-window='),3);
assert.equal(count(windows,'data-axis="time"'),1);
assert.doesNotMatch(windows,/data-clock|marker-end/);
for(const n of ['card-original','card-question','card-filled','shadow-strip-1','shadow-strip-2']){
  const path='vector/'+n+'.svg';
  assert.ok(files.has(path));
  const {width,height}=await sharp(path).metadata();
  assert.deepEqual([width,height],n.startsWith('card')?[1540,250]:[1720,124]);
}
console.log('20 hashes, locked set, clocks, symbols, hand checks, event, maps, windows and inserts OK');

const rows=read('../timeline.csv').trim().split(/\r?\n/).slice(1);
assert.equal(rows.length,9);
let prev=0;
for (const [i,row] of rows.entries()) {
  const [id,start,end,duration,a,b]=row.split(',');
  assert.equal(id,'A0'+(i+1));
  assert.deepEqual([+a,+b,+duration],[prev,end*24,end-start]);
  assert.ok(+b>+a && +a===start*24);
  if(id==='A07') assert.equal(+a,1080);
  prev=+b;
}
assert.equal(prev,1680);
console.log('Timeline input only: 9 contiguous intervals [0,1680), reveal at 1080');
