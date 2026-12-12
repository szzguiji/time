import {ff,muted,full,prologue,mix} from './tools.mjs';
import {cut,frames} from './timeline.mjs';
for(const [output,count] of [[full,frames],[prologue,cut]]){
  const seconds=String(count/24);
  ff('-t',seconds,'-i',muted,'-t',seconds,'-i',mix,'-map','0:v:0','-map','1:a:0',
    '-c:v','copy','-c:a','aac','-b:a','256k','-ar','48000','-ac','2','-movflags','+faststart',output);
  console.log(output,seconds+'s');
}
