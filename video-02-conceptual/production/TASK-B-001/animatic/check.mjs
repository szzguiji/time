import {readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {run,ff,meter,writeJSON,full,muted,prologue,mix,rate} from './tools.mjs';
import {shots,frames,picks,cut,at} from './timeline.mjs';

for(const d of ['review','out/frames','out/audit']) mkdirSync(d,{recursive:true});
const results={};
const read=f=>readFileSync(f,'utf8');
const hash=f=>createHash('sha256').update(readFileSync(f)).digest('hex');
const probe=(path,...args)=>JSON.parse(run('ffprobe',['-v','error',...args,'-of','json',path]).stdout);
const files=JSON.parse(read('out/frames.json'));
assert.equal(files.length,frames);
const sources=files.map(f=>read('out/art/'+f));
const words=s=>Array.from(s.matchAll(/aria-label="([^"]+)"/g),m=>m[1]);
const counts={};
const allowed=[
  [],['09:00'],['09:00'],['谁迟到了？'],['09:00','明天九点，车站见。'],
  ['明天九点，车站见。','九点钟是谁的九点？'],
  ['09:00','车站所在地时间','出发地时间','钟没坏，参照不同。'],
  ['09:00','同一站台，不同瞬间'],['明天九点','（','按哪里的？','）','，车站见。']
];
for(const [i,s] of sources.entries()){
  const shot=at(i);
  const lines=words(s);
  assert.ok(lines.every(t=>allowed[shots.indexOf(shot)].includes(t)),'unexpected text at '+i+': '+lines);
  assert.doesNotMatch(s,/<text|<image|<script|NaN|undefined|思想实验|非真实|示意|重构|史料|脚注|测试|来源编号/);
  if (i<cut) assert.doesNotMatch(s,/车站所在地时间|出发地时间|钟没坏|按哪里的/);
  if(i>=360 && i<600) assert.doesNotMatch(s,/data-clock="station"|data-mark="square"/);
  if(s.includes('data-clock=')){
    const clocks=(s.match(/data-clock=/g)||[]).length;
    assert.equal(lines.filter(l=>l==='09:00').length,clocks);
    for(const [hand,angle] of [['minute',0],['hour',270]]){
      assert.equal(s.split('data-hand="'+hand+'" transform="rotate('+angle+')"').length-1,clocks);
    }
  }
  if([1,2].includes(shots.indexOf(shot)) && s.includes('data-detail="face"')){
    (counts[shot.shot_id]??=[]).push(i);
    assert.ok(s.includes(i<360?'data-mark="square"':'data-mark="triangle"'));
  }
}
for(const [name,start,writing] of [['A02',156,213],['A03',420,477]]){
  assert.deepEqual(counts[name],Array.from({length:36},(_,i)=>i+start));
  const stroke=sources.slice(writing,writing+19).map(s=>Number(s.match(/data-pencil="([^"]+)"/)[1]));
  assert.ok(stroke[0]===0 && stroke.at(-1)===1 && stroke.every((n,j)=>!j||n>stroke[j-1]));
}
assert.deepEqual(words(sources[1079]),['九点钟是谁的九点？']);
assert.deepEqual(words(sources[1080]),['09:00','车站所在地时间','09:00','出发地时间']);
assert.equal(sources[1080].split('opacity="0"><g transform="translate(').length-1,2);
assert.match(sources[1188],/data-line="车站所在地时间" d="M645 449V650H190V717"/);
assert.match(sources[1188],/data-line="出发地时间" d="M1521 425V650H1165V717"/);
assert.doesNotMatch(sources[1188],/data-event|data-shadow/);
for(let i=0;i<120;i++){
  assert.equal(files[1200+i],files[120+i*2]);
  assert.equal(files[1320+i],files[360+i*2]);
}
for(let i=0;i<36;i++){
  assert.equal(files[768+i],files[360+Math.round(58*(35-i)/35)]);
  assert.equal(files[804+i],files[155-i]);
}
assert.match(sources[1450],/data-shadow="1"/);
assert.match(sources[1470],/data-shadow="2"/);
assert.ok(new Set(files.slice(1656)).size===1);
results.source={checked:files.length,unique:new Set(files).size,faces:[[156,192],[420,456]],reversed:72,replayed:240,stillTail:24};
console.log('Source checks',results.source);

function audioStats(file,duration){
  const pcm=ff('-i',file,'-vn','-c:a','pcm_s16le','-f','wav','pipe:1');
  const offset=pcm.indexOf('data')+8;
  assert.ok(offset>=44);
  const samples=new Int16Array(pcm.buffer,pcm.byteOffset+offset,(pcm.length-offset)/2);
  assert.ok(samples.length>=duration*rate*2);
  const peak=(a,b)=>{
    let max=0;
    for(let j=a*rate*2;j<b*rate*2;j++) max=Math.max(max,Math.abs(samples[j]));
    return max;
  };
  const silence=[peak(25.5,27)];
  if(duration===70) silence.push(peak(69,70));
  assert.ok(silence.every(v=>v===0),'non-zero silence: '+silence);
  const cutTail=peak(44.95,45);
  assert.equal(cutTail,0);
  let mono=0;
  for(let i=0;i<duration*rate*2;i+=2) mono=Math.max(mono,Math.abs((samples[i]+samples[i+1])/2));
  const dB=v=>+(20*Math.log10(v/32768)).toFixed(2);
  const stats={...meter(file),samplePeak_dBFS:dB(peak(0,duration)),monoPeak_dBFS:dB(mono),silencePCM:silence,cutTail};
  assert.ok(stats.truePeak_dBTP<=-1);
  return stats;
}
results.wav={};
for(const stem of ['air','wait','travel','paper','pencil','mix']){
  const wav=readFileSync('out/audio/'+stem+'.wav');
  const header={format:wav.readUInt16LE(20),channels:wav.readUInt16LE(22),hz:wav.readUInt32LE(24),
    bits:wav.readUInt16LE(34),samplesPerChannel:wav.readUInt32LE(40)/4};
  assert.deepEqual(header,{format:1,channels:2,hz:rate,bits:16,samplesPerChannel:rate*70});
  assert.equal(wav.length,44+rate*70*4);
  results.wav[stem]=header;
}
results.mix=audioStats(mix,70);
let master;
for(const [path,n,sound] of [[full,frames,true],[prologue,cut,true],[muted,frames,false]]){
  const data=probe(path,'-count_frames','-show_streams','-show_format');
  writeJSON('out/audit/'+path.split('/').pop()+'.json',data);
  const [video,audio]=data.streams;
  assert.deepEqual([data.streams.length,video.codec_name,video.width,video.height,video.r_frame_rate,
    video.avg_frame_rate,+video.nb_read_frames,+video.duration,+data.format.duration],
    [sound?2:1,'h264',1920,1080,'24/1','24/1',n,n/24,n/24]);
  const packets=probe(path,'-select_streams','v:0','-show_packets','-show_entries','packet=pts_time,data_hash','-show_data_hash','sha256').packets;
  assert.equal(packets.length,n);
  const hashes=packets.sort((a,b)=>a.pts_time-b.pts_time).map((p,i)=>{
    assert.ok(Math.abs(+p.pts_time-i/24)<.000001 && p.data_hash?.startsWith('SHA256:'));
    return p.data_hash;
  });
  if(master) assert.ok(hashes.every((h,i)=>h===master[i]),'picture stream differs');
  else master=hashes;
  const entry={codec:video.codec_name,pix:video.pix_fmt,size:[video.width,video.height],fps:video.avg_frame_rate,frames:n,seconds:+data.format.duration,
    verifiedPTS:n,sha256:hash(path),audio:null};
  if(sound){
    assert.deepEqual([audio.codec_name,+audio.sample_rate,audio.channels,+audio.duration],['aac',rate,2,n/24]);
    entry.audio={codec:audio.codec_name,hz:+audio.sample_rate,channels:audio.channels,seconds:+audio.duration,...audioStats(path,n/24)};
  }
  console.log(path,entry);
  results[path]=entry;
}

// Extract from the actual MP4. All three files have identical picture packets up to the cut.
for(const [i,f] of picks.entries()){
  const name=shots[i].shot_id;
  const png=ff('-ss',String(f/24),'-i',full,'-an','-frames:v','1','-c:v','png','-f','image2pipe','pipe:1');
  const target='out/frames/'+name+'.png';
  await sharp(png).removeAlpha().png({compressionLevel:9}).toFile(target);
  await sharp(target).resize(360).png().toFile('review/'+name+'.png');
  const preview=await sharp('review/'+name+'.png').metadata();
  assert.deepEqual([preview.width,preview.height],[360,203]);
  const m=await sharp(target).metadata();
  assert.deepEqual([m.width,m.height],[1920,1080]);
}
const w=320,h=180,area=w*h;
const gray=ff('-i',muted,'-an','-vf','scale=320:180','-pix_fmt','gray','-c:v','rawvideo','-f','image2pipe','pipe:1');
assert.equal(gray.length,frames*area);
const changes=[];
for(let f=0;f<frames;f++){
  let sum=0,diff=0;
  for(let i=f*area;i<(f+1)*area;i++){
    sum+=gray[i]; if(f) diff+=Math.abs(gray[i]-gray[i-area]);
  }
  if(f<24) assert.ok(sum/area<1);
  if(f>=60) assert.ok(sum/area>25,'unexpected black '+f);
  changes.push([f,+(sum/area).toFixed(3),+(diff/area).toFixed(3)]);
}
writeJSON('out/audit/motion.json',changes);
results.muteScan={decodedFrames:gray.length/area,changesAbove20:changes.filter(v=>v[2]>20).map(v=>v[0])};
// One overview per ten seconds plus a sheet at cut and movement boundaries.
const contact=async (indexes,label)=>{
  const tiles=indexes.map((f,i)=>({input:gray.subarray(f*area,(f+1)*area),raw:{width:w,height:h,channels:1},left:i%4*w,top:Math.floor(i/4)*h}));
  await sharp({create:{width:4*w,height:Math.ceil(tiles.length/4)*h,channels:3,background:'#fff'}}).composite(tiles).png().toFile('out/audit/'+label+'.png');
};
for(let i=0;i<7;i++) await contact(Array.from({length:20},(_,j)=>i*240+j*12),'mute-'+i);
const edges=[155,156,191,192,213,220,226,231,359,360,419,420,455,456,485,495,1078,1079,1080,1081,1199,1200,1319,1320,1441,1465,1488,1536,1584,1620,1656,1679];
await contact(edges,'edges');
results.representatives=picks;
writeJSON('review/results.json',results);
const outputs=[full,muted,prologue,...['audio','frames'].flatMap(dir=>readdirSync('out/'+dir).map(n=>'out/'+dir+'/'+n))];
writeFileSync('out/SHA256SUMS',outputs.map(p=>hash(p)+'  '+p).join('\n')+'\n');
console.log('Decoded all muted frames, exact picture stream prefixes, 9 stills and 360px previews',results.muteScan);
