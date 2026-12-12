import sharp from 'sharp';
import {readFileSync,mkdirSync} from 'node:fs';
import {picks} from './timeline.mjs';
const frames=JSON.parse(readFileSync('out/frames.json'));
mkdirSync('out/proof',{recursive:true});
const samples=[...picks,151,216,231,275,413,484,493,536,650,807,1100,1456,1548,1605];
for (const f of samples) await sharp('out/art/'+frames[f]).resize(720).png().toFile('out/proof/'+f+'.png');
