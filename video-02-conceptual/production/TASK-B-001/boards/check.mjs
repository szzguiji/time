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
assert.doesNotMatch(scenes[1],/data-(clock|mount)="station"|data-mark="square"/);
assert.match(scenes[1],/data-person="traveller" transform="translate\(251 714\).*cx="-89" cy="-205" r="12"/s);
assert.match(scenes[1],/data-ink="path" d="M162 495V354L309 276".*<rect x="309" y="93".*data-detail="traveller-wrist".*data-clock="watch".*data-mark="triangle".*aria-label="09:00"/s);
assert.equal(count(scenes[1],'data-clock='),1);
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
// Read the actual line segments, not just the names of the groups.
const lines=s=>captures(s,/data-ink="path" d="([^"]+)"/g);
function eventAt(s,x,y){
  assert.equal(count(s,'data-axis="time"'),1);
  assert.ok(s.includes('data-axis="time" transform="translate('+x+' '+y+')" stroke="#262626"'));
  assert.match(s,/data-event="ring" r="\d+" stroke-width="10" fill="#F3F0E9"/);
}
eventAt(meeting,960,971);
assert.match(meeting,/data-reference="station".*aria-label="车站所在地时间".*data-clock="station".*data-mark="square".*data-reference="watch".*aria-label="出发地时间".*data-detail="traveller-wrist".*data-clock="watch".*data-mark="triangle"/s);
assert.equal(count(meeting,'data-shadow='),1);
const origins=Array.from(meeting.matchAll(/transform="translate\(([\d.]+) ([\d.]+)\) scale\(([\d.]+)\)" data-mark=/g),
  ([,x,y,k])=>[+x,Number(y)+31*k]);
const transformOf=(s,re)=>s.match(re).slice(1).map(Number);
const [wx,wy,ws]=transformOf(meeting,/data-detail="traveller-wrist" transform="translate\((\d+) (\d+)\) scale\(([\d.]+)\)"/);
origins[1]=[wx+ws*origins[1][0],wy+ws*origins[1][1]];
const [tx,ty,scale]=transformOf(meeting,/<g transform="translate\((\d+) (\d+)\) scale\(([\d.]+)\)"><svg [^>]*data-scene="together"/);
const outline=scenes[2].match(/data-shadow="1"[^>]* d="([^"]+)"/)[1];
const vertices=Array.from(outline.matchAll(/[ML](-?\d+) (-?\d+)/g),
  ([,x,y])=>[tx+scale*(735+Number(x)),ty+scale*(726+Number(y))]);
assert.equal(vertices.length,4);
const routes=lines(meeting);
assert.equal(routes.length,2);
const raster=await sharp('full/'+names[1]+'.png').raw().toBuffer();
for(const [i,d] of routes.entries()){
  const [x,y]=transformOf(d,/^M(\d+) (\d+)L960 971$/);
  const [mx,my]=origins[i];
  assert.ok(Math.hypot(x-mx,y-my)<2,'start must touch the bottom of its place symbol');
  const dx=960-x,dy=971-y,len=Math.hypot(dx,dy);
  // A straight path stays clear if all four vertices lie on the same side
  // of its supporting line, beyond the stroke and a paper margin.
  const gap=Math.min(...vertices.map(([u,v])=>Math.sign(dx)*(dy*(u-x)-dx*(v-y))/len))-3.5;
  assert.ok(gap>20,'path too close to pole shadow');
  for(let j=0;j<=100;j++){
    const t=(1-40/len)*j/100;
    const offset=3*(Math.round(y+dy*t)*1920+Math.round(x+dx*t));
    assert.ok(raster[offset]<80,'broken ink between sign and ring');
  }
  console.log('K02',i+1,[x,y],'to [960,971], shadow clearance >=',Math.floor(gap),'px');
}
assert.equal(count(maps,'data-mark="square"'),3);
assert.equal(new Set(captures(maps,/data-origin="(\d+)"/g)).size,3);
assert.equal(count(maps,'aria-label="0°"'),1);
assert.equal(count(maps,'data-axis="time"'),1);
eventAt(windows,960,247);
const places=['ridge','city','coast'];
assert.deepEqual(captures(windows,/data-window="(\w+)"/g),places);
assert.deepEqual(captures(windows,/data-site="(\w+)"/g),places);
assert.deepEqual(captures(windows,/data-mark="(\w+)"/g),['triangle','square','diamond']);
assert.deepEqual(lines(windows),['M358 368L960 247','M960 368V247','M1526 368L960 247']);
assert.doesNotMatch(windows,/data-clock|marker-(start|end)|\d\d:\d\d|→|←/);
console.log('K05 geometry only: 3 site marks, 1 ring. Viewer interpretation requires review.');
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
