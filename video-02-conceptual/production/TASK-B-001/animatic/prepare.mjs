import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// Isolate board imports from the still project's node_modules. Only expose two
// private drawings in the local snapshot. The originals stay read-only.
mkdirSync('.cache',{recursive:true});
for (const name of ['ink','platform','hands']) {
  const source=readFileSync('../boards/src/'+name+'.jsx','utf8');
  writeFileSync('.cache/'+name+'.jsx',source+(name==='platform'?'\nexport {Wrist,Distance};\n':''));
}
for (const row of readFileSync('../boards/SHA256SUMS','utf8').trim().split(/\r?\n/)) {
  const [hash,path]=row.split('  ');
  assert.equal(createHash('sha256').update(readFileSync('../boards/'+path)).digest('hex'),hash,path);
}
console.log('20 original still assets verified');
