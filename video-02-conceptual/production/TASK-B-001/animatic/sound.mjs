import {writeFileSync,mkdirSync} from 'node:fs';
import {mix,rate,meter,writeJSON} from './tools.mjs';
import {frames,at} from './timeline.mjs';

mkdirSync('out/audio',{recursive:true});
const length=frames*rate/24, TAU=2*Math.PI;
let seed=120526;
const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1);
const stems=Object.fromEntries(['wait','travel','air','paper','pencil'].map(k=>[k,new Float32Array(2*length)]));
const events=[];
const clip01=n=>Math.min(1,Math.max(0,n));
function event(name,time,duration,pan,level,sample,kind=name){
  const buffer=stems[name];
  const n=Math.round(duration*rate),start=Math.round(time*rate);
  events.push({cue:at(Math.floor(time*24)).sound_cue,kind,time,duration,pan,level});
  for(let i=0;i<n;i++){
    const t=i/rate;
    const amp=sample(t,i/n)*level*clip01((n-i)/320);
    buffer[2*(i+start)]+=amp*Math.sqrt(1-pan);
    buffer[2*(i+start)+1]+=amp*Math.sqrt(1+pan);
  }
}

// Low air bed with independent side wash, well below the foley.
for(const pan of [-.73,.73]){
  let low=0,rumble=0;
  event('air',0,70,pan,.071,t=>{
    low+=.081*(rand()-low);rumble+=.018*(low-rumble);
    return (low-rumble)*(.72+.14*Math.sin(1.76*t+pan)+.08*Math.sin(.65*t)) * clip01(t*3);
  });
}
function step(side,time,pan,level){
  const heavy=side==='wait';
  const base=(heavy?91:126)*(1+.09*rand());
  let leather=0,floor=0,hiss=0;
  event(side,time,.43,pan,level,t=>{
    const noise=rand();
    leather+=.26*(noise-leather);floor+=.036*(leather-floor);hiss+=.63*(noise-hiss);
    const heel=clip01(t*540)*Math.exp(-t*31);
    const toe=Math.max(0,t-(heavy?.089:.061));
    const sole=clip01(toe*115)*Math.exp(-toe*22);
    const thud=Math.sin(TAU*(base*t+1.32*(1-Math.exp(-t*64))));
    return heel*(.42*thud+.95*floor+.22*leather+.12*hiss)
      +sole*(.94*floor+.53*leather+.12*hiss)+.15*floor*Math.exp(-t*9);
  });
}
function steps(side,times,pan,gain){
  times.forEach((time,i)=>step(side,time,pan,gain*(.94+.07*rand()-(i%2)*.1)));
}
steps('wait',[.26,1.03,1.81,2.62,3.39,4.16],-.68,.67);
steps('travel',[.68,1.24,1.69,2.16,2.77,3.18,3.66,4.28,4.74],.68,.56);
steps('wait',[5.09,5.61,6.14],-.49,1);
steps('wait',[12.18,12.83,13.47,14.13,14.72],-.57,.79);
steps('travel',[15.11,15.45,15.78,16.1,16.41,16.76,17.04],.56,.85);
steps('travel',[22.78,23.09,23.4,23.72,24.04,24.36,24.68],.58,.66);
steps('wait',[50.1,50.49,53.86,54.31],-.47,.36);
steps('travel',[55.12,55.46,55.82,59.1,59.44],.47,.33);

function paper(time,duration,pan,level,kind='paper'){
  let a=0,b=0,crinkle=0;
  event('paper',time,duration,pan,level,(t,u)=>{
    const noise=rand();
    a+=.21*(noise-a); b+=.037*(a-b);
    crinkle=crinkle*.985+(rand()>.993?rand():0);
    const v=kind==='reverse'?1-u:u;
    const env=kind==='landing'?Math.exp(-v*9)*clip01(t*600):
      Math.sin(Math.PI*v)**.7*(1.25-v)*(.76+.22*Math.sin(38*v));
    return env*(.53*a+.26*(a-b)+.068*noise+.23*crinkle*noise+1.6*b);
  },kind);
}
paper(6.13,.32,-.4,.33,'cloth');paper(16.88,.51,.47,.42,'cloth');
paper(21.69,.54,.48,.3,'cloth');
paper(32,.48,.24,.88,'reverse');paper(33.44,.29,-.35,.49,'reverse');
paper(35,.85,-.07,.73);paper(38.04,.44,.05,1.05,'landing');
paper(65,.78,-.17,.6);paper(66.03,.9,.16,.34);
function pencil(time,duration,pan,level){
  let a=0,b=0,pressure=0;
  event('pencil',time,duration,pan,level,(t,u)=>{
    a+=.58*(rand()-a); b+=.18*(a-b);
    pressure+=.008*(rand()-pressure);
    return (a-b)*Math.sin(Math.PI*u)**.53*(.72+.19*Math.sin(24*u)+pressure*2);
  });
}
for(const t of [8.875,19.875]){
  const pan=t<10?-.32:.32;
  pencil(t,.27,pan,.55);pencil(t+.29,.45,pan,.65);
}
pencil(45.5,.95,-.55,.41);pencil(46.05,.98,.55,.41);

// Pad beyond the dialogue-free pauses to isolate them even after AAC windowing.
const sum=new Float32Array(2*length);
for(const buf of Object.values(stems)){
  for(let i=0;i<length;i++){
    const t=i/rate;
    const gate=clip01(Math.max((25.40-t)*4,(t-27.08)*4))*clip01((68.85-t)*2)
      *clip01((Math.abs(t-45)-.08)*5);
    for(const ch of [0,1]){
      const j=i*2+ch;
      buf[j]*=gate;
      sum[j]+=buf[j];
    }
  }
}
function wav(file,buf,gain,compress=false){
  const pcm=Buffer.alloc(44+buf.length*2);
  pcm.write('RIFF');pcm.writeUInt32LE(pcm.length-8,4);pcm.write('WAVEfmt ',8);
  pcm.writeUInt32LE(16,16);pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(2,22);
  pcm.writeUInt32LE(rate,24);pcm.writeUInt32LE(rate*4,28);
  pcm.writeUInt16LE(4,32);pcm.writeUInt16LE(16,34);pcm.write('data',36);
  pcm.writeUInt32LE(buf.length*2,40);
  let peak=0;
  for(let i=0;i<buf.length;i++){
    const value=compress?.72*Math.tanh(buf[i]*gain/.72):buf[i]*gain;
    if(Math.abs(value)>=1) throw Error('source overload '+file);
    peak=Math.max(peak,Math.abs(value));
    pcm.writeInt16LE(Math.round(32767*value),44+2*i);
  }
  writeFileSync(file,pcm);
  return Number((20*Math.log10(peak)).toFixed(2));
}
for (const [name,buf] of Object.entries(stems)) wav('out/audio/'+name+'.wav',buf,.8);
let gain=1,stats;
for(let i=0;i<5;i++){
  const peak=wav(mix,sum,gain,true);
  stats={...meter(mix),samplePeak_dBFS:peak,gain};
  console.log(stats);
  if(Math.abs(stats.LUFS+18)<.14) break;
  gain*=10**((-18-stats.LUFS)/20);
}
writeJSON('out/audio/cues.json',{stats,rate,seed:120526,events:events.sort((a,b)=>a.time-b.time)});
