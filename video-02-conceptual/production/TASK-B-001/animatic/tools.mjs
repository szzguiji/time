import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {appendFileSync,writeFileSync,mkdirSync} from 'node:fs';

const dir=dirname(createRequire(import.meta.url).resolve('@remotion/compositor-win32-x64-msvc/package.json'));
mkdirSync('out',{recursive:true});
export const full='out/B-test-A-v0.1.mp4',prologue='out/B-test-A-prologue-v0.1.mp4',muted='out/B-test-A-muted-v0.1.mp4';
export const rate=48000,mix='out/audio/mix.wav';
export function run(tool,args){
  const command=[tool,...args].join(' ');
  appendFileSync('out/commands.log',command+'\n');
  const res=spawnSync(join(dir,tool+'.exe'),args,{windowsHide:true,maxBuffer:256*1024*1024});
  if(res.status!==0) throw Error(command+'\n'+(res.error||res.stderr.toString().slice(-2200)));
  return res;
}
export function ff(...args){return run('ffmpeg',['-hide_banner','-y','-loglevel','error',...args]).stdout;}
export function meter(path){
  const {stderr}=run('ffmpeg',['-hide_banner','-i',path,'-vn','-af','loudnorm=I=-18:TP=-1:LRA=11:print_format=json','-f','null','-']);
  const result=JSON.parse(stderr.toString().match(/\{[^{}]*"input_i"[^{}]*\}/)[0]);
  return {LUFS:Number(result.input_i),truePeak_dBTP:Number(result.input_tp),LRA:Number(result.input_lra)};
}
export function writeJSON(path,obj){writeFileSync(path,JSON.stringify(obj,null,2)+'\n');}
