import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const [header,...rows]=readFileSync('../timeline.csv','utf8').trim().split(/\r?\n/);
const keys=header.split(',');
let cursor=0;
export const shots=rows.map((row,i)=>{
  const values=row.split(',');
  assert.equal(keys.length,values.length);
  const s=Object.fromEntries(keys.map((k,j)=>[k,values[j]]));
  const start=+s.start_frame,end=+s.end_frame_exclusive;
  assert.deepEqual([s.shot_id,s.sound_cue,start,end,end-start],
    ['A0'+(i+1),'S0'+(i+1),s.start_s*24,s.end_s*24,s.duration_s*24]);
  assert.ok(cursor===start && start<end);
  cursor=end;
  return {...s,start,end};
});
assert.deepEqual(shots.map(s=>s.start),[0,120,360,600,768,912,1080,1200,1488]);
assert.equal(cursor,1680);
export const frames=cursor, cut=shots[6].start;
export const at=f=>shots.find(s=>f>=s.start && f<s.end);
export const picks=[108,170,436,699,894,1044,1188,1468,1679];
