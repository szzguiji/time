import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Sheet} from './.cache/ink.jsx';
import {Scene,replay} from './scenes.jsx';
import {shots} from './timeline.mjs';
import assert from 'node:assert/strict';

const paths=[], rendered=new Map();
mkdirSync('out/art',{recursive:true});
for(const {shot_id:id,start,end} of shots){
  for(let i=start;i<end;i++){
    const f=i-start;
    const ref=replay(id,f);
    if(ref!==null){
      assert.ok(paths[ref]);paths.push(paths[ref]);continue;
    }
    let svg=renderToStaticMarkup(<Sheet w={1920} h={1080}><Scene id={id} f={f}/></Sheet>);
    // The texture is a last overlay in Sheet. Hold the opening at absolute black.
    if(i<24) svg='<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><rect width="1920" height="1080"/></svg>';
    const hash=createHash('sha256').update(svg).digest('hex');
    if(!rendered.has(hash)){
      const file='f'+i+'.svg';
      writeFileSync('out/art/'+file,svg);
      rendered.set(hash,file);
    }
    paths.push(rendered.get(hash));
  }
  console.log(id,start,end,rendered.size,'unique so far');
}
writeFileSync('out/frames.json',JSON.stringify(paths));
